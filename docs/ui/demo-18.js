System.register(["./runtime.js"],(function(x,L){"use strict";var p,e,f,h;return{setters:[g=>{p=g.r,e=g.j,f=g.l,h=g.R}],execute:(function(){const g=`.demo-decision-card {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 420px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function b(){const[s,i]=p.useState(0),[n,t]=p.useState({}),[r,a]=p.useState(""),l=["Which queue should the ingest service use?","How should we handle bad events?","Approve this ingest pipeline?"],o=[[["Kafka","A durable log that can replay after a bad deploy"],["SQS","Managed, nothing to run, but no replay"],["Postgres queue","The database you have may struggle with bursts"],["NATS JetStream","Light, with replay and a smaller community"]],[["Retry","Try three times before moving on"],["Dead letter queue","Save failures for review"]],[["Approve","Proceed with these settings"],["Decline","Leave the pipeline unchanged"]]][s];function d(c){t({...n,[s]:c}),a(""),i((s+1)%3)}return e.jsxs("div",{className:"demo-decision-card",children:[e.jsx("style",{children:g}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{className:"warn",children:"Needs you"}),e.jsx("small",{children:"Ingest pipeline"}),e.jsx("span",{className:"end"}),e.jsx("button",{onClick:()=>i((s+2)%3),children:"‹"}),s+1," of 3",e.jsx("button",{onClick:()=>i((s+1)%3),children:"›"}),e.jsx("button",{onClick:()=>i((s+1)%3),children:"Later"})]}),e.jsx("b",{children:l[s]}),o.map(([c,u],m)=>e.jsxs("button",{className:"row","aria-pressed":n[s]===c,onClick:()=>d(c),children:[e.jsx("span",{children:m+1}),e.jsxs("div",{children:[e.jsx("b",{children:c}),e.jsx("br",{}),e.jsx("small",{children:u})]}),m===0&&!s&&e.jsx("small",{className:"end",children:"Recommended"})]},c)),e.jsx("input",{placeholder:"Something else…",value:r,onChange:c=>a(c.target.value),onKeyDown:c=>c.key==="Enter"&&r&&d(r)})]}),e.jsxs("div",{className:"panel stack",children:[e.jsx("input",{placeholder:"Ask for anything…",value:r,onChange:c=>a(c.target.value)}),e.jsxs("div",{className:"row",children:[e.jsx(f,{size:14}),e.jsx("small",{children:Object.values(n).join(" · ")||"Request approval"}),e.jsx("b",{className:"end",children:"Auto"}),e.jsx("button",{disabled:!r,onClick:()=>d(r),children:"↑"})]})]})]})}x("d",Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})));const w=`.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function j({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([i,n,t,r,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${i} ${n} C${(i+t)/2} ${n},${(i+t)/2} ${r},${t} ${r}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function k(){const[s,i]=p.useState(94),[n,t]=p.useState(38),r=s<85||n>50?3:0;return e.jsxs("div",{className:"demo-decision-loop",children:[e.jsx("style",{children:w}),e.jsxs("div",{className:"row mobile-stack",style:{position:"relative",isolation:"isolate",gap:20},children:[e.jsx(j,{paths:[[26,50,42,25],[50,20,50,80],[60,70,78,r?85:15]]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"Input"}),e.jsxs("div",{className:"tile",children:[e.jsx("b",{children:"Charged twice for my plan"}),e.jsxs("p",{children:["Hi, I see two charges of ",n," dollars on my card. Can you refund one?"]}),e.jsxs("label",{className:"blue",children:["Amount $",e.jsx("input",{type:"number",min:"1",value:n,onChange:a=>t(+a.target.value),style:{width:60}})]}),"Pro · Refunds 0"]})]}),e.jsxs("div",{className:"stack grow",children:[e.jsxs("div",{className:"node stack",children:[e.jsx("b",{children:"⠿　Ticket triage"}),e.jsx("small",{children:"Claude Haiku 5.5 · Typed output"}),e.jsxs("div",{className:"tile",children:["Choice　Refund　",s,"%"]}),e.jsx("input",{"aria-label":"Refund confidence",type:"range",value:s,onChange:a=>i(+a.target.value)}),"Reply ",100-s,"%"]}),e.jsxs("div",{className:"node stack",children:[e.jsx("b",{children:"Rules"}),e.jsxs("div",{className:"tile",children:["IF　score ≥ 0.85　",s>=85?"✓":"×",e.jsxs("p",{children:["AND　amount ≤ 50　",n<=50?"✓":"×"]}),"AND　refunds < 2　✓"]}),e.jsx("b",{className:"ok",children:r?"Ask a person":"Act alone"})]})]}),e.jsx("div",{className:"stack grow",children:["Refund · Stripe","Reply · Help center","Bug report · Linear","Human review · Support"].map((a,l)=>e.jsx("div",{className:"node "+(r===l?"blue":"mute"),children:a},a))})]})]})}x("a",Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})));const y=`.demo-decision-pipeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .ok {
    color: #68d79b;
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .flow {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 44px 7%;
    isolation: isolate;
    position: relative;
  }
  & .flow button {
    padding: 10px;
  }
  @container (max-width:430px) {
    & .flow {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function v({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([i,n,t,r,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${i} ${n} C${(i+t)/2} ${n},${(i+t)/2} ${r},${t} ${r}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function N(s,i,n=1e3){const[t,r]=h.useState(s),[a,l]=h.useState(!0);return h.useEffect(()=>{if(a&&t<i){const d=setTimeout(()=>r(t+1),n);return()=>clearTimeout(d)}},[t,a,i,n]),[t,e.jsx("button",{onClick:()=>{t===i&&r(0),l(t===i||!a)},children:t===i?"Replay":a?"Pause":"Resume"}),r]}function S(){const[s,i]=N(4,6,1800),[n,t]=p.useState(-1),r=[["Intercom","Charged twice for my plan","I see two charges of $38"],["Extract","Amount and plan","$38 · Pro"],["Check","Charged twice?","true · 0.97"],["Infer","In refund policy?","true · 0.92"],["Route","Where to send it?","Refund"],["Refund $38","Result","Refund issued"]];return e.jsxs("div",{className:"demo-decision-pipeline",children:[e.jsx("style",{children:y}),e.jsxs("div",{className:"flow",children:[e.jsx(v,{paths:[[25,22,75,22],[85,35,15,65],[25,77,75,77]]}),r.map(([a,l,o],d)=>e.jsxs("button",{className:"node stack","aria-pressed":n===d,onClick:()=>t(d===n?-1:d),children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:a}),e.jsx("span",{className:"end ok",children:d<s?"✓":d===s?"◌":"·"})]}),e.jsxs("div",{className:"tile",children:[e.jsx("small",{children:l}),e.jsx("p",{children:d<s?o:"—"})]}),e.jsx("small",{children:n===d?"Typed output · "+o:d<s?"0."+(42-d*3)+" ms　 $0.00002":"Waiting"})]},a))]}),e.jsx("div",{className:"center",children:i})]})}x("b",Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})));const $=`.demo-decision-table {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .line {
    display: grid;
    grid-template-columns: 4% 13% 13% 16% 10% 14% 12% 18%;
    width: 100%;
    padding: 9px 5px;
    border-bottom: 1px solid #353539;
    color: #aaa;
  }
  & .line[aria-pressed="true"] {
    background: #263b32;
    border-left: 2px solid #6edc9b;
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function R(){const[s,i]=p.useState(0),n=[["> 500","–","–","–","Review","#refunds","Large refunds"],["≤ 50","–","–","≤ 30","Approve","Refund","Small and recent"],["51–500","Gold","–","≤ 60","Approve","Refund","Loyal customer"],["–","–","Lost","≤ 30","Approve","Refund","Photo required"],["–","–","Changed","> 14","Reject","Reply","Outside window"],["–","–","–","> 60","Reject","Reply","Too late"],["–","–","–","–","Review","Ticket","Anything else"]];return e.jsxs("div",{className:"demo-decision-table",children:[e.jsx("style",{children:$}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Refund approval"})," v3",e.jsx("small",{className:"end",children:"7 rules　First"})]}),e.jsxs("div",{className:"tile row wrap",children:["◉　Noah Bennett ",e.jsx("small",{children:"Gmail · Order #4790"}),e.jsx("span",{className:"end",children:"Amount $820　Silver　Lost　5 days"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{minWidth:460},children:[e.jsx("div",{className:"line",children:["F","Amount","Tier","Reason","Days","Decision","Next step","Note"].map(t=>e.jsx("b",{children:t},t))}),n.map((t,r)=>e.jsxs("button",{className:"line","aria-pressed":r===s,onClick:()=>i(r),children:[r+1,t.map((a,l)=>e.jsx("span",{className:l===4?r>3&&r<6?"bad":a==="Review"?"warn":"ok":"",children:a},l))]},r))]})}),e.jsxs("div",{className:"rule",children:["Rule ",s+1," → ",n[s].slice(4).join(" · ")]})]})]})}x("c",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));const C=`.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .warn {
    color: #ffb455;
  }
  & .blue {
    color: #59adff;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function z({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([i,n,t,r,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${i} ${n} C${(i+t)/2} ${n},${(i+t)/2} ${r},${t} ${r}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function A(){const[s,i]=p.useState(0),[n,t]=p.useState(""),r=["Offer 15% instead","Ask the VP","Accept 25%"],a=[["Only with 2 years · $71.4k","One year · renews at full price"],["Send the call notes","Share usage and margin"],["$63k a year · needs sign-off"]];return e.jsxs("div",{className:"demo-decision-tree",children:[e.jsx("style",{children:C}),e.jsxs("div",{className:"stack",children:[e.jsxs("b",{children:["⚯　Decisions　",e.jsx("small",{children:"2 waiting for you"})]}),e.jsxs("div",{className:"row mobile-stack",style:{gap:22,position:"relative",isolation:"isolate",minHeight:260},children:[e.jsx(z,{paths:[[24,50,44,30],[24,50,44,50],[24,50,44,70],[50,30+s*20,84,50]]}),e.jsxs("div",{className:"node grow",children:[e.jsx("span",{className:"warn",children:"Medium risk"}),e.jsx("p",{children:"Sales agent"}),e.jsx("b",{children:"Acme wants 25% off their $84k renewal or they’ll switch. How should I respond?"}),e.jsx("p",{className:"mute",children:"Renewal in 9 days · 212 seats"})]}),e.jsxs("div",{className:"stack grow",children:[r.map((l,o)=>e.jsxs("button",{className:"node","aria-pressed":s===o,onClick:()=>i(o),children:[o+1,"　",l,!o&&e.jsx("div",{className:"blue",children:"Agent’s pick"})]},l)),e.jsx("input",{placeholder:"4　Other…",onKeyDown:l=>l.key==="Enter"&&t(l.target.value)})]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:["Tie it to a longer contract?","What should I send?","Approval"][s]}),a[s].map(l=>e.jsx("button",{className:"tile",onClick:()=>t(l),children:l},l))]})]}),e.jsx("small",{children:n?"Selected · "+n:"Pick a branch, then a response"})]})]})}x("e",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));const I=`.demo-deep-research-progress {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function P({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([i,n,t,r,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${i} ${n} C${(i+t)/2} ${n},${(i+t)/2} ${r},${t} ${r}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function T(s,i,n=1e3){const[t,r]=h.useState(s),[a,l]=h.useState(!0);return h.useEffect(()=>{if(a&&t<i){const d=setTimeout(()=>r(t+1),n);return()=>clearTimeout(d)}},[t,a,i,n]),[t,e.jsx("button",{onClick:()=>{t===i&&r(0),l(t===i||!a)},children:t===i?"Replay":a?"Pause":"Resume"}),r]}function _(){const[s,i]=T(6,10,2500),[n,t]=p.useState(null),r=n??Math.min(9,s),a=Math.floor(s/2);return e.jsxs("div",{className:"demo-deep-research-progress",children:[e.jsx("style",{children:I}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Research agent"}),e.jsx("small",{children:"Claude Opus 5.5"}),e.jsx("span",{className:"end",children:"1:26"}),i]}),e.jsxs("div",{className:"grid",style:{position:"relative",isolation:"isolate",gap:"8%"},children:[e.jsx(P,{paths:[[40,10+r*9,60,15+Math.floor(r/2)*18]]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Sources"}),["Agentforce pricing","Breeze agents and credits","Notion AI in Business","Agents in Linear","Fin’s price per resolution","Agentic pricing report","API pricing","Claude pricing","Customer support","Credit benchmarks"].map((l,o)=>e.jsxs("button",{"aria-pressed":r===o,onClick:()=>t(r===o?null:o),children:[o<s?"✓":"◌","　",l]},l))]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Report"}),["Pricing models in use","What the big platforms charge","Paying per outcome","Model costs and margins","What to recommend"].map((l,o)=>e.jsxs("button",{className:"node grow","aria-pressed":Math.floor(r/2)===o,onClick:()=>t(o*2),children:[o+1,"　",l,e.jsx("br",{}),e.jsx("small",{children:o<a?"✓ 520 words":o===a?"Writing…":"Waiting for sources"})]},l))]})]}),e.jsxs("div",{className:"rule",children:["Sources ",s,"/10　Citations ",s*2,"　Words ",a*520,a,"/5 sections"]})]})]})}x("f",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));const D=`.demo-delegate-board {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .blue {
    color: #59adff;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function O(){const s=["Write release notes","Fix flaky checkout test","Summarize churn calls","Update pricing page","Clean up CRM duplicates"],i=[12,20,15,10,18],[n,t]=p.useState([-1,-1,-1,-1,-1]),[r,a]=p.useState(0);function l(o,d){t(n.map((c,u)=>o===u?d:c))}return e.jsxs("div",{className:"demo-delegate-board",children:[e.jsx("style",{children:D}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"✦　Delegate"}),e.jsx("small",{children:"Drag a task onto an agent"}),e.jsx("button",{className:"end",onClick:()=>{const o=[8,0,24,0];t(i.map(d=>{const c=o.indexOf(Math.min(...o));return o[c]+=d,c}))},children:"Auto ◉"})]}),e.jsxs("div",{className:"row rule",style:{alignItems:"stretch"},children:[e.jsxs("div",{className:"tile stack",style:{width:"37%"},children:["Unassigned　",n.filter(o=>o<0).length,s.map((o,d)=>n[d]<0&&e.jsxs("button",{className:"node",draggable:!0,onDragStart:c=>c.dataTransfer.setData("text/plain",String(d)),"aria-pressed":r===d,onClick:()=>a(d),children:[o,e.jsx("br",{}),e.jsxs("small",{children:["~",i[d]," min"]})]},o))]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:"Agents"}),["Researcher","Writer","Coder","Ops"].map((o,d)=>{const c=[8,0,24,0][d]+i.reduce((u,m,E)=>u+(n[E]===d?m:0),0);return e.jsxs("div",{className:"grow",onDragOver:u=>u.preventDefault(),onDrop:u=>l(Number(u.dataTransfer.getData("text/plain")),d),children:[e.jsxs("button",{className:"row",style:{width:"100%"},onClick:()=>l(r,d),children:["✦ ",o,e.jsx("small",{className:"end",children:c?c+" min queued":"Free"})]}),e.jsx("small",{children:["Competitor scan","","Refactor auth · Upgrade SDK",""][d]}),s.map((u,m)=>n[m]===d&&e.jsxs("button",{className:"blue",onClick:()=>l(m,-1),children:[u," ×"]},u))]},o)})]})]})]})]})}x("g",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));const M=`.demo-diff-timeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 550px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function W({value:s,color:i="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:i,transition:"width .4s"}})})}function B(){const[s,i]=p.useState(1);return e.jsxs("div",{className:"demo-diff-timeline",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Frontend agent · PR #214"}),e.jsx("b",{className:"end ok",children:"+222"}),e.jsx("b",{className:"bad",children:"−74"})]}),e.jsxs("small",{children:["Editing"," ",["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"][s]]}),e.jsxs("svg",{viewBox:"0 0 500 170",children:[[20,60,100,140].map(n=>e.jsx("path",{d:"M0 "+n+"h500",stroke:"#444",strokeDasharray:"2 4"},n)),["0,140 30,130 50,100 90,98 120,77 190,74 210,65 280,61 310,49 337,49 355,40","0,140 90,140 104,128 160,125 177,120 230,120 245,117 308,117 339,108 355,108"].map((n,t)=>e.jsx("polyline",{points:n,stroke:t?"salmon":"#70db9b",fill:"none",strokeWidth:"2"},n))]}),["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"].map((n,t)=>{let r=[36,74,70,26,16,0][t],a=[10,14,6,40,4,0][t];return e.jsxs("button",{className:"row","aria-pressed":s===t,onClick:()=>i(t),children:[e.jsx("span",{className:"grow clip",children:n}),e.jsx("div",{style:{width:"36%"},children:e.jsx(W,{value:r+a,color:"linear-gradient(90deg,#68be8c "+r*100/(r+a||1)+"%,salmon 0)"})}),e.jsxs("span",{className:"ok",children:["+",r]}),e.jsxs("span",{className:"bad",children:["−",a]})]},n)})]})]})}x("h",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})))})}}));
