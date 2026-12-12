System.register(["./runtime.js","./_logos.js"],(function(C,tt){"use strict";var r,e,te,ae,ie,X,B,ne,$,re,se,J,oe,Z,le,ce,de,ue,Q,ge,pe,H;return{setters:[x=>{r=x.r,e=x.j,te=x.b,ae=x.Y,ie=x.Z,X=x.p,B=x.k,ne=x._,$=x.X,re=x.l,se=x.$,J=x.a0,oe=x.D,Z=x.A,le=x.s,ce=x.a1,de=x.a2,ue=x.a3,Q=x.d,ge=x.a4,pe=x.a5},x=>{H=x.l}],execute:(function(){function x(){const[t,a]=r.useState(null),[i,l]=r.useState(!1),n="Alfama is a good fit for a team of twelve. The apartments are close together and the neighbourhood is easy to explore on foot.";return e.jsxs("div",{style:{maxWidth:580,width:"100%",padding:20,background:"light-dark(white,#1d1d1f)",border:"1px solid #8883",borderRadius:12,fontSize:13,lineHeight:1.55},children:[e.jsx("strong",{style:{fontSize:15},children:"Where should we hold the team offsite in Lisbon?"}),e.jsx("div",{style:{display:"flex",gap:6,margin:"16px 0"},children:[[te,"Notion","Team offsite budget","€2,950 for three nights"],[ae,"Slack","Availability poll","All twelve are free in May"],[ie,"Guide","Alfama district","Cafés, cobbled lanes and views"]].map(([d,w,h,f],o)=>e.jsxs("button",{style:{flex:1,border:"1px solid #8883",background:t===o?"#8882":"transparent",borderRadius:9,padding:9,textAlign:"left",color:"inherit",cursor:"pointer",font:"inherit"},onClick:()=>a(o===t?null:o),children:[e.jsxs("small",{children:[e.jsx(d,{size:12})," ",w]}),e.jsx("br",{}),o===t?f:h]},w))}),e.jsxs("small",{children:[e.jsx(X,{color:"#5db4ff",size:14})," Answer"]}),e.jsx("p",{children:n}),e.jsxs("ul",{children:[e.jsx("li",{children:"Dates · May 14–16 works for the entire team."}),e.jsx("li",{children:"Stay · Two apartments for €2,680 in total."}),e.jsx("li",{children:"Travel · Take the tram to the old town."})]}),e.jsx("button",{style:{background:"transparent",color:"inherit",border:0,cursor:"pointer"},title:"Copy answer",onClick:async()=>{await navigator.clipboard.writeText(n),l(!0)},children:i?e.jsx(B,{size:16}):e.jsx(ne,{size:16})})]})}C("a",Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})));const K={Gmail:"google-gmail-2020",Slack:"slack-icon",ClickUp:"clickup-icon"};function fe({name:t}){const a=H.icons[K[t]],i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(a.width||H.width)+" "+(a.height||H.height)+'">'+a.body+"</svg>";return e.jsx("img",{alt:t,width:"16",height:"16",src:"data:image/svg+xml,"+encodeURIComponent(i)})}function ye({onSend:t}){const[a,i]=r.useState(""),[l,n]=r.useState("Auto"),[d,w]=r.useState(!1),[h,f]=r.useState(""),[o,p]=r.useState(""),[k,y]=r.useState([]),[b,c]=r.useState(""),[v,m]=r.useState([]),j=r.useRef(),M=r.useRef();function N(s){s.preventDefault(),a.trim()&&(t?.({message:a,model:l,approval:d,files:k,folder:b,connected:v}),p(t?"Sent":(d?"Approval requested":"Local preview")+" · "+a),i(""),y([]),f(""))}function W(s,D,R,E){return h===s&&e.jsxs("div",{className:"ac-menu",children:[D.map(_=>e.jsxs("button",{type:"button",onClick:()=>E(_),children:[K[_]&&e.jsx(fe,{name:_}),_,R.includes(_)&&e.jsx(B,{size:14})]},_)),e.jsxs("button",{type:"button",onClick:()=>f(""),children:[e.jsx($,{size:14})," Close"]})]})}const A=s=>f(h===s?"":s);return e.jsxs("form",{className:"ac-box",onSubmit:N,onKeyDown:s=>{s.key==="Escape"&&f("")},onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||f("")},children:[e.jsx("style",{children:`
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
 `}),e.jsx("input",{hidden:!0,type:"file",multiple:!0,ref:j,onChange:s=>{y(Array.from(s.target.files)),s.target.value=""}}),e.jsx("input",{hidden:!0,type:"file",webkitdirectory:"",ref:M,onChange:s=>{c(s.target.files[0]?.webkitRelativePath.split("/")[0]||""),s.target.value=""}}),e.jsxs("div",{className:"ac-write",children:[o&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>p(""),children:[o,e.jsx($,{size:14})]}),k.length>0&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>y([]),children:[k.map(s=>s.name).join(", "),e.jsx($,{size:14})]}),e.jsx("textarea",{placeholder:"Start by typing...","aria-label":"Message",value:a,onChange:s=>i(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.shiftKey&&!s.nativeEvent.isComposing&&N(s)}}),e.jsxs("div",{className:"ac-row",children:[e.jsx("button",{type:"button",title:"Attach files",onClick:()=>j.current.click(),children:e.jsx(re,{size:19})}),e.jsxs("button",{type:"button",title:"Request approval","aria-pressed":d,onClick:()=>w(!d),children:[e.jsx(se,{size:18}),e.jsx("span",{className:"ac-long",children:"Request approval"})]}),e.jsxs("div",{className:"ac-place",style:{marginLeft:"auto"},children:[e.jsxs("button",{className:"ac-model",type:"button",onClick:()=>A("models"),children:[l,e.jsx(J,{size:15})]}),W("models",["Auto","Fast","Reasoning"],[l],s=>{n(s),f("")})]}),e.jsx("button",{type:"button",title:"Voice input",onClick:()=>p("Voice input needs a speech provider in your app."),children:e.jsx(oe,{size:19})}),e.jsx("button",{className:"ac-send",disabled:!a.trim(),title:"Send",children:e.jsx(Z,{size:19})})]})]}),e.jsxs("div",{className:"ac-bottom",children:[e.jsxs("button",{type:"button",title:b||"Work in a folder",onClick:()=>b?c(""):M.current.click(),children:[e.jsx(le,{size:18,fill:"#31bdff",color:"#31bdff"}),e.jsx("span",{className:"ac-long",children:b?b.slice(0,16)+" ×":"Work in a folder"})]}),e.jsxs("div",{className:"ac-place",children:[e.jsxs("button",{type:"button",title:"Connect apps",onClick:()=>A("apps"),children:[e.jsx("span",{className:"ac-long",children:v.length?v.length+" selected":"Connect apps"}),Object.keys(K).map(s=>e.jsx(fe,{name:s},s))]}),W("apps",Object.keys(K),v,s=>m(v.includes(s)?v.filter(D=>D!==s):[...v,s]))]})]})]})}C("c",Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})));const ke=["Window","Aisle","No preference"],we={date:"",seat:"No preference",budget:""};function je(t){const a={};return t.date?t.date<"2027-01-10"&&(a.date="The trip starts on 10 Jan 2027 or later."):a.date="Pick a departure date.",t.budget!==""&&!(Number(t.budget)>=1)&&(a.budget="Enter an amount of at least $1, or leave it empty."),a}const _e=t=>new Date(t+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function Ne(){const[t,a]=r.useState(we),[i,l]=r.useState({}),[n,d]=r.useState(null),w={date:r.useRef(null),budget:r.useRef(null)},h=(o,p)=>{a({...t,[o]:p}),i[o]&&l({...i,[o]:void 0})};function f(o){o.preventDefault();const p=je(t);l(p);const k=Object.keys(p)[0];if(k)return w[k].current?.focus();const y={date:t.date,seat:t.seat};t.budget&&(y.budget=Number(t.budget)),d({action:"accept",content:y})}return n?e.jsxs("div",{className:"local-input-request",children:[e.jsx("style",{children:he}),e.jsxs("div",{className:"surface enter",role:"status",children:[e.jsxs("div",{className:"line",children:[e.jsx("span",{className:"mark "+n.action,children:n.action==="accept"?"✓":"–"}),e.jsx("b",{className:"fill",children:n.action==="accept"?"Sent to Travel agent":n.action==="decline"?"You declined. The agent continues without these details.":"Dismissed. The agent will ask again when it needs them."}),e.jsxs("button",{type:"button",className:"ghost",onClick:()=>d(null),children:[e.jsx(ce,{size:"0.95em"})," Edit"]})]}),n.content&&e.jsxs("div",{className:"chips",children:[e.jsx("span",{children:_e(n.content.date)}),e.jsx("span",{children:n.content.seat}),n.content.budget&&e.jsxs("span",{children:["Up to $",n.content.budget]})]}),e.jsx("code",{className:"wire",children:JSON.stringify(n)})]})]}):e.jsxs("div",{className:"local-input-request",children:[e.jsx("style",{children:he}),e.jsxs("form",{className:"surface enter",noValidate:!0,onSubmit:f,"aria-labelledby":"input-request-title","aria-describedby":"input-request-why",children:[e.jsxs("header",{className:"line top",children:[e.jsx("span",{className:"avatar",children:e.jsx(de,{size:"1.05em"})}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{id:"input-request-title",children:"Travel agent needs 3 details"}),e.jsx("p",{id:"input-request-why",className:"fade",children:"To book your Lisbon flight I need a few things that aren’t in your profile."})]}),e.jsx("button",{type:"button",className:"icon","aria-label":"Dismiss request",title:"Dismiss",onClick:()=>d({action:"cancel"}),children:e.jsx($,{size:"1.1em"})})]}),e.jsxs("label",{className:"field",children:[e.jsxs("span",{children:["Departure date ",e.jsx("em",{children:"Required"})]}),e.jsx("input",{ref:w.date,type:"date",min:"2027-01-10",value:t.date,"aria-invalid":!!i.date,"aria-describedby":i.date?"input-request-date":void 0,onChange:o=>h("date",o.target.value)}),i.date&&e.jsx("small",{id:"input-request-date",className:"error",children:i.date})]}),e.jsxs("fieldset",{className:"field",children:[e.jsx("legend",{children:"Seat"}),e.jsx("div",{className:"segments",children:ke.map(o=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:"input-request-seat",value:o,checked:t.seat===o,onChange:()=>h("seat",o)}),e.jsx("span",{children:o})]},o))})]}),e.jsxs("label",{className:"field",children:[e.jsxs("span",{children:["Budget cap ",e.jsx("em",{children:"Optional"})]}),e.jsxs("div",{className:"money",children:[e.jsx("span",{"aria-hidden":"true",children:"$"}),e.jsx("input",{ref:w.budget,inputMode:"numeric",placeholder:"No limit",value:t.budget,"aria-invalid":!!i.budget,"aria-describedby":i.budget?"input-request-budget":void 0,onChange:o=>h("budget",o.target.value.replace(/\D/g,""))})]}),i.budget&&e.jsx("small",{id:"input-request-budget",className:"error",children:i.budget})]}),e.jsxs("footer",{className:"line foot",children:[e.jsxs("small",{className:"fill line",children:[e.jsx(ue,{size:"1em"})," Only Travel agent sees this. Not saved."]}),e.jsx("button",{type:"button",className:"ghost",onClick:()=>d({action:"decline"}),children:"Decline"}),e.jsx("button",{type:"submit",className:"cta",children:"Submit"})]})]})]})}const he=`.local-input-request {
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
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #333338;
  --shade: #2a2a2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --red: #f37077;
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #19191b;
    border: 1px solid #29292d;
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
    color: #ececef;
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
    background: #3a3a40;
    color: white;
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
    background: #f2f2f3;
    color: #151518;
    font-weight: 600;
    padding: 0.55em 1em;
  }
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.55em 0.8em;
    color: #c9c9ce;
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover,
    .icon:hover {
      background: #ffffff0f;
      color: white;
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
    color: #0f2a1a;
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
    background: #111113;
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
`;C("i",Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})));const be=[["Slack","#team-offsite","12 people confirmed. The team prefers a walkable neighbourhood."],["X","@lisbonguide","Start the morning walk at the Miradouro de Santa Luzia."],["Notion","Offsite plan","14–16 May · Two nights, shared houses and a team dinner."],["Wikipedia","Lisbon","Alfama sits between São Jorge Castle and the river."],["Maps","Alfama","The meeting point is an 8-minute walk from the waterfront."],["Calendar","Team dates","Everyone is free on Friday afternoon for the workshop."],["Mail","Group rates","Two neighbouring apartments are available for the group."]],Se=["Reading 7 sources about the trip","Comparing Alfama and Bairro Alto","Checking dates against the team calendar","Putting together two options"];function ze({name:t}){return t==="Slack"?e.jsx("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:["#36c5f0","#2eb67d","#ecb22e","#e01e5a"].map((a,i)=>e.jsxs("g",{fill:a,transform:"rotate("+90*i+" 10 10)",children:[e.jsx("rect",{x:"2",y:"6",width:"7.5",height:"3.5",rx:"1.75"}),e.jsx("path",{d:"M9.5 5.5H7.75A1.75 1.75 0 1 1 9.5 3.75Z"})]},a))}):t==="X"?e.jsx("svg",{className:"ts-logo",style:{background:"#060606"},viewBox:"0 0 20 20",children:e.jsx("path",{fill:"white",d:"M4 4h3.9l3.2 4.4L15 4h1.3l-4.6 5.2L16.6 16h-4l-3.4-4.8L5 16H3.7l4.9-5.6zm2 1 7.1 10h1.5L7.4 5z"})}):t==="Notion"?e.jsxs("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:[e.jsx("path",{fill:"none",stroke:"black",strokeWidth:"1.4",strokeLinejoin:"round",d:"M2.5 3.5 14 2.6 17.5 5v11.5L6 17.4l-3.5-3zm0 0L6 6l11.5-1M6 6v11.4"}),e.jsx("text",{x:"7",y:"15",fontFamily:"Georgia,serif",fontWeight:"bold",fontSize:"11",fill:"black",children:"N"})]}):e.jsx("span",{className:"ts-logo",style:{color:{Maps:"#178356",Calendar:"#2563eb",Mail:"#d63535"}[t]||"#131315"},children:t==="Calendar"?"14":t[0]})}function Ce({loop:t=!0,onDone:a}){const i=r.useId(),[l,n]=r.useState(0),[d,w]=r.useState(!0),[h,f]=r.useState(!1),[o,p]=r.useState(null),[k,y]=r.useState(!1),b=10,c=l>=b,v=Math.floor(l/2)-1;return r.useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)"),j=()=>y(m.matches);return j(),m.addEventListener("change",j),()=>m.removeEventListener("change",j)},[]),r.useEffect(()=>{if(c&&(!t||k||o!==null||h||!d))return;const m=setTimeout(()=>{n(c?0:l+1),l===b-1&&a?.(b)},c?3800:1e3);return()=>clearTimeout(m)},[c,l,t,k,h,o,d,a]),e.jsxs("div",{className:"thinking-trace",onKeyDown:m=>{m.key==="Escape"&&p(null)},children:[e.jsx("style",{children:`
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
`}),e.jsxs("div",{className:"ts-top",children:[e.jsxs("button",{className:"ts-toggle",type:"button","aria-controls":i,"aria-expanded":d,onClick:()=>w(!d),children:[c?e.jsx(B,{className:"ts-check",size:18}):e.jsx("span",{className:"ts-grid","aria-hidden":"true",children:Array.from({length:9},(m,j)=>e.jsx("i",{style:{animationDelay:-(j%3+Math.floor(j/3))*.18+"s"}},j))}),e.jsx("span",{className:c?"":"ts-shine",children:c?"Worked for":"Thinking"}),e.jsxs("span",{className:"ts-clock",children:[l,"s"]}),e.jsx(J,{size:14,style:{transform:d?"none":"rotate(-90deg)"}})]}),c&&e.jsx("button",{type:"button",className:"ts-replay","aria-label":"Replay",title:"Replay",onClick:()=>{n(0),p(null),f(!1),w(!0)},children:e.jsx(Q,{size:15})})]}),e.jsxs("div",{className:"ts-history",id:i,hidden:!d,children:[e.jsxs("div",{className:"ts-node",children:[e.jsxs("svg",{className:"ts-mark",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M11 21a9.5 9.5 0 1 1 10-10M2 11h9m-1-9c-4 6-4 12 0 19m4-19c1.6 2 2.5 4.4 2.7 6.5"}),e.jsx("circle",{cx:"16.5",cy:"16.5",r:"4.5"}),e.jsx("path",{d:"m20 20 3 3"})]}),e.jsx("span",{className:l<2?"ts-shine":"",children:l<2?"Searching":"Searched"}),e.jsxs("div",{className:"ts-chips",children:[be.slice(0,h?7:4).map(([m,j,M],N)=>e.jsxs("button",{type:"button",className:"ts-chip",style:{animationDelay:N%4*.09+"s"},title:M,"aria-pressed":o===N,onClick:()=>p(o===N?null:N),children:[e.jsx(ze,{name:m}),m," – ",j]},m)),e.jsx("button",{className:"ts-chip ts-more",type:"button","aria-expanded":h,onClick:()=>{h&&o>=4&&p(null),f(!h)},children:h?"Show less":"+3 more"})]}),o!==null&&e.jsxs("div",{className:"ts-note",role:"status",children:[be[o][2],e.jsx("button",{type:"button","aria-label":"Close source",onClick:()=>p(null),children:e.jsx($,{size:15})})]})]}),Se.slice(0,v+1).map((m,j)=>e.jsxs("div",{className:"ts-node "+(j===v?"ts-active":""),children:[e.jsx("span",{className:"ts-mark",children:e.jsx("i",{})}),e.jsx("span",{className:j===v?"ts-shine":"",children:m})]},m)),c&&e.jsxs("div",{className:"ts-node ts-done",children:[e.jsx(B,{className:"ts-mark ts-check",size:17}),"Finished thinking"]})]})]})}C("t",Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})));const me="rm -rf .cache/build && npm test",Y=[{id:"once",label:"Yes"},{id:"always",label:e.jsxs(e.Fragment,{children:["Yes, and don’t ask again for ",e.jsx("code",{children:"rm -rf .cache/*"})," in this project"]})},{id:"deny",label:"No, and tell the agent what to do instead"}];function Me(){const[t,a]=r.useState(0),[i,l]=r.useState(null),[n,d]=r.useState(""),[w,h]=r.useState(!1),f=r.useRef([]),o=r.useRef(null);function p(c){const v=(c+Y.length)%Y.length;a(v),f.current[v]?.focus()}function k(c){a(c),Y[c].id==="deny"?(h(!0),requestAnimationFrame(()=>o.current?.focus())):l({choice:Y[c].id})}function y(c){if(c.target!==o.current){if(c.key==="ArrowDown")p(t+1);else if(c.key==="ArrowUp")p(t-1);else if(/^[1-3]$/.test(c.key))k(Number(c.key)-1);else if(c.key==="Escape")k(2);else return;c.preventDefault()}}function b(){l(null),d(""),h(!1),a(0)}return e.jsxs("div",{className:"local-tool-confirm",children:[e.jsx("style",{children:Ae}),e.jsxs("div",{className:"surface",children:[e.jsxs("p",{className:"say",children:[e.jsx("i",{className:"dot"}),"The build cache is stale. I’ll clear it and rerun the test suite."]}),i?e.jsxs("div",{className:"enter",children:[e.jsxs("div",{className:"ran line",role:"status",children:[i.choice==="deny"?e.jsx($,{className:"bad",size:"1.1em"}):e.jsx(B,{className:"good",size:"1.1em"}),e.jsxs("span",{className:"fill",children:[i.choice==="deny"?"Declined ":"Ran ",e.jsx("code",{children:me}),e.jsx("small",{children:i.choice==="always"?" · always allowed in this project":i.choice==="once"?" · allowed once":i.note?` · “${i.note}”`:""})]}),e.jsxs("button",{type:"button",className:"ghost",onClick:b,children:[e.jsx(Q,{size:"1em"})," Ask again"]})]}),e.jsxs("p",{className:"say",children:[e.jsx("i",{className:"dot"}),i.choice==="deny"?i.note?"Understood. I’ll follow that and check with you before deleting anything.":"Okay, I won’t run it. What should I do instead?":"48 tests passed in 6.2 s. The flaky checkout test is gone."]})]}):e.jsxs("section",{className:"box enter","aria-labelledby":"tool-confirm-title",onKeyDown:y,children:[e.jsxs("header",{className:"line",children:[e.jsx(ge,{size:"1.15em"}),e.jsx("b",{id:"tool-confirm-title",className:"fill",children:"Run command"}),e.jsx("span",{className:"chip warn",children:"Deletes files"})]}),e.jsxs("pre",{className:"cmd",children:[e.jsx("span",{className:"fade",children:"$ "}),me]}),e.jsx("small",{children:"in ~/shop-api · Bash · 30 s timeout"}),e.jsx("p",{className:"ask",children:"Do you want to run this command?"}),e.jsx("div",{role:"group","aria-label":"Your answer",className:"choices",children:Y.map((c,v)=>e.jsxs("button",{type:"button",ref:m=>f.current[v]=m,className:"choice","aria-current":t===v?"true":void 0,tabIndex:t===v?0:-1,onFocus:()=>a(v),onClick:()=>k(v),children:[e.jsx("span",{className:"caret","aria-hidden":"true",children:"›"}),e.jsx("kbd",{children:v+1}),e.jsx("span",{className:"fill",children:c.label}),c.id==="deny"&&e.jsx("kbd",{children:"Esc"})]},c.id))}),w&&e.jsxs("form",{className:"note line enter",onSubmit:c=>{c.preventDefault(),l({choice:"deny",note:n.trim()})},children:[e.jsx("input",{ref:o,"aria-label":"Tell the agent what to do instead",placeholder:"e.g. Only clear .cache/build/tmp",value:n,onChange:c=>d(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(c.stopPropagation(),h(!1),p(2))}}),e.jsxs("button",{type:"submit",className:"cta",children:["Send ",e.jsx(pe,{size:"0.95em"})]})]}),e.jsx("small",{className:"hint",children:"↑ ↓ to move · Enter or 1–3 to answer"})]})]})]})}const Ae=`.local-tool-confirm {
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
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #333338;
  --shade: #2a2a2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #19191b;
    border: 1px solid #29292d;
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
    color: #d6d6da;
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
    background: color-mix(in srgb, var(--orange) 4%, #1d1d20);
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
    background: #111113;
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
    color: #c9c9ce;
  }
  .choice .caret {
    width: 0.6em;
    color: var(--blue);
    opacity: 0;
    transition: opacity 0.15s ease;
  }
  .choice[aria-current="true"] {
    background: #ffffff0f;
    color: white;
  }
  .choice[aria-current="true"] .caret {
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
    .choice:hover,
    .ghost:hover {
      background: #ffffff0f;
      color: white;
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
    background: #f2f2f3;
    color: #151518;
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
    background: #1d1d20;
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
`;C("b",Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"})));function Re(){const[t,a]=r.useState(""),[i,l]=r.useState("");return e.jsxs("div",{style:{width:325,maxWidth:"100%",borderRadius:12,border:"1px solid #8884",background:"radial-gradient(ellipse at 32% 110%,#437cd64a,transparent 52%),radial-gradient(ellipse at 60% 80%,#b363a248,transparent 43%),light-dark(white,#1c1c1e)",fontSize:13},children:[e.jsxs("div",{style:{padding:15,borderBottom:"1px solid #8883"},children:[e.jsx(X,{size:14,color:"#cc89b1"})," Quill",e.jsx("br",{}),e.jsx("small",{children:"Your writing companion"})]}),e.jsxs("div",{style:{padding:"125px 15px 15px"},children:[e.jsx("strong",{children:i||"What shall we write?"}),e.jsx("div",{style:{margin:"12px 0 24px"},children:["Polish my email","Make it shorter","Fix the tone","Draft a reply"].map(n=>e.jsx("button",{style:{padding:"5px 7px",margin:"2px",borderRadius:6,border:"1px solid #8883",background:"light-dark(#fff9,#1118)",color:"inherit",cursor:"pointer"},onClick:()=>a(n+" · "),children:n},n))}),e.jsxs("form",{style:{display:"flex"},onSubmit:n=>{n.preventDefault(),l(t),a("")},children:[e.jsx("input",{style:{background:"none",color:"inherit",border:0,flex:1},value:t,onChange:n=>a(n.target.value),placeholder:"Ask anything…"}),e.jsx("button",{title:"Set prompt",style:{background:"none",color:"inherit",border:0,cursor:"pointer"},children:e.jsx(Z,{size:16})})]})]})]})}C("w",Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"})));function Te({tone:t="neutral",size:a="sm",dot:i,live:l,icon:n,count:d,max:w=99,className:h,children:f,...o}){const p=$e.includes(t)?t:"neutral",k=a==="md"?"md":"sm",y=typeof d=="number"&&Number.isFinite(d),b=y?null:l||i?"dot":n!=null&&n!==!1?"icon":null;return!y&&!b&&(f==null||f===!1||f==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge-clean",precedence:"default",children:Le}),e.jsxs("span",{className:["ui-bdgc",h].filter(Boolean).join(" "),"data-tone":p,"data-size":k,"data-count":y?"":void 0,"data-lead":b??void 0,...o,children:[b==="dot"&&e.jsx("span",{className:"ui-bdgc__dot","data-live":l?"":void 0,"aria-hidden":"true"}),b==="icon"&&e.jsx("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:e.jsx(Oe,{icon:n})}),y?De(d,w):e.jsx("span",{className:"ui-bdgc__label",children:f})]})]})}const $e=["neutral","info","success","warning","danger","purple"],De=(t,a)=>{const i=Math.max(0,Math.floor(t)),l=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),n=d=>new Intl.NumberFormat().format(d);return i>l?`${n(l)}+`:n(i)},Ee=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Oe({icon:t}){return Ee(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...l}],n)=>r.createElement(a,{...l,key:String(i??n),..."strokeWidth"in l?{strokeWidth:Fe}:null}))}):e.jsx(e.Fragment,{children:t})}const Fe=2,Le=`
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
`;C("d",Object.freeze(Object.defineProperty({__proto__:null,Badge:Te},Symbol.toStringTag,{value:"Module"})));function Ie({tone:t="neutral",size:a="sm",dot:i,live:l,icon:n,count:d,max:w=99,className:h,children:f,...o}){const p=qe.includes(t)?t:"neutral",k=a==="md"?"md":"sm",y=typeof d=="number"&&Number.isFinite(d),b=y?null:l||i?"dot":n!=null&&n!==!1?"icon":null;return!y&&!b&&(f==null||f===!1||f==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge",precedence:"default",children:Ue}),e.jsxs("span",{className:["ui-bdg",h].filter(Boolean).join(" "),"data-tone":p,"data-size":k,"data-count":y?"":void 0,"data-lead":b??void 0,...o,children:[b==="dot"&&e.jsx("span",{className:"ui-bdg__dot","data-live":l?"":void 0,"aria-hidden":"true"}),b==="icon"&&e.jsx("span",{className:"ui-bdg__icon","aria-hidden":"true",children:e.jsx(Ye,{icon:n})}),y?Be(d,w):e.jsx("span",{className:"ui-bdg__label",children:f})]})]})}const qe=["neutral","info","success","warning","danger","purple"],Be=(t,a)=>{const i=Math.max(0,Math.floor(t)),l=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),n=d=>new Intl.NumberFormat().format(d);return i>l?`${n(l)}+`:n(i)},We=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Ye({icon:t}){return We(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...l}],n)=>r.createElement(a,{...l,key:String(i??n),..."strokeWidth"in l?{strokeWidth:Pe}:null}))}):e.jsx(e.Fragment,{children:t})}const Pe=2,Ue=`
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
`;C("e",Object.freeze(Object.defineProperty({__proto__:null,Badge:Ie},Symbol.toStringTag,{value:"Module"})));const xe=["Thinking","Searching the web","Reading sources","Writing response"],Ve=Array.from({length:8},(t,a)=>a),Ge=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function He({phases:t=xe,interval:a=2200,phase:i,loop:l=!1,done:n=!1,doneLabel:d=o=>`Thought for ${Ge(o)}`,size:w="md",variant:h="pill",className:f}){const o=Array.isArray(t)?t.map(u=>String(u??"")):[],p=o.length?o:xe.slice(0,1),k=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[y,b]=r.useState(0),[c,v]=r.useState(()=>Date.now()),[m,j]=r.useState(null),M=m??Math.max(1,Math.round((Date.now()-c)/1e3));n&&m===null&&j(M),!n&&m!==null&&(j(null),v(Date.now()),b(0)),r.useEffect(()=>{if(n||i!==void 0&&Number.isFinite(i)||p.length<2)return;const u=window.setInterval(()=>{b(g=>g+1<p.length?g+1:l?0:g)},k);return()=>window.clearInterval(u)},[n,i,p.length,k,l]);const N=i!==void 0&&Number.isFinite(i)?Math.floor(i):y,W=Math.min(Math.max(N,0),Math.max(p.length-1,0)),A=String((n?typeof d=="function"?d(M):d:p[W])??""),[s,D]=r.useState({key:0,text:A}),[R,E]=r.useState(null);A!==s.text&&(E(s),D({key:s.key+1,text:A}));const _=r.useRef(null),O=r.useRef(null),P=r.useRef(null),F=r.useRef(!1),S=r.useRef(n).current&&n&&s.key===0,L=r.useRef(()=>{});return L.current=()=>{const u=_.current,g=O.current,U=P.current;if(!u||!g||!U)return;const T=U.scrollWidth+1,z=u.parentElement,V={width:g.style.width,transition:g.style.transition};g.style.transition="none",g.style.width=`${T}px`;const I=z?getComputedStyle(z):null,ee=z&&I?z.clientWidth-parseFloat(I.paddingLeft)-parseFloat(I.paddingRight):0,q=z?Math.floor(ee-(u.offsetWidth-g.offsetWidth)):T;g.style.width=V.width,g.getBoundingClientRect(),g.style.transition=V.transition;const G=q>0&&T>q;u.toggleAttribute("data-cut",G),g.style.width=`${G?q:T}px`},r.useLayoutEffect(()=>{const u=O.current;!u||S||(F.current||(u.style.transition="none"),L.current(),F.current||(u.getBoundingClientRect(),u.style.transition="",F.current=!0))},[s.key,S]),r.useEffect(()=>{const u=_.current?.parentElement;if(S||!u||typeof ResizeObserver>"u")return;const g=new ResizeObserver(()=>L.current());return g.observe(u),()=>g.disconnect()},[S]),e.jsxs("span",{ref:_,className:["ui-tlc",f].filter(Boolean).join(" "),"data-size":w,"data-variant":h,"data-done":n||void 0,"data-still":S||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Ke}),e.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Ve.map(u=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${u*45} 8 8)`,style:{animationDelay:`${(u-8)*100}ms`}},u))}),e.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:O,className:"ui-tlc__text",children:[R&&e.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>E(null),children:R.text},R.key),e.jsx("span",{ref:P,className:["ui-tlc__label",s.key>0&&"ui-tlc__label--in",!n&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":s.text,title:s.text,dir:"auto",children:s.text},s.key)]})]})}const Ke=`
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
`;C("f",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:He},Symbol.toStringTag,{value:"Module"})));const ve=["Thinking","Searching the web","Reading sources","Writing response"],Xe=Array.from({length:8},(t,a)=>a),Je=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function Ze({phases:t=ve,interval:a=2200,phase:i,loop:l=!1,done:n=!1,doneLabel:d=o=>`Thought for ${Je(o)}`,size:w="md",variant:h="pill",className:f}){const o=Array.isArray(t)?t.map(u=>String(u??"")):[],p=o.length?o:ve.slice(0,1),k=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[y,b]=r.useState(0),[c,v]=r.useState(()=>Date.now()),[m,j]=r.useState(null),M=m??Math.max(1,Math.round((Date.now()-c)/1e3));n&&m===null&&j(M),!n&&m!==null&&(j(null),v(Date.now()),b(0)),r.useEffect(()=>{if(n||i!==void 0&&Number.isFinite(i)||p.length<2)return;const u=window.setInterval(()=>{b(g=>g+1<p.length?g+1:l?0:g)},k);return()=>window.clearInterval(u)},[n,i,p.length,k,l]);const N=i!==void 0&&Number.isFinite(i)?Math.floor(i):y,W=Math.min(Math.max(N,0),Math.max(p.length-1,0)),A=String((n?typeof d=="function"?d(M):d:p[W])??""),[s,D]=r.useState({key:0,text:A}),[R,E]=r.useState(null);A!==s.text&&(E(s),D({key:s.key+1,text:A}));const _=r.useRef(null),O=r.useRef(null),P=r.useRef(null),F=r.useRef(!1),S=r.useRef(n).current&&n&&s.key===0,L=r.useRef(()=>{});return L.current=()=>{const u=_.current,g=O.current,U=P.current;if(!u||!g||!U)return;const T=U.scrollWidth+1,z=u.parentElement,V={width:g.style.width,transition:g.style.transition};g.style.transition="none",g.style.width=`${T}px`;const I=z?getComputedStyle(z):null,ee=z&&I?z.clientWidth-parseFloat(I.paddingLeft)-parseFloat(I.paddingRight):0,q=z?Math.floor(ee-(u.offsetWidth-g.offsetWidth)):T;g.style.width=V.width,g.getBoundingClientRect(),g.style.transition=V.transition;const G=q>0&&T>q;u.toggleAttribute("data-cut",G),g.style.width=`${G?q:T}px`},r.useLayoutEffect(()=>{const u=O.current;!u||S||(F.current||(u.style.transition="none"),L.current(),F.current||(u.getBoundingClientRect(),u.style.transition="",F.current=!0))},[s.key,S]),r.useEffect(()=>{const u=_.current?.parentElement;if(S||!u||typeof ResizeObserver>"u")return;const g=new ResizeObserver(()=>L.current());return g.observe(u),()=>g.disconnect()},[S]),e.jsxs("span",{ref:_,className:["ui-tl",f].filter(Boolean).join(" "),"data-size":w,"data-variant":h,"data-done":n||void 0,"data-still":S||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader",precedence:"default",children:Qe}),e.jsxs("span",{className:"ui-tl__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tl__spinner",viewBox:"0 0 16 16",children:Xe.map(u=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${u*45} 8 8)`,style:{animationDelay:`${(u-8)*100}ms`}},u))}),e.jsx("svg",{className:"ui-tl__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:O,className:"ui-tl__text",children:[R&&e.jsx("span",{className:"ui-tl__label ui-tl__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>E(null),children:R.text},R.key),e.jsx("span",{ref:P,className:["ui-tl__label",s.key>0&&"ui-tl__label--in",!n&&"ui-tl__shine"].filter(Boolean).join(" "),"data-text":s.text,title:s.text,dir:"auto",children:s.text},s.key)]})]})}const Qe=`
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
`;C("g",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:Ze},Symbol.toStringTag,{value:"Module"})))})}}));
