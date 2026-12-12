System.register(["./runtime.js","./_logos.js"],(function($,Vt){"use strict";var s,e,ne,oe,se,Q,q,ce,D,le,ue,ee,de,te,he,pe,G;return{setters:[N=>{s=N.r,e=N.j,ne=N.g,oe=N._,se=N.$,Q=N.s,q=N.d,ce=N.a0,D=N.X,le=N.e,ue=N.a1,ee=N.a2,de=N.D,te=N.A,he=N.p,pe=N.m},N=>{G=N.l}],execute:(function(){function N(){const[t,a]=s.useState(null),[i,o]=s.useState(!1),n="Alfama is a good fit for a team of twelve. The apartments are close together and the neighbourhood is easy to explore on foot.";return e.jsxs("div",{style:{maxWidth:580,width:"100%",padding:20,background:"light-dark(white,#1d1d1f)",border:"1px solid #8883",borderRadius:12,fontSize:13,lineHeight:1.55},children:[e.jsx("strong",{style:{fontSize:15},children:"Where should we hold the team offsite in Lisbon?"}),e.jsx("div",{style:{display:"flex",gap:6,margin:"16px 0"},children:[[ne,"Notion","Team offsite budget","€2,950 for three nights"],[oe,"Slack","Availability poll","All twelve are free in May"],[se,"Guide","Alfama district","Cafés, cobbled lanes and views"]].map(([l,f,g,h],b)=>e.jsxs("button",{style:{flex:1,border:"1px solid #8883",background:t===b?"#8882":"transparent",borderRadius:9,padding:9,textAlign:"left",color:"inherit",cursor:"pointer",font:"inherit"},onClick:()=>a(b===t?null:b),children:[e.jsxs("small",{children:[e.jsx(l,{size:12})," ",f]}),e.jsx("br",{}),b===t?h:g]},f))}),e.jsxs("small",{children:[e.jsx(Q,{color:"#5db4ff",size:14})," Answer"]}),e.jsx("p",{children:n}),e.jsxs("ul",{children:[e.jsx("li",{children:"Dates · May 14–16 works for the entire team."}),e.jsx("li",{children:"Stay · Two apartments for €2,680 in total."}),e.jsx("li",{children:"Travel · Take the tram to the old town."})]}),e.jsx("button",{style:{background:"transparent",color:"inherit",border:0,cursor:"pointer"},title:"Copy answer",onClick:async()=>{await navigator.clipboard.writeText(n),o(!0)},children:i?e.jsx(q,{size:16}):e.jsx(ce,{size:16})})]})}$("a",Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})));const Y={Gmail:"google-gmail-2020",Slack:"slack-icon",ClickUp:"clickup-icon"};function ge({name:t}){const a=G.icons[Y[t]],i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(a.width||G.width)+" "+(a.height||G.height)+'">'+a.body+"</svg>";return e.jsx("img",{alt:t,width:"16",height:"16",src:"data:image/svg+xml,"+encodeURIComponent(i)})}function Ae({onSend:t}){const[a,i]=s.useState(""),[o,n]=s.useState("Auto"),[l,f]=s.useState(!1),[g,h]=s.useState(""),[b,r]=s.useState(""),[c,p]=s.useState([]),[d,y]=s.useState(""),[S,m]=s.useState([]),j=s.useRef(),C=s.useRef();function w(u){u.preventDefault(),a.trim()&&(t?.({message:a,model:o,approval:l,files:c,folder:d,connected:S}),r(t?"Sent":(l?"Approval requested":"Local preview")+" · "+a),i(""),p([]),h(""))}function v(u,z,M,R){return g===u&&e.jsxs("div",{className:"ac-menu",children:[z.map(A=>e.jsxs("button",{type:"button",onClick:()=>R(A),children:[Y[A]&&e.jsx(ge,{name:A}),A,M.includes(A)&&e.jsx(q,{size:14})]},A)),e.jsxs("button",{type:"button",onClick:()=>h(""),children:[e.jsx(D,{size:14})," Close"]})]})}const x=u=>h(g===u?"":u);return e.jsxs("form",{className:"ac-box",onSubmit:w,onKeyDown:u=>{u.key==="Escape"&&h("")},onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||h("")},children:[e.jsx("style",{children:`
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
 `}),e.jsx("input",{hidden:!0,type:"file",multiple:!0,ref:j,onChange:u=>{p(Array.from(u.target.files)),u.target.value=""}}),e.jsx("input",{hidden:!0,type:"file",webkitdirectory:"",ref:C,onChange:u=>{y(u.target.files[0]?.webkitRelativePath.split("/")[0]||""),u.target.value=""}}),e.jsxs("div",{className:"ac-write",children:[b&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>r(""),children:[b,e.jsx(D,{size:14})]}),c.length>0&&e.jsxs("button",{type:"button",className:"ac-note",onClick:()=>p([]),children:[c.map(u=>u.name).join(", "),e.jsx(D,{size:14})]}),e.jsx("textarea",{placeholder:"Start by typing...","aria-label":"Message",value:a,onChange:u=>i(u.target.value),onKeyDown:u=>{u.key==="Enter"&&!u.shiftKey&&!u.nativeEvent.isComposing&&w(u)}}),e.jsxs("div",{className:"ac-row",children:[e.jsx("button",{type:"button",title:"Attach files",onClick:()=>j.current.click(),children:e.jsx(le,{size:19})}),e.jsxs("button",{type:"button",title:"Request approval","aria-pressed":l,onClick:()=>f(!l),children:[e.jsx(ue,{size:18}),e.jsx("span",{className:"ac-long",children:"Request approval"})]}),e.jsxs("div",{className:"ac-place",style:{marginLeft:"auto"},children:[e.jsxs("button",{className:"ac-model",type:"button",onClick:()=>x("models"),children:[o,e.jsx(ee,{size:15})]}),v("models",["Auto","Fast","Reasoning"],[o],u=>{n(u),h("")})]}),e.jsx("button",{type:"button",title:"Voice input",onClick:()=>r("Voice input needs a speech provider in your app."),children:e.jsx(de,{size:19})}),e.jsx("button",{className:"ac-send",disabled:!a.trim(),title:"Send",children:e.jsx(te,{size:19})})]})]}),e.jsxs("div",{className:"ac-bottom",children:[e.jsxs("button",{type:"button",title:d||"Work in a folder",onClick:()=>d?y(""):C.current.click(),children:[e.jsx(he,{size:18,fill:"#31bdff",color:"#31bdff"}),e.jsx("span",{className:"ac-long",children:d?d.slice(0,16)+" ×":"Work in a folder"})]}),e.jsxs("div",{className:"ac-place",children:[e.jsxs("button",{type:"button",title:"Connect apps",onClick:()=>x("apps"),children:[e.jsx("span",{className:"ac-long",children:S.length?S.length+" selected":"Connect apps"}),Object.keys(Y).map(u=>e.jsx(ge,{name:u},u))]}),v("apps",Object.keys(Y),S,u=>m(S.includes(u)?S.filter(z=>z!==u):[...S,u]))]})]})]})}$("c",Object.freeze(Object.defineProperty({__proto__:null,default:Ae},Symbol.toStringTag,{value:"Module"})));const fe=[["Slack","#team-offsite","12 people confirmed. The team prefers a walkable neighbourhood."],["X","@lisbonguide","Start the morning walk at the Miradouro de Santa Luzia."],["Notion","Offsite plan","14–16 May · Two nights, shared houses and a team dinner."],["Wikipedia","Lisbon","Alfama sits between São Jorge Castle and the river."],["Maps","Alfama","The meeting point is an 8-minute walk from the waterfront."],["Calendar","Team dates","Everyone is free on Friday afternoon for the workshop."],["Mail","Group rates","Two neighbouring apartments are available for the group."]],$e=["Reading 7 sources about the trip","Comparing Alfama and Bairro Alto","Checking dates against the team calendar","Putting together two options"];function Ee({name:t}){return t==="Slack"?e.jsx("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:["#36c5f0","#2eb67d","#ecb22e","#e01e5a"].map((a,i)=>e.jsxs("g",{fill:a,transform:"rotate("+90*i+" 10 10)",children:[e.jsx("rect",{x:"2",y:"6",width:"7.5",height:"3.5",rx:"1.75"}),e.jsx("path",{d:"M9.5 5.5H7.75A1.75 1.75 0 1 1 9.5 3.75Z"})]},a))}):t==="X"?e.jsx("svg",{className:"ts-logo",style:{background:"#060606"},viewBox:"0 0 20 20",children:e.jsx("path",{fill:"white",d:"M4 4h3.9l3.2 4.4L15 4h1.3l-4.6 5.2L16.6 16h-4l-3.4-4.8L5 16H3.7l4.9-5.6zm2 1 7.1 10h1.5L7.4 5z"})}):t==="Notion"?e.jsxs("svg",{className:"ts-logo",viewBox:"0 0 20 20",children:[e.jsx("path",{fill:"none",stroke:"black",strokeWidth:"1.4",strokeLinejoin:"round",d:"M2.5 3.5 14 2.6 17.5 5v11.5L6 17.4l-3.5-3zm0 0L6 6l11.5-1M6 6v11.4"}),e.jsx("text",{x:"7",y:"15",fontFamily:"Georgia,serif",fontWeight:"bold",fontSize:"11",fill:"black",children:"N"})]}):e.jsx("span",{className:"ts-logo",style:{color:{Maps:"#178356",Calendar:"#2563eb",Mail:"#d63535"}[t]||"#131315"},children:t==="Calendar"?"14":t[0]})}function Te({loop:t=!0,onDone:a}){const i=s.useId(),[o,n]=s.useState(0),[l,f]=s.useState(!0),[g,h]=s.useState(!1),[b,r]=s.useState(null),[c,p]=s.useState(!1),d=10,y=o>=d,S=Math.floor(o/2)-1;return s.useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)"),j=()=>p(m.matches);return j(),m.addEventListener("change",j),()=>m.removeEventListener("change",j)},[]),s.useEffect(()=>{if(y&&(!t||c||b!==null||g||!l))return;const m=setTimeout(()=>{n(y?0:o+1),o===d-1&&a?.(d)},y?3800:1e3);return()=>clearTimeout(m)},[y,o,t,c,g,b,l,a]),e.jsxs("div",{className:"thinking-trace",onKeyDown:m=>{m.key==="Escape"&&r(null)},children:[e.jsx("style",{children:`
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
`}),e.jsxs("div",{className:"ts-top",children:[e.jsxs("button",{className:"ts-toggle",type:"button","aria-controls":i,"aria-expanded":l,onClick:()=>f(!l),children:[y?e.jsx(q,{className:"ts-check",size:18}):e.jsx("span",{className:"ts-grid","aria-hidden":"true",children:Array.from({length:9},(m,j)=>e.jsx("i",{style:{animationDelay:-(j%3+Math.floor(j/3))*.18+"s"}},j))}),e.jsx("span",{className:y?"":"ts-shine",children:y?"Worked for":"Thinking"}),e.jsxs("span",{className:"ts-clock",children:[o,"s"]}),e.jsx(ee,{size:14,style:{transform:l?"none":"rotate(-90deg)"}})]}),y&&e.jsx("button",{type:"button",className:"ts-replay","aria-label":"Replay",title:"Replay",onClick:()=>{n(0),r(null),h(!1),f(!0)},children:e.jsx(pe,{size:15})})]}),e.jsxs("div",{className:"ts-history",id:i,hidden:!l,children:[e.jsxs("div",{className:"ts-node",children:[e.jsxs("svg",{className:"ts-mark",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M11 21a9.5 9.5 0 1 1 10-10M2 11h9m-1-9c-4 6-4 12 0 19m4-19c1.6 2 2.5 4.4 2.7 6.5"}),e.jsx("circle",{cx:"16.5",cy:"16.5",r:"4.5"}),e.jsx("path",{d:"m20 20 3 3"})]}),e.jsx("span",{className:o<2?"ts-shine":"",children:o<2?"Searching":"Searched"}),e.jsxs("div",{className:"ts-chips",children:[fe.slice(0,g?7:4).map(([m,j,C],w)=>e.jsxs("button",{type:"button",className:"ts-chip",style:{animationDelay:w%4*.09+"s"},title:C,"aria-pressed":b===w,onClick:()=>r(b===w?null:w),children:[e.jsx(Ee,{name:m}),m," – ",j]},m)),e.jsx("button",{className:"ts-chip ts-more",type:"button","aria-expanded":g,onClick:()=>{g&&b>=4&&r(null),h(!g)},children:g?"Show less":"+3 more"})]}),b!==null&&e.jsxs("div",{className:"ts-note",role:"status",children:[fe[b][2],e.jsx("button",{type:"button","aria-label":"Close source",onClick:()=>r(null),children:e.jsx(D,{size:15})})]})]}),$e.slice(0,S+1).map((m,j)=>e.jsxs("div",{className:"ts-node "+(j===S?"ts-active":""),children:[e.jsx("span",{className:"ts-mark",children:e.jsx("i",{})}),e.jsx("span",{className:j===S?"ts-shine":"",children:m})]},m)),y&&e.jsxs("div",{className:"ts-node ts-done",children:[e.jsx(q,{className:"ts-mark ts-check",size:17}),"Finished thinking"]})]})]})}$("t",Object.freeze(Object.defineProperty({__proto__:null,default:Te},Symbol.toStringTag,{value:"Module"})));function Le(){const[t,a]=s.useState(""),[i,o]=s.useState("");return e.jsxs("div",{style:{width:325,maxWidth:"100%",borderRadius:12,border:"1px solid #8884",background:"radial-gradient(ellipse at 32% 110%,#437cd64a,transparent 52%),radial-gradient(ellipse at 60% 80%,#b363a248,transparent 43%),light-dark(white,#1c1c1e)",fontSize:13},children:[e.jsxs("div",{style:{padding:15,borderBottom:"1px solid #8883"},children:[e.jsx(Q,{size:14,color:"#cc89b1"})," Quill",e.jsx("br",{}),e.jsx("small",{children:"Your writing companion"})]}),e.jsxs("div",{style:{padding:"125px 15px 15px"},children:[e.jsx("strong",{children:i||"What shall we write?"}),e.jsx("div",{style:{margin:"12px 0 24px"},children:["Polish my email","Make it shorter","Fix the tone","Draft a reply"].map(n=>e.jsx("button",{style:{padding:"5px 7px",margin:"2px",borderRadius:6,border:"1px solid #8883",background:"light-dark(#fff9,#1118)",color:"inherit",cursor:"pointer"},onClick:()=>a(n+" · "),children:n},n))}),e.jsxs("form",{style:{display:"flex"},onSubmit:n=>{n.preventDefault(),o(t),a("")},children:[e.jsx("input",{style:{background:"none",color:"inherit",border:0,flex:1},value:t,onChange:n=>a(n.target.value),placeholder:"Ask anything…"}),e.jsx("button",{title:"Set prompt",style:{background:"none",color:"inherit",border:0,cursor:"pointer"},children:e.jsx(te,{size:16})})]})]})]})}$("w",Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})));function be({name:t,src:a,size:i=32,shape:o,status:n,kind:l="person",seed:f,color:g,working:h,className:b,style:r,...c}){const[p,d]=s.useState(null),[y,S]=s.useState(null),m=l==="agent",j=me.includes(i)?i:32,C=o==="circle"||o==="square"?o:m?"square":"circle",w=(f??t??"").trim(),v=!!a&&p!==a,x=v&&y===a,u=t?.trim(),z=c["aria-label"]??(u?n&&ae[n]?`${u}, ${ae[n]}`:u:void 0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar-clean",precedence:"default",children:_e}),e.jsxs("span",{className:["ui-avtc",b].filter(Boolean).join(" "),"data-size":j,"data-shape":C,"data-kind":m?"agent":"person","data-hue":m||!w?void 0:Ie(w),"data-ready":x?"":void 0,"data-working":m&&h?"":void 0,role:z?"img":void 0,"aria-label":z,"aria-hidden":z?void 0:!0,style:m&&g?{"--ui-avtc-mark":g,...r}:r,...c,children:[e.jsxs("span",{className:"ui-avtc__face",children:[m?e.jsx(Pe,{cells:De(w||"agent")}):e.jsx(Oe,{name:t??""}),v&&e.jsx("img",{className:"ui-avtc__img",src:a,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>S(a),onError:()=>d(a),ref:M=>{M?.complete&&M.naturalWidth>0&&S(a)}})]}),n&&ae[n]&&e.jsx("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}function Re({max:t=4,size:a=32,total:i,className:o,children:n,...l}){const f=s.Children.toArray(n).filter(s.isValidElement),g=me.includes(a)?a:32,h=Math.max(1,Math.floor(Number.isFinite(t)?t:4)),b=Math.max(f.length,Math.floor(Number.isFinite(i)?i:0)),r=f.slice(0,h),c=b-r.length,p=r[r.length-1]?.props.shape??(r[r.length-1]?.props.kind==="agent"?"square":"circle");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar-clean",precedence:"default",children:_e}),e.jsxs("div",{role:"group",className:["ui-avtc__group",o].filter(Boolean).join(" "),"data-size":g,...l,children:[r.map(d=>d.type===be?s.cloneElement(d,{size:g}):d),c>0&&e.jsx("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":`${new Intl.NumberFormat().format(c)} more`,children:c>99?"99+":`+${c}`})]})]})}const me=[20,24,32,40],ae={online:"online",away:"away",busy:"busy"},Ie=t=>{let a=7;for(const i of t)a=a*31+i.codePointAt(0)>>>0;return String(a%8)};let K;const ve=t=>{if(K===void 0){const a=Intl.Segmenter;K=a?new a(void 0,{granularity:"grapheme"}):null}return K?Array.from(K.segment(t),a=>a.segment):Array.from(t)},xe=/[\p{L}\p{N}]/u,We=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Be=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Fe(t){const a=t.trim().split(/\s+/).filter(Boolean);if(!a.length)return"";const i=ve(a[0])[0];if(i&&We.test(i)&&!xe.test(i))return i;const o=a.filter((l,f,g)=>!(f>0&&f===g.length-1&&Be.test(l))).map(l=>ve(l).find(f=>xe.test(f))).filter(l=>!!l);return o.length?(o.length>1?o[0]+o[o.length-1]:o[0]).toLocaleUpperCase():i??""}function Oe({name:t}){const a=Fe(t);return e.jsx("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:a||e.jsxs("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})}const qe=[0,120,240,120,240,360,240,360,480],De=t=>{let a=0;for(const i of t)a=a*31+i.charCodeAt(0)>>>0;for(let i=0;i<64;i++){const o=a>>i%26&63,n=[0,1,2].flatMap(l=>{const f=o>>l*2&1,g=o>>l*2+1&1;return[f,g,f]});if(n.filter(Boolean).length>=5)return n;a=a*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Pe({cells:t}){return e.jsx("span",{className:"ui-avtc__mark","aria-hidden":"true",children:t.map((a,i)=>e.jsx("i",{"data-on":a?"":void 0,style:{animationDelay:`${qe[i]}ms`}},i))})}const _e=`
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
`;$("b",Object.freeze(Object.defineProperty({__proto__:null,Avatar:be,AvatarGroup:Re},Symbol.toStringTag,{value:"Module"})));function ke({name:t,src:a,size:i=32,shape:o,status:n,kind:l="person",seed:f,color:g,working:h,className:b,style:r,...c}){const[p,d]=s.useState(null),[y,S]=s.useState(null),m=l==="agent",j=we.includes(i)?i:32,C=o==="circle"||o==="square"?o:m?"square":"circle",w=(f??t??"").trim(),v=!!a&&p!==a,x=v&&y===a,u=t?.trim(),z=c["aria-label"]??(u?n&&ie[n]?`${u}, ${ie[n]}`:u:void 0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar",precedence:"default",children:Se}),e.jsxs("span",{className:["ui-avt",b].filter(Boolean).join(" "),"data-size":j,"data-shape":C,"data-kind":m?"agent":"person","data-hue":m||!w?void 0:Ue(w),"data-ready":x?"":void 0,"data-working":m&&h?"":void 0,role:z?"img":void 0,"aria-label":z,"aria-hidden":z?void 0:!0,style:m&&g?{"--ui-avt-mark":g,...r}:r,...c,children:[e.jsxs("span",{className:"ui-avt__face",children:[m?e.jsx(Je,{cells:Ze(w||"agent")}):e.jsx(Ke,{name:t??""}),v&&e.jsx("img",{className:"ui-avt__img",src:a,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>S(a),onError:()=>d(a),ref:M=>{M?.complete&&M.naturalWidth>0&&S(a)}})]}),n&&ie[n]&&e.jsx("span",{className:"ui-avt__status","data-status":n,"aria-hidden":"true"})]})]})}function Ve({max:t=4,size:a=32,total:i,className:o,children:n,...l}){const f=s.Children.toArray(n).filter(s.isValidElement),g=we.includes(a)?a:32,h=Math.max(1,Math.floor(Number.isFinite(t)?t:4)),b=Math.max(f.length,Math.floor(Number.isFinite(i)?i:0)),r=f.slice(0,h),c=b-r.length,p=r[r.length-1]?.props.shape??(r[r.length-1]?.props.kind==="agent"?"square":"circle");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar",precedence:"default",children:Se}),e.jsxs("div",{role:"group",className:["ui-avt__group",o].filter(Boolean).join(" "),"data-size":g,...l,children:[r.map(d=>d.type===ke?s.cloneElement(d,{size:g}):d),c>0&&e.jsx("span",{className:"ui-avt__more","data-shape":p,role:"img","aria-label":`${new Intl.NumberFormat().format(c)} more`,children:c>99?"99+":`+${c}`})]})]})}const we=[20,24,32,40],ie={online:"online",away:"away",busy:"busy"},Ue=t=>{let a=7;for(const i of t)a=a*31+i.codePointAt(0)>>>0;return String(a%8)};let X;const ye=t=>{if(X===void 0){const a=Intl.Segmenter;X=a?new a(void 0,{granularity:"grapheme"}):null}return X?Array.from(X.segment(t),a=>a.segment):Array.from(t)},je=/[\p{L}\p{N}]/u,He=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Ge=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Ye(t){const a=t.trim().split(/\s+/).filter(Boolean);if(!a.length)return"";const i=ye(a[0])[0];if(i&&He.test(i)&&!je.test(i))return i;const o=a.filter((l,f,g)=>!(f>0&&f===g.length-1&&Ge.test(l))).map(l=>ye(l).find(f=>je.test(f))).filter(l=>!!l);return o.length?(o.length>1?o[0]+o[o.length-1]:o[0]).toLocaleUpperCase():i??""}function Ke({name:t}){const a=Ye(t);return e.jsx("span",{className:"ui-avt__initials",dir:"auto","aria-hidden":"true",children:a||e.jsxs("svg",{className:"ui-avt__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})}const Xe=[0,120,240,120,240,360,240,360,480],Ze=t=>{let a=0;for(const i of t)a=a*31+i.charCodeAt(0)>>>0;for(let i=0;i<64;i++){const o=a>>i%26&63,n=[0,1,2].flatMap(l=>{const f=o>>l*2&1,g=o>>l*2+1&1;return[f,g,f]});if(n.filter(Boolean).length>=5)return n;a=a*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Je({cells:t}){return e.jsx("span",{className:"ui-avt__mark","aria-hidden":"true",children:t.map((a,i)=>e.jsx("i",{"data-on":a?"":void 0,style:{animationDelay:`${Xe[i]}ms`}},i))})}const Se=`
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
`;$("d",Object.freeze(Object.defineProperty({__proto__:null,Avatar:ke,AvatarGroup:Ve},Symbol.toStringTag,{value:"Module"})));function Qe({tone:t="neutral",size:a="sm",dot:i,live:o,icon:n,count:l,max:f=99,className:g,children:h,...b}){const r=et.includes(t)?t:"neutral",c=a==="md"?"md":"sm",p=typeof l=="number"&&Number.isFinite(l),d=p?null:o||i?"dot":n!=null&&n!==!1?"icon":null;return!p&&!d&&(h==null||h===!1||h==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge-clean",precedence:"default",children:nt}),e.jsxs("span",{className:["ui-bdgc",g].filter(Boolean).join(" "),"data-tone":r,"data-size":c,"data-count":p?"":void 0,"data-lead":d??void 0,...b,children:[d==="dot"&&e.jsx("span",{className:"ui-bdgc__dot","data-live":o?"":void 0,"aria-hidden":"true"}),d==="icon"&&e.jsx("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:e.jsx(it,{icon:n})}),p?tt(l,f):e.jsx("span",{className:"ui-bdgc__label",children:h})]})]})}const et=["neutral","info","success","warning","danger","purple"],tt=(t,a)=>{const i=Math.max(0,Math.floor(t)),o=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),n=l=>new Intl.NumberFormat().format(l);return i>o?`${n(o)}+`:n(i)},at=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function it({icon:t}){return at(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...o}],n)=>s.createElement(a,{...o,key:String(i??n),..."strokeWidth"in o?{strokeWidth:rt}:null}))}):e.jsx(e.Fragment,{children:t})}const rt=2,nt=`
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
`;$("e",Object.freeze(Object.defineProperty({__proto__:null,Badge:Qe},Symbol.toStringTag,{value:"Module"})));function ot({tone:t="neutral",size:a="sm",dot:i,live:o,icon:n,count:l,max:f=99,className:g,children:h,...b}){const r=st.includes(t)?t:"neutral",c=a==="md"?"md":"sm",p=typeof l=="number"&&Number.isFinite(l),d=p?null:o||i?"dot":n!=null&&n!==!1?"icon":null;return!p&&!d&&(h==null||h===!1||h==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-badge",precedence:"default",children:ht}),e.jsxs("span",{className:["ui-bdg",g].filter(Boolean).join(" "),"data-tone":r,"data-size":c,"data-count":p?"":void 0,"data-lead":d??void 0,...b,children:[d==="dot"&&e.jsx("span",{className:"ui-bdg__dot","data-live":o?"":void 0,"aria-hidden":"true"}),d==="icon"&&e.jsx("span",{className:"ui-bdg__icon","aria-hidden":"true",children:e.jsx(ut,{icon:n})}),p?ct(l,f):e.jsx("span",{className:"ui-bdg__label",children:h})]})]})}const st=["neutral","info","success","warning","danger","purple"],ct=(t,a)=>{const i=Math.max(0,Math.floor(t)),o=Math.max(0,Math.floor(Number.isFinite(a)?a:99)),n=l=>new Intl.NumberFormat().format(l);return i>o?`${n(o)}+`:n(i)},lt=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function ut({icon:t}){return lt(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...o}],n)=>s.createElement(a,{...o,key:String(i??n),..."strokeWidth"in o?{strokeWidth:dt}:null}))}):e.jsx(e.Fragment,{children:t})}const dt=2,ht=`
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
`;$("f",Object.freeze(Object.defineProperty({__proto__:null,Badge:ot},Symbol.toStringTag,{value:"Module"})));function pt({items:t,separator:a="slash",maxItems:i=4,className:o,"aria-label":n="Breadcrumb",ref:l,...f}){const g=s.useRef(null),h=t.length,b=h>Math.max(2,i)?h-Math.max(2,i):0,[r,c]=s.useState(0),[,p]=s.useState(0),d=t.map(v=>v.label).join("\0")+`|${i}`,[y,S]=s.useState(d);y!==d&&(S(d),c(0));const m=Math.min(Math.max(0,h-2),b+r),j=t.slice(1,1+m);if(s.useLayoutEffect(()=>{const v=g.current;!v||m>=h-2||ft(v)>v.clientWidth+1&&c(x=>x+1)}),s.useEffect(()=>{const v=g.current;if(!v||typeof ResizeObserver>"u")return;let x=v.clientWidth;const u=new ResizeObserver(()=>{Math.abs(v.clientWidth-x)<1||(x=v.clientWidth,c(0),p(x))});return u.observe(v),()=>u.disconnect()},[h===0]),h===0)return null;const C=v=>e.jsx("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:a==="slash"?"/":a==="chevron"?e.jsx(_t,{}):a},v),w=[];return t.forEach((v,x)=>{if(x>0&&x<=m){x===1&&(w.push(C("s-more")),w.push(e.jsx("li",{className:"ui-bcrc__item",children:e.jsx(mt,{items:j})},"more")));return}x>0&&w.push(C(`s-${x}`));const u=x===h-1;w.push(e.jsx("li",{className:"ui-bcrc__item","data-current":u||void 0,children:e.jsx(gt,{item:v,current:u})},`${x}-${v.label}`))}),e.jsxs("nav",{...f,ref:l,"aria-label":n,className:["ui-bcrc",o].filter(Boolean).join(" "),"data-tight":m>=h-2&&h>2?"":void 0,children:[e.jsx("style",{href:"ui-breadcrumb-clean",precedence:"default",children:yt}),e.jsx("ol",{ref:g,className:"ui-bcrc__list",children:w})]})}function gt({item:t,current:a}){const i=e.jsxs(e.Fragment,{children:[t.icon!=null&&e.jsx("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:e.jsx(Ne,{icon:t.icon})}),e.jsx("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:t.label})]});return a?e.jsx("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:Z(t.label),children:i}):t.href?e.jsx("a",{className:"ui-bcrc__link",href:t.href,onClick:t.onClick,onPointerEnter:Z(t.label),children:i}):t.onClick?e.jsx("button",{type:"button",className:"ui-bcrc__link",onClick:t.onClick,onPointerEnter:Z(t.label),children:i}):e.jsx("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:Z(t.label),children:i})}const Z=t=>a=>{const i=a.currentTarget.querySelector("[data-label]");i&&(i.scrollWidth>i.clientWidth+1?a.currentTarget.title=t:a.currentTarget.removeAttribute("title"))};function ft(t){let a=0;for(const i of Array.from(t.children)){const o=i.querySelector("[data-label]"),n=i.getBoundingClientRect().width;a+=o?n-o.getBoundingClientRect().width+Math.min(o.scrollWidth,bt):n}return a}const bt=200;function mt({items:t}){const a=s.useId(),[i,o]=s.useState(!1),n=s.useRef(null),l=s.useRef(null),f=()=>Array.from(l.current?.querySelectorAll("[role='menuitem']")??[]),g=r=>{o(!1),r&&n.current?.focus({preventScroll:!0})};s.useLayoutEffect(()=>{const r=l.current,c=n.current;if(!i||!r||!c)return;"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover();const p=()=>vt(r,c.getBoundingClientRect());return p(),f()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in r&&r.isConnected&&r.matches(":popover-open")&&r.hidePopover()}},[i]),s.useEffect(()=>{if(!i)return;const r=c=>{const p=c.target;!l.current?.contains(p)&&!n.current?.contains(p)&&o(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[i]);const h=r=>{const c=f(),p=c.indexOf(document.activeElement),d=y=>c[(y+c.length)%c.length]?.focus();if(r.key==="ArrowDown")d(p+1);else if(r.key==="ArrowUp")d(p-1);else if(r.key==="Home")d(0);else if(r.key==="End")d(c.length-1);else if(r.key==="Escape")g(!0);else return r.key==="Tab"?o(!1):void 0;r.preventDefault(),r.stopPropagation()},b=r=>c=>{r.onClick?.(c),g(!r.href)};return e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":t.length===1?"Show 1 more crumb":`Show ${t.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":i,"aria-controls":i?`${a}-menu`:void 0,title:t.map(r=>r.label).join(" / "),onClick:()=>o(r=>!r),onKeyDown:r=>{r.key==="ArrowDown"&&!i&&(r.preventDefault(),o(!0))},children:e.jsx(kt,{})}),i&&e.jsx("div",{ref:l,id:`${a}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:h,children:t.map((r,c)=>{const p=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:r.icon!=null?e.jsx(Ne,{icon:r.icon}):e.jsx(wt,{})}),e.jsx("span",{className:"ui-bcrc__menu-label",dir:"auto",children:r.label})]}),d={"--depth":Math.min(c,3)};return r.href?e.jsx("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:d,href:r.href,title:r.label,onClick:b(r),children:p},c):e.jsx("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:d,title:r.label,"aria-disabled":r.onClick?void 0:!0,onClick:r.onClick?b(r):void 0,children:p},c)})})]})}function vt(t,a){const n=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight;t.style.maxHeight="";const f=t.offsetWidth,g=t.offsetHeight,h=l-a.bottom-6-8,b=a.top-6-8,r=h>=g||h>=b,c=Math.max(120,Math.min(g,r?h:b));let d=getComputedStyle(t).direction==="rtl"?a.right-f:a.left-4;d=Math.min(Math.max(8,d),n-8-f),t.style.top=`${Math.round(r?a.bottom+6:a.top-6-c)}px`,t.style.left=`${Math.round(d)}px`,g>c&&(t.style.maxHeight=`${c}px`),t.dataset.side=r?"bottom":"top"}const xt=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Ne({icon:t}){return xt(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...o}],n)=>s.createElement(a,{...o,key:String(i??n)}))}):e.jsx(e.Fragment,{children:t})}function _t(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function kt(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function wt(){return e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[e.jsx("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),e.jsx("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}const yt=`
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
`;$("g",Object.freeze(Object.defineProperty({__proto__:null,Breadcrumb:pt},Symbol.toStringTag,{value:"Module"})));function jt({items:t,separator:a="chevron",maxItems:i=4,className:o,"aria-label":n="Breadcrumb",ref:l,...f}){const g=s.useRef(null),h=t.length,b=h>Math.max(2,i)?h-Math.max(2,i):0,[r,c]=s.useState(0),[,p]=s.useState(0),d=t.map(v=>v.label).join("\0")+`|${i}`,[y,S]=s.useState(d);y!==d&&(S(d),c(0));const m=Math.min(Math.max(0,h-2),b+r),j=t.slice(1,1+m);if(s.useLayoutEffect(()=>{const v=g.current;!v||m>=h-2||Nt(v)>v.clientWidth+1&&c(x=>x+1)}),s.useEffect(()=>{const v=g.current;if(!v||typeof ResizeObserver>"u")return;let x=v.clientWidth;const u=new ResizeObserver(()=>{Math.abs(v.clientWidth-x)<1||(x=v.clientWidth,c(0),p(x))});return u.observe(v),()=>u.disconnect()},[h===0]),h===0)return null;const C=v=>e.jsx("li",{className:"ui-bcr__sep",role:"presentation","aria-hidden":"true",children:a==="slash"?"/":a==="chevron"?e.jsx($t,{}):a},v),w=[];return t.forEach((v,x)=>{if(x>0&&x<=m){x===1&&(w.push(C("s-more")),w.push(e.jsx("li",{className:"ui-bcr__item",children:e.jsx(zt,{items:j})},"more")));return}x>0&&w.push(C(`s-${x}`));const u=x===h-1;w.push(e.jsx("li",{className:"ui-bcr__item","data-current":u||void 0,children:e.jsx(St,{item:v,current:u})},`${x}-${v.label}`))}),e.jsxs("nav",{...f,ref:l,"aria-label":n,className:["ui-bcr",o].filter(Boolean).join(" "),"data-tight":m>=h-2&&h>2?"":void 0,children:[e.jsx("style",{href:"ui-breadcrumb",precedence:"default",children:Lt}),e.jsx("ol",{ref:g,className:"ui-bcr__list",children:w})]})}function St({item:t,current:a}){const i=e.jsxs(e.Fragment,{children:[t.icon!=null&&e.jsx("span",{className:"ui-bcr__icon","aria-hidden":"true",children:e.jsx(Ce,{icon:t.icon})}),e.jsx("span",{className:"ui-bcr__label","data-label":"",dir:"auto",children:t.label})]});return a?e.jsx("span",{className:"ui-bcr__current","aria-current":"page",onPointerEnter:J(t.label),children:i}):t.href?e.jsx("a",{className:"ui-bcr__link",href:t.href,onClick:t.onClick,onPointerEnter:J(t.label),children:i}):t.onClick?e.jsx("button",{type:"button",className:"ui-bcr__link",onClick:t.onClick,onPointerEnter:J(t.label),children:i}):e.jsx("span",{className:"ui-bcr__link","data-static":"",onPointerEnter:J(t.label),children:i})}const J=t=>a=>{const i=a.currentTarget.querySelector("[data-label]");i&&(i.scrollWidth>i.clientWidth+1?a.currentTarget.title=t:a.currentTarget.removeAttribute("title"))};function Nt(t){let a=0;for(const i of Array.from(t.children)){const o=i.querySelector("[data-label]"),n=i.getBoundingClientRect().width;a+=o?n-o.getBoundingClientRect().width+Math.min(o.scrollWidth,Ct):n}return a}const Ct=200;function zt({items:t}){const a=s.useId(),[i,o]=s.useState(!1),n=s.useRef(null),l=s.useRef(null),f=()=>Array.from(l.current?.querySelectorAll("[role='menuitem']")??[]),g=r=>{o(!1),r&&n.current?.focus({preventScroll:!0})};s.useLayoutEffect(()=>{const r=l.current,c=n.current;if(!i||!r||!c)return;"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover();const p=()=>Mt(r,c.getBoundingClientRect());return p(),f()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in r&&r.isConnected&&r.matches(":popover-open")&&r.hidePopover()}},[i]),s.useEffect(()=>{if(!i)return;const r=c=>{const p=c.target;!l.current?.contains(p)&&!n.current?.contains(p)&&o(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[i]);const h=r=>{const c=f(),p=c.indexOf(document.activeElement),d=y=>c[(y+c.length)%c.length]?.focus();if(r.key==="ArrowDown")d(p+1);else if(r.key==="ArrowUp")d(p-1);else if(r.key==="Home")d(0);else if(r.key==="End")d(c.length-1);else if(r.key==="Escape")g(!0);else return r.key==="Tab"?o(!1):void 0;r.preventDefault(),r.stopPropagation()},b=r=>c=>{r.onClick?.(c),g(!r.href)};return e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:n,type:"button",className:"ui-bcr__more","aria-label":t.length===1?"Show 1 more crumb":`Show ${t.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":i,"aria-controls":i?`${a}-menu`:void 0,title:t.map(r=>r.label).join(" / "),onClick:()=>o(r=>!r),onKeyDown:r=>{r.key==="ArrowDown"&&!i&&(r.preventDefault(),o(!0))},children:e.jsx(Et,{})}),i&&e.jsx("div",{ref:l,id:`${a}-menu`,className:"ui-bcr__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:h,children:t.map((r,c)=>{const p=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-bcr__menu-icon","aria-hidden":"true",children:r.icon!=null?e.jsx(Ce,{icon:r.icon}):e.jsx(Tt,{})}),e.jsx("span",{className:"ui-bcr__menu-label",dir:"auto",children:r.label})]}),d={"--depth":Math.min(c,3)};return r.href?e.jsx("a",{role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:d,href:r.href,title:r.label,onClick:b(r),children:p},c):e.jsx("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:d,title:r.label,"aria-disabled":r.onClick?void 0:!0,onClick:r.onClick?b(r):void 0,children:p},c)})})]})}function Mt(t,a){const n=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight;t.style.maxHeight="";const f=t.offsetWidth,g=t.offsetHeight,h=l-a.bottom-6-8,b=a.top-6-8,r=h>=g||h>=b,c=Math.max(120,Math.min(g,r?h:b));let d=getComputedStyle(t).direction==="rtl"?a.right-f:a.left-4;d=Math.min(Math.max(8,d),n-8-f),t.style.top=`${Math.round(r?a.bottom+6:a.top-6-c)}px`,t.style.left=`${Math.round(d)}px`,g>c&&(t.style.maxHeight=`${c}px`),t.dataset.side=r?"bottom":"top"}const At=t=>Array.isArray(t)&&t.length>0&&t.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Ce({icon:t}){return At(t)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([a,{key:i,...o}],n)=>s.createElement(a,{...o,key:String(i??n)}))}):e.jsx(e.Fragment,{children:t})}function $t(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Et(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function Tt(){return e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[e.jsx("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),e.jsx("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}const Lt=`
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
`;$("h",Object.freeze(Object.defineProperty({__proto__:null,Breadcrumb:jt},Symbol.toStringTag,{value:"Module"})));const ze=["Thinking","Searching the web","Reading sources","Writing response"],Rt=Array.from({length:8},(t,a)=>a),It=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function Wt({phases:t=ze,interval:a=2200,phase:i,loop:o=!1,done:n=!1,doneLabel:l=b=>`Thought for ${It(b)}`,size:f="md",variant:g="pill",className:h}){const b=Array.isArray(t)?t.map(_=>String(_??"")):[],r=b.length?b:ze.slice(0,1),c=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[p,d]=s.useState(0),[y,S]=s.useState(()=>Date.now()),[m,j]=s.useState(null),C=m??Math.max(1,Math.round((Date.now()-y)/1e3));n&&m===null&&j(C),!n&&m!==null&&(j(null),S(Date.now()),d(0)),s.useEffect(()=>{if(n||i!==void 0&&Number.isFinite(i)||r.length<2)return;const _=window.setInterval(()=>{d(k=>k+1<r.length?k+1:o?0:k)},c);return()=>window.clearInterval(_)},[n,i,r.length,c,o]);const w=i!==void 0&&Number.isFinite(i)?Math.floor(i):p,v=Math.min(Math.max(w,0),Math.max(r.length-1,0)),x=String((n?typeof l=="function"?l(C):l:r[v])??""),[u,z]=s.useState({key:0,text:x}),[M,R]=s.useState(null);x!==u.text&&(R(u),z({key:u.key+1,text:x}));const A=s.useRef(null),I=s.useRef(null),P=s.useRef(null),W=s.useRef(!1),E=s.useRef(n).current&&n&&u.key===0,B=s.useRef(()=>{});return B.current=()=>{const _=A.current,k=I.current,V=P.current;if(!_||!k||!V)return;const L=V.scrollWidth+1,T=_.parentElement,U={width:k.style.width,transition:k.style.transition};k.style.transition="none",k.style.width=`${L}px`;const F=T?getComputedStyle(T):null,re=T&&F?T.clientWidth-parseFloat(F.paddingLeft)-parseFloat(F.paddingRight):0,O=T?Math.floor(re-(_.offsetWidth-k.offsetWidth)):L;k.style.width=U.width,k.getBoundingClientRect(),k.style.transition=U.transition;const H=O>0&&L>O;_.toggleAttribute("data-cut",H),k.style.width=`${H?O:L}px`},s.useLayoutEffect(()=>{const _=I.current;!_||E||(W.current||(_.style.transition="none"),B.current(),W.current||(_.getBoundingClientRect(),_.style.transition="",W.current=!0))},[u.key,E]),s.useEffect(()=>{const _=A.current?.parentElement;if(E||!_||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>B.current());return k.observe(_),()=>k.disconnect()},[E]),e.jsxs("span",{ref:A,className:["ui-tlc",h].filter(Boolean).join(" "),"data-size":f,"data-variant":g,"data-done":n||void 0,"data-still":E||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Bt}),e.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Rt.map(_=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${_*45} 8 8)`,style:{animationDelay:`${(_-8)*100}ms`}},_))}),e.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:I,className:"ui-tlc__text",children:[M&&e.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>R(null),children:M.text},M.key),e.jsx("span",{ref:P,className:["ui-tlc__label",u.key>0&&"ui-tlc__label--in",!n&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":u.text,title:u.text,dir:"auto",children:u.text},u.key)]})]})}const Bt=`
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
`;$("i",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:Wt},Symbol.toStringTag,{value:"Module"})));const Me=["Thinking","Searching the web","Reading sources","Writing response"],Ft=Array.from({length:8},(t,a)=>a),Ot=t=>{if(t<60)return`${t}s`;const a=Math.floor(t/60);if(a<60)return`${a}m ${t%60}s`;const i=Math.floor(a/60);return i<24?`${i}h ${String(a%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function qt({phases:t=Me,interval:a=2200,phase:i,loop:o=!1,done:n=!1,doneLabel:l=b=>`Thought for ${Ot(b)}`,size:f="md",variant:g="pill",className:h}){const b=Array.isArray(t)?t.map(_=>String(_??"")):[],r=b.length?b:Me.slice(0,1),c=Number.isFinite(a)&&a>0?Math.max(a,200):2200,[p,d]=s.useState(0),[y,S]=s.useState(()=>Date.now()),[m,j]=s.useState(null),C=m??Math.max(1,Math.round((Date.now()-y)/1e3));n&&m===null&&j(C),!n&&m!==null&&(j(null),S(Date.now()),d(0)),s.useEffect(()=>{if(n||i!==void 0&&Number.isFinite(i)||r.length<2)return;const _=window.setInterval(()=>{d(k=>k+1<r.length?k+1:o?0:k)},c);return()=>window.clearInterval(_)},[n,i,r.length,c,o]);const w=i!==void 0&&Number.isFinite(i)?Math.floor(i):p,v=Math.min(Math.max(w,0),Math.max(r.length-1,0)),x=String((n?typeof l=="function"?l(C):l:r[v])??""),[u,z]=s.useState({key:0,text:x}),[M,R]=s.useState(null);x!==u.text&&(R(u),z({key:u.key+1,text:x}));const A=s.useRef(null),I=s.useRef(null),P=s.useRef(null),W=s.useRef(!1),E=s.useRef(n).current&&n&&u.key===0,B=s.useRef(()=>{});return B.current=()=>{const _=A.current,k=I.current,V=P.current;if(!_||!k||!V)return;const L=V.scrollWidth+1,T=_.parentElement,U={width:k.style.width,transition:k.style.transition};k.style.transition="none",k.style.width=`${L}px`;const F=T?getComputedStyle(T):null,re=T&&F?T.clientWidth-parseFloat(F.paddingLeft)-parseFloat(F.paddingRight):0,O=T?Math.floor(re-(_.offsetWidth-k.offsetWidth)):L;k.style.width=U.width,k.getBoundingClientRect(),k.style.transition=U.transition;const H=O>0&&L>O;_.toggleAttribute("data-cut",H),k.style.width=`${H?O:L}px`},s.useLayoutEffect(()=>{const _=I.current;!_||E||(W.current||(_.style.transition="none"),B.current(),W.current||(_.getBoundingClientRect(),_.style.transition="",W.current=!0))},[u.key,E]),s.useEffect(()=>{const _=A.current?.parentElement;if(E||!_||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>B.current());return k.observe(_),()=>k.disconnect()},[E]),e.jsxs("span",{ref:A,className:["ui-tl",h].filter(Boolean).join(" "),"data-size":f,"data-variant":g,"data-done":n||void 0,"data-still":E||void 0,role:"status","aria-live":"polite",children:[e.jsx("style",{href:"ui-thinking-loader",precedence:"default",children:Dt}),e.jsxs("span",{className:"ui-tl__icon","aria-hidden":"true",children:[e.jsx("svg",{className:"ui-tl__spinner",viewBox:"0 0 16 16",children:Ft.map(_=>e.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${_*45} 8 8)`,style:{animationDelay:`${(_-8)*100}ms`}},_))}),e.jsx("svg",{className:"ui-tl__check",viewBox:"0 0 16 16",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),e.jsxs("span",{ref:I,className:"ui-tl__text",children:[M&&e.jsx("span",{className:"ui-tl__label ui-tl__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>R(null),children:M.text},M.key),e.jsx("span",{ref:P,className:["ui-tl__label",u.key>0&&"ui-tl__label--in",!n&&"ui-tl__shine"].filter(Boolean).join(" "),"data-text":u.text,title:u.text,dir:"auto",children:u.text},u.key)]})]})}const Dt=`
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
`;$("j",Object.freeze(Object.defineProperty({__proto__:null,ThinkingLoader:qt},Symbol.toStringTag,{value:"Module"})))})}}));
