System.register(["./runtime.js","./_commonjsHelpers.js"],(function(li,Mi){"use strict";var t,Te,Ae,ae,Ie,e,ne,Me,re,De,Ee,_,oe,le,ce,F,We,de,qe,He;return{setters:[r=>{t=r.r,Te=r.b,Ae=r.p,ae=r.t,Ie=r.a7,e=r.j,ne=r.g,Me=r.L,re=r.W,De=r.D,Ee=r.a8,_=r.o,oe=r.a9,le=r.P,ce=r.d,F=r.aa,We=r.k,de=r.C,qe=r.ab,He=r.a4},null],execute:(function(){li("default",hi);const r=[{id:"read",label:"Read briefs",icon:Te},{id:"write",label:"Write captions",icon:Ae},{id:"review",label:"Review captions",icon:ae},{id:"publish",label:"Queue posts",icon:Ie}],ci=[["Overview",Me],["Runs",re],["Step Inspector",ae],["Content library",De]],pe=[{title:"Brewing at home",subject:"a three-step pour-over recipe",caption:"Rinse your filter, add 20 g of medium-ground coffee, and pour 320 g of hot water in three passes."},{title:"Meet the roaster",subject:"the team behind the seasonal espresso",caption:"Meet Dani, the roaster behind our autumn espresso. Look for notes of toasted almond and plum."},{title:"Holiday gift guide",subject:"coffee gifts under $30",caption:"Still looking for the perfect gift for the coffee lover in your life? We put together a list of fourteen ideas under $30, from filters and scoops to mugs, hand grinders and sample bags of coffee. See the full list and let us know which one you would choose."}],di="Three coffee gifts under $30: a bag of seasonal beans, reusable filters, or a tasting notebook.",Be={read:[["Fetch brief","tool",0,.9],["Extract requirements","reason",.9,1.5],["Save input","tool",2.4,.4]],write:[["Load brand voice","tool",0,1.4],["Plan the caption","reason",1.4,2.2],["Draft the caption","reason",3.6,4.8],["Check character limit","tool",8.4,.6]],review:[["Read caption","tool",0,.6],["Check editorial guidelines","reason",.6,2.8],["Record review","tool",3.4,.5]],publish:[["Read approved draft","tool",0,.9],["Allocate slot","reason",.9,1.4],["Update queue","tool",2.3,.6]]},y=58,D=pe.length,pi=1284,Pe=180,Fe=D-1,O=(d,h,m)=>Math.min(m,Math.max(h,d)),Oe=d=>{const h=pe[d%pe.length];return d<D?h:{...h,title:h.title+" · Batch "+(Math.floor(d/D)+1)}},v=d=>"post-"+(d+1),N=(d,h)=>["write","review"].includes(d)&&h%D===2,Ke=d=>+(d.at(-1)[2]+d.at(-1)[3]).toFixed(1);function ui({trace:d,issue:h,active:m}){const u=Ke(d),R=Math.ceil(u);return e.jsxs("section",{className:"si-trace",children:[e.jsxs("div",{className:"si-section-heading",children:[e.jsx("h3",{children:"Agent timeline"}),e.jsxs("small",{children:[e.jsx(de,{size:14})," ",u," s total"]})]}),e.jsxs("div",{className:"si-trace-axis","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("div",{children:[0,R/2,R].map(f=>e.jsxs("span",{children:[f," s"]},f))}),e.jsx("span",{})]}),e.jsx("ol",{children:d.map(([f,E,S,o],w)=>{const b=h&&w===d.length-1,K=m===null?void 0:w===m?"running":w>m?"queued":"finished";return e.jsxs("li",{"data-phase":K,children:[e.jsxs("span",{className:"si-trace-label",title:f,children:[e.jsx("i",{"data-kind":b?"warning":E}),e.jsxs("span",{children:[f,b&&e.jsx("span",{className:"si-sr",children:" needs a fix"})]})]}),e.jsx("div",{className:"si-trace-track","aria-hidden":"true",children:e.jsx("div",{"data-kind":b?"warning":E,style:{left:S/R*100+"%",width:o/R*100+"%"},children:e.jsx("i",{})})}),e.jsxs("small",{children:[o.toFixed(1)," s"]})]},f)})})]})}function Xe({label:d,value:h,min:m,max:u,reset:R,onChange:f,controls:E}){const S=t.useRef(null);return e.jsx("div",{role:"separator","aria-orientation":"vertical","aria-label":d,"aria-controls":E,"aria-valuenow":h,"aria-valuemin":m,"aria-valuemax":u,tabIndex:0,className:"si-resize",onDoubleClick:()=>f(R),onPointerDown:o=>{o.button===0&&(o.preventDefault(),o.currentTarget.setPointerCapture(o.pointerId),S.current={x:o.clientX,value:h})},onPointerMove:o=>{if(S.current){const w=o.currentTarget.getBoundingClientRect().width/o.currentTarget.offsetWidth||1;f(O(Math.round(S.current.value+(o.clientX-S.current.x)/w),m,u))}},onLostPointerCapture:()=>{S.current=null},onKeyDown:o=>{const w=(o.shiftKey?32:8)*(o.key==="ArrowLeft"?-1:1),b={ArrowLeft:h+w,ArrowRight:h+w,Home:m,End:u}[o.key];b!==void 0&&(o.preventDefault(),f(O(b,m,u)))}})}function hi({defaultStep:d="write",onRerun:h,onAsk:m,loading:u=!1,empty:R=!1,workspace:f="Northwind",onNavigate:E,className:S=""}){const o=t.useId(),w=t.useRef(null),b=t.useRef(null),K=t.useRef([]),Qe=t.useRef(null),Ue=t.useRef(null),W=t.useRef(null),[X,fi]=t.useState(1024),[Q,mi]=t.useState(()=>{const i=r.findIndex(s=>s.id===d);return i>=0?i:1}),[n,bi]=t.useState(2),[q,ue]=t.useState(!1),[U,he]=t.useState(!1),[L,gi]=t.useState(!1),[vi,_e]=t.useState(0),[$e,wi]=t.useState(580),[ji,ki]=t.useState(280),[yi,Ni]=t.useState(184),[T,Si]=t.useState(!0),[l,xe]=t.useState(null),[j,zi]=t.useState({}),[Ri,Ci]=t.useState({}),[p,fe]=t.useState(null),[me,be]=t.useState(""),[ge,ve]=t.useState(""),[we,je]=t.useState(!1),[ke,ye]=t.useState(!1),[Li,$]=t.useState(""),[H,Ge]=t.useState(""),c=r[Q],z=Oe(n),A=c.id+":"+v(n),Ne=c.id+":all",I=j[A]||j[Ne],B=N(c.id,n)&&!I,Ve=i=>N(i,Fe)&&!j[i+":all"]&&(L||!j[i+":"+v(Fe)]),G=i=>!N("review",i)||!!(j["review:"+v(i)]||j["review:all"]),Se=i=>G(i)&&(!N("review",i)||!!(j["publish:"+v(i)]||j["publish:all"])),Ti=Be[c.id],g=l?.step===c.id&&(l.item===null||l.item===v(n)),P=R&&!j[Ne],V=X<760,Je=o+"-items",Ye=o+"-panel",J=o+"-nav",Y=q&&X>=880,Ze=Math.min(256,Math.max(148,X-630)),ze=O(yi,148,Ze),ei=Math.min(400,Math.max(220,X-(Y?ze+8:52)-390)),ii=O(ji,220,ei),k=L?pi:D,Z=k>80?Math.min(k-1,Math.max(0,Math.floor(vi/y)-4)):0,si=k>80?Math.min(k,Z+Math.ceil($e/y)+9):k,Re=Array.from({length:si-Z},(i,s)=>Z+s);n<Z&&Re.unshift(n),n>=si&&Re.push(n),t.useLayoutEffect(()=>{const i=w.current,s=()=>fi(i.clientWidth),a=new ResizeObserver(s);return a.observe(i),s(),()=>a.disconnect()},[]),t.useLayoutEffect(()=>{const i=b.current;if(!i)return;const s=()=>{i.clientHeight&&wi(i.clientHeight)},a=new ResizeObserver(s);return a.observe(i),s(),()=>a.disconnect()},[u,P,H]),t.useLayoutEffect(()=>{W.current==="detail"&&V&&U&&(Ue.current?.focus(),W.current=null),W.current==="list"&&!U&&(b.current?.focus({preventScroll:!0}),ai(n),W.current=null)},[U,n,V]),t.useLayoutEffect(()=>{const i=Qe.current,s=K.current[Q];if(!i||!s)return;const a=i.getBoundingClientRect(),x=s.getBoundingClientRect();x.left<a.left?i.scrollLeft+=x.left-a.left-6:x.right>a.right&&(i.scrollLeft+=x.right-a.right+6)},[Q,X,u,H]),t.useEffect(()=>{const i=matchMedia("(prefers-reduced-motion: reduce)"),s=()=>Si(!i.matches);return s(),i.addEventListener("change",s),()=>i.removeEventListener("change",s)},[]),t.useEffect(()=>{if(!l)return;const i=Be[l.step];function s(){zi(C=>{const M={...C};if(l.item===null)for(const oi of Object.keys(M))oi.startsWith(l.step+":")&&delete M[oi];return M[l.step+":"+(l.item||"all")]={note:l.note,timestamp:Date.now()},M}),xe(null),$(l.item===null?"Step complete. All items updated.":"Rerun complete. Output ready.")}const a=T?320+i[l.frame][3]/Ke(i)*950:0,x=setTimeout(()=>{T&&l.frame<i.length-1?xe({...l,frame:l.frame+1}):s()},a);return()=>clearTimeout(x)},[T,l]),t.useEffect(()=>{if(!p)return;const i=p.text.split(" "),s=setTimeout(()=>{!T||p.words>=i.length?(Ci(a=>({...a,[p.key]:p.text})),fe(null),$("Agent answer. "+p.text)):fe({...p,words:p.words+3})},T?p.words===0?360:75:0);return()=>clearTimeout(s)},[T,p]);function ti(){be(""),ve(""),je(!1),ye(!1)}function ai(i){const s=b.current;if(!s||!s.clientHeight)return;const a=i*y;a<s.scrollTop?s.scrollTop=a:a+y>s.scrollTop+s.clientHeight&&(s.scrollTop=a+y-s.clientHeight),_e(s.scrollTop)}function ni(i,s=!1){mi(i),ti(),V&&U&&he(!1),s&&K.current[i]?.focus({preventScroll:!0})}function ee(i,s=!1){i!==n&&ti(),bi(i),ai(i),s&&V&&(W.current="detail",he(!0))}function ie(i,s=""){if(l||u)return;const a={step:c.id,item:i,frame:0,note:s.trim()};h?.(a.step,i,a.note||void 0),xe(a),ye(!1),je(!1),ve(""),$(i===null?"Running "+c.label+" for all items.":"Running "+z.title+" again.")}function Ai(i){i.preventDefault();const s=me.trim();if(!s||p)return;m?.(c.id,v(n),s);let a;/limit|long|why|short|fix/i.test(s)&&N(c.id,n)?a=B?"The original caption is "+z.caption.length+" characters. This channel allows 180. Rerun the item to keep the gift ideas and trim the introduction.":"The revised caption fits the 180-character limit. It keeps three gift ideas and removes the long introduction.":a="The brief asks for "+z.subject+". The “"+c.label+"” step uses that brief to produce the output shown above.",be(""),fe({key:A,text:a,words:0}),$("Agent is preparing an answer.")}function Ii(){gi(!L),L&&ee(Math.min(n,D-1))}const Ce={read:"Write an Instagram caption about "+z.subject+".",write:z.caption,review:N("review",n)?"Needs revision · Caption exceeds "+Pe+" characters.":"Approved · Ready to queue.",publish:N("write",n)?"":"Queued for next Monday at 09:00."}[c.id],se=I&&N(c.id,n)?c.id==="write"?di:"Approved · Revised caption is within the limit.":Ce,ri=p?.key===A&&p.words>0?p.text.split(" ").slice(0,p.words).join(" "):Ri[A],Le=g?"Running":B?"Needs a fix":se?"Complete":"Skipped",te=(i="")=>e.jsxs("div",{className:"si-skeleton "+i,"aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]});return e.jsxs("div",{ref:w,className:"workspace-agent-step-inspector "+S,style:{"--si-list":ii+"px","--si-nav":ze+"px"},"data-detail":U,"data-expanded":q,"data-wide-sidebar":Y,children:[e.jsx("style",{children:xi}),e.jsxs("div",{className:"si-shell",children:[e.jsxs("aside",{className:"si-sidebar",children:[e.jsx("button",{className:"si-icon si-nav-toggle",type:"button","aria-label":"Toggle workspace sidebar","aria-expanded":q,"aria-controls":J,onClick:()=>ue(!q),children:e.jsx(ne,{size:19})}),e.jsxs("nav",{id:J,"aria-label":"Workspace navigation",children:[e.jsx("strong",{dir:"auto",children:f}),ci.map(([i,s])=>e.jsxs("button",{type:"button",title:i,"aria-label":i,"aria-current":i===(H||"Step Inspector")?"page":void 0,onClick:()=>{E?.(i),Ge(i==="Step Inspector"?"":i),Y||ue(!1)},children:[e.jsx(s,{size:17}),e.jsx("span",{children:i})]},i))]})]}),Y&&e.jsx(Xe,{label:"Workspace sidebar width",value:ze,min:148,max:Ze,reset:184,onChange:Ni,controls:J}),e.jsxs("section",{className:"si-main","aria-label":"Step Inspector","aria-busy":u||void 0,children:[e.jsxs("header",{className:"si-header",children:[e.jsxs("div",{className:"si-run-title",children:[e.jsx("button",{className:"si-icon si-mobile-nav",type:"button","aria-label":"Toggle workspace sidebar","aria-expanded":q,"aria-controls":J,onClick:()=>ue(!q),children:e.jsx(ne,{size:18})}),e.jsx("div",{className:"si-run-icon",children:e.jsx(Ee,{size:20})}),e.jsxs("div",{children:[e.jsxs("div",{className:"si-crumb",children:[e.jsx("span",{dir:"auto",children:f}),e.jsx(_,{size:12}),e.jsx("span",{children:"Runs"}),e.jsx(_,{size:12}),e.jsx("span",{children:"#042"})]}),e.jsx("h1",{children:"Weekly content posts"})]})]}),H?e.jsxs("button",{type:"button",onClick:()=>Ge(""),children:[e.jsx(oe,{size:15})," Back to inspector"]}):e.jsxs("button",{type:"button",className:"si-run-all",disabled:u||!!l,onClick:()=>ie(null),children:[P?e.jsx(le,{size:15}):e.jsx(ce,{size:15}),P?"Run step":"Rerun step"]})]}),H?e.jsxs("section",{className:"si-empty",children:[e.jsx("h2",{children:H}),e.jsx("p",{children:"The demo is scoped to run #042."})]}):e.jsxs(e.Fragment,{children:[u?te("si-tabs-loading"):e.jsx("div",{ref:Qe,className:"si-tabs",role:"tablist","aria-label":"Run steps",children:r.map(({id:i,label:s,icon:a},x)=>e.jsxs("button",{ref:C=>{K.current[x]=C},id:o+"-"+i,type:"button",role:"tab",tabIndex:Q===x?0:-1,"aria-selected":Q===x,"aria-controls":Ye,"aria-label":s+(!P&&Ve(i)?", needs a fix":""),onClick:()=>ni(x),onKeyDown:C=>{const M={ArrowLeft:(x+r.length-1)%r.length,ArrowRight:(x+1)%r.length,Home:0,End:r.length-1}[C.key];M!==void 0&&(C.preventDefault(),ni(M,!0))},children:[e.jsx("span",{className:"si-step-icon",children:e.jsx(a,{size:16})}),e.jsxs("span",{children:[e.jsxs("small",{children:["Step ",x+1]}),e.jsx("b",{children:s})]}),!P&&Ve(i)&&e.jsx(F,{className:"si-step-warning",size:15})]},i))}),e.jsx("div",{id:Ye,role:"tabpanel","aria-labelledby":u?void 0:o+"-"+c.id,"aria-label":u?"Loading step":void 0,className:"si-work",children:u?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"si-list-panel",children:te()}),e.jsx("div",{className:"si-detail",children:te()})]}):P?e.jsxs("section",{className:"si-empty",children:[e.jsx(re,{size:26}),e.jsx("h2",{children:"This step has no results yet"}),e.jsxs("p",{children:["Run ",c.label.toLowerCase()," to inspect its input, timeline and output."]}),e.jsxs("button",{type:"button",className:"si-primary",onClick:()=>ie(null),disabled:!!l,children:[e.jsx(le,{size:15}),l?"Running…":"Run step"]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"si-list-panel",children:[e.jsxs("div",{className:"si-list-head",children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Items"}),e.jsxs("small",{children:[k.toLocaleString("en")," posts"]})]}),e.jsx("button",{type:"button","aria-pressed":L,onClick:Ii,children:L?"Sample":"Load batch"})]}),e.jsx("div",{className:"si-list",ref:b,id:Je,role:"listbox","aria-label":"Posts","aria-activedescendant":o+"-"+v(n),tabIndex:0,onScroll:i=>_e(i.currentTarget.scrollTop),onKeyDown:i=>{if(i.key==="Enter"||i.key===" "){i.preventDefault(),ee(n,!0);return}const s=Math.max(1,Math.floor($e/y)),a={ArrowUp:n-1,ArrowDown:n+1,Home:0,End:k-1,PageUp:n-s,PageDown:n+s}[i.key];a!==void 0&&(i.preventDefault(),ee(O(a,0,k-1)))},children:e.jsx("div",{role:"presentation",className:"si-list-content",style:{height:k*y},children:Re.map(i=>{const s=Oe(i),a=N(c.id,i)&&!(j[c.id+":"+v(i)]||j[Ne]),x=c.id==="publish"&&!Se(i),C=a?"Needs a fix":x?"Skipped":"Complete";return e.jsxs("div",{id:o+"-"+v(i),role:"option","aria-selected":n===i,"aria-posinset":i+1,"aria-setsize":k,className:"si-item",style:{top:i*y,height:y},onClick:()=>{b.current?.focus({preventScroll:!0}),ee(i,!0)},children:[e.jsx("span",{className:"si-item-num","aria-hidden":"true",children:String(i+1).padStart(L?4:2,"0")}),e.jsxs("span",{className:"si-item-text",children:[e.jsx("strong",{title:s.title,dir:"auto",children:s.title}),e.jsx("small",{"data-tone":a?"warning":void 0,children:C})]}),e.jsx(_,{size:16,"aria-hidden":"true"})]},i)})})})]}),e.jsx(Xe,{label:"Items pane width",value:ii,min:220,max:ei,reset:280,onChange:ki,controls:Je}),e.jsx("article",{className:"si-detail","aria-label":z.title,children:e.jsxs("div",{className:"si-detail-content",children:[e.jsxs("header",{className:"si-detail-head",children:[e.jsxs("div",{className:"si-item-title",children:[e.jsx("button",{ref:Ue,type:"button",className:"si-icon si-back","aria-label":"Back to items",onClick:()=>{W.current="list",he(!1)},children:e.jsx(oe,{size:19})}),e.jsxs("div",{children:[e.jsxs("small",{children:["Item ",String(n+1).padStart(2,"0")," /"," ",k.toLocaleString("en")]}),e.jsx("h2",{dir:"auto",children:z.title})]})]}),e.jsxs("span",{className:"si-status","data-tone":B&&!g?"warning":Le==="Complete"?"success":"muted",children:[B&&!g?e.jsx(F,{size:14}):Le==="Complete"?e.jsx(We,{size:14}):e.jsx(de,{size:14}),Le]})]}),e.jsxs("dl",{className:"si-input",children:[e.jsx("dt",{children:"Input brief"}),e.jsxs("dd",{dir:"auto",children:["Write an Instagram caption about ",z.subject,"."]})]}),(c.id!=="publish"||Se(n)||g)&&e.jsx(ui,{trace:Ti,issue:B&&!g,active:g&&T?l.frame:null}),e.jsxs("section",{className:"si-output","aria-busy":g||void 0,children:[I&&!g&&e.jsx("span",{"aria-hidden":"true",className:"si-output-flash"},I.timestamp),e.jsxs("div",{className:"si-section-heading",children:[e.jsx("h3",{children:"Output"}),I&&se!==Ce&&e.jsxs("button",{type:"button","aria-pressed":ke,onClick:()=>ye(!ke),children:[e.jsx(qe,{size:15})," Compare"]})]}),g?te():ke?e.jsxs("dl",{className:"si-compare",children:[e.jsxs("div",{children:[e.jsx("dt",{children:"Before"}),e.jsx("dd",{dir:"auto",children:Ce||"Empty"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Now"}),e.jsx("dd",{dir:"auto",children:se||"Empty"})]})]}):e.jsx("p",{dir:"auto",children:se||"Empty"}),B&&!g&&e.jsxs("p",{className:"si-issue",children:[e.jsx(F,{size:15}),e.jsxs("span",{children:[z.caption.length," characters · Limit"," ",Pe,". Shorten the caption before queueing."]})]}),c.id==="publish"&&!Se(n)&&!g&&e.jsxs("p",{className:"si-issue",children:[e.jsx(F,{size:15}),e.jsx("span",{children:G(n)?"Run the step to queue this approved post.":"Review and approve the caption before queueing."})]}),I?.note&&!g&&e.jsxs("p",{className:"si-run-note",children:["Rerun note ",e.jsx("span",{dir:"auto",children:I.note})]}),e.jsxs("div",{className:"si-output-actions",children:[e.jsxs("button",{type:"button",className:"si-primary",disabled:!!l||c.id==="publish"&&!G(n),onClick:()=>ie(v(n)),children:[e.jsx(ce,{size:15})," Rerun item"]}),e.jsx("button",{type:"button","aria-expanded":we,disabled:!!l||c.id==="publish"&&!G(n),onClick:()=>je(!we),children:"Add a note"})]}),we&&e.jsxs("form",{className:"si-form",onSubmit:i=>{i.preventDefault(),ie(v(n),ge)},children:[e.jsx("input",{autoFocus:!0,"aria-label":"Rerun instructions",dir:"auto",value:ge,onChange:i=>ve(i.target.value),placeholder:"What should change?"}),e.jsx("button",{type:"submit",disabled:!ge.trim(),children:"Rerun with note"})]})]}),e.jsxs("section",{className:"si-ask",children:[e.jsx("div",{className:"si-section-heading",children:e.jsx("h3",{children:"Ask the agent"})}),(p?.key===A||ri)&&e.jsxs("div",{className:"si-answer","data-thinking":p?.key===A,children:[e.jsx("span",{className:"si-pixel","aria-hidden":"true",children:Array.from({length:9},(i,s)=>e.jsx("i",{},s))}),e.jsx("p",{dir:"auto",children:ri||"Thinking…"})]}),e.jsxs("form",{className:"si-form",onSubmit:Ai,children:[e.jsx("input",{className:"si-question","aria-label":"Question about this item",dir:"auto",value:me,onChange:i=>be(i.target.value),placeholder:"Ask about this item…"}),e.jsx("button",{type:"submit",className:"si-icon","aria-label":"Send question",disabled:!me.trim()||!!p,children:e.jsx(He,{size:18})})]})]})]})},A)]})})]})]})]}),e.jsx("span",{className:"si-sr",role:"status","aria-atomic":"true",children:Li})]})}const xi=`.workspace-agent-step-inspector {
  container: step-inspector / inline-size;
  display: block;
  width: 100%;
  text-align: start;
  font: 500 13px/1.5 Inter, system-ui, sans-serif;
  color-scheme: dark;
  --si-bg: #0b1420;
  --si-surface: #101d2b;
  --si-raised: #162738;
  --si-line: #2a3b4d;
  --si-ink: #eaf3ff;
  --si-muted: #9fb4c9;
  --si-accent: #6be3d4;
  --si-focus: #82bdff;
  --si-amber: #f0bf72;
  --si-violet: #bcadff;
  --si-cyan: #70cfee;
  --si-solid: #0c252c;
  --si-selection: #14303a;
  background: var(--si-bg);
  color: var(--si-ink);
  border: 1px solid var(--si-line);
  border-radius: 16px;
  overflow: hidden;

  &, & * { box-sizing: border-box; min-width: 0; }
  & :is(h1,h2,h3,p,dl,dd,ol) { margin: 0; }
  & svg { flex: none; }
  & small { color: var(--si-muted); font-size: 11px; }
  & h1 { font-size: clamp(16px, 2.3cqw, 22px); letter-spacing: -.035em; line-height: 1.2; }
  & h2 { font-size: 16px; line-height: 1.25; letter-spacing: -.02em; overflow-wrap: anywhere; }
  & h3 { font-size: 13px; font-weight: 650; }
  & button, & input {
    font: inherit;
    color: inherit;
    border: 1px solid var(--si-line);
    background: var(--si-surface);
    border-radius: 8px;
  }
  & button {
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 34px;
    padding: 6px 10px;
    line-height: 1.25;
    transition: background-color .16s, border-color .16s;
  }
  & button:not(:disabled):hover { background-color: var(--si-raised); border-color: var(--si-muted); }
  & button:disabled { opacity: .55; cursor: default; }
  & :focus-visible { outline: 2px solid var(--si-focus); outline-offset: -2px; }
  & input { width: 100%; outline: 0; padding: 8px 10px; }
  & input::placeholder { color: var(--si-muted); opacity: 1; }
  & input:focus { border-color: var(--si-focus); }
  & .si-icon { width: 36px; flex: none; padding: 0; }
  & .si-primary { background: var(--si-accent); border-color: var(--si-accent); color: var(--si-solid); font-weight: 650; }
  & .si-primary:not(:disabled):hover { background: color-mix(in srgb, var(--si-accent), var(--si-ink) 12%); border-color: var(--si-accent); }
  & .si-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  & .si-shell { display: flex; height: clamp(680px, 79cqw, 820px); position: relative; }
  & .si-sidebar { width: 52px; flex: none; padding: 12px 7px; border-inline-end: 1px solid var(--si-line); }
  &[data-wide-sidebar=true] .si-sidebar { width: var(--si-nav); border: 0; }
  & .si-sidebar nav { display: grid; gap: 5px; margin-top: 13px; }
  & .si-sidebar nav button { justify-content: start; padding-inline: 9px; background: transparent; border-color: transparent; color: var(--si-muted); }
  & .si-sidebar nav button[aria-current] { color: var(--si-accent); background: var(--si-selection); }
  & .si-sidebar nav strong { padding: 3px 9px; overflow-wrap: anywhere; }
  &[data-expanded=false] .si-sidebar nav :is(strong,button span) { display: none; }
  & .si-mobile-nav, & .si-back { display: none; }

  & .si-main { display: flex; flex-direction: column; flex: 1; }
  & .si-header {
    padding: 15px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    border-bottom: 1px solid var(--si-line);
  }
  & .si-run-title, & .si-crumb, & .si-item-title, & .si-section-heading, & .si-output-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  & .si-run-icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex: none;
    border: 1px solid var(--si-line);
    border-radius: 11px;
    background: var(--si-selection);
    color: var(--si-accent);
  }
  & .si-crumb { font-size: 11px; color: var(--si-muted); gap: 5px; margin-bottom: 3px; }
  & .si-crumb span:first-child { max-width: 24cqw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & .si-run-all { white-space: nowrap; }

  & .si-tabs {
    display: flex;
    flex: none;
    gap: 5px;
    padding: 10px 14px 0;
    border-bottom: 1px solid var(--si-line);
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--si-line) transparent;
  }
  & .si-tabs button {
    flex: 0 0 auto;
    position: relative;
    justify-content: flex-start;
    text-align: start;
    padding: 8px 11px 10px;
    min-height: 54px;
    color: var(--si-muted);
    background: transparent;
    border-color: transparent;
    border-radius: 8px 8px 0 0;
    white-space: nowrap;
  }
  & .si-tabs small { display: block; }
  & .si-tabs button[aria-selected=true] { color: var(--si-ink); background: var(--si-surface); box-shadow: inset 0 -2px var(--si-accent); }
  & .si-step-icon { color: var(--si-accent); display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: var(--si-selection); }
  & .si-step-warning, & [data-tone=warning] { color: var(--si-amber); }

  & .si-work { display: flex; flex: 1; min-height: 0; background: var(--si-surface); }
  & .si-list-panel { display: flex; flex-direction: column; flex: 0 0 var(--si-list); min-height: 0; background: var(--si-bg); }
  & .si-list-head { padding: 14px 12px; display: flex; align-items: center; gap: 6px; justify-content: space-between; }
  & .si-list-head h2 { font-size: 14px; }
  & .si-list-head button { font-size: 11px; }
  & .si-list { overflow: auto; min-height: 0; flex: 1; scrollbar-width: thin; scrollbar-color: var(--si-line) transparent; }
  & .si-list-content { position: relative; }
  & .si-item {
    cursor: pointer;
    position: absolute;
    inset-inline: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding-inline: 11px;
    border-block-start: 1px solid var(--si-line);
    border-inline-start: 2px solid transparent;
  }
  & .si-item:hover { background: var(--si-raised); }
  & .si-item[aria-selected=true] { background: var(--si-selection); border-inline-start-color: var(--si-accent); }
  & .si-item-num { flex: none; color: var(--si-muted); width: 4ch; font: 11px ui-monospace, monospace; }
  & .si-item-text { flex: 1; display: grid; gap: 3px; }
  & .si-item-text strong { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  & .si-item > svg { color: var(--si-muted); }

  & .si-resize { flex: 0 0 8px; cursor: col-resize; touch-action: none; user-select: none; position: relative; background: var(--si-bg); }
  & .si-resize::before { content: ''; position: absolute; inset: 0 3px; background: var(--si-line); }
  & .si-resize:is(:hover,:focus-visible)::before { background: var(--si-accent); }
  & .si-detail { flex: 1; min-width: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: var(--si-line) transparent; }
  & .si-detail-content { max-width: 680px; margin: 0 auto; padding: clamp(14px, 2.15cqw, 24px); display: grid; gap: 15px; }
  & .si-detail-head { display: flex; justify-content: space-between; align-items: start; gap: 9px; flex-wrap: wrap; }
  & .si-item-title h2 { font-size: clamp(18px, 2.6cqw, 26px); }
  & .si-item-title small { font-family: ui-monospace, monospace; }
  & .si-status { border-radius: 6px; display: inline-flex; align-items: center; gap: 5px; padding: 4px 7px; background: var(--si-raised); font-size: 11px; }
  & .si-status[data-tone=success] { color: var(--si-accent); background: var(--si-selection); }
  & .si-status[data-tone=warning] { background: color-mix(in srgb, var(--si-amber) 12%, var(--si-bg)); }
  & .si-input, & .si-trace, & .si-output { border: 1px solid var(--si-line); padding: 12px; border-radius: 10px; }
  & .si-input { background: var(--si-bg); overflow-wrap: anywhere; }
  & .si-input dt, & .si-compare dt { color: var(--si-muted); font-size: 11px; margin-bottom: 4px; }
  & .si-section-heading { justify-content: space-between; margin-bottom: 9px; }
  & .si-section-heading small { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
  & .si-section-heading button { min-height: 29px; padding: 3px 8px; font-size: 11px; }
  & .si-section-heading button[aria-pressed=true] { color: var(--si-accent); border-color: var(--si-accent); }

  & .si-trace { --si-trace-cols: minmax(0, 1fr) minmax(44px, 1.28fr) 36px; }
  & .si-trace ol { list-style: none; padding: 0; }
  & .si-trace :is(li,.si-trace-axis) { display: grid; grid-template-columns: var(--si-trace-cols); align-items: center; gap: 7px; }
  & .si-trace li { min-height: 28px; border-top: 1px solid var(--si-line); }
  & .si-trace-axis div { display: flex; justify-content: space-between; color: var(--si-muted); font: 10px ui-monospace, monospace; padding-bottom: 4px; }
  & .si-trace-label { display: flex; gap: 5px; align-items: center; font-size: 11px; overflow-wrap: anywhere; }
  & .si-trace-label i { width: 6px; height: 6px; border-radius: 50%; flex: none; background: var(--si-bar); }
  & [data-kind=tool] { --si-bar: var(--si-cyan); }
  & [data-kind=reason] { --si-bar: var(--si-violet); }
  & [data-kind=warning] { --si-bar: var(--si-amber); }
  & .si-trace-track { height: 22px; position: relative; background: repeating-linear-gradient(90deg, var(--si-line) 0 1px, transparent 1px 50%); border-inline-end: 1px solid var(--si-line); }
  & .si-trace-track > div { position: absolute; top: 6px; height: 10px; min-width: 3px; }
  & .si-trace-track i { display: block; height: 100%; border-radius: 3px; background: var(--si-bar); transform-origin: left; }
  & .si-trace li small { text-align: end; font: 10px ui-monospace, monospace; }
  & .si-trace [data-phase=queued] .si-trace-track i { opacity: 0; }
  & .si-trace [data-phase=running] .si-trace-track i { animation: si-trace-grow .32s ease-out both; }
  & .si-trace [data-phase=running] .si-trace-track i { box-shadow: 0 0 9px var(--si-bar); overflow: hidden; position: relative; }

  & .si-output p, & .si-answer p, & .si-compare dd { overflow-wrap: anywhere; }
  & .si-output { background: var(--si-bg); position: relative; }
  & .si-output-flash {
    position: absolute; inset: -1px; border: 1px solid transparent; border-radius: inherit; pointer-events: none;
    animation: si-land .9s ease-out;
  }
  & .si-issue, & .si-run-note { margin-top: 10px; padding: 7px 8px; border-radius: 7px; font-size: 12px; }
  & .si-issue { display: flex; align-items: start; gap: 6px; color: var(--si-amber); background: color-mix(in srgb, var(--si-amber) 10%, transparent); }
  & .si-issue svg { margin-top: 1px; }
  & .si-run-note { background: var(--si-surface); color: var(--si-muted); }
  & .si-run-note span { display: block; color: var(--si-ink); }
  & .si-output-actions { margin-top: 10px; gap: 6px; flex-wrap: wrap; }
  & .si-compare { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
  & .si-compare > div { padding: 9px; border: 1px solid var(--si-line); border-radius: 7px; background: var(--si-surface); }
  & .si-compare > div:last-child { border-color: var(--si-accent); }
  & .si-form { display: flex; align-items: stretch; gap: 6px; margin-top: 8px; }
  & .si-form button:not(.si-icon) { flex: 0 0 auto; }
  & .si-form .si-question:focus-visible { outline: none; }
  & .si-answer { display: flex; align-items: flex-start; gap: 8px; padding: 9px; border-radius: 8px; background: var(--si-selection); }
  & .si-pixel { display: grid; grid-template-columns: repeat(3, 4px); gap: 2px; margin: 3px 2px; flex: none; }
  & .si-pixel i { width: 4px; height: 4px; border-radius: 1px; background: var(--si-accent); opacity: .55; }
  & .si-pixel i:nth-child(3n+1) { opacity: .95; }
  & .si-answer[data-thinking=true] .si-pixel i { animation: si-pulse 850ms ease-in-out infinite alternate; }
  & .si-answer[data-thinking=true] .si-pixel i:nth-child(even) { animation-delay: 300ms; }

  & .si-empty { display: grid; place-items: center; align-content: center; gap: 11px; flex: 1; text-align: center; padding: 22px; }
  & .si-empty svg { color: var(--si-accent); }
  & .si-empty button svg { color: inherit; }
  & .si-empty p { color: var(--si-muted); }
  & .si-skeleton { display: grid; gap: 8px; }
  & .si-list-panel > .si-skeleton, & .si-detail > .si-skeleton { padding: 20px; }
  & .si-skeleton i { display: block; width: 90%; height: 10px; border-radius: 5px; background: var(--si-line); overflow: hidden; position: relative; }
  & .si-skeleton i:nth-child(2) { width: 72%; }
  & .si-skeleton i:nth-child(3) { width: 52%; }
  & .si-tabs-loading { padding: 16px; }
  & .si-skeleton i::after, & .si-trace [data-phase=running] .si-trace-track i::after {
    content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, #fff5, transparent);
    transform: translateX(-100%); animation: si-sheen 1s ease-in-out infinite;
  }
}
:where([data-theme=light], .light) .workspace-agent-step-inspector {
  color-scheme: light;
  --si-bg: #edf4f8;
  --si-surface: #f9fcfe;
  --si-raised: #e0edf4;
  --si-line: #c8d9e4;
  --si-ink: #142b40;
  --si-muted: #466278;
  --si-accent: #087269;
  --si-focus: #146bbe;
  --si-amber: #834c0b;
  --si-violet: #6953bf;
  --si-cyan: #0b7f9e;
  --si-solid: #fff;
  --si-selection: #d8eeeb;
}
:where(.dark) .workspace-agent-step-inspector {
  color-scheme: dark;
  --si-bg: #0b1420;
  --si-surface: #101d2b;
  --si-raised: #162738;
  --si-line: #2a3b4d;
  --si-ink: #eaf3ff;
  --si-muted: #9fb4c9;
  --si-accent: #6be3d4;
  --si-focus: #82bdff;
  --si-amber: #f0bf72;
  --si-violet: #bcadff;
  --si-cyan: #70cfee;
  --si-solid: #0c252c;
  --si-selection: #14303a;
}
@container step-inspector (width < 880px) {
  .workspace-agent-step-inspector[data-expanded=true] .si-sidebar nav {
    position: absolute;
    z-index: 3;
    top: 49px;
    inset-inline-start: 7px;
    margin-top: 0;
    width: min(200px, 85%);
    padding: 8px;
    border: 1px solid var(--si-line);
    border-radius: 10px;
    background: var(--si-surface);
    box-shadow: 0 12px 32px #0003;
  }
}
@container step-inspector (width < 760px) {
  .workspace-agent-step-inspector {
    & .si-sidebar { width: 0; padding: 0; border: 0; }
    & .si-sidebar .si-nav-toggle, &[data-expanded=false] .si-sidebar nav, & .si-resize { display: none; }
    & .si-mobile-nav, & .si-back { display: inline-flex; }
    & .si-shell { height: min(700px, 78dvh); min-height: 480px; }
    & .si-header { padding: 9px; gap: 7px; }
    & .si-run-title { gap: 7px; }
    & .si-run-icon { display: none; }
    & .si-tabs { padding-inline: 6px; }
    & .si-tabs button { padding-inline: 8px; }
    & .si-tabs button b { font-size: 12px; }
    & .si-list-panel, & .si-detail { flex: 1 1 100%; }
    &[data-detail=false] .si-detail:not(:has(> .si-skeleton)), &[data-detail=true] .si-list-panel { display: none; }
    & .si-list-panel:has(> .si-skeleton), & .si-detail:has(> .si-skeleton) { flex: 1; }
    & button { min-height: 44px; }
    & .si-icon { width: 44px; }
    & .si-detail-content { gap: 12px; }
    & .si-compare { grid-template-columns: 1fr; }
  }
}
@container step-inspector (width < 360px) {
  .workspace-agent-step-inspector {
    & .si-detail-content { padding: 10px; }
    & .si-form:has(button:not(.si-icon)) { flex-wrap: wrap; }
  }
}
@keyframes si-trace-grow { from { transform: scaleX(0); } }
@keyframes si-sheen { to { transform: translateX(100%); } }
@keyframes si-pulse { to { opacity: 1; box-shadow: 0 0 5px currentColor; } }
@keyframes si-land {
  from { border-color: var(--si-focus); box-shadow: inset 0 0 18px color-mix(in srgb, var(--si-focus) 18%, transparent); }
}
@media (prefers-reduced-motion: reduce) {
  .workspace-agent-step-inspector *, .workspace-agent-step-inspector *::after { animation: none !important; transition: none !important; }
}
`})}}));
