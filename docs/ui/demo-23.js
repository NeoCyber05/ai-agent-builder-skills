System.register(["./runtime.js"],(function(v,me){"use strict";var c,e,j,_,A,I,O,E,M,W,$,B,D,L,H,V;return{setters:[m=>{c=m.r,e=m.j,j=m.R,_=m.aK,A=m.aR,I=m.a3,O=m.ah,E=m.D,M=m.aS,W=m.aN,$=m.G,B=m.U,D=m.k,L=m.aa,H=m.P,V=m.a}],execute:(function(){const m=`.demo-response-stream {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 16px/1.45 "Inter Variable",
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
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
`;function K(n,s,r=1e3){const[t,a]=j.useState(n),[i,o]=j.useState(!0);return j.useEffect(()=>{if(i&&t<s){const d=setTimeout(()=>a(t+1),r);return()=>clearTimeout(d)}},[t,i,s,r]),[t,e.jsx("button",{onClick:()=>{t===s&&a(0),o(t===s||!i)},children:t===s?"Replay":i?"Pause":"Resume"}),a]}function U(){const[n,s]=c.useState(""),[r,t]=c.useState(""),[a,i]=c.useState(1),[o,g]=c.useState(""),[d,h]=c.useState(!0),l="Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and monitor checkout completion. Next, enable it for 5% of customers. Compare errors and payment success rates against the old page. Finally, increase traffic in stages while keeping rollback available.".split(" "),[b,u]=K(20,l.length,340);return e.jsxs("div",{className:"demo-response-stream",children:[e.jsx("style",{children:m}),e.jsxs("div",{className:"stack",tabIndex:0,onKeyDown:f=>{f.key==="Escape"&&u.props.children==="Pause"&&u.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"How should we roll out the new billing page?"}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Atlas"}),e.jsx("span",{className:"mute",children:b===l.length?"Done":u.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[l.slice(0,b).join(" "),e.jsx("span",{className:"blue",children:b<l.length?" ▏":""}),o&&e.jsxs("p",{className:"blue",children:["↳ ",o]})]}),e.jsx("div",{className:"row",style:{marginLeft:24},children:e.jsx("button",{className:"tile",onClick:u.props.onClick,children:u.props.children==="Pause"?"□ Stop　Esc":u.props.children})})]})]})}v("r",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));const Q=`.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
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
`;function G({labels:n,value:s,onChange:r}){return e.jsx("div",{className:"tabs",children:n.map((t,a)=>e.jsx("button",{"aria-pressed":a===s,onClick:()=>r(a),children:t},t))})}function X(){const n=["Redline §7.2 Limitation of liability","Pay INV-2207 from Acme","Split customers.name into fields","Rotate the Stripe API keys","Refund order #4821 for Maya","Tag 14 tickets as Billing","Bump stripe-js to 4.2.1","Post release notes"],[s,r]=c.useState(n.map((p,x)=>x)),[t,a]=c.useState(0),[i,o]=c.useState(!1),[g,d]=c.useState(["Each party’s total liability is limited to fees paid in the 24 months before the claim.","Invoice for $240 due Friday.","Backfill first and last name fields.","Prepare replacement keys and verify integration.","Return $38 to the original card.","Apply the billing label to selected conversations.","Update package and run checkout tests.","Share the draft with the product team."]),h=s.filter(p=>t===0||t===1&&p===0||t===2&&[1,3,4].includes(p)),l=h[0],[b,u]=c.useState("");function f(p){l!==void 0&&(o(!1),u(p+" · "+n[l]),r([...s.filter(x=>x!==l),...p==="Skipped"?[l]:[]]))}return e.jsxs("div",{className:"demo-review-center",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:p=>{if(i)return;const x=p.key.toLowerCase();x==="e"?o(!0):["a","r","s"].includes(x)&&f({a:"Approved",r:"Rejected",s:"Skipped"}[x])},children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"◉ Review center"}),e.jsxs("small",{children:[8-s.length," of 8 reviewed · oldest 14m"]})]}),e.jsxs("div",{className:"rule grid mobile-stack",style:{gridTemplateColumns:"minmax(0,36%) minmax(0,1fr)"},children:[e.jsxs("div",{className:"stack",children:[e.jsx(G,{labels:["All","High risk","Unsure"],value:t,onChange:a}),h.map(p=>e.jsxs("button",{className:"clip","aria-pressed":p===l,onClick:()=>{o(!1),r([p,...s.filter(x=>x!==p)])},children:["✦　",n[p]]},p))]}),l!==void 0?e.jsxs("div",{className:"stack tile",children:[e.jsxs("b",{children:[["Legal","Finance","Data","Ops","Support","Triage","Coder","Writer"][l]," ","agent"]}),e.jsx("p",{children:n[l]}),e.jsx("small",{children:l===0?"Why · Northwind requested unlimited liability. The playbook caps it at twelve months.":"Review this proposed action before continuing."}),i?e.jsx("textarea",{autoFocus:!0,rows:4,value:g[l],onChange:p=>d(g.map((x,w)=>l===w?p.target.value:x))}):e.jsx("p",{children:g[l]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("button",{className:"strong",onClick:()=>f("Approved"),children:"Approve"}),e.jsx("button",{onClick:()=>o(!i),children:i?"Save":"Edit"}),e.jsx("button",{onClick:()=>f("Rejected"),children:"Reject"}),e.jsx("button",{onClick:()=>f("Skipped"),children:"Skip"})]})]}):e.jsx("small",{children:"Queue clear"})]}),e.jsx("small",{children:b})]})]})}v("a",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const Y=`.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
`;function J({value:n,color:s="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,n)+"%",height:"100%",background:s,transition:"width .4s"}})})}function Z(n,s,r=1e3){const[t,a]=j.useState(n),[i,o]=j.useState(!0);return j.useEffect(()=>{if(i&&t<s){const d=setTimeout(()=>a(t+1),r);return()=>clearTimeout(d)}},[t,i,s,r]),[t,e.jsx("button",{onClick:()=>{t===s&&a(0),o(t===s||!i)},children:t===s?"Replay":i?"Pause":"Resume"}),a]}function ee(){const[n,s,r]=Z(23,33),[t,a]=c.useState(1);return e.jsxs("div",{className:"demo-rewind-branches",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"↶　Migrate billing to Stripe v2"}),e.jsxs("small",{children:["Attempt ",t+1]}),e.jsxs("span",{className:"end",children:["0:",n," / 0:33"]}),s]}),e.jsxs("div",{className:"chart stack rule",style:{minHeight:165},children:[e.jsx("small",{children:"0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30"}),e.jsx("b",{children:"⠿ Attempt 1"}),e.jsxs("div",{className:"row wrap",children:[["Read schema","Write migration","Run migration","Drop old table"].map((i,o)=>e.jsx("button",{className:o<2?"blue tile":"mute tile",onClick:()=>{a(t+1),r(5+o*6)},children:i},i)),e.jsx("small",{className:"bad",children:"× 12 tests fail"})]}),e.jsxs("div",{style:{marginLeft:"37%",color:"#c78bff"},children:["╰── Attempt ",t+1,e.jsx("div",{className:"tile",children:n<20?"Add backfill":n<33?"Run migration":"✓ Tests passed"})]}),e.jsx("div",{style:{position:"absolute",left:n/40*100+"%",height:"100%",borderLeft:"1px solid #438ad1",pointerEvents:"none"}})]}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"Context　200k window"}),[49,46,t>1?38:0].map((i,o)=>e.jsxs("div",{className:"row",children:["⠿ Attempt ",o+1,e.jsx("div",{className:"grow",children:e.jsx(J,{value:i/2,color:o?"#8766a5":"#428fcd"})}),i,"k"]},o))]})]})]})}v("b",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));const te=`.demo-root-cause-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .bad {
    color: #ff8478;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .node {
    overflow-wrap: anywhere;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{background:#202126}
@container(max-width:435px){& .node{padding:6px!important;font-size:11px}}

}
`;function re({links:n,vertical:s=!1}){const r=j.useRef(null),[t,a]=c.useState([]);return j.useLayoutEffect(()=>{const i=r.current.parentElement,o=Array.from(i.querySelectorAll("[data-port]"));function g(){const h=r.current.getBoundingClientRect();if(!h.width||!h.height)return;const l=r.current.clientWidth/h.width,b=r.current.clientHeight/h.height,u=new Map(o.map(p=>{const x=p.getBoundingClientRect();return[p.dataset.port,{left:(x.left-h.left)*l,right:(x.right-h.left)*l,top:(x.top-h.top)*b,bottom:(x.bottom-h.top)*b}]})),f=[];for(const[p,x,w="#449fea",P=""]of n){const y=u.get(String(p)),k=u.get(String(x));if(!y||!k)continue;const N=s||k.top>=y.bottom&&k.left<y.right,R=N?(y.left+y.right)/2:y.right,S=N?y.bottom:(y.top+y.bottom)/2,z=N?(k.left+k.right)/2:k.left,C=N?k.top:(k.top+k.bottom)/2,T=(R+z)/2,q=(S+C)/2,fe=N?"M"+R+" "+S+" V"+q+" H"+z+" V"+C:"M"+R+" "+S+" C"+T+" "+S+" "+T+" "+C+" "+z+" "+C;f.push({x:R,y:S,X:z,Y:C,d:fe,color:w,caption:P,mx:T,my:q})}a(f)}g();const d=new ResizeObserver(g);return d.observe(i),o.forEach(h=>d.observe(h)),()=>d.disconnect()},[n,s]),e.jsx("svg",{ref:r,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:t.map(({x:i,y:o,X:g,Y:d,d:h,color:l,caption:b,mx:u,my:f},p)=>e.jsxs("g",{stroke:l,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:h,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:i,cy:o,r:"2.5"}),e.jsx("circle",{cx:g,cy:d,r:"2.5"}),b&&e.jsx("text",{x:u,y:f+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:l,children:b})]},p))})}function ne(){const[n,s]=c.useState(0),r=["Coupon ignored","Stripe errors","Stale fixtures","Sent as amount","Cart drops it"],t=["Inspect how the discount is calculated.","No errors in the payment log.","Prices match the latest fixtures.","Coupon percentage was passed as a fixed amount.","Cart total includes the discount."];return e.jsxs("div",{className:"demo-root-cause-tree",children:[e.jsx("style",{children:te}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯　Root cause"}),e.jsxs("small",{className:"end",children:[n===3?"Cause confirmed":"Investigating","　5 hypotheses · 2 ruled out"]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:"40px 4%",isolation:"isolate",position:"relative"},children:[e.jsx(re,{vertical:!0,links:[[5,0],[5,1,"#516379"],[5,2,"#516379"],[0,3],[0,4,"#516379"]]}),e.jsxs("div",{className:"node stack","data-port":5,style:{gridColumn:2},children:[e.jsx("b",{children:"Checkout tests failing"}),e.jsx("small",{children:"checkout.test.ts"}),e.jsx("span",{className:"bad",children:"Failed 4 of 12"})]}),r.map((a,i)=>e.jsxs("button",{className:"node stack","data-port":i,style:{gridColumn:i%3+1,padding:9},"aria-pressed":n===i,onClick:()=>s(i),children:[a,e.jsx("small",{children:["coupon.ts","stripe.log","prices.json","coupon.ts","total.ts"][i]}),e.jsx("span",{className:i===3?"bad":"mute",children:i===3?"● Root cause":i===0||i===4?"Checking":"× Ruled out"})]},a))]}),e.jsx("div",{className:"tile",children:t[n]})]})]})}v("c",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));const se=`.demo-run-controls {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 525px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
`;function ie({labels:n,value:s,onChange:r}){return e.jsx("div",{className:"tabs",children:n.map((t,a)=>e.jsx("button",{"aria-pressed":a===s,onClick:()=>r(a),children:t},t))})}function ae(n,s,r=1e3){const[t,a]=j.useState(n),[i,o]=j.useState(!0);return j.useEffect(()=>{if(i&&t<s){const d=setTimeout(()=>a(t+1),r);return()=>clearTimeout(d)}},[t,i,s,r]),[t,e.jsx("button",{onClick:()=>{t===s&&a(0),o(t===s||!i)},children:t===s?"Replay":i?"Pause":"Resume"}),a]}function oe(){const[n,s]=c.useState(""),[r,t]=c.useState("Add a short FAQ at the end"),[a,i]=c.useState(1),[o,g]=c.useState(""),[d,h]=c.useState(!0),l="Subject — Meet the new dashboard. Hi team, starting Monday every run, its cost and anything waiting on your review live on one page. Open it from the sidebar, pin the views you use most and tell us what is missing in #feedback. Thanks for testing the beta with us.".split(" "),[b,u]=ae(33,l.length,340);return e.jsxs("div",{className:"demo-run-controls",children:[e.jsx("style",{children:se}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:f=>{f.key==="Escape"&&u.props.children==="Pause"&&u.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"Draft the launch email for the new dashboard – friendly, under 120 words, no jargon."}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Launch writer"}),e.jsx("span",{className:"mute",children:b===l.length?"Done":u.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[l.slice(0,b).join(" "),e.jsx("span",{className:"blue",children:b<l.length?" ▏":""}),o&&e.jsxs("p",{className:"blue",children:["↳ ",o]})]}),e.jsxs("div",{className:"tile stack",children:[r&&e.jsxs("div",{className:"row",children:[r,e.jsx("button",{className:"end",onClick:()=>t(""),children:"Next ×"})]}),e.jsx("input",{placeholder:"Steer the agent, or queue what’s next…",value:n,onChange:f=>s(f.target.value),onKeyDown:f=>{f.key==="Enter"&&n&&(g(n),s(""))}}),e.jsxs("div",{className:"row wrap",children:[e.jsx(ie,{labels:["Chat","Act"],value:a,onChange:i}),e.jsx("button",{onClick:()=>h(!d),children:d?"Ask first":"Auto"}),n&&e.jsx("button",{onClick:()=>{t(n),s("")},children:"Queue"}),e.jsxs("small",{className:"end",children:[Math.round(b*100/l.length),"%"]}),e.jsx("button",{className:"tile",onClick:u.props.onClick,children:u.props.children==="Pause"?"□ Stop　Esc":u.props.children})]})]})]})]})}v("d",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));const le=`.demo-run-transit {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
`;function de({value:n,color:s="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,n)+"%",height:"100%",background:s,transition:"width .4s"}})})}function ce(n,s,r=1e3){const[t,a]=j.useState(n),[i,o]=j.useState(!0);return j.useEffect(()=>{if(i&&t<s){const d=setTimeout(()=>a(t+1),r);return()=>clearTimeout(d)}},[t,i,s,r]),[t,e.jsx("button",{onClick:()=>{t===s&&a(0),o(t===s||!i)},children:t===s?"Replay":i?"Pause":"Resume"}),a]}function pe(){const[n,s]=c.useState(!1),[r,t]=ce(380,700,1e3),a=700-r;return e.jsxs("div",{className:"demo-run-transit",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(_,{size:16,color:"#44bfff"}),e.jsx("b",{children:"Customer migration"}),e.jsx("button",{className:"node end","aria-expanded":n,onClick:()=>s(!n),children:n?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Postgres"}),e.jsx("br",{}),e.jsx("small",{children:"prod-eu-1"})]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("small",{children:["ETA · ",Math.floor(a/60),"m ",a%60,"s"]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("div",{children:[e.jsx("b",{children:"Supabase"}),e.jsx("br",{}),e.jsx("small",{children:"eu-central-1"})]})]}),e.jsxs("div",{style:{position:"relative",marginTop:10},children:[e.jsx(de,{value:r/7,height:22,color:"linear-gradient(110deg,#169bcf,#8fcfff,#3497ff)"}),e.jsx("span",{style:{position:"absolute",left:"max(0%,calc("+r/7+"% - 18px))",top:1},children:"⠿"})]}),n&&e.jsxs("div",{className:"rule",children:[r*100," / 70,000 customers　",t]})]})]})]})}v("e",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));const ue=`.demo-run-window {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
`;function xe(){const[n,s]=c.useState(!1),[r,t]=c.useState(30),[a,i]=c.useState(60),o=62;function g(d){let h=510+d;return String(Math.floor(h/60)).padStart(2,"0")+":"+String(h%60).padStart(2,"0")}return e.jsxs("div",{className:"demo-run-window",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(A,{size:16,color:"#ff6456"}),e.jsx("b",{children:"Nightly reindex"}),e.jsx("button",{className:"node end","aria-expanded":n,onClick:()=>s(!n),children:n?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[e.jsx("small",{children:"08:30"}),e.jsx("b",{children:g(r)}),e.jsx("b",{children:g(r+a)}),e.jsx("small",{children:"11:30"})]}),e.jsxs("div",{className:"chart",style:{height:38,backgroundColor:"#262628"},children:[e.jsx("div",{style:{position:"absolute",left:r/1.8+"%",width:a/1.8+"%",background:"linear-gradient(110deg,#fd6db5,#8a3539)",borderRadius:7,lineHeight:"38px",overflow:"hidden",whiteSpace:"nowrap",textAlign:"center"},children:"⠿ Indexer　▏"}),e.jsx("input",{"aria-label":"Window start",type:"range",min:0,max:180-a,value:r,onChange:d=>t(+d.target.value),style:{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"grab"}}),e.jsx("div",{style:{position:"absolute",left:o/1.8+"%",height:"100%",borderLeft:"2px solid white",pointerEvents:"none"}})]}),e.jsxs("div",{className:"row",children:["Reindex search · ",a,"m"," ",e.jsx("span",{className:"end",style:{color:"#fb62b3"},children:o<r?"Scheduled":o>=r+a?"Finished":"Running · "+(r+a-o)+"m left"})]}),n&&e.jsx("div",{className:"rule",children:e.jsxs("label",{children:["Duration",e.jsx("input",{type:"range",min:"15",max:180-r,step:1,value:a,onChange:d=>i(+d.target.value)})]})})]})]})]})}v("f",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));const F=[[E,"Index workspace","Writing embeddings",72,"#76baff"],[M,"Refund review","Approve a $240 refund",null,"#ffc066"],[W,"Weekly report","Checking numbers",46,"#56dbbb"],[$,"Dependency upgrade","Running 212 tests",31,"#bc9cff"],[B,"Lead enrichment","Finding titles",88,"#ef92ac"]];function he(){const[n,s]=c.useState(!0),[r,t]=c.useState([3]),[a,i]=c.useState("pending"),[o,g]=c.useState(!1),d=a==="approved";return e.jsxs("section",{className:"run-monitor",children:[e.jsx("style",{children:ge}),e.jsxs("button",{className:"run-summary",type:"button","aria-expanded":n,onClick:()=>s(!n),children:[e.jsx(I,{size:17,color:"#66dfb7"}),4-r.length," running",!d&&e.jsx("span",{children:"1 needs you"}),e.jsx(O,{size:16,style:{transform:n?"rotate(180deg)":""}})]}),n&&e.jsxs("div",{className:"run-list",children:[e.jsxs("header",{children:["Background tasks ",e.jsx("span",{children:F.length})]}),F.map(([h,l,b,u,f],p)=>{const x=u===null,w=r.includes(p);return e.jsxs("div",{className:"run-job",style:{"--accent":f},children:[e.jsx("div",{className:"job-icon",children:e.jsx(h,{size:18})}),e.jsxs("div",{className:"job-copy",children:[e.jsx("b",{children:l}),e.jsx("small",{children:x&&d?"Refund approved":w?"Paused · "+u+"%":b}),o&&!x&&e.jsxs("small",{children:[u,"% complete"]})]}),x?d?e.jsx(D,{size:17,color:"#66dfb7"}):e.jsxs("button",{type:"button",className:"review",onClick:()=>i(a==="review"?"pending":"review"),children:[e.jsx(L,{size:14})," ",a==="review"?"Close":"Review"]}):e.jsx("button",{type:"button","aria-label":(w?"Resume ":"Pause ")+l,title:w?"Resume":"Pause",onClick:()=>t(w?r.filter(P=>P!==p):[...r,p]),children:w?e.jsx(H,{size:15}):e.jsx(V,{size:15})}),x&&a==="review"&&e.jsxs("div",{className:"run-refund",children:["Order #4021 · duplicate charge"," ",e.jsx("button",{type:"button",onClick:()=>i("approved"),children:"Approve $240"})]}),!x&&e.jsx("div",{className:"run-progress",children:e.jsx("div",{style:{width:u+"%",background:w?"#777e89":f}})})]},l)}),e.jsx("button",{type:"button",className:"run-all","aria-expanded":o,onClick:()=>g(!o),children:o?"Hide progress":"Show progress"})]})]})}const ge=`
.run-monitor{width:min(440px,100%);font:500 13px/1.4 system-ui,sans-serif;letter-spacing:-.012em;color:light-dark(#19202a,#f1f3f8);--surface:light-dark(white,#1b1e25);--stroke:#838ea52f;--dim:light-dark(#596276,#aab2c0);text-align:left;container-type:inline-size}
.run-monitor button,.run-monitor header,.run-monitor .job-icon{display:flex;align-items:center;justify-content:center;gap:7px}
.run-monitor button{border:1px solid var(--stroke);background:#949db40c;color:inherit;font:inherit;border-radius:8px;padding:7px;cursor:pointer;transition:background .15s}
.run-monitor button:hover{background:#9aa7bb26}
.run-monitor .run-summary{background:var(--surface);border-radius:24px;margin:0 0 10px auto;padding:8px 14px}
.run-summary span,.run-monitor button.review{color:light-dark(#8f5100,#ffbe63);border:none;border-radius:6px;background:#ed9b241a;font-size:12px;padding:4px 7px}
.run-list{background:var(--surface);border:1px solid var(--stroke);border-radius:16px;padding:0 17px;box-shadow:0 12px 28px #0001}
.run-monitor header{justify-content:start;padding:15px 0;font-weight:650;font-size:14px}
.run-monitor header span{font-size:12px;padding:2px 6px;border-radius:5px;background:var(--stroke)}
.run-job{display:grid;grid-template-columns:34px 1fr auto;gap:6px 12px;align-items:center;padding:13px 0;border-top:1px solid var(--stroke)}
.run-job .job-icon{color:var(--accent);background:color-mix(in srgb,currentColor 12%,transparent);border-radius:10px;height:34px}
.run-job b{font-weight:620}
.run-job small{display:block;font-size:12px;color:var(--dim);margin-top:2px}
.run-job .run-progress{grid-column:2;border-radius:5px;height:3px;background:var(--stroke)}
.run-job .run-progress div{height:100%;border-radius:inherit}
.run-job .run-refund{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ed9b2412;padding:8px;border-radius:8px;font-size:12px}
.run-monitor button.run-all{width:100%;border:none;border-top:1px solid var(--stroke);color:var(--dim);border-radius:0;padding:13px;background:transparent}
.run-monitor button.run-all:hover{color:inherit}
@container(max-width:340px){.run-monitor .run-list{padding:0 10px}.run-job{gap:7px}.run-job small{font-size:11px}.run-monitor .review svg{display:none}}
`;v("g",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})))})}}));
