System.register(["./runtime.js"],(function(S,Ka){"use strict";var h,e,H,U,Y,K,E,Z,X,G,J,Q,ee,ae,ie,te,re,ne;return{setters:[N=>{h=N.r,e=N.j,H=N.am,U=N.A,Y=N.an,K=N.ao,E=N.k,Z=N.ap,X=N.o,G=N.a3,J=N.ab,Q=N.P,ee=N.a,ae=N.a7,ie=N.d,te=N.E,re=N.aq,ne=N.ar}],execute:(function(){const N=[{ask:"Make a pricing card for the Team plan",reply:"Here is a first version of the Team plan card.",yearly:!1,accent:!1,code:["<PlanCard",'  name="Team"',"  price={24}","  features={features}","/>"]},{ask:"Add a monthly / yearly switch",reply:"Added a billing switch. Yearly shows the discounted price.",yearly:!0,accent:!1,code:["<PlanCard",'  name="Team"',"  price={yearly ? 19 : 24}","  billing={<BillingSwitch />}","  features={features}","/>"]},{ask:"Highlight it as the recommended plan",reply:"Marked it as recommended with an accent border and badge.",yearly:!0,accent:!0,code:["<PlanCard",'  name="Team"','  badge="Recommended"','  tone="accent"',"  price={yearly ? 19 : 24}","  billing={<BillingSwitch />}","/>"]}];function ye(){const[a,i]=h.useState(1),[t,n]=h.useState(0),[c,o]=h.useState("preview"),[l,u]=h.useState(!1),[d,f]=h.useState(!1),[r,s]=h.useState(!1),b=N[t];h.useEffect(()=>{if(!l)return;const x=setTimeout(()=>{u(!1),i(a+1),n(a)},1100);return()=>clearTimeout(x)},[l,a]),h.useEffect(()=>{if(!r)return;const x=setTimeout(()=>s(!1),1500);return()=>clearTimeout(x)},[r]);const p=N[a];return e.jsxs("div",{className:"local-artifact-panel",children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"surface",children:[e.jsxs("section",{className:"chat","aria-label":"Conversation",children:[e.jsxs("div",{className:"log",children:[N.slice(0,a).map((x,k)=>e.jsxs("div",{className:"turn enter",children:[e.jsx("p",{className:"you",children:x.ask}),e.jsx("p",{className:"agent",children:x.reply}),e.jsxs("button",{type:"button",className:"chip","aria-pressed":t===k,onClick:()=>n(k),children:[e.jsx(H,{size:"1em"})," Team plan card"," ",e.jsxs("small",{children:["v",k+1]})]})]},k)),l&&e.jsxs("div",{className:"turn enter",children:[e.jsx("p",{className:"you",children:p.ask}),e.jsxs("p",{className:"agent shimmer",children:["Writing v",a+1,"…"]})]})]}),e.jsxs("div",{className:"composer line",children:[e.jsx("span",{className:"fill",children:p?e.jsx("button",{type:"button",className:"suggest",disabled:l,onClick:()=>u(!0),children:p.ask}):e.jsx("small",{children:"All versions written. Switch between them on the right."})}),e.jsx("button",{type:"button",className:"send","aria-label":"Send",disabled:!p||l,onClick:()=>u(!0),children:e.jsx(U,{size:"1em"})})]})]}),e.jsxs("section",{className:"artifact","aria-label":"Artifact",children:[e.jsxs("header",{className:"line head",children:[e.jsx("b",{className:"fill",children:"Team plan card"}),e.jsxs("div",{className:"seg",role:"group","aria-label":"View",children:[e.jsxs("button",{type:"button","aria-pressed":c==="preview",onClick:()=>o("preview"),children:[e.jsx(Y,{size:"1em"})," Preview"]}),e.jsxs("button",{type:"button","aria-pressed":c==="code",onClick:()=>o("code"),children:[e.jsx(K,{size:"1em"})," Code"]})]})]}),e.jsx("div",{className:"stage",children:c==="code"?e.jsx("pre",{className:"code enter",children:b.code.join(`
`)}):e.jsxs("div",{className:"plan enter"+(b.accent?" accent":""),children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{className:"fill",children:"Team"}),b.accent&&e.jsx("span",{className:"badge",children:"Recommended"})]}),b.yearly&&e.jsxs("div",{className:"switch",role:"group","aria-label":"Billing",children:[e.jsx("button",{type:"button","aria-pressed":!d,onClick:()=>f(!1),children:"Monthly"}),e.jsx("button",{type:"button","aria-pressed":d,onClick:()=>f(!0),children:"Yearly"})]}),e.jsxs("p",{className:"price",children:["$",b.yearly&&d?19:24,e.jsx("small",{children:" / seat / month"})]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx(E,{size:"1em"})," Shared agents and runs"]}),e.jsxs("li",{children:[e.jsx(E,{size:"1em"})," Approvals and audit log"]}),e.jsxs("li",{children:[e.jsx(E,{size:"1em"})," 50k tool calls a month"]})]}),e.jsx("span",{className:"buy",children:"Start trial"})]})},t+c),e.jsxs("footer",{className:"line foot",children:[e.jsx("button",{type:"button",className:"ghost","aria-label":"Previous version",disabled:t===0,onClick:()=>n(t-1),children:e.jsx(Z,{size:"1em"})}),e.jsxs("small",{"aria-live":"polite",children:["Version ",t+1," of ",a]}),e.jsx("button",{type:"button",className:"ghost","aria-label":"Next version",disabled:t===a-1,onClick:()=>n(t+1),children:e.jsx(X,{size:"1em"})}),e.jsx("span",{className:"fill"}),e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s(!0),children:[r?e.jsx(E,{size:"1em"}):e.jsx(G,{size:"1em"}),r?"Copied":"Copy"]})]})]})]})]})}const je=`.local-artifact-panel {
  width: 100%;
  max-width: 860px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.015em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #333338);
  --shade: light-dark(#ececef, #2a2a2e);
  --gray: light-dark(#6b6b73, #a0a0a6);
  --blue: light-dark(#0b6bcb, #57b3ff);
  --violet: light-dark(#6b3fd1, #b282ff);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    overflow: hidden;
  }
  p,
  ul {
    margin: 0;
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    cursor: pointer;
    border-radius: 0.5em;
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      border-color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active:enabled {
    transform: scale(0.97);
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small {
    color: var(--gray);
    font-size: 0.86em;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
  .fill {
    flex: 1;
  }
  .chat {
    display: flex;
    flex-direction: column;
    gap: 0.8em;
    padding: 1em;
    border-right: 1px solid var(--line);
  }
  .log {
    flex: 1;
    display: grid;
    align-content: start;
    gap: 0.9em;
  }
  .turn {
    display: grid;
    gap: 0.45em;
  }
  .you {
    justify-self: end;
    max-width: 85%;
    padding: 0.45em 0.75em;
    border-radius: 0.8em 0.8em 0.2em 0.8em;
    background: var(--shade);
  }
  .agent {
    color: light-dark(#3f3f46, #d6d6da);
  }
  .shimmer {
    color: var(--gray);
    animation: artifact-panel-pulse 1.2s ease-in-out infinite;
  }
  .chip {
    justify-self: start;
    padding: 0.4em 0.65em;
    border: 1px solid var(--line);
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .chip[aria-pressed="true"] {
    border-color: var(--violet);
    background: #b282ff14;
  }
  .composer {
    padding: 0.4em 0.4em 0.4em 0.6em;
    border-radius: 0.8em;
    background: light-dark(#f6f6f7, #1f1f22);
    border: 1px solid var(--line);
  }
  .suggest {
    color: var(--gray);
    padding: 0.2em 0;
    text-align: left;
  }
  .send {
    display: grid;
    place-items: center;
    width: 2em;
    height: 2em;
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
  }
  .artifact {
    display: flex;
    flex-direction: column;
    background: light-dark(#f1f1f3, #151517);
  }
  .head,
  .foot {
    padding: 0.7em 0.9em;
  }
  .head {
    border-bottom: 1px solid var(--line);
  }
  .foot {
    border-top: 1px solid var(--line);
  }
  .seg {
    display: inline-flex;
    padding: 0.2em;
    border-radius: 0.6em;
    background: var(--shade);
  }
  .seg button {
    padding: 0.3em 0.6em;
    color: var(--gray);
    font-size: 0.9em;
  }
  .seg [aria-pressed="true"] {
    background: light-dark(#dcdce0, #3a3a40);
    color: light-dark(#18181b, white);
  }
  .ghost {
    padding: 0.4em 0.55em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover:enabled,
    .chip:hover,
    .suggest:hover:enabled {
      background-color: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .stage {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 1.4em;
    min-height: 19em;
    background:
      radial-gradient(light-dark(#0000000a, #ffffff0d) 1px, transparent 1.2px) 0 0 / 14px 14px,
      light-dark(#f1f1f3, #151517);
  }
  .code {
    justify-self: stretch;
    margin: 0;
    padding: 1em;
    border-radius: 0.7em;
    background: light-dark(#f1f1f3, #0f0f11);
    border: 1px solid var(--line);
    color: #c7d2fe;
    font: 0.86em/1.7 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    white-space: pre-wrap;
  }
  .plan {
    /* The generated card keeps its own colors in both themes. */
    color-scheme: dark;
    width: min(100%, 17em);
    display: grid;
    gap: 0.7em;
    padding: 1.1em;
    border-radius: 0.9em;
    background: #f7f7f9;
    color: light-dark(#f6f6f7, #1b1b1f);
    border: 2px solid transparent;
  }
  .plan.accent {
    border-color: var(--violet);
    box-shadow: 0 10px 30px -12px #b282ff88;
  }
  .badge {
    padding: 0.15em 0.55em;
    border-radius: 99px;
    background: #ede4ff;
    color: #6b3fd1;
    font-size: 0.8em;
    font-weight: 600;
  }
  .switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 0.2em;
    border-radius: 0.55em;
    background: #e8e8ec;
  }
  .switch button {
    justify-content: center;
    padding: 0.3em;
    color: light-dark(#a1a1aa, #55555d);
    font-size: 0.9em;
  }
  .switch [aria-pressed="true"] {
    background: white;
    color: light-dark(#f6f6f7, #1b1b1f);
    box-shadow: 0 1px 2px #0002;
  }
  .price {
    font-size: 1.9em;
    font-weight: 700;
    letter-spacing: -0.03em;
  }
  .price small {
    font-size: 0.42em;
    font-weight: 500;
    color: light-dark(#9d9da5, #6b6b73);
    letter-spacing: 0;
  }
  .plan ul {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 0.35em;
    font-size: 0.92em;
  }
  .plan li {
    display: flex;
    align-items: center;
    gap: 0.45em;
  }
  .plan li svg {
    color: #2f9e62;
  }
  .buy {
    padding: 0.55em;
    border-radius: 0.55em;
    text-align: center;
    background: light-dark(#f6f6f7, #1b1b1f);
    color: light-dark(#18181b, white);
    font-weight: 600;
  }
  .accent .buy {
    background: #6b3fd1;
  }
  .enter {
    animation: artifact-panel-in 0.26s var(--out) both;
  }
  @keyframes artifact-panel-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @keyframes artifact-panel-pulse {
    50% {
      opacity: 0.45;
    }
  }
  @container (max-width: 600px) {
    .surface {
      grid-template-columns: minmax(0, 1fr);
    }
    .chat {
      border-right: 0;
      border-bottom: 1px solid var(--line);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter {
      animation-name: artifact-panel-fade;
    }
    .shimmer {
      animation: none;
    }
    button:active:enabled {
      transform: none;
    }
    @keyframes artifact-panel-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`;S("a",Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})));const B=[{label:"Open the cart",target:"cart",x:82,y:14},{label:"Fill in the shipping address",target:"address",x:30,y:42},{label:"Choose standard delivery",target:"delivery",x:30,y:66},{label:"Pay $48.20 with Visa •• 4242",target:"pay",x:77,y:84,ask:!0}];function Ne(){const[a,i]=h.useState(0),[t,n]=h.useState("agent"),c=B[Math.min(a,B.length-1)],o=t==="agent"&&c.ask;h.useEffect(()=>{if(t!=="agent"||c.ask)return;const f=setTimeout(()=>i(r=>r+1),1700);return()=>clearTimeout(f)},[t,a,c.ask]);function l(){i(0),n("agent")}const u={agent:o?"Waiting for you":"Agent is browsing",paused:"Paused",you:"You are in control",done:"Order placed",stopped:"Stopped before paying"}[t];return e.jsxs("div",{className:"local-browser-session",children:[e.jsx("style",{children:Ce}),e.jsxs("div",{className:"surface",children:[e.jsxs("header",{className:"line bar",children:[e.jsxs("span",{className:"pill "+(o?"ask":t),children:[e.jsx("i",{}),u]}),e.jsxs("span",{className:"url line fill",children:[e.jsx(J,{size:"0.9em"}),"shop.example.com/checkout"]}),t==="agent"||t==="paused"?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"ghost","aria-label":t==="paused"?"Resume agent":"Pause agent",title:t==="paused"?"Resume":"Pause",onClick:()=>n(t==="paused"?"agent":"paused"),children:t==="paused"?e.jsx(Q,{size:"1em"}):e.jsx(ee,{size:"1em"})}),e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("you"),children:[e.jsx(ae,{size:"1em"})," Take over"]})]}):t==="you"?e.jsx("button",{type:"button",className:"cta",onClick:()=>n("agent"),children:"Hand back"}):e.jsxs("button",{type:"button",className:"ghost",onClick:l,children:[e.jsx(ie,{size:"1em"})," Replay"]})]}),e.jsxs("div",{className:"body",children:[e.jsxs("div",{className:"page"+(t==="you"?" yours":""),"aria-hidden":"true",children:[e.jsxs("div",{className:"row head",children:[e.jsx("b",{children:"Northwind Supply"}),e.jsx("span",{className:"box"+d("cart"),children:"Cart · 3"})]}),e.jsxs("div",{className:"box field"+d("address"),children:[e.jsx("small",{children:"Ship to"}),a>=1?"Mira Park, 210 King St W, Toronto":"",a===1&&t==="agent"&&e.jsx("span",{className:"caret"})]}),e.jsxs("div",{className:"box field"+d("delivery"),children:[e.jsx("small",{children:"Delivery"}),a>=2?"Standard · Thu 14 Jan":""]}),e.jsxs("div",{className:"row foot",children:[e.jsx("span",{children:"Total $48.20"}),e.jsx("span",{className:"box buy"+d("pay"),children:"Pay now"})]}),t!=="you"&&t!=="done"&&t!=="stopped"&&e.jsxs("span",{className:"cursor",style:{left:c.x+"%",top:c.y+"%"},children:[e.jsx(te,{size:"1.2em",fill:"currentColor"}),e.jsx("span",{children:"Agent"})]})]}),e.jsx("ol",{className:"steps",children:B.map((f,r)=>{const s=r<a||t==="done",b=r===a&&!s;return e.jsxs("li",{className:s?"done":b?"active":"","aria-current":b?"step":void 0,children:[e.jsx("span",{className:"dot",children:s?e.jsx(E,{size:"0.8em"}):r+1}),f.label]},f.label)})})]}),o&&e.jsxs("div",{className:"ask-box line enter",role:"alertdialog","aria-label":"Approve payment",children:[e.jsx(re,{size:"1.3em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Pay $48.20 to Northwind Supply?"}),e.jsx("small",{children:"Visa •• 4242 · the agent stops here until you answer"})]}),e.jsx("button",{type:"button",className:"ghost",onClick:()=>n("stopped"),children:"Stop"}),e.jsx("button",{type:"button",className:"cta",onClick:()=>{i(B.length),n("done")},children:"Approve"})]}),t==="you"&&e.jsxs("p",{className:"note line enter",children:[e.jsx(ne,{size:"1em"})," The agent is watching, not acting. Hand back when you are done."]})]})]});function d(f){return t!=="you"&&t!=="done"&&c.target===f?" hot":""}}const Ce=`.local-browser-session {
  width: 100%;
  max-width: 640px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.015em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #333338);
  --shade: light-dark(#ececef, #2a2a2e);
  --gray: light-dark(#6b6b73, #a0a0a6);
  --blue: light-dark(#0b6bcb, #57b3ff);
  --green: light-dark(#16884a, #64d991);
  --orange: light-dark(#b35f00, #ffb347);
  --pink: light-dark(#c2357f, #f472b6);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  --move: cubic-bezier(0.77, 0, 0.175, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    padding: 0.9em;
    display: grid;
    gap: 0.8em;
  }
  p {
    margin: 0;
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    cursor: pointer;
    border-radius: 0.5em;
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    white-space: nowrap;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small {
    color: var(--gray);
    font-size: 0.86em;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .ghost {
    padding: 0.45em 0.65em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .cta {
    padding: 0.45em 0.85em;
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
    font-weight: 600;
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover {
      background: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    padding: 0.25em 0.65em;
    border-radius: 99px;
    font-size: 0.86em;
    white-space: nowrap;
    background: #57b3ff1a;
    color: var(--blue);
  }
  .pill i {
    width: 0.5em;
    height: 0.5em;
    border-radius: 50%;
    background: currentColor;
  }
  .pill.agent i {
    animation: browser-session-pulse 1.6s ease-in-out infinite;
  }
  .pill.ask {
    background: #f472b61f;
    color: var(--pink);
  }
  .pill.you {
    background: #ffb3471f;
    color: var(--orange);
  }
  .pill.done {
    background: #64d9911f;
    color: var(--green);
  }
  .pill.paused,
  .pill.stopped {
    background: var(--shade);
    color: var(--gray);
  }
  .url {
    padding: 0.35em 0.7em;
    border-radius: 0.5em;
    background: light-dark(#f1f1f3, #111113);
    color: var(--gray);
    font-size: 0.88em;
    overflow: hidden;
    white-space: nowrap;
  }
  .body {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    gap: 0.8em;
  }
  .page {
    /* A light web page in both themes: keep its own colors. */
    color-scheme: dark;
    position: relative;
    display: grid;
    gap: 0.6em;
    padding: 0.9em;
    border-radius: 0.7em;
    background: light-dark(#18181b, #f4f4f6);
    color: light-dark(#f6f6f7, #1b1b1f);
    border: 2px solid transparent;
    transition: border-color 0.2s ease;
  }
  .page.yours {
    border-color: var(--orange);
  }
  .page .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.6em;
  }
  .page small {
    display: block;
    color: light-dark(#9d9da5, #6b6b73);
  }
  .page .box {
    border: 1px solid light-dark(#3f3f46, #d9d9de);
    background: white;
    border-radius: 0.45em;
    padding: 0.35em 0.6em;
    transition:
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }
  .page .field {
    min-height: 3.1em;
  }
  .page .buy {
    background: light-dark(#f6f6f7, #1b1b1f);
    color: light-dark(#18181b, white);
    border-color: light-dark(#f6f6f7, #1b1b1f);
  }
  .page .hot {
    border-color: var(--blue);
    box-shadow: 0 0 0 3px #57b3ff55;
  }
  .caret {
    display: inline-block;
    width: 1px;
    height: 1em;
    margin-left: 1px;
    vertical-align: -0.15em;
    background: light-dark(#f6f6f7, #1b1b1f);
    animation: browser-session-blink 1s steps(2) infinite;
  }
  .cursor {
    position: absolute;
    display: flex;
    align-items: flex-start;
    color: var(--blue);
    pointer-events: none;
    transition:
      left 0.7s var(--move),
      top 0.7s var(--move);
  }
  .cursor span {
    margin: 1.1em 0 0 -0.2em;
    padding: 0.1em 0.45em;
    border-radius: 0.35em;
    background: var(--blue);
    color: #08131f;
    font-size: 0.75em;
    font-weight: 600;
  }
  .steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    align-content: start;
    gap: 0.35em;
  }
  .steps li {
    display: flex;
    align-items: center;
    gap: 0.55em;
    padding: 0.4em 0.5em;
    border-radius: 0.5em;
    color: var(--gray);
    font-size: 0.92em;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }
  .steps .active {
    background: light-dark(#0000000a, #ffffff0d);
    color: light-dark(#18181b, white);
  }
  .steps .done {
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .dot {
    display: grid;
    place-items: center;
    flex: none;
    width: 1.5em;
    height: 1.5em;
    border-radius: 50%;
    background: var(--shade);
    font-size: 0.8em;
  }
  .done .dot {
    background: var(--green);
    color: light-dark(#e3f6ea, #0f2a1a);
  }
  .active .dot {
    background: var(--blue);
    color: #08131f;
  }
  .ask-box {
    padding: 0.75em 0.85em;
    border-radius: 0.75em;
    border: 1px solid #f472b666;
    background: #f472b60d;
    color: var(--pink);
  }
  .ask-box b {
    display: block;
    color: light-dark(#18181b, #ececef);
  }
  .note {
    color: var(--orange);
    font-size: 0.9em;
  }
  .enter {
    animation: browser-session-in 0.24s var(--out) both;
  }
  @keyframes browser-session-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @keyframes browser-session-pulse {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes browser-session-blink {
    to {
      opacity: 0;
    }
  }
  @container (max-width: 520px) {
    .body {
      grid-template-columns: minmax(0, 1fr);
    }
    .url {
      display: none;
    }
    .ask-box {
      flex-wrap: wrap;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cursor {
      transition: none;
    }
    .pill.agent i,
    .caret {
      animation: none;
    }
    .enter {
      animation-name: browser-session-fade;
    }
    button:active {
      transform: none;
    }
    @keyframes browser-session-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`;S("b",Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})));function oe({name:a,src:i,size:t=32,shape:n,status:c,kind:o="person",seed:l,color:u,working:d,className:f,style:r,...s}){const[b,p]=h.useState(null),[x,k]=h.useState(null),v=o==="agent",j=se.includes(t)?t:32,z=n==="circle"||n==="square"?n:v?"square":"circle",w=(l??a??"").trim(),g=!!i&&b!==i,m=g&&x===i,y=a?.trim(),$=s["aria-label"]??(y?c&&q[c]?`${y}, ${q[c]}`:y:void 0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar-clean",precedence:"default",children:ue}),e.jsxs("span",{className:["ui-avtc",f].filter(Boolean).join(" "),"data-size":j,"data-shape":z,"data-kind":v?"agent":"person","data-hue":v||!w?void 0:Se(w),"data-ready":m?"":void 0,"data-working":v&&d?"":void 0,role:$?"img":void 0,"aria-label":$,"aria-hidden":$?void 0:!0,style:v&&u?{"--ui-avtc-mark":u,...r}:r,...s,children:[e.jsxs("span",{className:"ui-avtc__face",children:[v?e.jsx(Be,{cells:Ae(w||"agent")}):e.jsx(Ie,{name:a??""}),g&&e.jsx("img",{className:"ui-avtc__img",src:i,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>k(i),onError:()=>p(i),ref:M=>{M?.complete&&M.naturalWidth>0&&k(i)}})]}),c&&q[c]&&e.jsx("span",{className:"ui-avtc__status","data-status":c,"aria-hidden":"true"})]})]})}function ze({max:a=4,size:i=32,total:t,className:n,children:c,...o}){const l=h.Children.toArray(c).filter(h.isValidElement),u=se.includes(i)?i:32,d=Math.max(1,Math.floor(Number.isFinite(a)?a:4)),f=Math.max(l.length,Math.floor(Number.isFinite(t)?t:0)),r=l.slice(0,d),s=f-r.length,b=r[r.length-1]?.props.shape??(r[r.length-1]?.props.kind==="agent"?"square":"circle");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar-clean",precedence:"default",children:ue}),e.jsxs("div",{role:"group",className:["ui-avtc__group",n].filter(Boolean).join(" "),"data-size":u,...o,children:[r.map(p=>p.type===oe?h.cloneElement(p,{size:u}):p),s>0&&e.jsx("span",{className:"ui-avtc__more","data-shape":b,role:"img","aria-label":`${new Intl.NumberFormat().format(s)} more`,children:s>99?"99+":`+${s}`})]})]})}const se=[20,24,32,40],q={online:"online",away:"away",busy:"busy"},Se=a=>{let i=7;for(const t of a)i=i*31+t.codePointAt(0)>>>0;return String(i%8)};let L;const ce=a=>{if(L===void 0){const i=Intl.Segmenter;L=i?new i(void 0,{granularity:"grapheme"}):null}return L?Array.from(L.segment(a),i=>i.segment):Array.from(a)},de=/[\p{L}\p{N}]/u,$e=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Me=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Te(a){const i=a.trim().split(/\s+/).filter(Boolean);if(!i.length)return"";const t=ce(i[0])[0];if(t&&$e.test(t)&&!de.test(t))return t;const n=i.filter((o,l,u)=>!(l>0&&l===u.length-1&&Me.test(o))).map(o=>ce(o).find(l=>de.test(l))).filter(o=>!!o);return n.length?(n.length>1?n[0]+n[n.length-1]:n[0]).toLocaleUpperCase():t??""}function Ie({name:a}){const i=Te(a);return e.jsx("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:i||e.jsxs("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})}const Ee=[0,120,240,120,240,360,240,360,480],Ae=a=>{let i=0;for(const t of a)i=i*31+t.charCodeAt(0)>>>0;for(let t=0;t<64;t++){const n=i>>t%26&63,c=[0,1,2].flatMap(o=>{const l=n>>o*2&1,u=n>>o*2+1&1;return[l,u,l]});if(c.filter(Boolean).length>=5)return c;i=i*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Be({cells:a}){return e.jsx("span",{className:"ui-avtc__mark","aria-hidden":"true",children:a.map((i,t)=>e.jsx("i",{"data-on":i?"":void 0,style:{animationDelay:`${Ee[t]}ms`}},t))})}const ue=`
/* Colors as variables – override them on .ui-avtc or .ui-avtc__group (see Theming in the docs) */
.ui-avtc,
.ui-avtc__group {
  --ui-avtc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-avtc-text: rgba(0, 0, 0, 0.61);
  --ui-avtc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-avtc-tile: var(--aui-surface, #ffffff);
  --ui-avtc-edge: rgba(0, 0, 0, 0.08);
  /* The ring that cuts each avatar out of the one before – set it to the background the group sits on */
  --ui-avtc-ring: var(--aui-surface, #ffffff);
  --ui-avtc-mark: rgba(0, 96, 226, 0.78);
  --ui-avtc-online: var(--aui-green, #5fc88a);
  --ui-avtc-away: var(--aui-amber, #e8b000);
  --ui-avtc-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avtc-bg-l: 93%;
  --ui-avtc-bg-s: 70%;
  --ui-avtc-fg-l: 36%;
  --ui-avtc-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avtc[data-size="20"], .ui-avtc__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avtc[data-size="24"], .ui-avtc__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avtc[data-size="40"], .ui-avtc__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avtc {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avtc__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avtc-fill);
  color: var(--ui-avtc-text);
}
/* Rounded squares keep the same curve at every size: a quarter of the side */
.ui-avtc[data-shape="square"] .ui-avtc__face { border-radius: calc(var(--s) / 4); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avtc[data-hue] .ui-avtc__face {
  background: hsl(var(--h) var(--ui-avtc-bg-s) var(--ui-avtc-bg-l));
  color: hsl(var(--h) var(--ui-avtc-fg-s) var(--ui-avtc-fg-l));
}
.ui-avtc[data-hue="0"] { --h: 214; }
.ui-avtc[data-hue="1"] { --h: 152; }
.ui-avtc[data-hue="2"] { --h: 40; }
.ui-avtc[data-hue="3"] { --h: 22; }
.ui-avtc[data-hue="4"] { --h: 330; }
.ui-avtc[data-hue="5"] { --h: 268; }
.ui-avtc[data-hue="6"] { --h: 174; }
.ui-avtc[data-hue="7"] { --h: 196; }

.ui-avtc__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avtc__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded – they show while it loads and when it fails */
.ui-avtc__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avtc[data-ready] .ui-avtc__img { opacity: 1; }
.ui-avtc[data-ready] .ui-avtc__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avtc[data-ready] .ui-avtc__face::after,
.ui-avtc[data-kind="agent"] .ui-avtc__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 0.5px var(--ui-avtc-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile */
.ui-avtc[data-kind="agent"] .ui-avtc__face { background: var(--ui-avtc-tile); }
.ui-avtc__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avtc__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avtc-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avtc__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avtc[data-working] .ui-avtc__mark i { animation: ui-avtc-pixel 1.2s ease-in-out infinite both; }
.ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avtc-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avtc__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avtc-online);
  box-shadow: 0 0 0 1.5px var(--ui-avtc-ring);
}
.ui-avtc[data-shape="square"] .ui-avtc__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avtc__status[data-status="away"] { background: var(--ui-avtc-away); }
.ui-avtc__status[data-status="busy"] { background: var(--ui-avtc-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avtc__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avtc__group > .ui-avtc .ui-avtc__face { box-shadow: 0 0 0 2px var(--ui-avtc-ring); }
.ui-avtc__group > :is(.ui-avtc, .ui-avtc__more) + :is(.ui-avtc, .ui-avtc__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avtc__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avtc-fill), var(--ui-avtc-fill)), var(--ui-avtc-ring);
  box-shadow: 0 0 0 2px var(--ui-avtc-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  color: var(--ui-avtc-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avtc__more[data-shape="square"] { border-radius: calc(var(--s) / 4); }

@media (prefers-reduced-motion: reduce) {
  .ui-avtc__img { transition: none; }
  .ui-avtc__mark i { transition: none; }
  .ui-avtc[data-working] .ui-avtc__mark i { animation: none; }
  .ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avtc, .ui-avtc__group) {
  --ui-avtc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-avtc-text: rgba(255, 255, 255, 0.62);
  --ui-avtc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-avtc-tile: var(--aui-surface, #1c1c1e);
  --ui-avtc-edge: rgba(255, 255, 255, 0.1);
  --ui-avtc-ring: var(--aui-surface, #1c1c1e);
  --ui-avtc-mark: rgba(77, 141, 255, 0.85);
  --ui-avtc-online: var(--aui-green, #7dcf9f);
  --ui-avtc-away: var(--aui-amber, #e6c24d);
  --ui-avtc-busy: var(--aui-red, #ff6b5f);
  --ui-avtc-bg-l: 24%;
  --ui-avtc-bg-s: 28%;
  --ui-avtc-fg-l: 80%;
  --ui-avtc-fg-s: 60%;
}
`;S("c",Object.freeze(Object.defineProperty({__proto__:null,Avatar:oe,AvatarGroup:ze},Symbol.toStringTag,{value:"Module"})));function le({name:a,src:i,size:t=32,shape:n,status:c,kind:o="person",seed:l,color:u,working:d,className:f,style:r,...s}){const[b,p]=h.useState(null),[x,k]=h.useState(null),v=o==="agent",j=he.includes(t)?t:32,z=n==="circle"||n==="square"?n:v?"square":"circle",w=(l??a??"").trim(),g=!!i&&b!==i,m=g&&x===i,y=a?.trim(),$=s["aria-label"]??(y?c&&O[c]?`${y}, ${O[c]}`:y:void 0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar",precedence:"default",children:fe}),e.jsxs("span",{className:["ui-avt",f].filter(Boolean).join(" "),"data-size":j,"data-shape":z,"data-kind":v?"agent":"person","data-hue":v||!w?void 0:We(w),"data-ready":m?"":void 0,"data-working":v&&d?"":void 0,role:$?"img":void 0,"aria-label":$,"aria-hidden":$?void 0:!0,style:v&&u?{"--ui-avt-mark":u,...r}:r,...s,children:[e.jsxs("span",{className:"ui-avt__face",children:[v?e.jsx(De,{cells:Ve(w||"agent")}):e.jsx(Oe,{name:a??""}),g&&e.jsx("img",{className:"ui-avt__img",src:i,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>k(i),onError:()=>p(i),ref:M=>{M?.complete&&M.naturalWidth>0&&k(i)}})]}),c&&O[c]&&e.jsx("span",{className:"ui-avt__status","data-status":c,"aria-hidden":"true"})]})]})}function Le({max:a=4,size:i=32,total:t,className:n,children:c,...o}){const l=h.Children.toArray(c).filter(h.isValidElement),u=he.includes(i)?i:32,d=Math.max(1,Math.floor(Number.isFinite(a)?a:4)),f=Math.max(l.length,Math.floor(Number.isFinite(t)?t:0)),r=l.slice(0,d),s=f-r.length,b=r[r.length-1]?.props.shape??(r[r.length-1]?.props.kind==="agent"?"square":"circle");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar",precedence:"default",children:fe}),e.jsxs("div",{role:"group",className:["ui-avt__group",n].filter(Boolean).join(" "),"data-size":u,...o,children:[r.map(p=>p.type===le?h.cloneElement(p,{size:u}):p),s>0&&e.jsx("span",{className:"ui-avt__more","data-shape":b,role:"img","aria-label":`${new Intl.NumberFormat().format(s)} more`,children:s>99?"99+":`+${s}`})]})]})}const he=[20,24,32,40],O={online:"online",away:"away",busy:"busy"},We=a=>{let i=7;for(const t of a)i=i*31+t.codePointAt(0)>>>0;return String(i%8)};let W;const be=a=>{if(W===void 0){const i=Intl.Segmenter;W=i?new i(void 0,{granularity:"grapheme"}):null}return W?Array.from(W.segment(a),i=>i.segment):Array.from(a)},pe=/[\p{L}\p{N}]/u,Pe=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Re=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function qe(a){const i=a.trim().split(/\s+/).filter(Boolean);if(!i.length)return"";const t=be(i[0])[0];if(t&&Pe.test(t)&&!pe.test(t))return t;const n=i.filter((o,l,u)=>!(l>0&&l===u.length-1&&Re.test(o))).map(o=>be(o).find(l=>pe.test(l))).filter(o=>!!o);return n.length?(n.length>1?n[0]+n[n.length-1]:n[0]).toLocaleUpperCase():t??""}function Oe({name:a}){const i=qe(a);return e.jsx("span",{className:"ui-avt__initials",dir:"auto","aria-hidden":"true",children:i||e.jsxs("svg",{className:"ui-avt__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})}const Fe=[0,120,240,120,240,360,240,360,480],Ve=a=>{let i=0;for(const t of a)i=i*31+t.charCodeAt(0)>>>0;for(let t=0;t<64;t++){const n=i>>t%26&63,c=[0,1,2].flatMap(o=>{const l=n>>o*2&1,u=n>>o*2+1&1;return[l,u,l]});if(c.filter(Boolean).length>=5)return c;i=i*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function De({cells:a}){return e.jsx("span",{className:"ui-avt__mark","aria-hidden":"true",children:a.map((i,t)=>e.jsx("i",{"data-on":i?"":void 0,style:{animationDelay:`${Fe[t]}ms`}},t))})}const fe=`
/* Colors as variables – override them on .ui-avt or .ui-avt__group (see Theming in the docs) */
.ui-avt,
.ui-avt__group {
  --ui-avt-ink: var(--aui-ink, #171717);
  --ui-avt-text: #616161;
  --ui-avt-fill: var(--aui-subtle, #f0f0f0);
  --ui-avt-tile: var(--aui-surface, #ffffff);
  --ui-avt-edge: rgba(0, 0, 0, 0.1);
  --ui-avt-tile-low: #f7f7f8;
  /* The ring that cuts each avatar out of the one before – set it to the background the group sits on */
  --ui-avt-ring: var(--aui-surface, #ffffff);
  --ui-avt-mark: rgba(0, 96, 226, 0.78);
  --ui-avt-online: var(--aui-green, #5fc88a);
  --ui-avt-away: var(--aui-amber, #e8b000);
  --ui-avt-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avt-bg-l: 92%;
  --ui-avt-bg-s: 70%;
  --ui-avt-fg-l: 36%;
  --ui-avt-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avt[data-size="20"], .ui-avt__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avt[data-size="24"], .ui-avt__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avt[data-size="40"], .ui-avt__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avt {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avt__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avt-fill);
  color: var(--ui-avt-text);
}
/* Rounded squares keep the same curve at every size: 30% of the side */
.ui-avt[data-shape="square"] .ui-avt__face { border-radius: calc(var(--s) * 0.3); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avt[data-hue] .ui-avt__face {
  background: hsl(var(--h) var(--ui-avt-bg-s) var(--ui-avt-bg-l));
  color: hsl(var(--h) var(--ui-avt-fg-s) var(--ui-avt-fg-l));
}
.ui-avt[data-hue="0"] { --h: 214; }
.ui-avt[data-hue="1"] { --h: 152; }
.ui-avt[data-hue="2"] { --h: 40; }
.ui-avt[data-hue="3"] { --h: 22; }
.ui-avt[data-hue="4"] { --h: 330; }
.ui-avt[data-hue="5"] { --h: 268; }
.ui-avt[data-hue="6"] { --h: 174; }
.ui-avt[data-hue="7"] { --h: 196; }

.ui-avt__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avt__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded – they show while it loads and when it fails */
.ui-avt__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avt[data-ready] .ui-avt__img { opacity: 1; }
.ui-avt[data-ready] .ui-avt__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avt[data-ready] .ui-avt__face::after,
.ui-avt[data-kind="agent"] .ui-avt__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--ui-avt-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile with a soft lift */
.ui-avt[data-kind="agent"] .ui-avt__face { background: linear-gradient(var(--ui-avt-tile), var(--ui-avt-tile-low)); }
.ui-avt__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avt__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avt-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avt__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avt[data-working] .ui-avt__mark i { animation: ui-avt-pixel 1.2s ease-in-out infinite both; }
.ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avt-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avt__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avt-online);
  box-shadow: 0 0 0 1.5px var(--ui-avt-ring);
}
.ui-avt[data-shape="square"] .ui-avt__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avt__status[data-status="away"] { background: var(--ui-avt-away); }
.ui-avt__status[data-status="busy"] { background: var(--ui-avt-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avt__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avt__group > .ui-avt .ui-avt__face { box-shadow: 0 0 0 2px var(--ui-avt-ring); }
.ui-avt__group > :is(.ui-avt, .ui-avt__more) + :is(.ui-avt, .ui-avt__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avt__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avt-fill), var(--ui-avt-fill)), var(--ui-avt-ring);
  box-shadow: 0 0 0 2px var(--ui-avt-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  color: var(--ui-avt-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avt__more[data-shape="square"] { border-radius: calc(var(--s) * 0.3); }

@media (prefers-reduced-motion: reduce) {
  .ui-avt__img { transition: none; }
  .ui-avt__mark i { transition: none; }
  .ui-avt[data-working] .ui-avt__mark i { animation: none; }
  .ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avt, .ui-avt__group) {
  --ui-avt-ink: var(--aui-ink, #ededed);
  --ui-avt-text: #a1a1a6;
  --ui-avt-fill: var(--aui-subtle, #26262a);
  --ui-avt-tile: var(--aui-surface, #222226);
  --ui-avt-tile-low: #1b1b1e;
  --ui-avt-edge: rgba(255, 255, 255, 0.1);
  --ui-avt-ring: var(--aui-surface, #19191b);
  --ui-avt-mark: rgba(77, 141, 255, 0.85);
  --ui-avt-online: var(--aui-green, #7dcf9f);
  --ui-avt-away: var(--aui-amber, #e6c24d);
  --ui-avt-busy: var(--aui-red, #ff6b5f);
  --ui-avt-bg-l: 24%;
  --ui-avt-bg-s: 28%;
  --ui-avt-fg-l: 80%;
  --ui-avt-fg-s: 60%;
}
`;S("d",Object.freeze(Object.defineProperty({__proto__:null,Avatar:le,AvatarGroup:Le},Symbol.toStringTag,{value:"Module"})));function He({items:a,separator:i="slash",maxItems:t=4,className:n,"aria-label":c="Breadcrumb",ref:o,...l}){const u=h.useRef(null),d=a.length,f=d>Math.max(2,t)?d-Math.max(2,t):0,[r,s]=h.useState(0),[,b]=h.useState(0),p=a.map(g=>g.label).join("\0")+`|${t}`,[x,k]=h.useState(p);x!==p&&(k(p),s(0));const v=Math.min(Math.max(0,d-2),f+r),j=a.slice(1,1+v);if(h.useLayoutEffect(()=>{const g=u.current;!g||v>=d-2||Ye(g)>g.clientWidth+1&&s(m=>m+1)}),h.useEffect(()=>{const g=u.current;if(!g||typeof ResizeObserver>"u")return;let m=g.clientWidth;const y=new ResizeObserver(()=>{Math.abs(g.clientWidth-m)<1||(m=g.clientWidth,s(0),b(m))});return y.observe(g),()=>y.disconnect()},[d===0]),d===0)return null;const z=g=>e.jsx("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:i==="slash"?"/":i==="chevron"?e.jsx(Je,{}):i},g),w=[];return a.forEach((g,m)=>{if(m>0&&m<=v){m===1&&(w.push(z("s-more")),w.push(e.jsx("li",{className:"ui-bcrc__item",children:e.jsx(Ze,{items:j})},"more")));return}m>0&&w.push(z(`s-${m}`));const y=m===d-1;w.push(e.jsx("li",{className:"ui-bcrc__item","data-current":y||void 0,children:e.jsx(Ue,{item:g,current:y})},`${m}-${g.label}`))}),e.jsxs("nav",{...l,ref:o,"aria-label":c,className:["ui-bcrc",n].filter(Boolean).join(" "),"data-tight":v>=d-2&&d>2?"":void 0,children:[e.jsx("style",{href:"ui-breadcrumb-clean",precedence:"default",children:aa}),e.jsx("ol",{ref:u,className:"ui-bcrc__list",children:w})]})}function Ue({item:a,current:i}){const t=e.jsxs(e.Fragment,{children:[a.icon!=null&&e.jsx("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:e.jsx(ge,{icon:a.icon})}),e.jsx("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:a.label})]});return i?e.jsx("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:P(a.label),children:t}):a.href?e.jsx("a",{className:"ui-bcrc__link",href:a.href,onClick:a.onClick,onPointerEnter:P(a.label),children:t}):a.onClick?e.jsx("button",{type:"button",className:"ui-bcrc__link",onClick:a.onClick,onPointerEnter:P(a.label),children:t}):e.jsx("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:P(a.label),children:t})}const P=a=>i=>{const t=i.currentTarget.querySelector("[data-label]");t&&(t.scrollWidth>t.clientWidth+1?i.currentTarget.title=a:i.currentTarget.removeAttribute("title"))};function Ye(a){let i=0;for(const t of Array.from(a.children)){const n=t.querySelector("[data-label]"),c=t.getBoundingClientRect().width;i+=n?c-n.getBoundingClientRect().width+Math.min(n.scrollWidth,Ke):c}return i}const Ke=200;function Ze({items:a}){const i=h.useId(),[t,n]=h.useState(!1),c=h.useRef(null),o=h.useRef(null),l=()=>Array.from(o.current?.querySelectorAll("[role='menuitem']")??[]),u=r=>{n(!1),r&&c.current?.focus({preventScroll:!0})};h.useLayoutEffect(()=>{const r=o.current,s=c.current;if(!t||!r||!s)return;"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover();const b=()=>Xe(r,s.getBoundingClientRect());return b(),l()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0),"hidePopover"in r&&r.isConnected&&r.matches(":popover-open")&&r.hidePopover()}},[t]),h.useEffect(()=>{if(!t)return;const r=s=>{const b=s.target;!o.current?.contains(b)&&!c.current?.contains(b)&&n(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[t]);const d=r=>{const s=l(),b=s.indexOf(document.activeElement),p=x=>s[(x+s.length)%s.length]?.focus();if(r.key==="ArrowDown")p(b+1);else if(r.key==="ArrowUp")p(b-1);else if(r.key==="Home")p(0);else if(r.key==="End")p(s.length-1);else if(r.key==="Escape")u(!0);else return r.key==="Tab"?n(!1):void 0;r.preventDefault(),r.stopPropagation()},f=r=>s=>{r.onClick?.(s),u(!r.href)};return e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:c,type:"button",className:"ui-bcrc__more","aria-label":a.length===1?"Show 1 more crumb":`Show ${a.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":t,"aria-controls":t?`${i}-menu`:void 0,title:a.map(r=>r.label).join(" / "),onClick:()=>n(r=>!r),onKeyDown:r=>{r.key==="ArrowDown"&&!t&&(r.preventDefault(),n(!0))},children:e.jsx(Qe,{})}),t&&e.jsx("div",{ref:o,id:`${i}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:d,children:a.map((r,s)=>{const b=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:r.icon!=null?e.jsx(ge,{icon:r.icon}):e.jsx(ea,{})}),e.jsx("span",{className:"ui-bcrc__menu-label",dir:"auto",children:r.label})]}),p={"--depth":Math.min(s,3)};return r.href?e.jsx("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:p,href:r.href,title:r.label,onClick:f(r),children:b},s):e.jsx("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:p,title:r.label,"aria-disabled":r.onClick?void 0:!0,onClick:r.onClick?f(r):void 0,children:b},s)})})]})}function Xe(a,i){const c=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;a.style.maxHeight="";const l=a.offsetWidth,u=a.offsetHeight,d=o-i.bottom-6-8,f=i.top-6-8,r=d>=u||d>=f,s=Math.max(120,Math.min(u,r?d:f));let p=getComputedStyle(a).direction==="rtl"?i.right-l:i.left-4;p=Math.min(Math.max(8,p),c-8-l),a.style.top=`${Math.round(r?i.bottom+6:i.top-6-s)}px`,a.style.left=`${Math.round(p)}px`,u>s&&(a.style.maxHeight=`${s}px`),a.dataset.side=r?"bottom":"top"}const Ge=a=>Array.isArray(a)&&a.length>0&&a.every(i=>Array.isArray(i)&&typeof i[0]=="string");function ge({icon:a}){return Ge(a)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:a.map(([i,{key:t,...n}],c)=>h.createElement(i,{...n,key:String(t??c)}))}):e.jsx(e.Fragment,{children:a})}function Je(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Qe(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function ea(){return e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[e.jsx("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),e.jsx("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}const aa=`
/* Colors as variables – override them on .ui-bcrc (see Theming in the docs) */
.ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-bcrc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-bcrc-wash: rgba(0, 0, 0, 0.04);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcrc-text: rgba(0, 0, 0, 0.61);
  --ui-bcrc-glow: rgba(0, 0, 0, 0.035);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-bcrc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcrc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcrc-radius: calc(var(--aui-radius-sm, 5px) - 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcrc-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcrc *, .ui-bcrc *::before, .ui-bcrc *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcrc__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into … when the row is short); only the
   current page shortens to fit */
.ui-bcrc__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcrc__item[data-current] { flex: 0 1 auto; }

.ui-bcrc__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcrc-faint);
  user-select: none;
}
.ui-bcrc__sep > svg { display: block; width: 12px; height: 12px; }
.ui-bcrc__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcrc__link,
.ui-bcrc__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcrc__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcrc__link[data-static] { cursor: default; }
.ui-bcrc__link:not([data-static]):hover { color: var(--ui-bcrc-ink); }
.ui-bcrc__link:focus-visible,
.ui-bcrc__more:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: 2px; }
.ui-bcrc__current { font-weight: 500; color: var(--ui-bcrc-ink); cursor: default; animation: ui-bcrc-in 260ms var(--ui-bcrc-ease) both; }

/* Long names shorten with … – the full one on hover */
.ui-bcrc__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcrc__current .ui-bcrc__label { max-width: none; }
.ui-bcrc__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcrc__icon > svg, .ui-bcrc__icon > img { display: block; width: 14px; height: 14px; }

/* The … for the folded crumbs */
.ui-bcrc__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  color: var(--ui-bcrc-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__more:hover, .ui-bcrc__more[aria-expanded="true"] { background: var(--ui-bcrc-wash); color: var(--ui-bcrc-ink); }
.ui-bcrc__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcrc__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 168px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-bcrc-surface);
  box-shadow: var(--ui-bcrc-shadow);
  color: var(--ui-bcrc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcrc-menu 220ms var(--ui-bcrc-ease) both;
}
.ui-bcrc__menu::backdrop { display: none; }
.ui-bcrc__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcrc-menu-up; }
.ui-bcrc__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__menu-item:hover:not([aria-disabled]), .ui-bcrc__menu-item:focus { background: var(--ui-bcrc-glow); color: var(--ui-bcrc-ink); outline: none; }
.ui-bcrc__menu-item:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: -2px; }
.ui-bcrc__menu-item[aria-disabled] { cursor: default; }
.ui-bcrc__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcrc-muted); }
.ui-bcrc__menu-icon > svg, .ui-bcrc__menu-icon > img { display: block; width: 15px; height: 15px; }
.ui-bcrc__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcrc__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcrc-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcrc-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcrc-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcrc__link:not([data-static]) { position: relative; }
  .ui-bcrc__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcrc__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcrc__menu-item { min-height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcrc__current, .ui-bcrc__menu { animation: none; }
  .ui-bcrc__link, .ui-bcrc__more, .ui-bcrc__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-bcrc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-bcrc-wash: rgba(255, 255, 255, 0.06);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-bcrc-text: rgba(255, 255, 255, 0.62);
  --ui-bcrc-glow: rgba(255, 255, 255, 0.06);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-bcrc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("e",Object.freeze(Object.defineProperty({__proto__:null,Breadcrumb:He},Symbol.toStringTag,{value:"Module"})));function ia({items:a,separator:i="chevron",maxItems:t=4,className:n,"aria-label":c="Breadcrumb",ref:o,...l}){const u=h.useRef(null),d=a.length,f=d>Math.max(2,t)?d-Math.max(2,t):0,[r,s]=h.useState(0),[,b]=h.useState(0),p=a.map(g=>g.label).join("\0")+`|${t}`,[x,k]=h.useState(p);x!==p&&(k(p),s(0));const v=Math.min(Math.max(0,d-2),f+r),j=a.slice(1,1+v);if(h.useLayoutEffect(()=>{const g=u.current;!g||v>=d-2||ra(g)>g.clientWidth+1&&s(m=>m+1)}),h.useEffect(()=>{const g=u.current;if(!g||typeof ResizeObserver>"u")return;let m=g.clientWidth;const y=new ResizeObserver(()=>{Math.abs(g.clientWidth-m)<1||(m=g.clientWidth,s(0),b(m))});return y.observe(g),()=>y.disconnect()},[d===0]),d===0)return null;const z=g=>e.jsx("li",{className:"ui-bcr__sep",role:"presentation","aria-hidden":"true",children:i==="slash"?"/":i==="chevron"?e.jsx(da,{}):i},g),w=[];return a.forEach((g,m)=>{if(m>0&&m<=v){m===1&&(w.push(z("s-more")),w.push(e.jsx("li",{className:"ui-bcr__item",children:e.jsx(oa,{items:j})},"more")));return}m>0&&w.push(z(`s-${m}`));const y=m===d-1;w.push(e.jsx("li",{className:"ui-bcr__item","data-current":y||void 0,children:e.jsx(ta,{item:g,current:y})},`${m}-${g.label}`))}),e.jsxs("nav",{...l,ref:o,"aria-label":c,className:["ui-bcr",n].filter(Boolean).join(" "),"data-tight":v>=d-2&&d>2?"":void 0,children:[e.jsx("style",{href:"ui-breadcrumb",precedence:"default",children:ha}),e.jsx("ol",{ref:u,className:"ui-bcr__list",children:w})]})}function ta({item:a,current:i}){const t=e.jsxs(e.Fragment,{children:[a.icon!=null&&e.jsx("span",{className:"ui-bcr__icon","aria-hidden":"true",children:e.jsx(me,{icon:a.icon})}),e.jsx("span",{className:"ui-bcr__label","data-label":"",dir:"auto",children:a.label})]});return i?e.jsx("span",{className:"ui-bcr__current","aria-current":"page",onPointerEnter:R(a.label),children:t}):a.href?e.jsx("a",{className:"ui-bcr__link",href:a.href,onClick:a.onClick,onPointerEnter:R(a.label),children:t}):a.onClick?e.jsx("button",{type:"button",className:"ui-bcr__link",onClick:a.onClick,onPointerEnter:R(a.label),children:t}):e.jsx("span",{className:"ui-bcr__link","data-static":"",onPointerEnter:R(a.label),children:t})}const R=a=>i=>{const t=i.currentTarget.querySelector("[data-label]");t&&(t.scrollWidth>t.clientWidth+1?i.currentTarget.title=a:i.currentTarget.removeAttribute("title"))};function ra(a){let i=0;for(const t of Array.from(a.children)){const n=t.querySelector("[data-label]"),c=t.getBoundingClientRect().width;i+=n?c-n.getBoundingClientRect().width+Math.min(n.scrollWidth,na):c}return i}const na=200;function oa({items:a}){const i=h.useId(),[t,n]=h.useState(!1),c=h.useRef(null),o=h.useRef(null),l=()=>Array.from(o.current?.querySelectorAll("[role='menuitem']")??[]),u=r=>{n(!1),r&&c.current?.focus({preventScroll:!0})};h.useLayoutEffect(()=>{const r=o.current,s=c.current;if(!t||!r||!s)return;"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover();const b=()=>sa(r,s.getBoundingClientRect());return b(),l()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0),"hidePopover"in r&&r.isConnected&&r.matches(":popover-open")&&r.hidePopover()}},[t]),h.useEffect(()=>{if(!t)return;const r=s=>{const b=s.target;!o.current?.contains(b)&&!c.current?.contains(b)&&n(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[t]);const d=r=>{const s=l(),b=s.indexOf(document.activeElement),p=x=>s[(x+s.length)%s.length]?.focus();if(r.key==="ArrowDown")p(b+1);else if(r.key==="ArrowUp")p(b-1);else if(r.key==="Home")p(0);else if(r.key==="End")p(s.length-1);else if(r.key==="Escape")u(!0);else return r.key==="Tab"?n(!1):void 0;r.preventDefault(),r.stopPropagation()},f=r=>s=>{r.onClick?.(s),u(!r.href)};return e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:c,type:"button",className:"ui-bcr__more","aria-label":a.length===1?"Show 1 more crumb":`Show ${a.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":t,"aria-controls":t?`${i}-menu`:void 0,title:a.map(r=>r.label).join(" / "),onClick:()=>n(r=>!r),onKeyDown:r=>{r.key==="ArrowDown"&&!t&&(r.preventDefault(),n(!0))},children:e.jsx(ua,{})}),t&&e.jsx("div",{ref:o,id:`${i}-menu`,className:"ui-bcr__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:d,children:a.map((r,s)=>{const b=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-bcr__menu-icon","aria-hidden":"true",children:r.icon!=null?e.jsx(me,{icon:r.icon}):e.jsx(la,{})}),e.jsx("span",{className:"ui-bcr__menu-label",dir:"auto",children:r.label})]}),p={"--depth":Math.min(s,3)};return r.href?e.jsx("a",{role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:p,href:r.href,title:r.label,onClick:f(r),children:b},s):e.jsx("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:p,title:r.label,"aria-disabled":r.onClick?void 0:!0,onClick:r.onClick?f(r):void 0,children:b},s)})})]})}function sa(a,i){const c=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;a.style.maxHeight="";const l=a.offsetWidth,u=a.offsetHeight,d=o-i.bottom-6-8,f=i.top-6-8,r=d>=u||d>=f,s=Math.max(120,Math.min(u,r?d:f));let p=getComputedStyle(a).direction==="rtl"?i.right-l:i.left-4;p=Math.min(Math.max(8,p),c-8-l),a.style.top=`${Math.round(r?i.bottom+6:i.top-6-s)}px`,a.style.left=`${Math.round(p)}px`,u>s&&(a.style.maxHeight=`${s}px`),a.dataset.side=r?"bottom":"top"}const ca=a=>Array.isArray(a)&&a.length>0&&a.every(i=>Array.isArray(i)&&typeof i[0]=="string");function me({icon:a}){return ca(a)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:a.map(([i,{key:t,...n}],c)=>h.createElement(i,{...n,key:String(t??c)}))}):e.jsx(e.Fragment,{children:a})}function da(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function ua(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function la(){return e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[e.jsx("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),e.jsx("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}const ha=`
/* Colors as variables – override them on .ui-bcr (see Theming in the docs) */
.ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #171717);
  --ui-bcr-muted: var(--aui-muted, #737373);
  --ui-bcr-faint: var(--aui-placeholder, #c4c4c4);
  --ui-bcr-wash: #f0f0f0;
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcr-text: var(--aui-ink, #262626);
  --ui-bcr-icon: var(--aui-muted, #8f8f8f);
  --ui-bcr-glow: #f4f4f5;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-bcr-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcr-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcr-radius: calc(var(--aui-radius-sm, 5px) + 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcr-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcr *, .ui-bcr *::before, .ui-bcr *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcr__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into … when the row is short); only the
   current page shortens to fit */
.ui-bcr__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcr__item[data-current] { flex: 0 1 auto; }

.ui-bcr__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcr-faint);
  user-select: none;
}
.ui-bcr__sep > svg { display: block; width: 14px; height: 14px; }
.ui-bcr__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcr__link,
.ui-bcr__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcr__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcr__link[data-static] { cursor: default; }
.ui-bcr__link:not([data-static]):hover { color: var(--ui-bcr-ink); }
.ui-bcr__link:focus-visible,
.ui-bcr__more:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: 2px; }
.ui-bcr__current { font-weight: 500; color: var(--ui-bcr-ink); cursor: default; animation: ui-bcr-in 260ms var(--ui-bcr-ease) both; }

/* Long names shorten with … – the full one on hover */
.ui-bcr__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcr__current .ui-bcr__label { max-width: none; }
.ui-bcr__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcr__icon > svg, .ui-bcr__icon > img { display: block; width: 14px; height: 14px; }

/* The … for the folded crumbs */
.ui-bcr__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  color: var(--ui-bcr-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__more:hover, .ui-bcr__more[aria-expanded="true"] { background: var(--ui-bcr-wash); color: var(--ui-bcr-ink); }
.ui-bcr__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcr__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 180px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-bcr-surface);
  box-shadow: var(--ui-bcr-shadow);
  color: var(--ui-bcr-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcr-menu 220ms var(--ui-bcr-ease) both;
}
.ui-bcr__menu::backdrop { display: none; }
.ui-bcr__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcr-menu-up; }
.ui-bcr__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 4px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__menu-item:hover:not([aria-disabled]), .ui-bcr__menu-item:focus { background: var(--ui-bcr-glow); color: var(--ui-bcr-ink); outline: none; }
.ui-bcr__menu-item:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: -2px; }
.ui-bcr__menu-item[aria-disabled] { cursor: default; }
.ui-bcr__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcr-icon); }
.ui-bcr__menu-icon > svg, .ui-bcr__menu-icon > img { display: block; width: 16px; height: 16px; }
.ui-bcr__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcr__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcr-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcr-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcr-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcr__link:not([data-static]) { position: relative; }
  .ui-bcr__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcr__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcr__menu-item { min-height: 42px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcr__current, .ui-bcr__menu { animation: none; }
  .ui-bcr__link, .ui-bcr__more, .ui-bcr__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #ededed);
  --ui-bcr-muted: var(--aui-muted, #8f8f8f);
  --ui-bcr-faint: var(--aui-placeholder, #52525b);
  --ui-bcr-wash: rgba(255, 255, 255, 0.06);
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-bcr-text: var(--aui-ink, #e4e4e7);
  --ui-bcr-icon: var(--aui-muted, #8b8b92);
  --ui-bcr-glow: #26262a;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-bcr-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;S("f",Object.freeze(Object.defineProperty({__proto__:null,Breadcrumb:ia},Symbol.toStringTag,{value:"Module"})));function ba({variant:a="primary",size:i="md",loading:t=!1,icon:n,iconRight:c,children:o,className:l,disabled:u,onClick:d,onPointerEnter:f,type:r="button",ref:s,...b}){const p=typeof o=="string"?o:void 0,x=o!=null&&o!==!1&&o!=="",k=!x&&!!(n||c),v=pa.includes(a)?a:"primary",j=fa.includes(i)?i:"md",z=h.useRef(null),w=h.useRef(0),[g,m]=h.useState(!1);h.useEffect(()=>m(!0),[]);const y=p??"label",$=t&&n?"spinner":xe(n),M=xe(c),T=`${y}|${$}|${M}`,A=h.useRef(T);return h.useLayoutEffect(()=>{const _=z.current;if(!_)return;const C=_.getBoundingClientRect().width,I=w.current,D=A.current!==T;w.current=C,A.current=T,!(!D||!I||Math.abs(I-C)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||_.animate([{width:`${I}px`},{width:`${C}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-button-clean",precedence:"default",children:va}),e.jsxs("button",{type:r,className:["ui-buttonc",l].filter(Boolean).join(" "),"data-variant":v,"data-size":j,"data-loading":t||void 0,"data-icon-only":k||void 0,"data-icon-left":!k&&!!n||void 0,"data-icon-right":!k&&!!c||void 0,"data-ready":g||void 0,ref:_=>{z.current=_,typeof s=="function"?s(_):s&&(s.current=_)},disabled:u,"aria-busy":t||void 0,"aria-disabled":t||void 0,onClick:_=>{if(t){_.preventDefault();return}d?.(_)},onPointerEnter:_=>{const C=_.currentTarget.querySelector(".ui-buttonc__label");C&&p&&!b.title&&(C.title=C.scrollWidth>C.clientWidth+1?p:""),f?.(_)},...b,children:[n&&e.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ve,children:t?e.jsx(ga,{}):n},`icon-${$}`),x&&e.jsx("span",{className:"ui-buttonc__label","data-text":p,dir:"auto",children:o},`label-${y}`),c&&e.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ve,children:c},`icon-right-${M}`)]})]})}const pa=["primary","secondary","ghost","destructive"],fa=["sm","md","lg"],ve=a=>{a.target instanceof HTMLImageElement&&(a.target.style.visibility="hidden")},ga=()=>e.jsxs("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),e.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),F=new WeakMap;let ma=1;function xe(a){if(!h.isValidElement(a)||typeof a.type=="string")return 0;const i=a.type;return F.has(i)||F.set(i,ma++),F.get(i)}const va=`
/* Colors and motion as variables – override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 · 28 · 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height – 32 · 34 · 36 – the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill – also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;S("g",Object.freeze(Object.defineProperty({__proto__:null,Button:ba},Symbol.toStringTag,{value:"Module"})));function xa({variant:a="primary",size:i="md",loading:t=!1,icon:n,iconRight:c,children:o,className:l,disabled:u,onClick:d,onPointerEnter:f,type:r="button",ref:s,...b}){const p=typeof o=="string"?o:void 0,x=o!=null&&o!==!1&&o!=="",k=!x&&!!(n||c),v=ka.includes(a)?a:"primary",j=_a.includes(i)?i:"md",z=h.useRef(null),w=h.useRef(0),[g,m]=h.useState(!1);h.useEffect(()=>m(!0),[]);const y=p??"label",$=t&&n?"spinner":_e(n),M=_e(c),T=`${y}|${$}|${M}`,A=h.useRef(T);return h.useLayoutEffect(()=>{const _=z.current;if(!_)return;const C=_.getBoundingClientRect().width,I=w.current,D=A.current!==T;w.current=C,A.current=T,!(!D||!I||Math.abs(I-C)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||_.animate([{width:`${I}px`},{width:`${C}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-button",precedence:"default",children:ja}),e.jsxs("button",{type:r,className:["ui-button",l].filter(Boolean).join(" "),"data-variant":v,"data-size":j,"data-loading":t||void 0,"data-icon-only":k||void 0,"data-ready":g||void 0,ref:_=>{z.current=_,typeof s=="function"?s(_):s&&(s.current=_)},disabled:u,"aria-busy":t||void 0,"aria-disabled":t||void 0,onClick:_=>{if(t){_.preventDefault();return}d?.(_)},onPointerEnter:_=>{const C=_.currentTarget.querySelector(".ui-button__label");C&&p&&!b.title&&(C.title=C.scrollWidth>C.clientWidth+1?p:""),f?.(_)},...b,children:[n&&e.jsx("span",{className:"ui-button__icon","aria-hidden":"true",onErrorCapture:ke,children:t?e.jsx(wa,{}):n},`icon-${$}`),x&&e.jsx("span",{className:"ui-button__label","data-text":p,dir:"auto",children:o},`label-${y}`),c&&e.jsx("span",{className:"ui-button__icon","aria-hidden":"true",onErrorCapture:ke,children:c},`icon-right-${M}`)]})]})}const ka=["primary","secondary","ghost","destructive"],_a=["sm","md","lg"],ke=a=>{a.target instanceof HTMLImageElement&&(a.target.style.visibility="hidden")},wa=()=>e.jsxs("svg",{className:"ui-button__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),e.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),V=new WeakMap;let ya=1;function _e(a){if(!h.isValidElement(a)||typeof a.type=="string")return 0;const i=a.type;return V.has(i)||V.set(i,ya++),V.get(i)}const ja=`
/* Colors and motion as variables – override them on .ui-button (see Theming in the docs) */
.ui-button {
  --ui-btn-ink: var(--aui-ink, #171717);
  --ui-btn-on-ink: #fafafa;
  --ui-btn-dark-top: #323137;
  --ui-btn-dark-bottom: #201e25;
  --ui-btn-dark-hover-top: #3c3b42;
  --ui-btn-dark-hover-bottom: #29272f;
  --ui-btn-edge-top: #4b4951;
  --ui-btn-edge-mid: #31303a;
  --ui-btn-edge-bottom: #18171b;
  --ui-btn-ring: #0d0d0d;
  --ui-btn-dark-shadow: rgba(0, 0, 0, 0.1);
  --ui-btn-surface: var(--aui-surface, #ffffff);
  --ui-btn-surface-hover: #fafafa;
  --ui-btn-surface-shadow: rgba(0, 0, 0, 0.06);
  --ui-btn-line: var(--aui-border, #e5e5e5);
  --ui-btn-muted: var(--aui-muted, #737373);
  --ui-btn-hover: #404040;
  --ui-btn-fill: #f0f0f0;
  --ui-btn-shine: rgba(255, 255, 255, 0.82);
  --ui-btn-shine-on-ink: rgba(255, 255, 255, 0.95);
  --ui-btn-danger: var(--aui-danger, #c4320a);
  --ui-btn-danger-bg: #ffe9e6;
  --ui-btn-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btn-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btn-load: 650ms;

  --h: 40px;
  --px: 16px;
  --gap: 8px;
  --fs: 14px;
  --icon: 18px;
  --radius: var(--aui-radius, 12px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms var(--ui-btn-ease),
    opacity 160ms ease;
}

.ui-button[data-size="sm"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: calc(var(--aui-radius, 12px) - 2px);
}
.ui-button[data-size="lg"] {
  --h: 48px;
  --px: 20px;
  --gap: 10px;
  --fs: 15px;
  --icon: 20px;
  --radius: calc(var(--aui-radius, 12px) + 2px);
}
.ui-button[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: like the send button */
/* primary: a dark gradient with a light edge running down the border and a 1px ring */
.ui-button[data-variant="primary"] {
  background:
    linear-gradient(var(--ui-btn-dark-top), var(--ui-btn-dark-bottom)) padding-box,
    linear-gradient(var(--ui-btn-edge-top), var(--ui-btn-edge-mid), var(--ui-btn-edge-bottom)) border-box;
  color: var(--ui-btn-on-ink);
  box-shadow:
    0 0 0 1px var(--ui-btn-ring),
    0 2px 4px var(--ui-btn-dark-shadow);
}
.ui-button[data-variant="primary"]:hover:not(:disabled) {
  background:
    linear-gradient(var(--ui-btn-dark-hover-top), var(--ui-btn-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-btn-edge-top), var(--ui-btn-edge-mid), var(--ui-btn-edge-bottom)) border-box;
}

/* secondary: white with the card outline */
.ui-button[data-variant="secondary"] {
  background: var(--ui-btn-surface);
  border-color: var(--ui-btn-line);
  color: var(--ui-btn-ink);
  box-shadow: 0 1px 2px var(--ui-btn-surface-shadow);
}
.ui-button[data-variant="secondary"]:hover:not(:disabled) {
  background: var(--ui-btn-surface-hover);
}

/* ghost: a muted label, the gray layer appears on hover */
.ui-button[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btn-muted);
}
.ui-button[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btn-fill);
  color: var(--ui-btn-hover);
}

/* destructive: red label on a light red fill */
.ui-button[data-variant="destructive"] {
  background: var(--ui-btn-danger-bg);
  color: var(--ui-btn-danger);
}
.ui-button[data-variant="destructive"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--ui-btn-danger-bg) 88%, var(--ui-btn-danger));
}
.ui-button[data-variant="destructive"] .ui-button__label::after {
  --ui-btn-shine: rgba(255, 255, 255, 0.82);
}

.ui-button:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-button:focus-visible {
  outline: 2px solid var(--ui-btn-focus);
  outline-offset: 2px;
}
.ui-button:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-button[data-loading] {
  cursor: default;
}

.ui-button__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-button__icon {
  overflow: hidden;
}
.ui-button__icon > svg,
.ui-button__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-button__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-button {
  overflow: clip;
}
.ui-button[data-ready] .ui-button__label {
  animation: ui-button-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-button[data-ready] .ui-button__icon {
  animation: ui-button-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a band sweeps across a copy of the label, like "Request approval" in the Chat Composer */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-button__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  /* Room for descenders now that the label clips */
  line-height: normal;
}
.ui-button__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btn-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-button[data-variant="primary"] .ui-button__label::after {
  --ui-btn-shine: var(--ui-btn-shine-on-ink);
}
.ui-button[data-loading] .ui-button__label {
  color: color-mix(in srgb, currentColor 55%, transparent);
}
.ui-button[data-loading] .ui-button__label::after {
  opacity: 1;
  animation: ui-button-sweep calc(var(--ui-btn-load) * 1.6) linear infinite;
}
.ui-button__spinner {
  animation: ui-button-spin 900ms linear infinite;
}

@keyframes ui-button-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-button-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-button-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-button-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-button[data-ready] .ui-button__label,
  .ui-button[data-ready] .ui-button__icon {
    animation: none;
  }
  .ui-button {
    transition-duration: 1ms;
  }
  .ui-button[data-loading] .ui-button__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-button {
  /* primary inverts: a light gradient with dark text */
  --ui-btn-on-ink: #121213;
  --ui-btn-dark-top: #f4f4f5;
  --ui-btn-dark-bottom: #e4e4e7;
  --ui-btn-dark-hover-top: #ffffff;
  --ui-btn-dark-hover-bottom: #ececef;
  --ui-btn-edge-top: #ffffff;
  --ui-btn-edge-mid: #ececef;
  --ui-btn-edge-bottom: #d4d4d8;
  --ui-btn-ring: rgba(0, 0, 0, 0.6);
  --ui-btn-dark-shadow: rgba(0, 0, 0, 0.4);
  --ui-btn-shine-on-ink: rgba(255, 255, 255, 0.9);

  --ui-btn-ink: var(--aui-ink, #ededed);
  --ui-btn-surface: var(--aui-surface, #232326);
  --ui-btn-surface-hover: #2a2a2d;
  --ui-btn-surface-shadow: rgba(0, 0, 0, 0.4);
  --ui-btn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-btn-muted: var(--aui-muted, #8f8f8f);
  --ui-btn-hover: #ededed;
  --ui-btn-fill: rgba(255, 255, 255, 0.06);
  --ui-btn-shine: rgba(237, 237, 237, 0.95);
  --ui-btn-danger: var(--aui-danger, #ff8a7a);
  --ui-btn-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent);
  --ui-btn-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("h",Object.freeze(Object.defineProperty({__proto__:null,Button:xa},Symbol.toStringTag,{value:"Module"})));function Na({as:a="div",interactive:i,selected:t,className:n,children:c,...o}){const l=["div","section","article","li"].includes(a)?a:"div";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-card-clean",precedence:"default",children:$a}),e.jsx(l,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":i?"":void 0,"data-selected":t?"":void 0,...o,children:c})]})}function Ca({title:a,description:i,icon:t,action:n,titleAs:c="h3",className:o,children:l,...u}){const d=["h2","h3","h4","p"].includes(c)?c:"h3",f=r=>r!=null&&r!==!1&&r!=="";return e.jsxs("div",{className:["ui-crdc__head",o].filter(Boolean).join(" "),...u,children:[f(t)&&e.jsx("span",{className:"ui-crdc__icon",children:t}),e.jsxs("div",{className:"ui-crdc__titles",children:[f(a)&&e.jsx(d,{className:"ui-crdc__title",children:a}),f(i)&&e.jsx("p",{className:"ui-crdc__desc",children:i}),l]}),f(n)&&e.jsx("div",{className:"ui-crdc__action",children:n})]})}function za({className:a,...i}){return e.jsx("div",{className:["ui-crdc__body",a].filter(Boolean).join(" "),...i})}function Sa({className:a,...i}){return e.jsx("div",{className:["ui-crdc__foot",a].filter(Boolean).join(" "),...i})}const $a=`
/* Colors as variables – override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("i",Object.freeze(Object.defineProperty({__proto__:null,Card:Na,CardContent:za,CardFooter:Sa,CardHeader:Ca},Symbol.toStringTag,{value:"Module"})));function Ma({as:a="div",interactive:i,selected:t,className:n,children:c,...o}){const l=["div","section","article","li"].includes(a)?a:"div",u=h.Children.toArray(c),d=s=>h.isValidElement(s)&&s.type===we,f=u.filter(s=>!d(s)),r=u.filter(d);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-card",precedence:"default",children:Ea}),e.jsxs(l,{className:["ui-crd",n].filter(Boolean).join(" "),"data-interactive":i?"":void 0,"data-selected":t?"":void 0,...o,children:[f.length>0&&e.jsx("div",{className:"ui-crd__card",children:f}),r]})]})}function Ta({title:a,description:i,icon:t,action:n,titleAs:c="h3",className:o,children:l,...u}){const d=["h2","h3","h4","p"].includes(c)?c:"h3",f=r=>r!=null&&r!==!1&&r!=="";return e.jsxs("div",{className:["ui-crd__head",o].filter(Boolean).join(" "),...u,children:[f(t)&&e.jsx("span",{className:"ui-crd__icon",children:t}),e.jsxs("div",{className:"ui-crd__titles",children:[f(a)&&e.jsx(d,{className:"ui-crd__title",children:a}),f(i)&&e.jsx("p",{className:"ui-crd__desc",children:i}),l]}),f(n)&&e.jsx("div",{className:"ui-crd__action",children:n})]})}function Ia({className:a,...i}){return e.jsx("div",{className:["ui-crd__body",a].filter(Boolean).join(" "),...i})}function we({className:a,...i}){return e.jsx("div",{className:["ui-crd__foot",a].filter(Boolean).join(" "),...i})}const Ea=`
/* Colors as variables – override them on .ui-crd (see Theming in the docs) */
.ui-crd {
  --ui-crd-tray: var(--aui-subtle, #f0f0f0);
  --ui-crd-tray-selected: #e6e6e6;
  --ui-crd-surface: var(--aui-surface, #ffffff);
  --ui-crd-strong: var(--aui-ink, #171717);
  --ui-crd-ink: var(--aui-ink, #404040);
  --ui-crd-muted: var(--aui-muted, #6b6b6b);
  --ui-crd-faint: #8f8f8f;
  --ui-crd-line: var(--aui-border, #ececec);
  --ui-crd-line-strong: var(--aui-border-strong, #d9d9d9);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px -1px rgba(0, 0, 0, 0.08);
  --ui-crd-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crd-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  --ui-crd-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 4px;
  border-radius: var(--ui-crd-radius);
  background: var(--ui-crd-tray);
  color: var(--ui-crd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: background-color 160ms ease;
}
.ui-crd *, .ui-crd *::before, .ui-crd *::after { box-sizing: border-box; }

/* The white card on the tray */
.ui-crd__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: var(--ui-crd-pad);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-crd-surface);
  box-shadow: var(--ui-crd-shadow);
  transition: box-shadow 160ms ease;
}

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crd__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crd__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crd-muted); }
.ui-crd__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crd__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crd__title { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-crd-strong); overflow-wrap: anywhere; }
.ui-crd__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crd-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 32px button reaches 6px above and below */
.ui-crd__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content ----- */
.ui-crd__body { min-width: 0; overflow-wrap: anywhere; }

/* ----- Footer on the tray: text lines up with the card's text, a 32px button sits 6px from the tray's edges ----- */
.ui-crd__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 40px;
  padding-block: 4px 0;
  padding-inline: var(--ui-crd-pad) 2px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-crd-faint);
}
/* A footer alone, without a card above it */
.ui-crd__foot:first-child { padding-block: 0; }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crd[data-interactive] { cursor: pointer; }
.ui-crd[data-interactive]:hover .ui-crd__card { box-shadow: var(--ui-crd-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crd[data-interactive] .ui-crd__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crd[data-interactive] .ui-crd__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crd-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crd[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crd__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole tray, not the title text */
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible { outline: none; }
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crd-focus);
  outline-offset: 2px;
}

/* ----- Selected: a darker tray and a firmer edge, no colored ring ----- */
.ui-crd[data-selected] { background: var(--ui-crd-tray-selected); }
.ui-crd[data-selected] .ui-crd__card { box-shadow: 0 0 0 1px var(--ui-crd-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crd[data-interactive]:hover:not([data-selected]) .ui-crd__card { box-shadow: var(--ui-crd-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crd, .ui-crd__card { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crd__card { border: 1px solid CanvasText; }
  .ui-crd[data-selected] { outline: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crd {
  --ui-crd-tray: var(--aui-subtle, #111113);
  --ui-crd-tray-selected: #26262a;
  --ui-crd-surface: var(--aui-surface, #19191b);
  --ui-crd-strong: var(--aui-ink, #ededed);
  --ui-crd-ink: var(--aui-ink, #c8c8cc);
  --ui-crd-muted: var(--aui-muted, #a1a1a6);
  --ui-crd-faint: #8b8b92;
  --ui-crd-line: var(--aui-border, #2a2a2e);
  --ui-crd-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crd-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("j",Object.freeze(Object.defineProperty({__proto__:null,Card:Ma,CardContent:Ia,CardFooter:we,CardHeader:Ta},Symbol.toStringTag,{value:"Module"})));function Aa({title:a="What's changed",period:i,icon:t,changes:n,className:c}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-change-summary-clean",precedence:"default",children:Pa}),e.jsxs("section",{className:["ui-csc",c].filter(Boolean).join(" "),"aria-label":a,children:[e.jsxs("header",{className:"ui-csc__head",children:[e.jsxs("span",{className:"ui-csc__title",children:[e.jsx("span",{className:"ui-csc__icon",children:t??e.jsx(Ba,{})}),e.jsx("span",{className:"ui-csc__title-text",dir:"auto",title:a,children:a})]}),i&&e.jsx("span",{className:"ui-csc__period",dir:"auto",title:i,children:i})]}),n.length>0&&e.jsx("dl",{className:"ui-csc__list",children:n.map((o,l)=>{const u=o.tone==="good"||o.tone==="bad"?o.tone:"neutral",d=o.direction??(u==="bad"?"down":"up");return e.jsxs("div",{className:"ui-csc__row",style:{animationDelay:`${120+Math.min(l,12)*70}ms`},children:[e.jsx("dt",{className:"ui-csc__label",dir:"auto",title:o.label,children:o.label}),e.jsxs("dd",{className:"ui-csc__change",children:[e.jsx("span",{className:"ui-csc__trend","data-tone":u,"aria-hidden":"true",children:u==="neutral"?e.jsx(Wa,{}):e.jsx(La,{down:d==="down"})}),e.jsx("span",{className:"ui-csc__text",dir:"auto",title:o.change,children:o.change})]})]},`${l}-${o.label}`)})})]})]})}const Ba=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),La=({down:a})=>e.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a?e.jsx("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):e.jsx("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),Wa=()=>e.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M3 6h6"})}),Pa=`
/* Colors and motion as variables – override them on .ui-csc */
.ui-csc {
  --ui-csc-card: var(--aui-surface, #ffffff);
  --ui-csc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-csc-strong: var(--aui-ink, #000000);
  --ui-csc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-csc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-csc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-csc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-csc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-csc-good: var(--aui-success, #1e8a4f);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-csc-bad: var(--aui-red, #f04438);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-csc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-csc-card);
  box-shadow: var(--ui-csc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-csc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-csc *, .ui-csc *::before, .ui-csc *::after { box-sizing: border-box; }
:where(.ui-csc) svg { display: block; flex: none; }

/* Heading row: icon + title, the period on the right */
.ui-csc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
}
.ui-csc__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-csc-strong);
}
.ui-csc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; color: var(--ui-csc-icon); }
/* A custom icon – an image too – fits the 16px tile */
.ui-csc__icon > :is(img, svg) { width: 16px; height: 16px; object-fit: contain; }
.ui-csc__title-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* The period shortens before it pushes the title out */
.ui-csc__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-csc-muted); }

/* One row per metric, each under a hairline */
.ui-csc__list { margin: 0; }
.ui-csc__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 48px;
  padding: 0 16px;
  border-top: 0.5px solid var(--ui-csc-line);
  animation: ui-csc-in 520ms var(--ui-csc-ease) both;
  transition: background-color 140ms ease;
}
.ui-csc__row:hover { background: var(--ui-csc-wash); }
.ui-csc__label {
  overflow: hidden;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-csc-ink);
}
.ui-csc__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  color: var(--ui-csc-text);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-csc__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }

/* Trend mark: a small tinted square, no strokes */
.ui-csc__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 5px;
}
.ui-csc__trend[data-tone="good"] { background: var(--ui-csc-good-fill); color: var(--ui-csc-good); }
.ui-csc__trend[data-tone="bad"] { background: var(--ui-csc-bad-fill); color: var(--ui-csc-bad); }
.ui-csc__trend[data-tone="neutral"] { background: var(--ui-csc-neutral-fill); color: var(--ui-csc-icon); }

/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-csc__head { padding: 0 14px; }
  .ui-csc__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 10px 14px; }
  .ui-csc__label { white-space: normal; }
  .ui-csc__change { align-items: flex-start; }
}
/* Touch screens: a little more room per row */
@media (pointer: coarse) {
  .ui-csc__row { min-height: 52px; }
}

@keyframes ui-csc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-csc__row { animation: none; transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-csc {
  --ui-csc-card: var(--aui-surface, #1c1c1e);
  --ui-csc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-csc-strong: var(--aui-ink, #ffffff);
  --ui-csc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-csc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-csc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-csc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-csc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-csc-good: var(--aui-green, #5fc88a);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-csc-bad: var(--aui-red, #ff6b5f);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;S("k",Object.freeze(Object.defineProperty({__proto__:null,ChangeSummary:Aa},Symbol.toStringTag,{value:"Module"})));function Ra({title:a="What's changed",period:i,icon:t,changes:n,className:c}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-change-summary",precedence:"default",children:Va}),e.jsxs("section",{className:["ui-cs",c].filter(Boolean).join(" "),"aria-label":a,children:[e.jsxs("header",{className:"ui-cs__head",children:[e.jsxs("span",{className:"ui-cs__title",children:[e.jsx("span",{className:"ui-cs__icon",children:t??e.jsx(qa,{})}),e.jsx("span",{className:"ui-cs__title-text",dir:"auto",title:a,children:a})]}),i&&e.jsx("span",{className:"ui-cs__period",dir:"auto",title:i,children:i})]}),n.length>0&&e.jsx("dl",{className:"ui-cs__card",children:n.map((o,l)=>{const u=o.tone==="good"||o.tone==="bad"?o.tone:"neutral",d=o.direction??(u==="bad"?"down":"up");return e.jsxs("div",{className:"ui-cs__row",style:{animationDelay:`${120+Math.min(l,12)*70}ms`},children:[e.jsx("dt",{className:"ui-cs__label",dir:"auto",title:o.label,children:o.label}),e.jsxs("dd",{className:"ui-cs__change",children:[e.jsx("span",{className:"ui-cs__trend","data-tone":u,"aria-hidden":"true",children:u==="neutral"?e.jsx(Fa,{}):e.jsx(Oa,{down:d==="down"})}),e.jsx("span",{className:"ui-cs__text",dir:"auto",title:o.change,children:o.change})]})]},`${l}-${o.label}`)})})]})]})}const qa=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),Oa=({down:a})=>e.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a?e.jsx("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):e.jsx("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),Fa=()=>e.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M3 6h6"})}),Va=`
.ui-cs {
  --ui-cs-tray: var(--aui-subtle, #f0f0f0);
  --ui-cs-card: var(--aui-surface, #ffffff);
  --ui-cs-line: var(--aui-border, #f0f0f0);
  --ui-cs-ink: var(--aui-ink, #171717);
  --ui-cs-muted: var(--aui-muted, #737373);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
  --ui-cs-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  /* Like the Chat Composer: a gray tray with the heading, the white card sits on top of it */
  background: var(--ui-cs-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-cs-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-cs *, .ui-cs *::before, .ui-cs *::after { box-sizing: border-box; }

.ui-cs__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 18px 10px;
  font-size: 14px;
  line-height: 20px;
}
.ui-cs__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  color: var(--ui-cs-accent);
}
.ui-cs__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; }
/* A custom icon – an image too – fits the 16px tile */
.ui-cs__icon > :is(img, svg) { display: block; width: 16px; height: 16px; object-fit: contain; }
.ui-cs__title-text { min-width: 0; overflow-wrap: anywhere; }
/* The period shortens before it squeezes the title */
.ui-cs__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-cs-muted); }

.ui-cs__card {
  margin: 0;
  overflow: hidden;
  background: var(--ui-cs-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.ui-cs__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 52px;
  padding: 0 20px;
  animation: ui-cs-in 520ms var(--ui-cs-ease) both;
  transition: background-color 140ms ease;
}
.ui-cs__row + .ui-cs__row { border-top: 1px solid var(--ui-cs-line); }
.ui-cs__row:hover { background: var(--aui-subtle, #fafafa); }
.ui-cs__label {
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
}
.ui-cs__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--ui-cs-muted);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-cs__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-cs__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 11px 16px; }
  .ui-cs__label { white-space: normal; }
  .ui-cs__change { align-items: flex-start; }
}
.ui-cs__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 6px;
}
.ui-cs__trend[data-tone="good"] { background: #eef9f3; color: var(--aui-success, #1e8a4f); }
.ui-cs__trend[data-tone="bad"] { background: #fff0f0; color: var(--aui-red, #f04438); }
.ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #f5f5f5); color: var(--aui-muted, #8f8f8f); }

@keyframes ui-cs-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-cs__row { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cs {
  --ui-cs-tray: var(--aui-subtle, #161618);
  --ui-cs-card: var(--aui-surface, #232326);
  --ui-cs-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-cs-ink: var(--aui-ink, #ededed);
  --ui-cs-muted: var(--aui-muted, #8f8f8f);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
}
:where(.dark, [data-theme="dark"]) .ui-cs__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-cs__row:hover { background: var(--aui-subtle, #2a2a2d); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="good"] { background: color-mix(in srgb, var(--aui-green, #7dcf9f) 18%, transparent); color: #41bd74; }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="bad"] { background: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent); color: var(--aui-red, #ff6b5f); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #2a2a2d); color: var(--aui-muted, #8f8f8f); }
`;S("l",Object.freeze(Object.defineProperty({__proto__:null,ChangeSummary:Ra},Symbol.toStringTag,{value:"Module"})));function Da({label:a,description:i,indeterminate:t=!1,error:n,variant:c="plain",className:o,id:l,disabled:u,ref:d,"aria-describedby":f,...r}){const s=h.useId(),b=l??`${s}-input`,p=`${s}-desc`,x=`${s}-error`,k=h.useRef(null),v=n!=null&&typeof n!="boolean"&&n!=="";return h.useEffect(()=>{k.current&&(k.current.indeterminate=t)},[t]),e.jsxs("div",{className:["ui-chkc",o].filter(Boolean).join(" "),"data-variant":c==="card"?"card":"plain","data-invalid":n?!0:void 0,"data-disabled":u||void 0,children:[e.jsx("style",{href:"ui-checkbox-clean",precedence:"default",children:Ha}),e.jsxs("label",{className:"ui-chkc__row",htmlFor:b,children:[e.jsxs("span",{className:"ui-chkc__control",children:[e.jsx("input",{...r,ref:j=>{k.current=j,j&&(j.indeterminate=t),typeof d=="function"?d(j):d&&(d.current=j)},id:b,type:"checkbox",className:"ui-chkc__input",disabled:u,"aria-invalid":n?!0:void 0,"aria-describedby":[f,i?p:null,v?x:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":t||void 0}),e.jsx("span",{className:"ui-chkc__box","aria-hidden":"true",children:e.jsxs("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[e.jsx("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),e.jsx("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(a!=null||i!=null)&&e.jsxs("span",{className:"ui-chkc__text",children:[a!=null&&e.jsx("span",{className:"ui-chkc__label",children:a}),i!=null&&e.jsx("span",{className:"ui-chkc__desc",id:p,children:i})]})]}),v&&e.jsx("p",{className:"ui-chkc__error",id:x,"aria-live":"polite",children:n})]})}const Ha=`
/* Colors and motion as variables – override them on .ui-chkc (see Theming in the docs) */
.ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-chkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-chkc-surface: var(--aui-surface, #ffffff);
  --ui-chkc-edge: var(--aui-border-strong, rgba(0, 0, 0, 0.18));
  --ui-chkc-edge-hover: rgba(0, 0, 0, 0.32);
  --ui-chkc-fill: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-chkc-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-wash: rgba(0, 0, 0, 0.025);
  --ui-chkc-danger: var(--aui-danger, #c4320a);
  --ui-chkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chkc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-chkc-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chkc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chkc[data-disabled] .ui-chkc__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chkc__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) – invisible, but it takes the clicks and the focus */
.ui-chkc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chkc__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 4.5px;
  background: var(--ui-chkc-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chkc-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chkc-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chkc-ease);
}
.ui-chkc__row:hover .ui-chkc__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chkc__input:active:not(:disabled) + .ui-chkc__box { transform: scale(0.9); }
.ui-chkc__input:is(:checked, :indeterminate) + .ui-chkc__box { background: var(--ui-chkc-fill); box-shadow: none; }
.ui-chkc__input:focus-visible + .ui-chkc__box { outline: 2px solid var(--ui-chkc-focus); outline-offset: 2px; }
.ui-chkc[data-invalid] .ui-chkc__input:not(:checked) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chkc__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chkc__tick, .ui-chkc__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chkc__input:checked:not(:indeterminate) + .ui-chkc__box .ui-chkc__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chkc-ease); }
.ui-chkc__input:indeterminate + .ui-chkc__box .ui-chkc__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chkc-ease); }

.ui-chkc__text { display: grid; min-width: 0; }
.ui-chkc__label { color: var(--ui-chkc-ink); overflow-wrap: anywhere; }
.ui-chkc__desc { font-size: 12px; line-height: 16px; color: var(--ui-chkc-subtle); overflow-wrap: anywhere; }
.ui-chkc__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chkc-danger); overflow-wrap: anywhere; animation: ui-chkc-message 260ms var(--ui-chkc-ease); }

/* Card: a bordered row, clickable as a whole – a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chkc[data-variant="card"] .ui-chkc__row {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ui-chkc-surface);
  box-shadow: var(--ui-chkc-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__row:has(.ui-chkc__input:checked) { background: var(--ui-chkc-card-wash); box-shadow: var(--ui-chkc-card-shadow-on); }
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:has(.ui-chkc__input:checked):hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__label { font-weight: 500; }
.ui-chkc[data-variant="card"] .ui-chkc__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chkc { font-size: 15px; line-height: 22px; }
  .ui-chkc__control { width: 20px; height: 22px; }
  .ui-chkc__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chkc__mark { width: 18px; height: 18px; }
}

@keyframes ui-chkc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chkc *, .ui-chkc__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-chkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-chkc-surface: var(--aui-surface, #1c1c1e);
  --ui-chkc-edge: var(--aui-border-strong, rgba(255, 255, 255, 0.22));
  --ui-chkc-edge-hover: rgba(255, 255, 255, 0.36);
  --ui-chkc-fill: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-chkc-on-fill: var(--aui-on-primary, #161618);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(255, 255, 255, 0.18), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-wash: rgba(255, 255, 255, 0.045);
  --ui-chkc-danger: var(--aui-danger, #ff8a7a);
  --ui-chkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("m",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:Da},Symbol.toStringTag,{value:"Module"})));function Ua({label:a,description:i,indeterminate:t=!1,error:n,variant:c="plain",className:o,id:l,disabled:u,ref:d,"aria-describedby":f,...r}){const s=h.useId(),b=l??`${s}-input`,p=`${s}-desc`,x=`${s}-error`,k=h.useRef(null),v=n!=null&&typeof n!="boolean"&&n!=="";return h.useEffect(()=>{k.current&&(k.current.indeterminate=t)},[t]),e.jsxs("div",{className:["ui-chk",o].filter(Boolean).join(" "),"data-variant":c==="card"?"card":"plain","data-invalid":n?!0:void 0,"data-disabled":u||void 0,children:[e.jsx("style",{href:"ui-checkbox",precedence:"default",children:Ya}),e.jsxs("label",{className:"ui-chk__row",htmlFor:b,children:[e.jsxs("span",{className:"ui-chk__control",children:[e.jsx("input",{...r,ref:j=>{k.current=j,j&&(j.indeterminate=t),typeof d=="function"?d(j):d&&(d.current=j)},id:b,type:"checkbox",className:"ui-chk__input",disabled:u,"aria-invalid":n?!0:void 0,"aria-describedby":[f,i?p:null,v?x:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":t||void 0}),e.jsx("span",{className:"ui-chk__box","aria-hidden":"true",children:e.jsxs("svg",{className:"ui-chk__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[e.jsx("path",{className:"ui-chk__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),e.jsx("path",{className:"ui-chk__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(a!=null||i!=null)&&e.jsxs("span",{className:"ui-chk__text",children:[a!=null&&e.jsx("span",{className:"ui-chk__label",children:a}),i!=null&&e.jsx("span",{className:"ui-chk__desc",id:p,children:i})]})]}),v&&e.jsx("p",{className:"ui-chk__error",id:x,"aria-live":"polite",children:n})]})}const Ya=`
/* Colors and motion as variables – override them on .ui-chk (see Theming in the docs) */
.ui-chk {
  --ui-chk-ink: var(--aui-ink, #171717);
  --ui-chk-subtle: var(--aui-muted, #8f8f8f);
  --ui-chk-surface: var(--aui-surface, #ffffff);
  --ui-chk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-chk-edge-hover: #a1a1aa;
  --ui-chk-fill: var(--aui-primary, #171717);
  --ui-chk-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chk-card-shadow: 0 0 0 1px var(--aui-border, #e6e6e8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-shadow-hover: 0 0 0 1px #e6e6e8, 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-shadow-on: 0 0 0 1px #e6e6e8, 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-wash: #f7f7f8;
  --ui-chk-danger: var(--aui-danger, #c4320a);
  --ui-chk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chk-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-chk-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chk__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chk[data-disabled] .ui-chk__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chk__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) – invisible, but it takes the clicks and the focus */
.ui-chk__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chk__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 5px;
  background: var(--ui-chk-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chk-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chk-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chk-ease);
}
.ui-chk__row:hover .ui-chk__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chk__box { box-shadow: inset 0 0 0 1px var(--ui-chk-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chk__input:active:not(:disabled) + .ui-chk__box { transform: scale(0.9); }
.ui-chk__input:is(:checked, :indeterminate) + .ui-chk__box { background: var(--ui-chk-fill); box-shadow: none; }
.ui-chk__input:focus-visible + .ui-chk__box { outline: 2px solid var(--ui-chk-focus); outline-offset: 2px; }
.ui-chk[data-invalid] .ui-chk__input:not(:checked) + .ui-chk__box { box-shadow: inset 0 0 0 1px var(--ui-chk-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chk__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chk__tick, .ui-chk__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chk__input:checked:not(:indeterminate) + .ui-chk__box .ui-chk__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chk-ease); }
.ui-chk__input:indeterminate + .ui-chk__box .ui-chk__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chk-ease); }

.ui-chk__text { display: grid; min-width: 0; }
.ui-chk__label { color: var(--ui-chk-ink); overflow-wrap: anywhere; }
.ui-chk__desc { font-size: 12.5px; line-height: 17px; color: var(--ui-chk-subtle); overflow-wrap: anywhere; }
.ui-chk__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chk-danger); overflow-wrap: anywhere; animation: ui-chk-message 260ms var(--ui-chk-ease); }

/* Card: a bordered row, clickable as a whole – a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chk[data-variant="card"] .ui-chk__row {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--ui-chk-surface);
  box-shadow: var(--ui-chk-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chk[data-variant="card"]:not([data-disabled]) .ui-chk__row:hover { box-shadow: var(--ui-chk-card-shadow-hover); }
.ui-chk[data-variant="card"] .ui-chk__row:has(.ui-chk__input:checked) { background: var(--ui-chk-card-wash); box-shadow: var(--ui-chk-card-shadow-on); }
.ui-chk[data-variant="card"]:not([data-disabled]) .ui-chk__row:has(.ui-chk__input:checked):hover { box-shadow: var(--ui-chk-card-shadow-hover); }
.ui-chk[data-variant="card"] .ui-chk__label { font-weight: 500; }
.ui-chk[data-variant="card"] .ui-chk__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chk { font-size: 15px; line-height: 22px; }
  .ui-chk__control { width: 20px; height: 22px; }
  .ui-chk__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chk__mark { width: 18px; height: 18px; }
}

@keyframes ui-chk-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chk *, .ui-chk__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chk {
  --ui-chk-ink: var(--aui-ink, #ededed);
  --ui-chk-subtle: var(--aui-muted, #8b8b92);
  --ui-chk-surface: var(--aui-surface, #19191b);
  --ui-chk-edge: var(--aui-border-strong, #3a3a40);
  --ui-chk-edge-hover: #55555c;
  --ui-chk-fill: var(--aui-primary, #ededed);
  --ui-chk-on-fill: var(--aui-on-primary, #161618);
  --ui-chk-card-shadow: 0 0 0 1px var(--aui-border, #2a2a2e), 0 1px 2px rgba(0, 0, 0, 0.2);
  --ui-chk-card-shadow-hover: 0 0 0 1px #2a2a2e, 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chk-card-shadow-on: 0 0 0 1px #2f2f34, 0 1px 2px rgba(0, 0, 0, 0.2);
  --ui-chk-card-wash: #1f1f22;
  --ui-chk-danger: var(--aui-danger, #ff8a7a);
  --ui-chk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;S("n",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:Ua},Symbol.toStringTag,{value:"Module"})))})}}));
