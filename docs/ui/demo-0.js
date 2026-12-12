System.register(["./runtime.js","./_logos.js"],(function(M,xt){"use strict";var n,e,ae,$,J,Y,ie,ne,re,D,se,oe,Q,Z,ee,le,ce,de,ue,ge,pe,fe,he,be,me,xe,ve,E;return{setters:[b=>{n=b.r,e=b.j,ae=b.p,$=b.k,J=b.a3,Y=b.d,ie=b.a4,ne=b.a5,re=b.a6,D=b.X,se=b.l,oe=b.a7,Q=b.a8,Z=b.D,ee=b.A,le=b.s,ce=b.a9,de=b.aa,ue=b.ab,ge=b.ac,pe=b.ad,fe=b.ae,he=b.b,be=b.af,me=b.ag,xe=b.ah,ve=b.ai},b=>{E=b.l}],execute:(function(){const b=[{app:"Datadog",logo:"datadog",title:"Checkout p95 latency",detail:"420 ms → 2.8 s at 14:05"},{app:"Sentry",logo:"sentry-icon",title:"TimeoutError in payments-api",detail:"1,284 events since 14:06"},{app:"GitHub",logo:"github-icon",title:"#4821 Retry card authorization",detail:"Merged 14:02 by Sam Ly"},{app:"Slack",logo:"slack-icon",title:"#inc-checkout",detail:"Rollback confirmed at 14:53"}],ke=["Checkout p95 rose from 420 ms to 2.8 s at 14:05 on Tuesday, three minutes after PR #4821 shipped",0,2,". The new retry wraps card authorization without a timeout, so a slow call to the payment provider now waits three times before it fails",1,"."],ye=[["Cause","Retry with no timeout in authorizeCard",2],["Impact","6.2% of checkouts timed out for 48 minutes",0],["Fix","Rolled back at 14:53. Mira is adding a 2 s timeout",3]],Me=["Which customers were affected?","Draft the incident summary"];function Te({name:t}){const a=E.icons[t],i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(a.width||E.width)+" "+(a.height||E.height)+'">'+a.body+"</svg>";return e.jsx("img",{alt:"",src:"data:image/svg+xml,"+encodeURIComponent(i)})}function Re(){const[t,a]=n.useState(null),[i,c]=n.useState(!1),[r,u]=n.useState(null),_=ke.filter(s=>typeof s=="string").join("")+`
`+ye.map(([s,o])=>"- "+s+": "+o).join(`
`),h=(s,o)=>e.jsx("button",{className:"cite"+(t===s?" on":""),"aria-label":"Source "+(s+1)+": "+b[s].title,onMouseEnter:()=>a(s),onFocus:()=>a(s),onClick:()=>a(t===s?null:s),children:s+1},o);return e.jsxs("div",{className:"local-ai-answer",children:[e.jsx("style",{children:Ae}),e.jsxs("article",{className:"surface",children:[e.jsx("h3",{children:"Why did checkout get slow on Tuesday?"}),e.jsx("ol",{className:"sources","aria-label":"Sources",children:b.map((s,o)=>e.jsx("li",{children:e.jsxs("button",{className:"ref"+(t===o?" on":""),"aria-pressed":t===o,onClick:()=>a(t===o?null:o),children:[e.jsxs("span",{className:"app",children:[e.jsx("span",{className:"mark",children:e.jsx(Te,{name:s.logo})}),s.app,e.jsx("span",{className:"num",children:o+1})]}),e.jsx("span",{className:"title",children:t===o?s.detail:s.title})]})},s.app))}),e.jsxs("p",{className:"label",children:[e.jsx(ae,{size:14})," Answer"]}),e.jsx("p",{className:"body",children:ke.map((s,o)=>typeof s=="string"?s:h(s,o))}),e.jsx("ul",{className:"points",children:ye.map(([s,o,p])=>e.jsxs("li",{children:[e.jsx("b",{children:s}),e.jsxs("span",{children:[o," ",h(p,s)]})]},s))}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{title:i?"Copied":"Copy answer",onClick:async()=>{await navigator.clipboard?.writeText(_),c(!0),setTimeout(()=>c(!1),1500)},children:i?e.jsx($,{size:16}):e.jsx(J,{size:16})}),e.jsx("button",{title:"Regenerate",children:e.jsx(Y,{size:16})}),e.jsx("button",{title:"Good answer","aria-pressed":r==="up",onClick:()=>u(r==="up"?null:"up"),children:e.jsx(ie,{size:16})}),e.jsx("button",{title:"Bad answer","aria-pressed":r==="down",onClick:()=>u(r==="down"?null:"down"),children:e.jsx(ne,{size:16})})]}),e.jsx("div",{className:"follow",children:Me.map(s=>e.jsxs("button",{children:[e.jsx(re,{size:14}),s]},s))})]})]})}const Ae=`.local-ai-answer {
  width: 100%;
  max-width: 600px;
  margin: auto;
  font:
    400 14px/1.55 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.01em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #303035);
  --gray: light-dark(#6b6b73, #9d9da5);
  --blue: light-dark(#0b6bcb, #6cb6ff);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 16px;
    padding: 20px;
    display: grid;
    gap: 14px;
  }
  h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  p,
  ul,
  ol {
    margin: 0;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
    cursor: pointer;
    text-align: inherit;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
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
  .sources {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
    gap: 8px;
  }
  .ref {
    width: 100%;
    height: 100%;
    display: grid;
    gap: 6px;
    align-content: start;
    padding: 10px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .ref:active {
    transform: scale(0.985);
  }
  .ref.on {
    border-color: #6cb6ff80;
    background: #6cb6ff14;
  }
  .app {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: var(--gray);
  }
  .mark {
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: #fff;
    flex-shrink: 0;
  }
  .mark img {
    width: 13px;
    height: 13px;
  }
  .num {
    margin-left: auto;
    font-size: 11px;
  }
  .title {
    font-size: 13px;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 500;
    color: var(--blue);
  }
  .body {
    color: light-dark(#3f3f46, #dcdce0);
  }
  .cite {
    display: inline-grid;
    place-items: center;
    min-width: 18px;
    height: 18px;
    margin: 0 1px 0 3px;
    padding: 0 4px;
    border-radius: 5px;
    background: light-dark(#ececef, #2b2b30);
    color: var(--gray);
    font-size: 11px;
    font-weight: 600;
    vertical-align: 1px;
  }
  .cite.on {
    background: var(--blue);
    color: #0b1520;
  }
  .points {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .points li {
    display: grid;
    grid-template-columns: 58px 1fr;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .points b {
    font-weight: 500;
    color: var(--gray);
  }
  .actions {
    display: flex;
    gap: 2px;
    color: var(--gray);
  }
  .actions button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
  }
  .actions [aria-pressed='true'] {
    color: var(--blue);
  }
  .follow {
    display: grid;
    gap: 4px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  .follow button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border-radius: 8px;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .follow svg {
    color: var(--gray);
  }
  @media (hover: hover) and (pointer: fine) {
    .ref:hover {
      border-color: light-dark(#c9c9cf, #45454c);
    }
    .actions button:hover,
    .follow button:hover {
      background: light-dark(#0000000a, #ffffff0d);
      color: light-dark(#18181b, #ececef);
    }
  }
}`;M("a",Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"})));const X={Gmail:"google-gmail-2020",Slack:"slack-icon",ClickUp:"clickup-icon"};function we({name:t}){const a=E.icons[X[t]],i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(a.width||E.width)+" "+(a.height||E.height)+'">'+a.body+"</svg>";return e.jsx("img",{alt:t,width:"16",height:"16",src:"data:image/svg+xml,"+encodeURIComponent(i)})}function Ie({onSend:t}){const[a,i]=n.useState(""),[c,r]=n.useState("Auto"),[u,_]=n.useState(!1),[h,s]=n.useState(""),[o,p]=n.useState(""),[k,y]=n.useState([]),[m,d]=n.useState(""),[v,x]=n.useState([]),j=n.useRef(),w=n.useRef();function N(l){l.preventDefault(),a.trim()&&(t?.({message:a,model:c,approval:u,files:k,folder:m,connected:v}),p(t?"Sent":(u?"Approval requested":"Local preview")+" · "+a),i(""),y([]),s(""))}function R(l,F,A,L){return h===l&&e.jsxs("div",{className:"ac-menu",children:[F.map(S=>e.jsxs("button",{type:"button",onClick:()=>L(S),children:[X[S]&&e.jsx(we,{name:S}),S,A.includes(S)&&e.jsx($,{size:14})]},S)),e.jsxs("button",{type:"button",onClick:()=>s(""),children:[e.jsx(D,{size:14})," Close"]})]})}const T=l=>s(h===l?"":l);return e.jsxs("form",{className:"ac-box",onSubmit:N,onKeyDown:l=>{l.key==="Escape"&&s("")},onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||s("")},children:[e.jsx("style",{children:`
 .ac-box{width:100%;max-width:640px;background:light-dark(#f6f6f7,#161618);color:light-dark(#626268,#99999c);border:1px solid light-dark(#dedee0,#39393c);box-shadow:0 2px 3px #0002;border-radius:20px;container-type:inline-size;font:500 15px/1.4 'Inter Variable',sans-serif}
 .ac-box button{display:inline-flex;align-items:center;gap:7px;background:none;color:inherit;font:inherit;cursor:pointer;border:none;border-radius:9px;padding:6px;white-space:nowrap}
 .ac-box button:is(:hover,[aria-pressed=true]){background:#8882;color:light-dark(#151518,#fafafa)}
 .ac-write{padding:15px 11px 10px;background:light-dark(white,#1d1d1f);border-radius:19px;box-shadow:0 1px 1px #0002}
 .ac-write textarea{box-sizing:border-box;display:block;background:none;color:light-dark(#19191b,#eee);font:inherit;resize:none;outline:none;border:0;width:100%;height:61px;padding:2px 5px}
 .ac-box:focus-within{border-color:#888}
 .ac-row,.ac-bottom{display:flex;align-items:center;gap:5px}
 .ac-bottom{font-size:14px;padding:4px 10px;justify-content:space-between}
 .ac-box .ac-send,.ac-box .ac-model{color:light-dark(#222,#eee)}
 .ac-box .ac-send{background:light-dark(#222,#fafafa);color:light-dark(#fff,#222)}
 .ac-box .ac-send:disabled{background:#8883;color:#888;cursor:default}
 .ac-box .ac-note{max-width:100%;display:flex;white-space:normal;word-break:break-word;text-align:left;font-size:13px}
 .ac-place{position:relative;display:flex}
 .ac-menu{min-width:135px;display:grid;position:absolute;bottom:100%;right:0;padding:6px;background:light-dark(#fff,#242426);border:1px solid #8884;box-shadow:0 6px 20px #0003;border-radius:13px;z-index:4;font-size:14px}
 @container(max-width:460px){.ac-box .ac-long{display:none}.ac-box .ac-row{gap:0}.ac-box .ac-bottom{padding:4px}.ac-box .ac-model{gap:2px;font-size:13px}}
 `}),e.jsx("input",{hidden:!0,type:"file",multiple:!0,ref:j,onChange:l=>{y(Array.from(l.target.files)),l.target.value=""}}),e.jsx("input",{hidden:!0,type:"file",webkitdirectory:"",ref:w,onChange:l=>{d(l.target.files[0]?.webkitRelativePath.split("/")[0]||""),l.target.value=""}}),e.jsxs("div",{className:"ac-write",children:[o&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>p(""),children:[o,e.jsx(D,{size:14})]}),k.length>0&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>y([]),children:[k.map(l=>l.name).join(", "),e.jsx(D,{size:14})]}),e.jsx("textarea",{placeholder:"Start by typing...","aria-label":"Message",value:a,onChange:l=>i(l.target.value),onKeyDown:l=>{l.key==="Enter"&&!l.shiftKey&&!l.nativeEvent.isComposing&&N(l)}}),e.jsxs("div",{className:"ac-row",children:[e.jsx("button",{type:"button",title:"Attach files",onClick:()=>j.current.click(),children:e.jsx(se,{size:19})}),e.jsxs("button",{type:"button",title:"Request approval","aria-pressed":u,onClick:()=>_(!u),children:[e.jsx(oe,{size:18}),e.jsx("span",{className:"ac-long",children:"Request approval"})]}),e.jsxs("div",{className:"ac-place",style:{marginLeft:"auto"},children:[e.jsxs("button",{className:"ac-model",type:"button",onClick:()=>T("models"),children:[c,e.jsx(Q,{size:15})]}),R("models",["Auto","Fast","Reasoning"],[c],l=>{r(l),s("")})]}),e.jsx("button",{type:"button",title:"Voice input",onClick:()=>p("Voice input needs a speech provider in your app."),children:e.jsx(Z,{size:19})}),e.jsx("button",{className:"ac-send",disabled:!a.trim(),title:"Send",children:e.jsx(ee,{size:19})})]})]}),e.jsxs("div",{className:"ac-bottom",children:[e.jsxs("button",{type:"button",title:m||"Work in a folder",onClick:()=>m?d(""):w.current.click(),children:[e.jsx(le,{size:18,fill:"#31bdff",color:"#31bdff"}),e.jsx("span",{className:"ac-long",children:m?m.slice(0,16)+" ×":"Work in a folder"})]}),e.jsxs("div",{className:"ac-place",children:[e.jsxs("button",{type:"button",title:"Connect apps",onClick:()=>T("apps"),children:[e.jsx("span",{className:"ac-long",children:v.length?v.length+" selected":"Connect apps"}),Object.keys(X).map(l=>e.jsx(we,{name:l},l))]}),R("apps",Object.keys(X),v,l=>x(v.includes(l)?v.filter(F=>F!==l):[...v,l]))]})]})]})}M("c",Object.freeze(Object.defineProperty({__proto__:null,default:Ie},Symbol.toStringTag,{value:"Module"})));const $e=["Window","Aisle","No preference"],De={date:"",seat:"No preference",budget:""};function Ee(t){const a={};return t.date?t.date<"2027-01-10"&&(a.date="The trip starts on 10 Jan 2027 or later."):a.date="Pick a departure date.",t.budget!==""&&!(Number(t.budget)>=1)&&(a.budget="Enter an amount of at least $1, or leave it empty."),a}const Fe=t=>new Date(t+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function Le(){const[t,a]=n.useState(De),[i,c]=n.useState({}),[r,u]=n.useState(null),_={date:n.useRef(null),budget:n.useRef(null)},h=(o,p)=>{a({...t,[o]:p}),i[o]&&c({...i,[o]:void 0})};function s(o){o.preventDefault();const p=Ee(t);c(p);const k=Object.keys(p)[0];if(k)return _[k].current?.focus();const y={date:t.date,seat:t.seat};t.budget&&(y.budget=Number(t.budget)),u({action:"accept",content:y})}return r?e.jsxs("div",{className:"local-input-request",children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"surface enter",role:"status",children:[e.jsxs("div",{className:"line",children:[e.jsx("span",{className:"mark "+r.action,children:r.action==="accept"?"✓":"–"}),e.jsx("b",{className:"fill",children:r.action==="accept"?"Sent to Travel agent":r.action==="decline"?"You declined. The agent continues without these details.":"Dismissed. The agent will ask again when it needs them."}),e.jsxs("button",{type:"button",className:"ghost",onClick:()=>u(null),children:[e.jsx(ce,{size:"0.95em"})," Edit"]})]}),r.content&&e.jsxs("div",{className:"chips",children:[e.jsx("span",{children:Fe(r.content.date)}),e.jsx("span",{children:r.content.seat}),r.content.budget&&e.jsxs("span",{children:["Up to $",r.content.budget]})]}),e.jsx("code",{className:"wire",children:JSON.stringify(r)})]})]}):e.jsxs("div",{className:"local-input-request",children:[e.jsx("style",{children:je}),e.jsxs("form",{className:"surface enter",noValidate:!0,onSubmit:s,"aria-labelledby":"input-request-title","aria-describedby":"input-request-why",children:[e.jsxs("header",{className:"line top",children:[e.jsx("span",{className:"avatar",children:e.jsx(de,{size:"1.05em"})}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{id:"input-request-title",children:"Travel agent needs 3 details"}),e.jsx("p",{id:"input-request-why",className:"fade",children:"To book your Tokyo flight I need a few things that aren’t in your profile."})]}),e.jsx("button",{type:"button",className:"icon","aria-label":"Dismiss request",title:"Dismiss",onClick:()=>u({action:"cancel"}),children:e.jsx(D,{size:"1.1em"})})]}),e.jsxs("label",{className:"field",children:[e.jsxs("span",{children:["Departure date ",e.jsx("em",{children:"Required"})]}),e.jsx("input",{ref:_.date,type:"date",min:"2027-01-10",value:t.date,"aria-invalid":!!i.date,"aria-describedby":i.date?"input-request-date":void 0,onChange:o=>h("date",o.target.value)}),i.date&&e.jsx("small",{id:"input-request-date",className:"error",children:i.date})]}),e.jsxs("fieldset",{className:"field",children:[e.jsx("legend",{children:"Seat"}),e.jsx("div",{className:"segments",children:$e.map(o=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:"input-request-seat",value:o,checked:t.seat===o,onChange:()=>h("seat",o)}),e.jsx("span",{children:o})]},o))})]}),e.jsxs("label",{className:"field",children:[e.jsxs("span",{children:["Budget cap ",e.jsx("em",{children:"Optional"})]}),e.jsxs("div",{className:"money",children:[e.jsx("span",{"aria-hidden":"true",children:"$"}),e.jsx("input",{ref:_.budget,inputMode:"numeric",placeholder:"No limit",value:t.budget,"aria-invalid":!!i.budget,"aria-describedby":i.budget?"input-request-budget":void 0,onChange:o=>h("budget",o.target.value.replace(/\D/g,""))})]}),i.budget&&e.jsx("small",{id:"input-request-budget",className:"error",children:i.budget})]}),e.jsxs("footer",{className:"line foot",children:[e.jsxs("small",{className:"fill line",children:[e.jsx(ue,{size:"1em"})," Only Travel agent sees this. Not saved."]}),e.jsx("button",{type:"button",className:"ghost",onClick:()=>u({action:"decline"}),children:"Decline"}),e.jsx("button",{type:"submit",className:"cta",children:"Submit"})]})]})]})}const je=`.local-input-request {
  width: 100%;
  max-width: 500px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.45 "Inter Variable",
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
  --red: light-dark(#cf2f3c, #f37077);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    padding: 1.1em;
    display: grid;
    gap: 1em;
    margin: 0;
  }
  p {
    margin: 0.15em 0 0;
  }
  button,
  input {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
  }
  button {
    cursor: pointer;
    border-radius: 0.5em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  :focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small,
  .fade {
    color: var(--gray);
  }
  small {
    font-size: 0.86em;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .top {
    align-items: flex-start;
  }
  .fill {
    flex: 1;
  }
  .avatar {
    display: grid;
    place-items: center;
    width: 2.2em;
    height: 2.2em;
    border-radius: 0.65em;
    color: var(--blue);
    background: #57b3ff1a;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 2em;
    height: 2em;
    color: var(--gray);
  }
  .field {
    display: grid;
    gap: 0.4em;
    border: 0;
    padding: 0;
    margin: 0;
  }
  .field > span,
  legend {
    font-size: 0.9em;
    font-weight: 600;
    padding: 0;
    margin-bottom: 0.4em;
  }
  .field > span {
    margin: 0;
  }
  em {
    font-style: normal;
    font-weight: 500;
    color: var(--gray);
    margin-left: 0.4em;
  }
  input[type="date"],
  .money {
    background: var(--shade);
    border: 1px solid transparent;
    border-radius: 0.55em;
    padding: 0.55em 0.75em;
    transition: border-color 0.15s ease;
  }
  .money {
    display: flex;
    gap: 0.35em;
    color: var(--gray);
  }
  .money input {
    flex: 1;
    color: light-dark(#18181b, #ececef);
  }
  .money input:focus-visible {
    outline: none;
  }
  .money:focus-within {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  .field:has([aria-invalid="true"]) :is(input[type="date"], .money) {
    border-color: var(--red);
  }
  .error {
    color: var(--red);
    animation: input-request-in 0.2s var(--out) both;
  }
  .segments {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25em;
    padding: 0.25em;
    border-radius: 0.65em;
    background: var(--shade);
  }
  .segments label {
    position: relative;
  }
  .segments input {
    position: absolute;
    opacity: 0;
    inset: 0;
    cursor: pointer;
  }
  .segments span {
    display: block;
    text-align: center;
    padding: 0.4em 0.3em;
    border-radius: 0.45em;
    color: var(--gray);
    font-size: 0.92em;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }
  .segments input:checked + span {
    background: light-dark(#dcdce0, #3a3a40);
    color: light-dark(#18181b, white);
  }
  .segments input:focus-visible + span {
    outline: 2px solid var(--blue);
  }
  .foot {
    border-top: 1px solid var(--line);
    padding-top: 0.9em;
    flex-wrap: wrap;
  }
  .cta {
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
    font-weight: 600;
    padding: 0.55em 1em;
  }
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.55em 0.8em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover,
    .icon:hover {
      background: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .mark {
    display: grid;
    place-items: center;
    width: 1.6em;
    height: 1.6em;
    border-radius: 50%;
    font-weight: 700;
    background: var(--shade);
    color: var(--gray);
  }
  .mark.accept {
    color: light-dark(#e3f6ea, #0f2a1a);
    background: var(--green);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4em;
  }
  .chips span {
    padding: 0.25em 0.6em;
    border-radius: 0.45em;
    background: var(--shade);
    font-size: 0.9em;
  }
  .wire {
    display: block;
    padding: 0.6em 0.75em;
    border-radius: 0.55em;
    background: light-dark(#f1f1f3, #111113);
    border: 1px solid var(--line);
    color: var(--gray);
    font: 0.8em/1.5 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    overflow-wrap: anywhere;
  }
  .enter {
    animation: input-request-in 0.24s var(--out) both;
  }
  @keyframes input-request-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @container (max-width: 420px) {
    .surface {
      font-size: min(15px, 3.7cqw);
      padding: 0.85em;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter,
    .error {
      animation-name: input-request-fade;
    }
    button:active {
      transform: none;
    }
    @keyframes input-request-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`;M("i",Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})));const _e=[["Slack","#growth","Signups fell 18% in the 48 hours after Tuesday’s release."],["X","@acme_status","Several users say the Google sign-in button does nothing."],["Notion","Release 4.12","The new sign-up form shipped on Tuesday at 16:00 UTC."],["Wikipedia","OAuth 2.0","The redirect URI must match the one registered with the provider."],["Maps","Signups by region","The drop is steepest in Germany, France and Spain."],["Calendar","Release calendar","No other change went out between Monday and Thursday."],["Mail","Support inbox","23 tickets mention the Google button since Tuesday."]],Oe=["Reading 7 sources about the signup drop","Comparing traffic before and after release 4.12","Matching support tickets to the sign-in error","Putting together a likely cause"];function Be({name:t}){return t==="Slack"?e.jsx("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:["#36c5f0","#2eb67d","#ecb22e","#e01e5a"].map((a,i)=>e.jsxs("g",{fill:a,transform:"rotate("+90*i+" 10 10)",children:[e.jsx("rect",{x:"2",y:"6",width:"7.5",height:"3.5",rx:"1.75"}),e.jsx("path",{d:"M9.5 5.5H7.75A1.75 1.75 0 1 1 9.5 3.75Z"})]},a))}):t==="X"?e.jsx("svg",{className:"ts-logo",style:{background:"#060606"},viewBox:"0 0 20 20",children:e.jsx("path",{fill:"white",d:"M4 4h3.9l3.2 4.4L15 4h1.3l-4.6 5.2L16.6 16h-4l-3.4-4.8L5 16H3.7l4.9-5.6zm2 1 7.1 10h1.5L7.4 5z"})}):t==="Notion"?e.jsxs("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:[e.jsx("path",{fill:"none",stroke:"black",strokeWidth:"1.4",strokeLinejoin:"round",d:"M2.5 3.5 14 2.6 17.5 5v11.5L6 17.4l-3.5-3zm0 0L6 6l11.5-1M6 6v11.4"}),e.jsx("text",{x:"7",y:"15",fontFamily:"Georgia,serif",fontWeight:"bold",fontSize:"11",fill:"black",children:"N"})]}):e.jsx("span",{className:"ts-logo",style:{color:{Maps:"#178356",Calendar:"#2563eb",Mail:"#d63535"}[t]||"#131315"},children:t==="Calendar"?"14":t[0]})}function qe({loop:t=!0,onDone:a}){const i=n.useId(),[c,r]=n.useState(0),[u,_]=n.useState(!0),[h,s]=n.useState(!1),[o,p]=n.useState(null),[k,y]=n.useState(!1),m=10,d=c>=m,v=Math.floor(c/2)-1;return n.useEffect(()=>{const x=window.matchMedia("(prefers-reduced-motion: reduce)"),j=()=>y(x.matches);return j(),x.addEventListener("change",j),()=>x.removeEventListener("change",j)},[]),n.useEffect(()=>{if(d&&(!t||k||o!==null||h||!u))return;const x=setTimeout(()=>{r(d?0:c+1),c===m-1&&a?.(m)},d?3800:1e3);return()=>clearTimeout(x)},[d,c,t,k,h,o,u,a]),e.jsxs("div",{className:"thinking-trace",onKeyDown:x=>{x.key==="Escape"&&p(null)},children:[e.jsx("style",{children:`
.thinking-trace{
  --ts-sub:light-dark(#666870,#a3a3aa);
  --ts-ink:light-dark(#19191e,#ececef);
  --ts-blue:light-dark(#007ac8,#4cbcff);
  --ts-edge:light-dark(#18181b1c,#ffffff16);
  --ts-bg:light-dark(#fff,#1d1d20);
  width:min(100%,490px);
  container-type:inline-size;
  font:500 15px/1.5 'Inter Variable','Segoe UI',system-ui,sans-serif;
  letter-spacing:-.02em;
  color:var(--ts-ink);
}
.thinking-trace *{box-sizing:border-box}
.thinking-trace button{appearance:none;cursor:pointer;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.thinking-trace button:focus-visible{outline:2px solid var(--ts-blue);outline-offset:3px}
.thinking-trace .ts-row,.thinking-trace .ts-toggle{display:flex;align-items:center;gap:12px}
.thinking-trace .ts-top{display:flex;align-items:center;min-height:26px;margin-bottom:17px;color:var(--ts-sub)}
.thinking-trace .ts-toggle{font-weight:600}
.thinking-trace .ts-clock{font-variant-numeric:tabular-nums;font-weight:450;margin-left:-5px}
.thinking-trace .ts-replay{margin-left:12px;display:grid;place-items:center}
.thinking-trace .ts-grid{display:grid;grid-template-columns:repeat(3,4px);gap:2px;margin:0 1px}
.thinking-trace .ts-grid i{background:var(--ts-blue);height:3px;animation:ts-wave 1.35s ease-in-out infinite}
.thinking-trace .ts-history{position:relative;isolation:isolate}
.thinking-trace .ts-node{position:relative;padding:0 0 18px 30px;color:var(--ts-sub);animation:ts-rise .35s ease-out both}
.thinking-trace .ts-node:last-child{padding-bottom:0}
.thinking-trace .ts-node:not(:last-child):before{content:'';position:absolute;left:8px;top:25px;bottom:2px;width:1px;background:light-dark(#d2d3d8,#494950);animation:ts-line .38s ease-out;transform-origin:top}
.thinking-trace .ts-mark{position:absolute;left:0;top:3px;width:17px;height:17px;display:grid;place-items:center}
.thinking-trace .ts-mark i{width:5px;height:5px;background:var(--ts-sub);opacity:.62;border-radius:1px}
.thinking-trace .ts-active .ts-mark i{background:var(--ts-blue);animation:ts-wave 1.1s ease infinite}
.thinking-trace .ts-shine{color:transparent;background:linear-gradient(105deg,var(--ts-sub) 30%,var(--ts-ink) 48%,var(--ts-sub) 66%) 100% 50%/260% 100%;background-clip:text;animation:ts-shine 2.4s linear infinite}
.thinking-trace .ts-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}
.thinking-trace .ts-chip{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:5px 9px 5px 6px;border:1px solid var(--ts-edge);box-shadow:0 2px 3px #0001;border-radius:8px;background:var(--ts-bg);font-size:14px;color:var(--ts-ink);animation:ts-rise .35s ease backwards}
.thinking-trace .ts-logo{width:17px;height:17px;border-radius:4px;display:inline-grid;place-items:center;background:#fff;font:700 14px/1 Georgia,serif}
.thinking-trace .ts-more{background:transparent;box-shadow:none;color:var(--ts-sub);padding-inline:9px}
.thinking-trace .ts-chip:hover,.thinking-trace .ts-chip[aria-pressed=true]{border-color:var(--ts-blue)}
.thinking-trace .ts-note{display:flex;align-items:start;gap:10px;justify-content:space-between;padding:10px 12px;border-left:2px solid var(--ts-blue);background:#8881;font-size:13px;color:var(--ts-ink);margin-top:10px}
.thinking-trace .ts-done{color:var(--ts-ink)}
.thinking-trace .ts-check{color:var(--ts-blue);animation:ts-rise .3s ease both}
@keyframes ts-rise{from{opacity:0;transform:translateY(5px)}}
@keyframes ts-wave{0%,100%{opacity:.28}45%{opacity:1}}
@keyframes ts-line{from{transform:scaleY(0)}}
@keyframes ts-shine{to{background-position:-55% 50%}}
@container(max-width:400px){
  .thinking-trace .ts-chip{font-size:12px;gap:5px;padding:5px 7px}
  .thinking-trace .ts-node{font-size:14px;padding-left:25px}
}
@media(prefers-reduced-motion:reduce){
  .thinking-trace *,.thinking-trace .ts-node:before{animation:none!important}
  .thinking-trace .ts-shine{background:none;color:var(--ts-ink)}
}
`}),e.jsxs("div",{className:"ts-top",children:[e.jsxs("button",{className:"ts-toggle",type:"button","aria-controls":i,"aria-expanded":u,onClick:()=>_(!u),children:[d?e.jsx($,{className:"ts-check",size:18}):e.jsx("span",{className:"ts-grid","aria-hidden":"true",children:Array.from({length:9},(x,j)=>e.jsx("i",{style:{animationDelay:-(j%3+Math.floor(j/3))*.18+"s"}},j))}),e.jsx("span",{className:d?"":"ts-shine",children:d?"Worked for":"Thinking"}),e.jsxs("span",{className:"ts-clock",children:[c,"s"]}),e.jsx(Q,{size:14,style:{transform:u?"none":"rotate(-90deg)"}})]}),d&&e.jsx("button",{type:"button",className:"ts-replay","aria-label":"Replay",title:"Replay",onClick:()=>{r(0),p(null),s(!1),_(!0)},children:e.jsx(Y,{size:15})})]}),e.jsxs("div",{className:"ts-history",id:i,hidden:!u,children:[e.jsxs("div",{className:"ts-node",children:[e.jsxs("svg",{className:"ts-mark",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M11 21a9.5 9.5 0 1 1 10-10M2 11h9m-1-9c-4 6-4 12 0 19m4-19c1.6 2 2.5 4.4 2.7 6.5"}),e.jsx("circle",{cx:"16.5",cy:"16.5",r:"4.5"}),e.jsx("path",{d:"m20 20 3 3"})]}),e.jsx("span",{className:c<2?"ts-shine":"",children:c<2?"Searching":"Searched"}),e.jsxs("div",{className:"ts-chips",children:[_e.slice(0,h?7:4).map(([x,j,w],N)=>e.jsxs("button",{type:"button",className:"ts-chip",style:{animationDelay:N%4*.09+"s"},title:w,"aria-pressed":o===N,onClick:()=>p(o===N?null:N),children:[e.jsx(Be,{name:x}),x," – ",j]},x)),e.jsx("button",{className:"ts-chip ts-more",type:"button","aria-expanded":h,onClick:()=>{h&&o>=4&&p(null),s(!h)},children:h?"Show less":"+3 more"})]}),o!==null&&e.jsxs("div",{className:"ts-note",role:"status",children:[_e[o][2],e.jsx("button",{type:"button","aria-label":"Close source",onClick:()=>p(null),children:e.jsx(D,{size:15})})]})]}),Oe.slice(0,v+1).map((x,j)=>e.jsxs("div",{className:"ts-node "+(j===v?"ts-active":""),children:[e.jsx("span",{className:"ts-mark",children:e.jsx("i",{})}),e.jsx("span",{className:j===v?"ts-shine":"",children:x})]},x)),d&&e.jsxs("div",{className:"ts-node ts-done",children:[e.jsx($,{className:"ts-mark ts-check",size:17}),"Finished thinking"]})]})]})}M("t",Object.freeze(Object.defineProperty({__proto__:null,default:qe},Symbol.toStringTag,{value:"Module"})));const Ne="rm -rf .cache/build && npm test",P=[{id:"once",label:"Yes"},{id:"always",label:e.jsxs(e.Fragment,{children:["Yes, and don’t ask again for ",e.jsx("code",{children:"rm -rf .cache/*"})," in this project"]})},{id:"deny",label:"No, and tell the agent what to do instead"}];function We(){const[t,a]=n.useState(0),[i,c]=n.useState(null),[r,u]=n.useState(""),[_,h]=n.useState(!1),s=n.useRef([]),o=n.useRef(null);function p(d){const v=(d+P.length)%P.length;a(v),s.current[v]?.focus()}function k(d){a(d),P[d].id==="deny"?(h(!0),requestAnimationFrame(()=>o.current?.focus())):c({choice:P[d].id})}function y(d){if(d.target!==o.current){if(d.key==="ArrowDown")p(t+1);else if(d.key==="ArrowUp")p(t-1);else if(/^[1-3]$/.test(d.key))k(Number(d.key)-1);else if(d.key==="Escape")k(2);else return;d.preventDefault()}}function m(){c(null),u(""),h(!1),a(0)}return e.jsxs("div",{className:"local-tool-confirm",children:[e.jsx("style",{children:Ue}),e.jsxs("div",{className:"surface",children:[e.jsxs("p",{className:"say",children:[e.jsx("i",{className:"dot"}),"The build cache is stale. I’ll clear it and rerun the test suite."]}),i?e.jsxs("div",{className:"enter",children:[e.jsxs("div",{className:"ran line",role:"status",children:[i.choice==="deny"?e.jsx(D,{className:"bad",size:"1.1em"}):e.jsx($,{className:"good",size:"1.1em"}),e.jsxs("span",{className:"fill",children:[i.choice==="deny"?"Declined ":"Ran ",e.jsx("code",{children:Ne}),e.jsx("small",{children:i.choice==="always"?" · always allowed in this project":i.choice==="once"?" · allowed once":i.note?` · “${i.note}”`:""})]}),e.jsxs("button",{type:"button",className:"ghost",onClick:m,children:[e.jsx(Y,{size:"1em"})," Ask again"]})]}),e.jsxs("p",{className:"say",children:[e.jsx("i",{className:"dot"}),i.choice==="deny"?i.note?"Understood. I’ll follow that and check with you before deleting anything.":"Okay, I won’t run it. What should I do instead?":"48 tests passed in 6.2 s. The flaky checkout test is gone."]})]}):e.jsxs("section",{className:"box enter","aria-labelledby":"tool-confirm-title",onKeyDown:y,children:[e.jsxs("header",{className:"line",children:[e.jsx(ge,{size:"1.15em"}),e.jsx("b",{id:"tool-confirm-title",className:"fill",children:"Run command"}),e.jsx("span",{className:"chip warn",children:"Deletes files"})]}),e.jsxs("pre",{className:"cmd",children:[e.jsx("span",{className:"fade",children:"$ "}),Ne]}),e.jsx("small",{children:"in ~/shop-api · Bash · 30 s timeout"}),e.jsx("p",{className:"ask",children:"Do you want to run this command?"}),e.jsx("div",{role:"group","aria-label":"Your answer",className:"choices",children:P.map((d,v)=>e.jsxs("button",{type:"button",ref:x=>s.current[v]=x,className:"choice","aria-current":t===v?"true":void 0,tabIndex:t===v?0:-1,onFocus:()=>a(v),onClick:()=>k(v),children:[e.jsx("span",{className:"caret","aria-hidden":"true",children:"›"}),e.jsx("kbd",{children:v+1}),e.jsx("span",{className:"fill",children:d.label}),d.id==="deny"&&e.jsx("kbd",{children:"Esc"})]},d.id))}),_&&e.jsxs("form",{className:"note line enter",onSubmit:d=>{d.preventDefault(),c({choice:"deny",note:r.trim()})},children:[e.jsx("input",{ref:o,"aria-label":"Tell the agent what to do instead",placeholder:"e.g. Only clear .cache/build/tmp",value:r,onChange:d=>u(d.target.value),onKeyDown:d=>{d.key==="Escape"&&(d.stopPropagation(),h(!1),p(2))}}),e.jsxs("button",{type:"submit",className:"cta",children:["Send ",e.jsx(pe,{size:"0.95em"})]})]}),e.jsx("small",{className:"hint",children:"↑ ↓ to move · Enter or 1–3 to answer"})]})]})]})}const Ue=`.local-tool-confirm {
  width: 100%;
  max-width: 600px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.45 "Inter Variable",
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
  --red: light-dark(#cf2f3c, #f37077);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    padding: 1.1em;
    display: grid;
    gap: 0.9em;
    overflow-wrap: anywhere;
  }
  p {
    margin: 0;
  }
  button,
  input {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button {
    cursor: pointer;
    border-radius: 0.5em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  .choice:active {
    transform: scale(0.985);
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small,
  .fade {
    color: var(--gray);
  }
  small {
    font-size: 0.86em;
  }
  code,
  kbd,
  .cmd {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 0.86em;
  }
  code,
  kbd {
    padding: 0.1em 0.4em;
    border-radius: 0.35em;
    background: var(--shade);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .say {
    display: flex;
    gap: 0.65em;
    color: light-dark(#3f3f46, #d6d6da);
  }
  .dot {
    flex: none;
    width: 0.5em;
    height: 0.5em;
    margin-top: 0.45em;
    border-radius: 50%;
    background: var(--gray);
  }
  .box {
    border: 1px solid color-mix(in srgb, var(--orange) 45%, var(--line));
    border-radius: 0.85em;
    padding: 0.95em;
    display: grid;
    gap: 0.55em;
    background: color-mix(in srgb, var(--orange) 4%, light-dark(#f6f6f7, #1d1d20));
  }
  .chip {
    font-size: 0.8em;
    padding: 0.2em 0.55em;
    border-radius: 0.4em;
  }
  .warn {
    color: var(--orange);
    background: #ffb3471a;
  }
  .good {
    color: var(--green);
  }
  .bad {
    color: var(--red);
  }
  .cmd {
    margin: 0.1em 0 0;
    padding: 0.7em 0.8em;
    border-radius: 0.55em;
    background: light-dark(#f1f1f3, #111113);
    border: 1px solid var(--line);
    white-space: pre-wrap;
    font-size: 0.92em;
  }
  .ask {
    margin-top: 0.35em;
    font-weight: 600;
  }
  .choices {
    display: grid;
    gap: 0.15em;
  }
  .choice {
    display: flex;
    align-items: center;
    gap: 0.6em;
    padding: 0.5em 0.6em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .choice .caret {
    width: 0.6em;
    color: var(--blue);
    opacity: 0;
    transition: opacity 0.15s ease;
  }
  .choice[aria-current="true"] {
    background: light-dark(#0000000a, #ffffff0f);
    color: light-dark(#18181b, white);
  }
  .choice[aria-current="true"] .caret {
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
    .choice:hover,
    .ghost:hover {
      background: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .note input {
    flex: 1;
    background: var(--shade);
    padding: 0.55em 0.75em;
    border-radius: 0.5em;
  }
  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
    font-weight: 600;
    padding: 0.55em 0.85em;
  }
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.35em 0.6em;
    color: var(--gray);
    font-size: 0.88em;
  }
  .ran {
    padding: 0.6em 0.75em;
    border: 1px solid var(--line);
    border-radius: 0.7em;
    background: light-dark(#f6f6f7, #1d1d20);
    margin-bottom: 0.9em;
  }
  .hint {
    padding-left: 0.6em;
  }
  .enter {
    animation: tool-confirm-in 0.24s var(--out) both;
  }
  @keyframes tool-confirm-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @container (max-width: 440px) {
    .surface {
      font-size: min(15px, 3.6cqw);
      padding: 0.85em;
    }
    .hint {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter {
      animation-name: tool-confirm-fade;
    }
    button:active,
    .choice:active {
      transform: none;
    }
    @keyframes tool-confirm-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`;M("b",Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})));const Ye=[{icon:be,label:"Tighten the intro"},{icon:me,label:"Make it friendlier"},{icon:xe,label:"Fix grammar and tone"},{icon:ve,label:"Draft a reply to Mira"}],Pe={"Tighten the intro":"Hi team, our new dashboard goes live on Monday. It shows every run, its cost and what still needs your review, in one place.","Make it friendlier":"Hi all! Big news: the new dashboard lands on Monday. You can finally see every run and what is waiting on you, all on one screen.","Fix grammar and tone":"Hello team, the new dashboard will launch on Monday. It brings runs, costs and pending reviews together on a single page.","Draft a reply to Mira":"Thanks Mira, Monday works for us. I will share the walkthrough on Friday so the team can try it before launch."},Se="Write a short note thanking the beta testers",Ve=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Ge(){const[t,a]=n.useState(""),[i,c]=n.useState(""),[r,u]=n.useState(""),[_,h]=n.useState(0),[s,o]=n.useState(!1),[p,k]=n.useState(null),[y,m]=n.useState(0),d=n.useRef(null);n.useEffect(()=>{if(!r)return;const w=r.split(" ").length;if(Ve())return h(w);h(0);const N=setInterval(()=>h(R=>(R+1>=w&&clearInterval(N),R+1)),45);return()=>clearInterval(N)},[r,y]),n.useEffect(()=>()=>clearInterval(d.current),[]);function v(w){const N=w.trim();N&&(c(N),u(Pe[N]??"Thank you for testing the beta so closely. Your notes shaped the approval flow and the new run history. We could not have shipped it without you."),a(""),k(null))}function x(){if(clearInterval(d.current),s)return o(!1);o(!0);let w=0;d.current=setInterval(()=>{w+=1,a(Se.split(" ").slice(0,w).join(" ")),w>=Se.split(" ").length&&(clearInterval(d.current),o(!1))},160)}const j=r&&_<r.split(" ").length;return e.jsxs("div",{className:"local-writing",children:[e.jsx("style",{children:He}),e.jsxs("section",{className:"surface",children:[e.jsxs("header",{children:[e.jsx("span",{className:"logo",children:e.jsx(fe,{size:15})}),e.jsxs("span",{children:[e.jsx("b",{children:"Quill"}),e.jsx("small",{children:"Writing assistant"})]}),e.jsxs("span",{className:"doc",children:[e.jsx(he,{size:13})," Launch email"]})]}),e.jsx("div",{className:"body","aria-live":"polite",children:i?e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ask",children:i}),e.jsxs("div",{className:"reply",children:[e.jsxs("p",{children:[r.split(" ").slice(0,_).join(" "),j&&e.jsx("i",{className:"caret"})]}),!j&&e.jsxs("div",{className:"tools",children:[e.jsxs("button",{className:"insert",onClick:()=>k("inserted"),children:[e.jsx($,{size:14}),p==="inserted"?"Inserted":"Insert"]}),e.jsx("button",{title:"Try again",onClick:()=>m(y+1),children:e.jsx(Y,{size:14})}),e.jsx("button",{title:p==="copied"?"Copied":"Copy",onClick:async()=>{await navigator.clipboard?.writeText(r.trim()),k("copied")},children:p==="copied"?e.jsx($,{size:14}):e.jsx(J,{size:14})}),e.jsx("button",{className:"back",onClick:()=>c(""),children:"New request"})]})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"hello",children:"What should we work on?"}),e.jsx("div",{className:"ideas",children:Ye.map(({icon:w,label:N})=>e.jsxs("button",{onClick:()=>v(N),children:[e.jsx(w,{size:15}),N]},N))})]})}),e.jsxs("form",{className:s?"listening":"",onSubmit:w=>{w.preventDefault(),v(t)},children:[e.jsx("input",{value:t,onChange:w=>a(w.target.value),placeholder:s?"Listening…":"Ask Quill to write…","aria-label":"Message"}),e.jsx("button",{type:"button",className:"mic","aria-pressed":s,title:s?"Stop dictation":"Dictate",onClick:x,children:e.jsx(Z,{size:15})}),e.jsx("button",{className:"send",title:"Send",disabled:!t.trim(),children:e.jsx(ee,{size:15})})]})]})]})}const He=`.local-writing {
  width: 100%;
  max-width: 380px;
  margin: auto;
  font:
    400 14px/1.5 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.01em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #2f2f34);
  --gray: light-dark(#6b6b73, #9d9da5);
  --accent: light-dark(#0e8f79, #5fc9b5);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    position: relative;
    display: grid;
    border: 1px solid light-dark(#ececef, #2b2b30);
    border-radius: 16px;
    overflow: hidden;
    background:
      radial-gradient(120% 60% at 50% 120%, #5fc9b51f, transparent 70%),
      light-dark(#ffffff, #18181a);
  }
  p {
    margin: 0;
  }
  button,
  input {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
  }
  button {
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }
  header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid var(--line);
  }
  header b,
  header small {
    display: block;
  }
  header b {
    font-size: 14px;
    font-weight: 600;
  }
  header small {
    font-size: 12px;
    color: var(--gray);
  }
  .logo {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    color: light-dark(#ffffff, #0d1f1c);
    background: var(--accent);
  }
  .doc {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 8px;
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 12px;
    color: var(--gray);
  }
  .body {
    min-height: 236px;
    padding: 18px 14px 12px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 12px;
  }
  .hello {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .ideas {
    display: grid;
    gap: 4px;
  }
  .ideas button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 9px;
    text-align: left;
    color: light-dark(#3f3f46, #d4d4d9);
  }
  .ideas svg {
    color: var(--accent);
  }
  .ask {
    align-self: flex-end;
    max-width: 85%;
    padding: 7px 11px;
    border-radius: 12px 12px 4px 12px;
    background: light-dark(#efeff1, #2a2a2f);
  }
  .reply {
    display: grid;
    gap: 10px;
    padding: 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: light-dark(#f6f6f7, #1e1e21);
  }
  .caret {
    display: inline-block;
    width: 2px;
    height: 1em;
    margin-left: 2px;
    vertical-align: -2px;
    background: var(--accent);
    animation: blink 1s steps(2) infinite;
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 2px;
    color: var(--gray);
  }
  .tools button {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 8px;
    border-radius: 7px;
    font-size: 13px;
  }
  .tools .insert {
    color: light-dark(#ffffff, #0d1f1c);
    background: var(--accent);
    font-weight: 500;
  }
  .tools .back {
    margin-left: auto;
  }
  form {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0 10px 10px;
    padding: 5px 5px 5px 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: light-dark(#f1f1f3, #121214);
    transition: border-color 0.2s ease;
  }
  form.listening {
    border-color: #5fc9b580;
  }
  input {
    flex: 1;
    height: 30px;
  }
  input:focus-visible {
    outline: 0;
  }
  form:focus-within {
    border-color: light-dark(#c9c9cf, #45454c);
  }
  .mic,
  .send {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    color: var(--gray);
  }
  .mic[aria-pressed='true'] {
    color: var(--accent);
    background: #5fc9b51f;
  }
  .send {
    color: light-dark(#ffffff, #0d1f1c);
    background: light-dark(#18181b, #ececef);
  }
  .send:disabled {
    cursor: default;
    color: light-dark(#a1a1aa, #6a6a72);
    background: light-dark(#ececef, #26262a);
  }
  @keyframes blink {
    to {
      opacity: 0;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .ideas button:hover,
    .tools button:not(.insert):hover,
    .mic:hover {
      background: light-dark(#0000000a, #ffffff0d);
      color: light-dark(#18181b, #ececef);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .caret {
      animation: none;
    }
  }
}`;M("w",Object.freeze(Object.defineProperty({__proto__:null,default:Ge},Symbol.toStringTag,{value:"Module"})));function Ke({tone:t="neutral",size:a="sm",dot:i,live:c,icon:r,count:u,max:_=99,className:h,children:s,...o}){const p=Xe.includes(t)?t:"neutral",k=a==="md"?"md":"sm",y=typeof u=="number"&&Number.isFinite(u),m=y?null:c||i?"dot":r!=null&&r!==!1?"icon":null;return!y&&!m&&(s==null||s===!1||s==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge-clean",precedence:"default",children:tt}),e.jsxs("span",{className:["ui-bdgc",h].filter(Boolean).join(" "),"data-tone":p,"data-size":k,"data-count":y?"":void 0,"data-lead":m??void 0,...o,children:[m==="dot"&&e.jsx("span",{className:"ui-bdgc__dot","data-live":c?"":void 0,"aria-hidden":"true"}),m==="icon"&&e.jsx("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:e.jsx(Ze,{icon:r})}),y?Je(u,_):e.jsx("span",{className:"ui-bdgc__label",children:s})]})]})}const Xe=["neutral","info","success","warning","danger","purple"],Je=(t,a)=>{const i=Math.max(0,Math.floor(t)),c=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),r=u=>new Intl.NumberFormat().format(u);return i>c?`${r(c)}+`:r(i)},Qe=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Ze({icon:t}){return Qe(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...c}],r)=>n.createElement(a,{...c,key:String(i??r),..."strokeWidth"in c?{strokeWidth:et}:null}))}):e.jsx(e.Fragment,{children:t})}const et=2,tt=`
/* Colors as variables – override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;M("d",Object.freeze(Object.defineProperty({__proto__:null,Badge:Ke},Symbol.toStringTag,{value:"Module"})));function at({tone:t="neutral",size:a="sm",dot:i,live:c,icon:r,count:u,max:_=99,className:h,children:s,...o}){const p=it.includes(t)?t:"neutral",k=a==="md"?"md":"sm",y=typeof u=="number"&&Number.isFinite(u),m=y?null:c||i?"dot":r!=null&&r!==!1?"icon":null;return!y&&!m&&(s==null||s===!1||s==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge",precedence:"default",children:lt}),e.jsxs("span",{className:["ui-bdg",h].filter(Boolean).join(" "),"data-tone":p,"data-size":k,"data-count":y?"":void 0,"data-lead":m??void 0,...o,children:[m==="dot"&&e.jsx("span",{className:"ui-bdg__dot","data-live":c?"":void 0,"aria-hidden":"true"}),m==="icon"&&e.jsx("span",{className:"ui-bdg__icon","aria-hidden":"true",children:e.jsx(st,{icon:r})}),y?nt(u,_):e.jsx("span",{className:"ui-bdg__label",children:s})]})]})}const it=["neutral","info","success","warning","danger","purple"],nt=(t,a)=>{const i=Math.max(0,Math.floor(t)),c=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),r=u=>new Intl.NumberFormat().format(u);return i>c?`${r(c)}+`:r(i)},rt=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function st({icon:t}){return rt(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...c}],r)=>n.createElement(a,{...c,key:String(i??r),..."strokeWidth"in c?{strokeWidth:ot}:null}))}):e.jsx(e.Fragment,{children:t})}const ot=2,lt=`
/* Colors as variables – override them on .ui-bdg (see Theming in the docs) */
.ui-bdg {
  --ui-bdg-neutral-bg: var(--aui-subtle, #f0f0f0);
  --ui-bdg-neutral-fg: #616161;
  --ui-bdg-neutral-dot: #a3a3a3;
  --ui-bdg-info-bg: var(--aui-info-soft, #eaf1ff);
  --ui-bdg-info-fg: var(--aui-info, #2456d6);
  --ui-bdg-success-bg: var(--aui-success-soft, #e6f6ed);
  --ui-bdg-success-fg: var(--aui-success, #1e8a4f);
  --ui-bdg-warning-bg: var(--aui-warning-soft, #fff1e0);
  --ui-bdg-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdg-danger-bg: var(--aui-danger-soft, #fdecea);
  --ui-bdg-danger-fg: var(--aui-danger, #c4320a);
  --ui-bdg-purple-bg: #f4ebfd;
  --ui-bdg-purple-fg: #8a35d6;

  --bg: var(--ui-bdg-neutral-bg);
  --fg: var(--ui-bdg-neutral-fg);
  --dot: currentColor;
  --h: 20px;
  --pad: 8px;
  --lead: 6px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: 999px;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdg[data-size="md"] {
  --h: 22px;
  --pad: 9px;
  --lead: 7px;
  --mark: 13px;
  gap: 5px;
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdg[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdg[data-tone="neutral"] { --dot: var(--ui-bdg-neutral-dot); }
.ui-bdg[data-tone="info"] { --bg: var(--ui-bdg-info-bg); --fg: var(--ui-bdg-info-fg); }
.ui-bdg[data-tone="success"] { --bg: var(--ui-bdg-success-bg); --fg: var(--ui-bdg-success-fg); }
.ui-bdg[data-tone="warning"] { --bg: var(--ui-bdg-warning-bg); --fg: var(--ui-bdg-warning-fg); }
.ui-bdg[data-tone="danger"] { --bg: var(--ui-bdg-danger-bg); --fg: var(--ui-bdg-danger-fg); }
.ui-bdg[data-tone="purple"] { --bg: var(--ui-bdg-purple-bg); --fg: var(--ui-bdg-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdg__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdg__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdg__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdg-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdg-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdg__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdg__icon > svg,
.ui-bdg__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdg[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 6px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdg__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdg {
  --ui-bdg-neutral-bg: var(--aui-subtle, #26262a);
  --ui-bdg-neutral-fg: #a1a1a6;
  --ui-bdg-neutral-dot: #6b6b72;
  --ui-bdg-info-bg: var(--aui-info-soft, #16243f);
  --ui-bdg-info-fg: var(--aui-info, #8ab4ff);
  --ui-bdg-success-bg: var(--aui-success-soft, #123020);
  --ui-bdg-success-fg: var(--aui-success, #5fc88a);
  --ui-bdg-warning-bg: var(--aui-warning-soft, #3a2610);
  --ui-bdg-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdg-danger-bg: var(--aui-danger-soft, #3b1c14);
  --ui-bdg-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdg-purple-bg: #2a1c3d;
  --ui-bdg-purple-fg: #c9a2f5;
}
`;M("e",Object.freeze(Object.defineProperty({__proto__:null,Badge:at},Symbol.toStringTag,{value:"Module"})));const ze=["Thinking","Searching the web","Reading sources","Writing response"],ct=Array.from({length:8},(t,a)=>a),dt=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function ut({phases:t=ze,interval:a=2200,phase:i,loop:c=!1,done:r=!1,doneLabel:u=o=>`Thought for ${dt(o)}`,size:_="md",variant:h="pill",className:s}){const o=Array.isArray(t)?t.map(g=>String(g??"")):[],p=o.length?o:ze.slice(0,1),k=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[y,m]=n.useState(0),[d,v]=n.useState(()=>Date.now()),[x,j]=n.useState(null),w=x??Math.max(1,Math.round((Date.now()-d)/1e3));r&&x===null&&j(w),!r&&x!==null&&(j(null),v(Date.now()),m(0)),n.useEffect(()=>{if(r||i!==void 0&&Number.isFinite(i)||p.length<2)return;const g=window.setInterval(()=>{m(f=>f+1<p.length?f+1:c?0:f)},k);return()=>window.clearInterval(g)},[r,i,p.length,k,c]);const N=i!==void 0&&Number.isFinite(i)?Math.floor(i):y,R=Math.min(Math.max(N,0),Math.max(p.length-1,0)),T=String((r?typeof u=="function"?u(w):u:p[R])??""),[l,F]=n.useState({key:0,text:T}),[A,L]=n.useState(null);T!==l.text&&(L(l),F({key:l.key+1,text:T}));const S=n.useRef(null),O=n.useRef(null),V=n.useRef(null),B=n.useRef(!1),z=n.useRef(r).current&&r&&l.key===0,q=n.useRef(()=>{});return q.current=()=>{const g=S.current,f=O.current,G=V.current;if(!g||!f||!G)return;const I=G.scrollWidth+1,C=g.parentElement,H={width:f.style.width,transition:f.style.transition};f.style.transition="none",f.style.width=`${I}px`;const W=C?getComputedStyle(C):null,te=C&&W?C.clientWidth-parseFloat(W.paddingLeft)-parseFloat(W.paddingRight):0,U=C?Math.floor(te-(g.offsetWidth-f.offsetWidth)):I;f.style.width=H.width,f.getBoundingClientRect(),f.style.transition=H.transition;const K=U>0&&I>U;g.toggleAttribute("data-cut",K),f.style.width=`${K?U:I}px`},n.useLayoutEffect(()=>{const g=O.current;!g||z||(B.current||(g.style.transition="none"),q.current(),B.current||(g.getBoundingClientRect(),g.style.transition="",B.current=!0))},[l.key,z]),n.useEffect(()=>{const g=S.current?.parentElement;if(z||!g||typeof ResizeObserver>"u")return;const f=new ResizeObserver(()=>q.current());return f.observe(g),()=>f.disconnect()},[z]),e.jsxs("span",{ref:S,className:["ui-tlc",s].filter(Boolean).join(" "),"data-size":_,"data-variant":h,"data-done":r||void 0,"data-still":z||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:gt}),e.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:ct.map(g=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${g*45} 8 8)`,style:{animationDelay:`${(g-8)*100}ms`}},g))}),e.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:O,className:"ui-tlc__text",children:[A&&e.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>L(null),children:A.text},A.key),e.jsx("span",{ref:V,className:["ui-tlc__label",l.key>0&&"ui-tlc__label--in",!r&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":l.text,title:l.text,dir:"auto",children:l.text},l.key)]})]})}const gt=`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue – they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tlc[data-still] .ui-tlc__text {
  width: auto;
  transition: none;
}
.ui-tlc[data-still] .ui-tlc__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
`;M("f",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:ut},Symbol.toStringTag,{value:"Module"})));const Ce=["Thinking","Searching the web","Reading sources","Writing response"],pt=Array.from({length:8},(t,a)=>a),ft=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function ht({phases:t=Ce,interval:a=2200,phase:i,loop:c=!1,done:r=!1,doneLabel:u=o=>`Thought for ${ft(o)}`,size:_="md",variant:h="pill",className:s}){const o=Array.isArray(t)?t.map(g=>String(g??"")):[],p=o.length?o:Ce.slice(0,1),k=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[y,m]=n.useState(0),[d,v]=n.useState(()=>Date.now()),[x,j]=n.useState(null),w=x??Math.max(1,Math.round((Date.now()-d)/1e3));r&&x===null&&j(w),!r&&x!==null&&(j(null),v(Date.now()),m(0)),n.useEffect(()=>{if(r||i!==void 0&&Number.isFinite(i)||p.length<2)return;const g=window.setInterval(()=>{m(f=>f+1<p.length?f+1:c?0:f)},k);return()=>window.clearInterval(g)},[r,i,p.length,k,c]);const N=i!==void 0&&Number.isFinite(i)?Math.floor(i):y,R=Math.min(Math.max(N,0),Math.max(p.length-1,0)),T=String((r?typeof u=="function"?u(w):u:p[R])??""),[l,F]=n.useState({key:0,text:T}),[A,L]=n.useState(null);T!==l.text&&(L(l),F({key:l.key+1,text:T}));const S=n.useRef(null),O=n.useRef(null),V=n.useRef(null),B=n.useRef(!1),z=n.useRef(r).current&&r&&l.key===0,q=n.useRef(()=>{});return q.current=()=>{const g=S.current,f=O.current,G=V.current;if(!g||!f||!G)return;const I=G.scrollWidth+1,C=g.parentElement,H={width:f.style.width,transition:f.style.transition};f.style.transition="none",f.style.width=`${I}px`;const W=C?getComputedStyle(C):null,te=C&&W?C.clientWidth-parseFloat(W.paddingLeft)-parseFloat(W.paddingRight):0,U=C?Math.floor(te-(g.offsetWidth-f.offsetWidth)):I;f.style.width=H.width,f.getBoundingClientRect(),f.style.transition=H.transition;const K=U>0&&I>U;g.toggleAttribute("data-cut",K),f.style.width=`${K?U:I}px`},n.useLayoutEffect(()=>{const g=O.current;!g||z||(B.current||(g.style.transition="none"),q.current(),B.current||(g.getBoundingClientRect(),g.style.transition="",B.current=!0))},[l.key,z]),n.useEffect(()=>{const g=S.current?.parentElement;if(z||!g||typeof ResizeObserver>"u")return;const f=new ResizeObserver(()=>q.current());return f.observe(g),()=>f.disconnect()},[z]),e.jsxs("span",{ref:S,className:["ui-tl",s].filter(Boolean).join(" "),"data-size":_,"data-variant":h,"data-done":r||void 0,"data-still":z||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader",precedence:"default",children:bt}),e.jsxs("span",{className:"ui-tl__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tl__spinner",viewBox:"0 0 16 16",children:pt.map(g=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${g*45} 8 8)`,style:{animationDelay:`${(g-8)*100}ms`}},g))}),e.jsx("svg",{className:"ui-tl__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:O,className:"ui-tl__text",children:[A&&e.jsx("span",{className:"ui-tl__label ui-tl__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>L(null),children:A.text},A.key),e.jsx("span",{ref:V,className:["ui-tl__label",l.key>0&&"ui-tl__label--in",!r&&"ui-tl__shine"].filter(Boolean).join(" "),"data-text":l.text,title:l.text,dir:"auto",children:l.text},l.key)]})]})}const bt=`
.ui-tl {
  --ui-tl-ink: var(--aui-ink, #171717);
  --ui-tl-text: var(--aui-muted, #6b6b6b);
  --ui-tl-ray: #171717;
  --ui-tl-bg: var(--aui-surface, #ffffff);
  --ui-tl-line: var(--aui-border, #e7e7e7);
  --ui-tl-shine: rgba(255, 255, 255, 0.82);
  --ui-tl-done: #171717;
  --ui-tl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tl-h: 34px;
  --ui-tl-font: 14px;
  --ui-tl-icon: 15px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  height: var(--ui-tl-h);
  padding: 0 15px 0 12px;
  border-radius: 999px;
  background: var(--ui-tl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  color: var(--ui-tl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tl-font);
  font-weight: 450;
  line-height: 1;
  letter-spacing: -0.006em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tl[data-size="sm"] {
  --ui-tl-h: 28px;
  --ui-tl-font: 13px;
  --ui-tl-icon: 13px;
  gap: 7px;
  padding: 0 12px 0 10px;
}
.ui-tl[data-variant="plain"] {
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tl__icon {
  position: relative;
  flex: none;
  width: var(--ui-tl-icon);
  height: var(--ui-tl-icon);
}
.ui-tl__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tl-ease);
}
.ui-tl__spinner line {
  stroke: var(--ui-tl-ray);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.18;
  animation: ui-tl-ray 800ms linear infinite;
}
.ui-tl__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tl-done);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tl__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tl[data-done] .ui-tl__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tl[data-done] .ui-tl__check {
  opacity: 1;
  transform: none;
}
.ui-tl[data-done] .ui-tl__check path {
  animation: ui-tl-draw 360ms var(--ui-tl-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tl__text {
  position: relative;
  display: block;
  min-width: 0;
  height: 1.3em;
  overflow: hidden;
  transition: width 460ms var(--ui-tl-ease);
}
.ui-tl__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: 1.3em;
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tl[data-still] .ui-tl__text {
  width: auto;
  transition: none;
}
.ui-tl[data-still] .ui-tl__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-cut] .ui-tl__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-done] .ui-tl__label {
  color: var(--ui-tl-ink);
}
.ui-tl__label--in {
  animation: ui-tl-in 460ms var(--ui-tl-ease) both;
}
.ui-tl__label--out {
  animation: ui-tl-out 320ms var(--ui-tl-ease) both;
}

/* A soft light sweeping over the label while it works */
.ui-tl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tl-ray {
  0% { opacity: 1; }
  100% { opacity: 0.18; }
}
@keyframes ui-tl-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tl-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tl-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tl *,
  .ui-tl *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tl__spinner line { opacity: 0.6; }
  .ui-tl__shine::after { display: none; }
  .ui-tl__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tl {
  --ui-tl-ink: var(--aui-ink, #ededed);
  --ui-tl-text: var(--aui-muted, #8f8f8f);
  --ui-tl-ray: #ededed;
  --ui-tl-bg: var(--aui-surface, #161618);
  --ui-tl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tl-shine: rgba(255, 255, 255, 0.95);
  --ui-tl-done: #ededed;
}
`;M("g",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:ht},Symbol.toStringTag,{value:"Module"})))})}}));
