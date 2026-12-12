System.register(["./runtime.js"],(function(Z,za){"use strict";var a,e;return{setters:[$e=>{a=$e.r,e=$e.j}],execute:(function(){const $e=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],me=i=>i.name.trim().split(/\s+/)[0]??"",We=i=>i.trim().split(/\s+/).map(s=>s.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),De=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Ye={name:"",email:""},Ge=[{id:"friendly",label:"Friendly",body:i=>`Hi ${me(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${me(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function Ze({reference:i="SUB-1182",account:s="Northwind Logistics",amount:c="$8,900",status:n="Renews in 5 days",agent:o="Renewal agent",contacts:m=$e,attachment:r="Renewal-quote.pdf",tones:_=Ge,link:N={label:"Review quote",href:"#"},onSend:g,onDiscard:w,className:M}){const[x,f]=a.useState(m[0]??Ye),[k,y]=a.useState(r),[z,T]=a.useState(_[0]?.id??""),[R,H]=a.useState(null),[v,E]=a.useState(!1),[A,D]=a.useState(!1),[C,O]=a.useState("draft"),[F,q]=a.useState(0),V=a.useRef(null),L=Xe(V),K=a.useRef(null),h=a.useRef(null),t=a.useRef([]),d=_.find(u=>u.id===z)?.body(x)??"",b=R??d;a.useEffect(()=>()=>t.current.forEach(u=>window.clearTimeout(u)),[]),a.useEffect(()=>{if(!A)return;const u=W=>{h.current?.contains(W.target)||D(!1)},U=W=>W.key==="Escape"&&D(!1);return document.addEventListener("pointerdown",u),document.addEventListener("keydown",U),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",U)}},[A]),a.useLayoutEffect(()=>{const u=K.current;u&&(u.style.height="auto",u.style.height=`${u.scrollHeight}px`)},[v,b]);const j=()=>{H(b),E(!0),requestAnimationFrame(()=>{const u=K.current;u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})},P=u=>{u===z&&R===null||(T(u),H(null),E(!1),q(U=>U+1))},p=u=>{f(u),D(!1);const U=x.name.trim(),W=[U&&De(U),me(x)&&`\\b${De(me(x))}\\b`].filter(Boolean);R!==null&&W.length&&H(R.replace(new RegExp(W.join("|"),"g"),Q=>Q===U?u.name.trim():me(u)))},S=()=>{C!=="draft"||!x.email||(E(!1),O("sending"),t.current.push(window.setTimeout(()=>{O("sent"),g?.({to:x,body:`${b} ${N.label}: ${N.href}`,attachment:k})},900)))},$=()=>{E(!1),O("discarded"),w?.()},I=()=>O("draft"),Y=C==="draft"||C==="sending",G=C==="sent"?{text:"Sent",tone:"ok"}:C==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-edc",M].filter(Boolean).join(" "),"data-phase":C,children:[e.jsx("style",{href:"ui-email-draft-clean",precedence:"default",children:Qe}),e.jsxs("div",{className:"ui-edc__record",children:[e.jsxs("div",{className:"ui-edc__ref",children:[e.jsx("span",{className:"ui-edc__id",title:i,children:i}),n&&e.jsx("span",{className:"ui-edc__status",dir:"auto",title:n,children:n}),e.jsx("span",{className:"ui-edc__amount",children:c})]}),e.jsx("span",{className:"ui-edc__account",dir:"auto",children:s})]}),e.jsx("div",{className:"ui-edc__outer",ref:L,"data-menu":A?"":void 0,children:e.jsx("div",{ref:V,children:Y?e.jsxs("div",{className:"ui-edc__draft","data-sending":C==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-edc__meta",children:[e.jsxs("div",{className:"ui-edc__to",ref:h,children:[e.jsx("span",{className:"ui-edc__label",children:"To"}),x.email?e.jsxs("button",{type:"button",className:"ui-edc__recipient","aria-haspopup":"listbox","aria-expanded":A,title:`${x.name} <${x.email}>`,onClick:()=>D(u=>!u),children:[e.jsx("span",{className:"ui-edc__name",dir:"auto",children:x.name}),e.jsx("span",{className:"ui-edc__email",children:x.email}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m8 10 4 4 4-4"})})]}):e.jsx("span",{className:"ui-edc__email",children:"No recipient"}),A&&e.jsx("ul",{className:"ui-edc__menu",role:"listbox","aria-label":"Recipient",children:m.map((u,U)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":u.email===x.email,onClick:()=>p(u),children:[e.jsx("span",{className:"ui-edc__avatar","aria-hidden":"true",children:We(u.name)}),e.jsxs("span",{className:"ui-edc__menu-text",dir:"auto",children:[u.name,e.jsx("small",{children:u.email})]}),u.email===x.email&&e.jsx("svg",{className:"ui-edc__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${u.email}-${U}`))})]}),k?e.jsxs("span",{className:"ui-edc__file",children:[e.jsx(he,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-edc__file-name",title:k,children:k}),e.jsx("button",{type:"button","aria-label":`Remove ${k}`,onClick:()=>y(null),children:e.jsx(he,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):r&&e.jsxs("button",{type:"button",className:"ui-edc__attach",onClick:()=>y(r),children:[e.jsx(he,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-edc__file-name",title:r,children:["Attach ",r]})]})]}),e.jsx("div",{className:"ui-edc__body",children:v?e.jsx("textarea",{ref:K,className:"ui-edc__edit",dir:"auto",value:R??"",onChange:u=>H(u.target.value),onKeyDown:u=>{u.key==="Enter"&&(u.metaKey||u.ctrlKey)&&(u.preventDefault(),S()),u.key==="Escape"&&E(!1)},onBlur:()=>E(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-edc__text",dir:"auto",onClick:j,title:"Click to edit",children:[b," ",e.jsx("a",{href:N.href,onClick:u=>u.stopPropagation(),children:N.label})]},F)}),e.jsxs("div",{className:"ui-edc__tune",children:[e.jsxs("div",{className:"ui-edc__tones",role:"group","aria-label":"Tone",children:[_.map(u=>e.jsx("button",{type:"button","aria-pressed":z===u.id&&R===null,onClick:()=>P(u.id),children:u.label},u.id)),e.jsx("button",{type:"button",className:"ui-edc__edit-btn","aria-pressed":v,"aria-label":"Edit text",onClick:j,children:e.jsx(he,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsx("span",{className:"ui-edc__hint",children:"⌘ Enter to send"})]})]}):e.jsxs("div",{className:"ui-edc__receipt",role:"status",children:[e.jsx("span",{className:"ui-edc__receipt-icon","data-tone":C==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(he,{children:C==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-edc__receipt-text",children:C==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:x.name}),k?` with ${k}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-edc__undo",onClick:I,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-edc__foot",children:[e.jsx("span",{className:"ui-edc__agent",title:o,children:o}),e.jsx("span",{className:"ui-edc__badge","data-tone":G.tone,children:G.text},G.text),Y&&e.jsxs("div",{className:"ui-edc__buttons",children:[e.jsx("button",{type:"button",className:"ui-edc__secondary",onClick:$,disabled:C==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-edc__primary",onClick:S,disabled:C==="sending"||!x.email,children:C==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-edc__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]})}const he=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function Xe(i){const s=a.useRef(null);return a.useLayoutEffect(()=>{const c=s.current,n=i.current;if(!c||!n)return;const o=()=>{c.style.height=`${n.offsetHeight}px`};o();const m=new ResizeObserver(o);m.observe(n);const r=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{m.disconnect(),cancelAnimationFrame(r)}},[i]),s}const Qe=`
/* Colors and motion as variables – override them on .ui-edc */
.ui-edc {
  --ui-edc-card: #ffffff;
  --ui-edc-strong: #000000;
  --ui-edc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-edc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-edc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-edc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-edc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-edc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-edc-fill: rgba(0, 0, 0, 0.06);
  --ui-edc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-edc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-edc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-edc-accent: rgba(0, 96, 226, 0.765);
  --ui-edc-ok: var(--aui-success, #1e8a4f);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-edc-warn: #b48906;
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e8b000) 12%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-edc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-edc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-edc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-edc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-edc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-edc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-edc *, .ui-edc *::before, .ui-edc *::after { box-sizing: border-box; }
:where(.ui-edc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-edc button:focus-visible, .ui-edc a:focus-visible { outline: 2px solid var(--ui-edc-focus); outline-offset: 2px; }
:where(.ui-edc) svg {
  display: block;
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- The record, heading the card ---------- */

.ui-edc__record { display: grid; padding: 12px 16px; border-bottom: 0.5px solid var(--ui-edc-line); }
.ui-edc__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference – the amount never does */
.ui-edc__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; line-height: 24px; color: var(--ui-edc-strong); }
.ui-edc__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-edc-warn-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-edc-warn);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-edc__amount {
  flex: none;
  margin-left: auto;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-edc-strong);
}
.ui-edc__account { overflow-wrap: anywhere; font-size: 12px; line-height: 16px; color: var(--ui-edc-text); }

/* ---------- The email: only this part changes height ---------- */

.ui-edc__outer { position: relative; overflow: hidden; overflow: clip; }
/* The recipient menu may reach out of the card while it's open – the height doesn't move then */
.ui-edc__outer[data-menu] { overflow: visible; z-index: 2; }
.ui-edc__outer[data-smooth] { transition: height 360ms var(--ui-edc-ease); }

.ui-edc__draft { animation: ui-edc-in 320ms var(--ui-edc-ease) both; transition: opacity 220ms ease; }
.ui-edc__draft[data-sending] { opacity: 0.6; pointer-events: none; }

.ui-edc__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 10px 16px;
  border-bottom: 0.5px solid var(--ui-edc-line);
}
.ui-edc__to { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-edc__label { flex: none; font-size: 13px; color: var(--ui-edc-muted); }
/* Recipient: the button-switch look – a hairline, the address in gray */
.ui-edc__recipient {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 6px 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__recipient:hover,
.ui-edc__recipient[aria-expanded="true"] { background: var(--ui-edc-wash); }
/* A long name shortens; the address gives way before it */
.ui-edc__name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 400; color: var(--ui-edc-muted); }
.ui-edc__recipient svg { color: var(--ui-edc-icon); transition: transform 220ms var(--ui-edc-ease); }
.ui-edc__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

/* Recipient menu: a white popover */
.ui-edc__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 26px;
  z-index: 5;
  display: grid;
  gap: 2px;
  width: 260px;
  max-width: calc(100cqw - 40px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 4px;
  list-style: none;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-edc-card));
  box-shadow: var(--ui-edc-shadow-pop);
  animation: ui-edc-menu 200ms var(--ui-edc-ease) both;
  transform-origin: top left;
}
.ui-edc__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  text-align: left;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
}
.ui-edc__menu button:hover { background: var(--ui-edc-fill); }
.ui-edc__avatar {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: var(--ui-edc-text);
}
.ui-edc__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-edc__menu-text small { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-muted); }
.ui-edc__tick { color: var(--ui-edc-accent); stroke-width: 1.8; }

/* Attachment */
.ui-edc__file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
}
.ui-edc__file > svg { color: var(--ui-edc-icon); }
.ui-edc__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__file button {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin-left: -2px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-edc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__file button svg { width: 14px; height: 14px; }
.ui-edc__file button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__attach {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
  animation: ui-edc-fade 220ms ease both;
}
.ui-edc__attach svg { color: var(--ui-edc-icon); }
.ui-edc__attach:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }

/* Body */
.ui-edc__body { padding: 14px 16px 2px; }
.ui-edc__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-edc-fade 280ms ease both;
}
.ui-edc__text:hover { background: var(--ui-edc-wash); }
.ui-edc__text a {
  color: var(--ui-edc-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--ui-edc-faint);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: text-decoration-color 160ms ease;
}
.ui-edc__text a:hover { text-decoration-color: currentColor; }
.ui-edc__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-edc-wash);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-strong);
  caret-color: var(--ui-edc-accent);
}

/* Tones and the pencil */
.ui-edc__tune {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 12px 14px 16px;
}
.ui-edc__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
.ui-edc__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__tones button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__tones button[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
/* Edit: a ghost icon button */
.ui-edc__tones .ui-edc__edit-btn {
  justify-content: center;
  width: 28px;
  margin-left: 4px;
  padding: 0;
  box-shadow: none;
  color: var(--ui-edc-icon);
}
.ui-edc__tones .ui-edc__edit-btn:hover { color: var(--ui-edc-ink); }
.ui-edc__tones .ui-edc__edit-btn[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
.ui-edc__hint { flex: none; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-edc-faint); }

/* ---------- Receipt after send / discard ---------- */

.ui-edc__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 12px 16px;
  font-size: 13px;
  color: var(--ui-edc-text);
  animation: ui-edc-in 320ms var(--ui-edc-ease) both;
}
.ui-edc__receipt b { font-weight: 500; color: var(--ui-edc-strong); }
.ui-edc__receipt-icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  color: var(--ui-edc-icon);
}
.ui-edc__receipt-icon[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2; }
.ui-edc__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-edc__undo {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__undo:hover { background: var(--ui-edc-wash); }

/* ---------- The last row ---------- */

/* Discard and Send drop to their own row when the row runs out of room */
.ui-edc__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-edc-line);
}
.ui-edc__agent { min-width: 0; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-ink); }
.ui-edc__badge {
  flex: none;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  animation: ui-edc-fade 260ms ease both;
}
.ui-edc__badge[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__badge[data-tone="muted"] { background: var(--ui-edc-fill); color: var(--ui-edc-text); }
.ui-edc__buttons { display: flex; flex: none; gap: 8px; margin-left: auto; }
.ui-edc__secondary,
.ui-edc__primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-edc-ease);
}
/* Discard: white with the card's hairline shadow */
.ui-edc__secondary { background: var(--ui-edc-card); box-shadow: var(--ui-edc-shadow); color: var(--ui-edc-strong); }
.ui-edc__secondary:hover:not(:disabled) { background: linear-gradient(var(--ui-edc-wash), var(--ui-edc-wash)), var(--ui-edc-card); }
/* Send: the dark chip */
.ui-edc__primary { background: var(--ui-edc-solid); color: var(--ui-edc-on-solid); }
.ui-edc__primary:hover:not(:disabled) { background: var(--ui-edc-strong); }
.ui-edc__secondary:disabled, .ui-edc__primary:disabled { cursor: default; }
.ui-edc__secondary:not(:disabled):active, .ui-edc__primary:not(:disabled):active { transform: scale(0.97); }
.ui-edc__spinner {
  width: 12px;
  height: 12px;
  border: 1.5px solid color-mix(in srgb, var(--ui-edc-on-solid) 30%, transparent);
  border-top-color: var(--ui-edc-on-solid);
  border-radius: 50%;
  animation: ui-edc-spin 700ms linear infinite;
}

@keyframes ui-edc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-edc-fade { from { opacity: 0; } }
@keyframes ui-edc-menu { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-edc-spin { to { transform: rotate(360deg); } }

/* Narrow containers (phones): the address, hint and author step back */
@container (max-width: 440px) {
  .ui-edc__email, .ui-edc__hint { display: none; }
}
@container (max-width: 380px) {
  .ui-edc__record { padding: 12px 14px; }
  .ui-edc__meta, .ui-edc__tune, .ui-edc__receipt, .ui-edc__foot { padding-left: 14px; }
  .ui-edc__body { padding-left: 14px; padding-right: 14px; }
  .ui-edc[data-phase="draft"] .ui-edc__agent,
  .ui-edc[data-phase="sending"] .ui-edc__agent { display: none; }
  .ui-edc__tones { gap: 2px; }
  .ui-edc__tones button { padding: 4px 8px; }
  .ui-edc__tones .ui-edc__edit-btn { margin-left: 2px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-edc__recipient, .ui-edc__tones button, .ui-edc__secondary, .ui-edc__primary, .ui-edc__undo, .ui-edc__attach { height: 34px; }
  .ui-edc__tones .ui-edc__edit-btn { width: 34px; }
  .ui-edc__file button { width: 30px; height: 30px; }
  .ui-edc__menu button { padding: 9px 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-edc__outer[data-smooth] { transition: none; }
  .ui-edc__draft, .ui-edc__receipt, .ui-edc__text, .ui-edc__badge, .ui-edc__menu, .ui-edc__attach { animation: none; }
}

/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-edc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-edc textarea:focus-visible,
.ui-edc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-edc {
  --ui-edc-card: #1c1c1e;
  --ui-edc-strong: #ffffff;
  --ui-edc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-edc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-edc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-edc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-edc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-edc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-edc-fill: rgba(255, 255, 255, 0.08);
  --ui-edc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-edc-solid: var(--aui-primary, rgba(255, 255, 255, 0.92));
  --ui-edc-on-solid: var(--aui-on-primary, #161618);
  --ui-edc-accent: var(--aui-blue, #4fb0fe);
  --ui-edc-ok: var(--aui-green, #5fc88a);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-edc-warn: var(--aui-amber, #e6c24d);
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e6c24d) 14%, transparent);
  --ui-edc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-edc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-edc__primary:hover:not(:disabled) { background: #ffffff; }
`;Z("e",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:Ze},Symbol.toStringTag,{value:"Module"})));const Je=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],fe=i=>i.name.trim().split(/\s+/)[0]??"",ei=i=>i.trim().split(/\s+/).map(s=>s.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Fe=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),ii={name:"",email:""},ai=[{id:"friendly",label:"Friendly",body:i=>`Hi ${fe(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${fe(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function ti({reference:i="SUB-1182",account:s="Northwind Logistics",amount:c="$8,900",status:n="Renews in 5 days",agent:o="Renewal agent",contacts:m=Je,attachment:r="Renewal-quote.pdf",tones:_=ai,link:N={label:"Review quote",href:"#"},onSend:g,onDiscard:w,className:M}){const[x,f]=a.useState(m[0]??ii),[k,y]=a.useState(r),[z,T]=a.useState(_[0]?.id??""),[R,H]=a.useState(null),[v,E]=a.useState(!1),[A,D]=a.useState(!1),[C,O]=a.useState("draft"),[F,q]=a.useState(0),V=a.useRef(null),L=ri(V),K=a.useRef(null),h=a.useRef(null),t=a.useRef([]),d=_.find(u=>u.id===z)?.body(x)??"",b=R??d;a.useEffect(()=>()=>t.current.forEach(u=>window.clearTimeout(u)),[]),a.useEffect(()=>{if(!A)return;const u=W=>{h.current?.contains(W.target)||D(!1)},U=W=>W.key==="Escape"&&D(!1);return document.addEventListener("pointerdown",u),document.addEventListener("keydown",U),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",U)}},[A]),a.useLayoutEffect(()=>{const u=K.current;u&&(u.style.height="auto",u.style.height=`${u.scrollHeight}px`)},[v,b]);const j=()=>{H(b),E(!0),requestAnimationFrame(()=>{const u=K.current;u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})},P=u=>{u===z&&R===null||(T(u),H(null),E(!1),q(U=>U+1))},p=u=>{f(u),D(!1);const U=x.name.trim(),W=[U&&Fe(U),fe(x)&&`\\b${Fe(fe(x))}\\b`].filter(Boolean);R!==null&&W.length&&H(R.replace(new RegExp(W.join("|"),"g"),Q=>Q===U?u.name.trim():fe(u)))},S=()=>{C!=="draft"||!x.email||(E(!1),O("sending"),t.current.push(window.setTimeout(()=>{O("sent"),g?.({to:x,body:`${b} ${N.label}: ${N.href}`,attachment:k})},900)))},$=()=>{E(!1),O("discarded"),w?.()},I=()=>O("draft"),Y=C==="draft"||C==="sending",G=C==="sent"?{text:"Sent",tone:"ok"}:C==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-ed",M].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-email-draft",precedence:"default",children:ni}),e.jsxs("div",{className:"ui-ed__record",children:[e.jsxs("div",{className:"ui-ed__ref",children:[e.jsx("span",{className:"ui-ed__id",title:i,children:i}),n&&e.jsx("span",{className:"ui-ed__status",dir:"auto",title:n,children:n}),e.jsx("span",{className:"ui-ed__amount",children:c})]}),e.jsx("span",{className:"ui-ed__account",dir:"auto",children:s})]}),e.jsx("div",{className:"ui-ed__outer",ref:L,children:e.jsx("div",{ref:V,children:Y?e.jsxs("div",{className:"ui-ed__card","data-sending":C==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-ed__meta",children:[e.jsxs("div",{className:"ui-ed__to",ref:h,children:[e.jsx("span",{className:"ui-ed__label",children:"to"}),x.email?e.jsxs("button",{type:"button",className:"ui-ed__recipient","aria-haspopup":"listbox","aria-expanded":A,title:`${x.name} <${x.email}>`,onClick:()=>D(u=>!u),children:[e.jsx("span",{className:"ui-ed__name",dir:"auto",children:x.name})," ",e.jsxs("span",{className:"ui-ed__email",children:["(",x.email,")"]}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m7 10 5 5 5-5"})})]}):e.jsx("span",{className:"ui-ed__email",children:"No recipient"}),A&&e.jsx("ul",{className:"ui-ed__menu",role:"listbox","aria-label":"Recipient",children:m.map((u,U)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":u.email===x.email,onClick:()=>p(u),children:[e.jsx("span",{className:"ui-ed__avatar","aria-hidden":"true",children:ei(u.name)}),e.jsxs("span",{className:"ui-ed__menu-text",dir:"auto",children:[u.name,e.jsx("small",{children:u.email})]}),u.email===x.email&&e.jsx("svg",{className:"ui-ed__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${u.email}-${U}`))})]}),k?e.jsxs("span",{className:"ui-ed__file",children:[e.jsx(xe,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-ed__file-name",title:k,children:k}),e.jsx("button",{type:"button","aria-label":`Remove ${k}`,onClick:()=>y(null),children:e.jsx(xe,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):r&&e.jsxs("button",{type:"button",className:"ui-ed__attach",onClick:()=>y(r),children:[e.jsx(xe,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-ed__file-name",title:r,children:["Attach ",r]})]})]}),e.jsx("div",{className:"ui-ed__body",children:v?e.jsx("textarea",{ref:K,className:"ui-ed__edit",dir:"auto",value:R??"",onChange:u=>H(u.target.value),onKeyDown:u=>{u.key==="Enter"&&(u.metaKey||u.ctrlKey)&&(u.preventDefault(),S()),u.key==="Escape"&&E(!1)},onBlur:()=>E(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-ed__text",dir:"auto",onClick:j,title:"Click to edit",children:[b," ",e.jsx("a",{href:N.href,onClick:u=>u.stopPropagation(),children:N.label})]},F)}),e.jsxs("div",{className:"ui-ed__actions",children:[e.jsxs("div",{className:"ui-ed__tones",role:"group","aria-label":"Tone",children:[_.map(u=>e.jsx("button",{type:"button","aria-pressed":z===u.id&&R===null,onClick:()=>P(u.id),children:u.label},u.id)),e.jsx("button",{type:"button",className:"ui-ed__edit-btn","aria-pressed":v,"aria-label":"Edit text",onClick:j,children:e.jsx(xe,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsxs("div",{className:"ui-ed__buttons",children:[e.jsx("button",{type:"button",className:"ui-ed__secondary",onClick:$,disabled:C==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-ed__primary",onClick:S,disabled:C==="sending"||!x.email,children:C==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-ed__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]}):e.jsxs("div",{className:"ui-ed__receipt",role:"status",children:[e.jsx("span",{className:"ui-ed__receipt-icon","data-tone":C==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(xe,{children:C==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-ed__receipt-text",children:C==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:x.name}),k?` with ${k}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-ed__undo",onClick:I,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-ed__foot",children:[e.jsx("span",{className:"ui-ed__agent",title:o,children:o}),e.jsx("span",{className:"ui-ed__badge","data-tone":G.tone,children:G.text},G.text),Y&&e.jsx("span",{className:"ui-ed__hint",children:"⌘ Enter to send"})]})]})}const xe=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function ri(i){const s=a.useRef(null);return a.useLayoutEffect(()=>{const c=s.current,n=i.current;if(!c||!n)return;const o=()=>{c.style.height=`${n.offsetHeight}px`};o();const m=new ResizeObserver(o);m.observe(n);const r=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{m.disconnect(),cancelAnimationFrame(r)}},[i]),s}const ni=`
.ui-ed {
  --ui-ed-tray: var(--aui-subtle, #f0f0f0);
  --ui-ed-card: #ffffff;
  --ui-ed-card-line: var(--aui-border, #e5e5e5);
  --ui-ed-line: var(--aui-border, #ececec);
  --ui-ed-ink: var(--aui-ink, #171717);
  --ui-ed-text: var(--aui-ink, #404040);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #f5f5f5;
  --ui-ed-chip-line: #ebebeb;
  --ui-ed-hover: var(--aui-subtle, #f5f5f5);
  --ui-ed-warn: var(--aui-warning, #b25e00);
  --ui-ed-warn-bg: #fdeedd;
  --ui-ed-ok: var(--aui-success, #1e8a4f);
  --ui-ed-ok-bg: #e6f5ec;
  --ui-ed-btn-top: #323137;
  --ui-ed-btn-bottom: #201e25;
  --ui-ed-btn-ring: #0d0d0d;
  --ui-ed-btn-text: #ffffff;
  --ui-ed-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-ed-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
  max-width: 520px;
  container-type: inline-size;
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-ed-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ed-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-ed *, .ui-ed *::before, .ui-ed *::after { box-sizing: border-box; }
.ui-ed button { font: inherit; color: inherit; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ed button:focus-visible, .ui-ed a:focus-visible { outline: 2px solid var(--ui-ed-focus); outline-offset: 2px; }
.ui-ed svg { width: 15px; height: 15px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Record on the tray ---------- */

.ui-ed__record { display: grid; gap: 2px; padding: 8px 10px 10px; }
.ui-ed__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference – the amount never does */
.ui-ed__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.ui-ed__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-warn-bg);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ed-warn);
  white-space: nowrap;
}
.ui-ed__amount { flex: none; margin-left: auto; white-space: nowrap; font-size: 15px; font-weight: 500; font-variant-numeric: tabular-nums; }
.ui-ed__account { overflow-wrap: anywhere; font-size: 13px; color: var(--ui-ed-muted); }

.ui-ed__outer { position: relative; }
.ui-ed__outer[data-smooth] { transition: height 360ms var(--ui-ed-ease); }

/* ---------- Email card ---------- */

.ui-ed__card {
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
  transition: opacity 220ms ease;
}
.ui-ed__card[data-sending] { opacity: 0.7; pointer-events: none; }

.ui-ed__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 14px;
  padding: 12px 0 11px;
  border-bottom: 1px solid var(--ui-ed-line);
}
.ui-ed__to { position: relative; display: flex; align-items: center; gap: 6px; min-width: 0; }
.ui-ed__label { font-size: 13px; color: var(--ui-ed-muted); }
.ui-ed__recipient {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 26px;
  padding: 0 6px 0 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color 160ms ease;
}
.ui-ed__recipient:hover { background: color-mix(in srgb, var(--ui-ed-chip) 80%, var(--ui-ed-ink) 6%); }
/* A long name shortens; the address gives way before it */
.ui-ed__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--ui-ed-muted); }
.ui-ed__recipient svg { width: 14px; height: 14px; color: var(--ui-ed-muted); transition: transform 220ms var(--ui-ed-ease); }
.ui-ed__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

.ui-ed__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 18px;
  z-index: 5;
  display: grid;
  gap: 2px;
  min-width: 250px;
  max-width: calc(100cqw - 36px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 5px;
  list-style: none;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--aui-overlay, var(--ui-ed-card));
  box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-ed-card-line), 0 10px 30px rgba(0, 0, 0, 0.1));
  animation: ui-ed-menu 200ms var(--ui-ed-ease) both;
  transform-origin: top left;
}
.ui-ed__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  text-align: left;
  font-size: 13px;
}
.ui-ed__menu button:hover { background: var(--ui-ed-hover); }
.ui-ed__avatar {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--ui-ed-chip-line);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--ui-ed-text);
}
.ui-ed__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-ed__menu-text small { font-size: 12px; color: var(--ui-ed-muted); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ed__tick { color: var(--ui-ed-ink); }

.ui-ed__file {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: 13px;
  color: var(--ui-ed-muted);
  white-space: nowrap;
}
/* The file name shortens, the remove button always stays in reach */
.ui-ed__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__file button,
.ui-ed__attach {
  display: grid;
  place-items: center;
  border: 0;
  background: none;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__file button { flex: none; width: 20px; height: 20px; padding: 0; border-radius: calc(var(--aui-radius-sm, 7px) - 1px); }
.ui-ed__file button svg { width: 13px; height: 13px; }
.ui-ed__file button:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }
.ui-ed__attach { display: inline-flex; min-width: 0; gap: 4px; padding: 3px 6px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); font-size: 13px; white-space: nowrap; }
.ui-ed__attach:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }

/* Body */
.ui-ed__body { padding: 12px 14px 4px; }
.ui-ed__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-ed-fade 280ms ease both;
}
.ui-ed__text:hover { background: var(--ui-ed-hover); }
.ui-ed__text a {
  color: var(--ui-ed-text);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--ui-ed-text) 35%, transparent);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}
.ui-ed__text a:hover { text-decoration-color: currentColor; }
.ui-ed__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  background: var(--ui-ed-hover);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-ink);
}

/* Actions */
.ui-ed__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 10px 10px 14px;
}
.ui-ed__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-width: 0; }
.ui-ed__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 12.5px;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__tones button:hover { color: var(--ui-ed-ink) !important; }
.ui-ed__tones button[aria-pressed="true"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-ink) !important; box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line)); }
.ui-ed__tones .ui-ed__edit-btn { width: 28px; padding: 0; justify-content: center; margin-left: 4px; }
.ui-ed__buttons { display: flex; gap: 8px; margin-left: auto; }
.ui-ed__secondary,
.ui-ed__primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--aui-radius, 10px);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 160ms ease, transform 160ms ease, filter 160ms ease;
}
.ui-ed__secondary { background: var(--ui-ed-card); box-shadow: inset 0 0 0 1px var(--ui-ed-card-line); color: var(--ui-ed-text) !important; }
.ui-ed__secondary:hover { background: var(--ui-ed-hover); }
.ui-ed__primary {
  background: linear-gradient(180deg, var(--ui-ed-btn-top), var(--ui-ed-btn-bottom));
  box-shadow: 0 0 0 1px var(--ui-ed-btn-ring), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: var(--ui-ed-btn-text) !important;
}
.ui-ed__primary:hover { filter: brightness(1.12); }
.ui-ed__secondary:active, .ui-ed__primary:active { transform: scale(0.98); }
.ui-ed__spinner {
  width: 13px;
  height: 13px;
  border: 1.8px solid color-mix(in srgb, var(--ui-ed-btn-text) 30%, transparent);
  border-top-color: var(--ui-ed-btn-text);
  border-radius: 50%;
  animation: ui-ed-spin 700ms linear infinite;
}

/* ---------- Receipt after send / discard ---------- */

.ui-ed__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 10px 12px 12px;
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  font-size: 14px;
  color: var(--ui-ed-text);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
}
.ui-ed__receipt b { font-weight: 500; color: var(--ui-ed-ink); }
.ui-ed__receipt-icon {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  color: var(--ui-ed-muted);
}
.ui-ed__receipt-icon[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2.2; }
.ui-ed__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-ed__undo {
  padding: 4px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ed-ink) !important;
  transition: background-color 160ms ease;
}
.ui-ed__undo:hover { background: var(--ui-ed-hover); }

/* ---------- Footer on the tray ---------- */

.ui-ed__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 10px 6px; }
.ui-ed__agent { min-width: 0; overflow-wrap: anywhere; font-size: 14px; color: var(--ui-ed-ink); }
.ui-ed__badge {
  flex: none;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  font-size: 12.5px;
  font-weight: 500;
  animation: ui-ed-fade 260ms ease both;
}
.ui-ed__badge[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__badge[data-tone="muted"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-muted); }
.ui-ed__hint { margin-left: auto; font-size: 12px; color: var(--ui-ed-muted); }

@keyframes ui-ed-in { from { opacity: 0; transform: translateY(4px) scale(0.99); } }
@keyframes ui-ed-fade { from { opacity: 0; } }
@keyframes ui-ed-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ed-spin { to { transform: rotate(360deg); } }

@media (max-width: 480px) {
  .ui-ed__email, .ui-ed__hint { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ed__outer[data-smooth] { transition: none; }
  .ui-ed__card, .ui-ed__receipt, .ui-ed__text, .ui-ed__badge, .ui-ed__menu { animation: none; }
}


/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-ed input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ed textarea:focus-visible,
.ui-ed [contenteditable]:focus-visible { outline: none; }
/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ed {
  --ui-ed-tray: var(--aui-subtle, #161618);
  --ui-ed-card: #232326;
  --ui-ed-card-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ed-line: var(--aui-border, rgba(255, 255, 255, 0.07));
  --ui-ed-ink: var(--aui-ink, #ededed);
  --ui-ed-text: var(--aui-ink, #c4c4c4);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #2a2a2d;
  --ui-ed-chip-line: rgba(255, 255, 255, 0.08);
  --ui-ed-hover: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-ed-warn: var(--aui-orange, #f2a15c);
  --ui-ed-warn-bg: color-mix(in srgb, var(--aui-orange, #f2a15c) 14%, transparent);
  --ui-ed-ok: var(--aui-success, #7dcf9f);
  --ui-ed-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-ed-btn-top: #f4f4f5;
  --ui-ed-btn-bottom: #e4e4e7;
  --ui-ed-btn-ring: rgba(0, 0, 0, 0.6);
  --ui-ed-btn-text: #121213;
  --ui-ed-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;Z("a",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:ti},Symbol.toStringTag,{value:"Module"})));function oi({title:i,text:s,action:c,icon:n=ui,bare:o,tall:m,className:r,..._}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-empty-state-clean",precedence:"default",children:li}),e.jsxs("div",{className:["ui-estc",r].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":m||void 0,..._,children:[n!=null&&n!==!1&&e.jsx("span",{className:"ui-estc__icon","aria-hidden":"true",children:e.jsx(ci,{icon:n})}),e.jsx("p",{className:"ui-estc__title",children:i}),s!=null&&s!==!1&&e.jsx("p",{className:"ui-estc__text",children:s}),c!=null&&c!==!1&&e.jsx("div",{className:"ui-estc__action",children:c})]})]})}const si=i=>Array.isArray(i)&&i.length>0&&i.every(s=>Array.isArray(s)&&typeof s[0]=="string");function ci({icon:i}){return si(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([s,{key:c,...n}],o)=>a.createElement(s,{...n,key:String(c??o),..."strokeWidth"in n?{strokeWidth:di}:null}))}):e.jsx(e.Fragment,{children:i})}const di=1.9,ze={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},ui=[["path",{d:"M8 17H16",...ze}],["path",{d:"M8 13H12",...ze}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...ze}]],li=`
/* Colors as variables – override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;Z("b",Object.freeze(Object.defineProperty({__proto__:null,EmptyState:oi},Symbol.toStringTag,{value:"Module"})));function pi({title:i,text:s,action:c,icon:n=xi,bare:o,tall:m,className:r,..._}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-empty-state",precedence:"default",children:bi}),e.jsxs("div",{className:["ui-est",r].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":m||void 0,..._,children:[n!=null&&n!==!1&&e.jsx("span",{className:"ui-est__icon","aria-hidden":"true",children:e.jsx(hi,{icon:n})}),e.jsx("p",{className:"ui-est__title",children:i}),s!=null&&s!==!1&&e.jsx("p",{className:"ui-est__text",children:s}),c!=null&&c!==!1&&e.jsx("div",{className:"ui-est__action",children:c})]})]})}const mi=i=>Array.isArray(i)&&i.length>0&&i.every(s=>Array.isArray(s)&&typeof s[0]=="string");function hi({icon:i}){return mi(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([s,{key:c,...n}],o)=>a.createElement(s,{...n,key:String(c??o),..."strokeWidth"in n?{strokeWidth:fi}:null}))}):e.jsx(e.Fragment,{children:i})}const fi=1.75,Te={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},xi=[["path",{d:"M8 17H16",...Te}],["path",{d:"M8 13H12",...Te}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Te}]],bi=`
/* Colors as variables – override them on .ui-est (see Theming in the docs) */
.ui-est {
  --ui-est-title: var(--aui-ink, #171717);
  --ui-est-text: var(--aui-muted, #737373);
  --ui-est-icon: var(--aui-muted, #737373);
  --ui-est-tile: var(--aui-surface, #ffffff);
  --ui-est-tile-line: var(--aui-border, #e5e5e5);
  --ui-est-tile-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-est-frame: #fafafa;
  --ui-est-line: var(--aui-border, #e5e5e5);

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border: 1px dashed var(--ui-est-line);
  border-radius: calc(var(--aui-radius, 12px) + 4px);
  background: var(--ui-est-frame);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 14px;
  line-height: 21px;
  letter-spacing: -0.01em;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-est[data-bare] {
  padding: 0;
  border: 0;
  background: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-est[data-tall] {
  justify-content: center;
  min-height: 100%;
}

/* The icon on a small white card */
.ui-est__icon {
  display: grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ui-est-tile-line);
  border-radius: 12px;
  background: var(--ui-est-tile);
  box-shadow: var(--ui-est-tile-shadow);
  color: var(--ui-est-icon);
}
.ui-est__icon > svg,
.ui-est__icon > img {
  display: block;
  width: 20px;
  height: 20px;
}
.ui-est__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-est-title);
  overflow-wrap: anywhere;
}
.ui-est__icon + .ui-est__title { margin-top: 16px; }
.ui-est__text {
  max-width: 430px;
  margin: 4px 0 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-est-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-est__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-est:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-est {
  --ui-est-title: var(--aui-ink, #ededed);
  --ui-est-text: var(--aui-muted, #8f8f8f);
  --ui-est-icon: var(--aui-muted, #8f8f8f);
  --ui-est-tile: var(--aui-surface, #232326);
  --ui-est-tile-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-est-tile-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-est-frame: rgba(255, 255, 255, 0.02);
  --ui-est-line: var(--aui-border, rgba(255, 255, 255, 0.12));
}
`;Z("c",Object.freeze(Object.defineProperty({__proto__:null,EmptyState:pi},Symbol.toStringTag,{value:"Module"})));const He=4;function gi({groups:i,value:s,defaultValue:c={},onChange:n,defaultOpen:o,title:m="Filters",hints:r=!0,className:_}){const N=(Array.isArray(i)?i:[]).filter(p=>!!p&&typeof p=="object").map(p=>({...p,label:String(p.label??""),options:(Array.isArray(p.options)?p.options:[]).filter(S=>!!S&&typeof S=="object").map(S=>({...S,label:String(S.label??"")}))})),g=a.useId(),[w,M]=a.useState(c),x=s??w,[f,k]=a.useState(()=>new Set(o??N.slice(0,1).map(p=>p.id))),[y,z]=a.useState(null),T=a.useRef(null),R=a.useRef(null),H=vi(R),v=a.useRef(null),[E,A]=a.useState(1/0),D=p=>{s===void 0&&M(p),n?.(p)},C=p=>Array.isArray(x[p])?x[p]:[],O=(p,S)=>C(p).includes(S),F=(p,S)=>{const $=C(p);D({...x,[p]:$.includes(S)?$.filter(I=>I!==S):[...$,S]})},q=p=>k(S=>{const $=new Set(S);return $.has(p)?$.delete(p):$.add(p),$}),V=new Set,L=N.flatMap(p=>p.options.filter(S=>O(p.id,S.id)&&!V.has(`${p.id}\0${S.id}`)&&!!V.add(`${p.id}\0${S.id}`)).map(S=>({group:p,option:S,label:`${p.chipPrefix??""}${S.label}`}))),K=L.map(p=>`${p.group.id}:${p.option.id}:${p.label}`).join("|");a.useLayoutEffect(()=>{const p=R.current,S=v.current;if(!p||!S)return;const $=()=>{const Y=[...S.children].map(ne=>ne.offsetWidth+He),G=Y.pop()??0,u=getComputedStyle(p),U=p.clientWidth-parseFloat(u.paddingLeft)-parseFloat(u.paddingRight)+He;let W=0,Q=0;for(;Q<Y.length;Q++){const ne=Q+1<Y.length?G:0;if(W+Y[Q]+ne>U)break;W+=Y[Q]}A(Q)};$();const I=new ResizeObserver($);return I.observe(p),()=>I.disconnect()},[K]);const h=L.slice(0,E),t=L.slice(E),d=N.flatMap((p,S)=>[{kind:"group",group:p,gi:S},...f.has(p.id)?p.options.map(($,I)=>({kind:"option",group:p,option:$,gi:S,oi:I})):[]]),b=p=>p.kind==="group"?`g:${p.gi}`:`o:${p.gi}:${p.oi}`,j=p=>{z(p),T.current?.querySelector(`[data-key="${CSS.escape(p)}"]`)?.focus()},P=p=>{const S=d.findIndex(I=>b(I)===y),$=d[S];if(p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();const I=d[Math.max(0,Math.min(d.length-1,S+(p.key==="ArrowDown"?1:-1)))]??d[0];j(b(I))}else if(p.key==="Home"||p.key==="End")p.preventDefault(),j(b(d[p.key==="Home"?0:d.length-1]));else if($&&(p.key==="ArrowRight"||p.key==="ArrowLeft")){p.preventDefault();const I=$.group.id;p.key==="ArrowRight"&&!f.has(I)&&q(I),p.key==="ArrowLeft"&&(f.has(I)&&q(I),j(`g:${$.gi}`))}else $&&(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),$.kind==="group"?q($.group.id):F($.group.id,$.option.id))};return e.jsxs("div",{className:["ui-fmc",_].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu-clean",precedence:"default",children:_i}),e.jsxs("div",{className:"ui-fmc__head",children:[e.jsx("span",{className:"ui-fmc__title",dir:"auto",title:m,children:m}),e.jsx("button",{type:"button",className:"ui-fmc__clear",disabled:L.length===0,onClick:()=>D({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fmc__chips-outer",ref:H,children:e.jsxs("div",{className:"ui-fmc__chips",ref:R,"data-empty":L.length===0||void 0,"aria-live":"polite",children:[e.jsxs("div",{className:"ui-fmc__measure",ref:v,"aria-hidden":"true",children:[L.map((p,S)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",children:p.label}),e.jsx("span",{className:"ui-fmc__chip-x"})]},S)),e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",children:"+99"})]}),h.map((p,S)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",dir:"auto",title:p.label,children:p.label}),e.jsx("button",{type:"button",className:"ui-fmc__chip-x","aria-label":`Remove ${p.label}`,onClick:()=>F(p.group.id,p.option.id),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 4.5l7 7M11.5 4.5l-7 7"})})})]},S)),t.length>0&&e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",title:t.map(p=>p.label).join(", "),"aria-label":`${t.length} more: ${t.map(p=>p.label).join(", ")}`,children:e.jsxs("span",{className:"ui-fmc__roll",children:["+",t.length]},t.length)})]})}),e.jsx("div",{className:"ui-fmc__groups",ref:T,onKeyDown:P,children:N.map((p,S)=>{const $=f.has(p.id),I=new Set(C(p.id).filter(G=>p.options.some(u=>u.id===G))).size,Y=`g:${S}`;return e.jsxs("section",{className:"ui-fmc__group","data-open":$?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fmc__group-head","data-key":Y,tabIndex:y===Y||y===null&&S===0?0:-1,"aria-expanded":$,"aria-controls":`${g}-${S}`,onFocus:()=>z(Y),onClick:()=>q(p.id),children:[e.jsx("svg",{className:"ui-fmc__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})}),e.jsx("span",{className:"ui-fmc__group-label",dir:"auto",title:p.label,children:p.label}),e.jsx("span",{className:"ui-fmc__group-count",children:p.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fmc__group-picked","aria-live":"polite",children:I>0&&e.jsx("span",{className:"ui-fmc__roll",children:`${I} filter${I===1?"":"s"}`},I)})]}),e.jsx("div",{className:"ui-fmc__panel",id:`${g}-${S}`,role:"group","aria-label":p.label,children:e.jsx("div",{className:"ui-fmc__panel-inner",children:p.options.map((G,u)=>{const U=`o:${S}:${u}`,W=O(p.id,G.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":W,className:"ui-fmc__option","data-key":U,tabIndex:$&&y===U?0:-1,onFocus:()=>z(U),onClick:()=>F(p.id,G.id),children:[e.jsx("span",{className:"ui-fmc__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"m4.25 8.25 2.5 2.5 5-5.5"})})}),e.jsx("span",{className:"ui-fmc__option-label",dir:"auto",title:G.label,children:G.label})]},`${G.id}#${u}`)})})})]},`${p.id}#${S}`)})}),r&&e.jsxs("div",{className:"ui-fmc__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↑"}),e.jsx("kbd",{children:"↓"}),e.jsx("span",{children:"to navigate"})]}),e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↵"}),e.jsx("span",{children:"to select"})]})]})]})}function vi(i){const s=a.useRef(null);return a.useLayoutEffect(()=>{const c=s.current,n=i.current;if(!c||!n)return;const o=()=>{c.style.height=`${n.offsetHeight}px`};o();const m=new ResizeObserver(o);m.observe(n);const r=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{m.disconnect(),cancelAnimationFrame(r)}},[i]),s}const _i=`
/* Colors and motion as variables – override them on .ui-fmc */
.ui-fmc {
  --ui-fmc-card: #ffffff;
  --ui-fmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fmc-strong: var(--aui-ink, #000000);
  --ui-fmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-fmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-fmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-fmc-fill: rgba(0, 0, 0, 0.06);
  --ui-fmc-fill-strong: rgba(0, 0, 0, 0.1);
  --ui-fmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.22));
  --ui-fmc-accent: rgba(0, 96, 226, 0.765);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-fmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-fmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-fmc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  box-sizing: border-box;
  width: 100%;
  max-width: 400px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-fmc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-fmc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-fmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { box-sizing: border-box; }
:where(.ui-fmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-fmc) svg { display: block; flex: none; }
.ui-fmc button:focus-visible { outline: 2px solid var(--ui-fmc-focus); outline-offset: 2px; }

/* ---------- Header ---------- */

.ui-fmc__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 10px 8px 16px; }
.ui-fmc__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; line-height: 24px; font-weight: 500; color: var(--ui-fmc-strong); }
/* Clear all: a quiet ghost button */
.ui-fmc__clear {
  flex: none;
  height: 28px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-fmc-text);
  transition: color 160ms ease, background-color 160ms ease;
}
.ui-fmc__clear:hover:not(:disabled) { background: var(--ui-fmc-wash); color: var(--ui-fmc-ink); }
.ui-fmc__clear:disabled { color: var(--ui-fmc-faint); cursor: default; }

/* ---------- Chips: one line, the rest go into "+N" ---------- */

.ui-fmc__chips-outer { overflow: hidden; }
.ui-fmc__chips-outer[data-smooth] { transition: height 320ms var(--ui-fmc-ease); }
.ui-fmc__chips { position: relative; display: flex; flex-wrap: nowrap; gap: 4px; padding: 0 16px 12px; overflow: hidden; }
.ui-fmc__chips[data-empty] { padding-bottom: 0; }
.ui-fmc__measure { position: absolute; top: 0; left: 0; display: flex; gap: 4px; width: max-content; visibility: hidden; pointer-events: none; }
.ui-fmc__chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 3px 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-subtle, var(--ui-fmc-fill));
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-ink);
  white-space: nowrap;
  animation: ui-fmc-chip-in 260ms var(--ui-fmc-ease) both;
}
.ui-fmc__chip-label { min-width: 0; max-width: 180px; overflow: hidden; text-overflow: ellipsis; }
.ui-fmc__chip-x {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  color: var(--ui-fmc-icon);
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-fmc__chip-x:hover { background: var(--ui-fmc-fill); color: var(--ui-fmc-ink); }
.ui-fmc__chip-x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; }
.ui-fmc__more { padding: 0 8px; color: var(--ui-fmc-text); font-variant-numeric: tabular-nums; cursor: default; }
.ui-fmc__roll { display: inline-block; animation: ui-fmc-roll 300ms var(--ui-fmc-ease) both; }

/* ---------- Groups ---------- */

.ui-fmc__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding: 4px; border-top: 0.5px solid var(--ui-fmc-line); }
.ui-fmc__group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  /* Hover comes in crisp and fades out when the pointer moves on */
  transition: background-color 140ms ease;
}
.ui-fmc__group-head:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__group-head:focus-visible, .ui-fmc__option:focus-visible { outline-offset: -2px; }
.ui-fmc__chevron {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ui-fmc-icon);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__chevron { transform: none; }
.ui-fmc__group-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: start; font-weight: 500; color: var(--ui-fmc-ink); white-space: nowrap; }
.ui-fmc__group-count { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fmc-faint); font-variant-numeric: tabular-nums; }
.ui-fmc__group-picked { display: inline-flex; flex: none; margin-left: auto; overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-fmc-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }

.ui-fmc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel { grid-template-rows: 1fr; }
.ui-fmc__panel-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  overflow: hidden;
  padding: 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel-inner { opacity: 1; padding: 0 0 4px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fmc__group[data-open] .ui-fmc__panel-inner { max-height: 320px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

/* Options sit under the group's label, the checkbox lined up with its text */
.ui-fmc__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px 0 32px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-fmc-ink);
  transition: background-color 140ms ease;
}
.ui-fmc__option:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__option-label { min-width: 0; text-align: start; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* Checkbox: 14px with a hairline, blue when picked; the check draws itself in */
.ui-fmc__box {
  display: grid;
  place-items: center;
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--ui-fmc-card);
  box-shadow: inset 0 0 0 0.5px var(--ui-fmc-box-ring), 0 1px 1px 0 rgba(0, 0, 0, 0.04);
  transition: background-color 160ms ease, box-shadow 160ms ease;
}
.ui-fmc__box svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-fmc-check);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 12;
  stroke-dashoffset: 12;
  transition: stroke-dashoffset 240ms var(--ui-fmc-ease);
}
.ui-fmc__option[aria-checked="true"] .ui-fmc__box { background: var(--ui-fmc-accent); box-shadow: none; }
.ui-fmc__option[aria-checked="true"] .ui-fmc__box svg { stroke-dashoffset: 0; transition-delay: 40ms; }

/* ---------- Keyboard hints: the last row of the card ---------- */

.ui-fmc__hints {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 32px;
  padding: 0 12px;
  border-top: 0.5px solid var(--ui-fmc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fmc-muted);
}
.ui-fmc__hint { display: inline-flex; align-items: center; gap: 2px; white-space: nowrap; }
.ui-fmc__hint > span { margin-left: 4px; }
.ui-fmc kbd {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-fmc-card);
  box-shadow: var(--ui-fmc-shadow);
  font-family: inherit;
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-text);
}

@keyframes ui-fmc-chip-in { from { opacity: 0; transform: scale(0.9); } }
@keyframes ui-fmc-roll { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }

/* Narrow: a bit less side padding, shorter chips */
@container (max-width: 320px) {
  .ui-fmc__head { padding-left: 14px; }
  .ui-fmc__chips { padding-left: 14px; padding-right: 14px; }
  .ui-fmc__chip-label { max-width: 132px; }
}
/* Touch screens: taller rows and buttons */
@media (hover: none) and (pointer: coarse) {
  .ui-fmc__clear { height: 36px; }
  .ui-fmc__chip { height: 32px; }
  .ui-fmc__chip-x { width: 26px; height: 26px; }
  .ui-fmc__group-head { height: 44px; }
  .ui-fmc__option { height: 44px; }
  .ui-fmc__box { width: 18px; height: 18px; border-radius: 5px; }
  .ui-fmc__box svg { width: 14px; height: 14px; }
  .ui-fmc__hints { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fmc {
  --ui-fmc-card: #1c1c1e;
  --ui-fmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fmc-strong: var(--aui-ink, #ffffff);
  --ui-fmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-fmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-fmc-fill: rgba(255, 255, 255, 0.08);
  --ui-fmc-fill-strong: rgba(255, 255, 255, 0.13);
  --ui-fmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.28));
  --ui-fmc-accent: var(--aui-blue, #4fb0fe);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-fmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;Z("f",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:gi},Symbol.toStringTag,{value:"Module"})));function wi({groups:i,value:s,defaultValue:c={},onChange:n,defaultOpen:o,title:m="Filters",hints:r=!0,className:_}){const N=(Array.isArray(i)?i:[]).filter(h=>!!h&&typeof h=="object").map(h=>({...h,label:String(h.label??""),options:(Array.isArray(h.options)?h.options:[]).filter(t=>!!t&&typeof t=="object").map(t=>({...t,label:String(t.label??"")}))})),g=a.useId(),[w,M]=a.useState(c),x=s??w,[f,k]=a.useState(()=>new Set(o??N.slice(0,1).map(h=>h.id))),[y,z]=a.useState(null),T=a.useRef(null),R=a.useRef(null),H=yi(R),v=h=>{s===void 0&&M(h),n?.(h)},E=h=>Array.isArray(x[h])?x[h]:[],A=(h,t)=>E(h).includes(t),D=(h,t)=>{const d=E(h);v({...x,[h]:d.includes(t)?d.filter(b=>b!==t):[...d,t]})},C=h=>k(t=>{const d=new Set(t);return d.has(h)?d.delete(h):d.add(h),d}),O=new Set,F=N.flatMap(h=>h.options.filter(t=>A(h.id,t.id)&&!O.has(`${h.id}\0${t.id}`)&&!!O.add(`${h.id}\0${t.id}`)).map(t=>({group:h,option:t,label:`${h.chipPrefix??""}${t.label}`}))),q=N.flatMap((h,t)=>[{kind:"group",group:h,gi:t},...f.has(h.id)?h.options.map((d,b)=>({kind:"option",group:h,option:d,gi:t,oi:b})):[]]),V=h=>h.kind==="group"?`g:${h.gi}`:`o:${h.gi}:${h.oi}`,L=h=>{z(h),T.current?.querySelector(`[data-key="${CSS.escape(h)}"]`)?.focus()},K=h=>{const t=q.findIndex(b=>V(b)===y),d=q[t];if(h.key==="ArrowDown"||h.key==="ArrowUp"){h.preventDefault();const b=q[Math.max(0,Math.min(q.length-1,t+(h.key==="ArrowDown"?1:-1)))]??q[0];L(V(b))}else if(h.key==="Home"||h.key==="End")h.preventDefault(),L(V(q[h.key==="Home"?0:q.length-1]));else if(d&&(h.key==="ArrowRight"||h.key==="ArrowLeft")){h.preventDefault();const b=d.group.id;h.key==="ArrowRight"&&!f.has(b)&&C(b),h.key==="ArrowLeft"&&(f.has(b)&&C(b),L(`g:${d.gi}`))}else d&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d.kind==="group"?C(d.group.id):D(d.group.id,d.option.id))};return e.jsxs("div",{className:["ui-fm",_].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu",precedence:"default",children:ki}),e.jsxs("div",{className:"ui-fm__card",children:[e.jsxs("div",{className:"ui-fm__head",children:[e.jsx("span",{className:"ui-fm__title",dir:"auto",title:m,children:m}),e.jsx("button",{type:"button",className:"ui-fm__clear",disabled:F.length===0,onClick:()=>v({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fm__chips-outer",ref:H,children:e.jsx("div",{className:"ui-fm__chips",ref:R,"aria-live":"polite",children:F.map((h,t)=>e.jsxs("span",{className:"ui-fm__chip",children:[e.jsx("span",{className:"ui-fm__chip-label",dir:"auto",title:h.label,children:h.label}),e.jsx("button",{type:"button","aria-label":`Remove ${h.label}`,onClick:()=>D(h.group.id,h.option.id),children:e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 6.5l11 11M17.5 6.5l-11 11"})})})]},t))})}),e.jsx("div",{className:"ui-fm__groups",ref:T,onKeyDown:K,children:N.map((h,t)=>{const d=f.has(h.id),b=new Set(E(h.id).filter(P=>h.options.some(p=>p.id===P))).size,j=`g:${t}`;return e.jsxs("section",{className:"ui-fm__group","data-open":d?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fm__group-head","data-key":j,tabIndex:y===j||y===null&&t===0?0:-1,"aria-expanded":d,"aria-controls":`${g}-${t}`,onFocus:()=>z(j),onClick:()=>C(h.id),children:[e.jsx("svg",{className:"ui-fm__chevron",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 9.5 12 15l5.5-5.5"})}),e.jsx("span",{className:"ui-fm__group-label",dir:"auto",title:h.label,children:h.label}),e.jsx("span",{className:"ui-fm__group-count",children:h.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fm__group-picked","aria-live":"polite",children:b>0?`${b} filter${b===1?"":"s"}`:""})]}),e.jsx("div",{className:"ui-fm__panel",id:`${g}-${t}`,role:"group","aria-label":h.label,children:e.jsx("div",{className:"ui-fm__panel-inner",children:h.options.map((P,p)=>{const S=`o:${t}:${p}`,$=A(h.id,P.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":$,className:"ui-fm__option","data-key":S,tabIndex:d&&y===S?0:-1,onFocus:()=>z(S),onClick:()=>D(h.id,P.id),children:[e.jsx("span",{className:"ui-fm__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})}),e.jsx("span",{className:"ui-fm__option-label",dir:"auto",title:P.label,children:P.label})]},`${P.id}#${p}`)})})})]},`${h.id}#${t}`)})})]}),r&&e.jsxs("div",{className:"ui-fm__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 5v14m0 0-5-5m5 5 5-5"})})}),e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 19V5m0 0-5 5m5-5 5 5"})})}),"To navigate"]}),e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M18 6v6.5a2 2 0 0 1-2 2H7m0 0 3.5-3.5M7 14.5 10.5 18"})})}),"To select"]})]})]})}function yi(i){const s=a.useRef(null);return a.useLayoutEffect(()=>{const c=s.current,n=i.current;if(!c||!n)return;const o=()=>{c.style.height=`${n.offsetHeight}px`};o();const m=new ResizeObserver(o);m.observe(n);const r=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{m.disconnect(),cancelAnimationFrame(r)}},[i]),s}const ki=`
.ui-fm {
  --ui-fm-tray: var(--aui-subtle, #f0f0f0);
  --ui-fm-card: var(--aui-surface, #ffffff);
  --ui-fm-card-line: var(--aui-border, #e5e5e5);
  --ui-fm-ink: var(--aui-ink, #171717);
  --ui-fm-text: var(--aui-ink, #404040);
  --ui-fm-muted: var(--aui-muted, #8f8f8f);
  --ui-fm-chip: var(--aui-subtle, #f3f3f3);
  --ui-fm-chip-hover: #ebebeb;
  --ui-fm-box: #f0f0f0;
  --ui-fm-box-line: var(--aui-border-strong, #e3e3e3);
  --ui-fm-check: var(--aui-on-primary, #ffffff);
  --ui-fm-row-hover: var(--aui-subtle, #f7f7f7);
  --ui-fm-kbd: #ffffff;
  --ui-fm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-fm-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-fm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
  max-width: 420px;
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 8px);
  background: var(--ui-fm-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-fm-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fm *, .ui-fm *::before, .ui-fm *::after { box-sizing: border-box; }
.ui-fm button { font: inherit; color: inherit; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-fm button:focus-visible { outline: 2px solid var(--ui-fm-focus); outline-offset: 2px; }

.ui-fm__card {
  padding: 16px 16px 10px;
  border: 1px solid var(--ui-fm-card-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-fm-card);
  box-shadow: var(--ui-fm-shadow);
}

/* ---------- Header ---------- */

.ui-fm__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 2px; }
.ui-fm__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }
.ui-fm__clear {
  flex: none;
  padding: 4px 6px;
  margin-right: -6px !important;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 13px;
  color: var(--ui-fm-muted) !important;
  transition: color 160ms ease, background-color 160ms ease, opacity 200ms ease;
}
.ui-fm__clear:hover:not(:disabled) { color: var(--ui-fm-ink) !important; background: var(--ui-fm-row-hover); }
.ui-fm__clear:disabled { opacity: 0.45; cursor: default; }

/* ---------- Chips ---------- */

.ui-fm__chips-outer { overflow: hidden; }
.ui-fm__chips-outer[data-smooth] { transition: height 320ms var(--ui-fm-ease); }
.ui-fm__chips { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 12px; }
.ui-fm__chips:empty { padding-top: 0; }
.ui-fm__chip {
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
  align-items: center;
  gap: 2px;
  height: 30px;
  padding: 0 4px 0 11px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: var(--ui-fm-chip);
  font-size: 13px;
  color: var(--ui-fm-text);
  white-space: nowrap;
  animation: ui-fm-chip-in 260ms var(--ui-fm-ease) both;
}
.ui-fm__chip-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-fm__chip button {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: none;
  color: var(--ui-fm-muted);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-fm__chip button:hover { background: var(--ui-fm-chip-hover); color: var(--ui-fm-ink); }
.ui-fm__chip svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }

/* ---------- Groups ---------- */

.ui-fm__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding-top: 6px; }
.ui-fm__group-head {
  display: flex;
  align-items: center;
  gap: 7px;
  width: calc(100% + 12px);
  height: 36px;
  margin: 2px -6px 0 !important;
  padding: 0 8px 0 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: none;
  text-align: left;
  transition: background-color 160ms ease;
}
.ui-fm__group-head:hover { background: var(--ui-fm-row-hover); }
.ui-fm__chevron {
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: var(--ui-fm-text);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__chevron { transform: none; }
.ui-fm__group-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 14px; font-weight: 500; }
.ui-fm__group-count { flex: none; font-size: 12.5px; color: var(--ui-fm-muted); font-variant-numeric: tabular-nums; }
.ui-fm__group-picked { flex: none; margin-left: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-fm-muted); }

.ui-fm__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__panel { grid-template-rows: 1fr; }
.ui-fm__panel-inner {
  min-height: 0;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1px;
  padding: 0 0 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__panel-inner { opacity: 1; padding: 2px 0 6px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fm__group[data-open] .ui-fm__panel-inner { max-height: 340px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

.ui-fm__option {
  display: flex;
  align-items: center;
  gap: 12px;
  width: calc(100% + 12px);
  height: 34px;
  margin: 0 -6px !important;
  padding: 0 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: none;
  font-size: 14px;
  color: var(--ui-fm-text) !important;
  text-align: left;
  transition: background-color 160ms ease;
}
.ui-fm__option-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; }
.ui-fm__option:hover { background: var(--ui-fm-row-hover); }
.ui-fm__option:focus-visible { outline-offset: -2px; }
.ui-fm__box {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-fm-box);
  box-shadow: inset 0 0 0 1px var(--ui-fm-box-line);
  transition: background-color 180ms ease, box-shadow 180ms ease;
}
.ui-fm__box svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ui-fm-check);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 260ms var(--ui-fm-ease);
}
.ui-fm__option[aria-checked="true"] .ui-fm__box { background: var(--aui-primary, var(--ui-fm-ink)); box-shadow: inset 0 0 0 1px var(--aui-primary, var(--ui-fm-ink)); }
.ui-fm__option[aria-checked="true"] .ui-fm__box svg { stroke-dashoffset: 0; }

/* ---------- Keyboard hints on the tray ---------- */

.ui-fm__hints { display: flex; justify-content: space-between; gap: 12px; padding: 10px 8px 4px; }
.ui-fm__hint { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--ui-fm-text); }
.ui-fm__hint kbd {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--ui-fm-kbd);
  box-shadow: 0 0 0 1px var(--ui-fm-card-line), 0 1px 1px rgba(0, 0, 0, 0.04);
}
.ui-fm__hint kbd:last-of-type { margin-right: 4px; }
.ui-fm__hint svg { width: 13px; height: 13px; fill: none; stroke: var(--ui-fm-text); stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }

@keyframes ui-fm-chip-in { from { opacity: 0; transform: scale(0.9); } }

@media (prefers-reduced-motion: reduce) {
  .ui-fm__chips-outer[data-smooth], .ui-fm__panel, .ui-fm__panel-inner, .ui-fm__chevron, .ui-fm__box svg { transition: none; }
  .ui-fm__chip { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fm {
  --ui-fm-tray: var(--aui-subtle, #161618);
  --ui-fm-card: var(--aui-surface, #232326);
  --ui-fm-card-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-fm-ink: var(--aui-ink, #ededed);
  --ui-fm-text: var(--aui-ink, #c4c4c4);
  --ui-fm-muted: var(--aui-muted, #8f8f8f);
  --ui-fm-chip: var(--aui-subtle, #2a2a2d);
  --ui-fm-chip-hover: #313135;
  --ui-fm-box: #2a2a2d;
  --ui-fm-box-line: var(--aui-border-strong, rgba(255, 255, 255, 0.1));
  --ui-fm-check: var(--aui-on-primary, #121213);
  --ui-fm-row-hover: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-fm-kbd: #232326;
  --ui-fm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-fm-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;Z("d",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:wi},Symbol.toStringTag,{value:"Module"})));function ji({label:i,hint:s,error:c,required:n=!1,optional:o=!1,counter:m,disabled:r=!1,htmlFor:_,className:N,children:g,...w}){const M=a.useId(),x=typeof g=="function"?null:a.isValidElement(g)?g:null,f=x?.props??{},k=typeof f.id=="string"&&f.id||_||`${M}-control`,y=`${M}-label`,z=`${M}-message`,T=`${M}-count`,R=!!c,H=be(c)?c:be(s)?s:null,v=be(m),E=[typeof f["aria-describedby"]=="string"?f["aria-describedby"]:null,H?z:null,v?T:null].filter(Boolean).join(" ")||void 0,A={id:k,"aria-describedby":E,"aria-invalid":R||void 0,"aria-required":n||void 0,labelId:y,disabled:r||void 0};let D=null;if(typeof g=="function")D=g(A);else if(x){const C=typeof x.type=="string"?x.type:null,O=C!==null&&Ni.includes(C),F=f["aria-label"]!=null||f["aria-labelledby"]!=null;D=a.cloneElement(x,{id:k,"aria-describedby":E,"aria-invalid":R||f["aria-invalid"]||void 0,"aria-required":n||f["aria-required"]||void 0,...O&&n?{required:!0}:null,...C!==null&&!O&&!F&&i!=null?{"aria-labelledby":y}:null,...r?{disabled:!0}:null})}return e.jsxs("div",{...w,className:["ui-fldc",N].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":r||void 0,children:[e.jsx("style",{href:"ui-form-field-clean",precedence:"default",children:Si}),i!=null&&e.jsxs("div",{className:"ui-fldc__head",children:[e.jsxs("label",{className:"ui-fldc__label",id:y,htmlFor:k,children:[i,n&&e.jsx("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!n&&e.jsx("span",{className:"ui-fldc__optional",children:"Optional"})]}),D,(H||v)&&e.jsxs("div",{className:"ui-fldc__foot",children:[e.jsx("p",{className:"ui-fldc__message",id:z,dir:"auto","aria-live":be(c)?"polite":void 0,children:H},be(c)?"error":"hint"),v&&e.jsx("span",{className:"ui-fldc__count",id:T,children:m})]})]})}const Ni=["input","select","textarea"],be=i=>i!=null&&typeof i!="boolean"&&i!=="",Si=`
/* Colors and motion as variables – override them on .ui-fldc (see Theming in the docs) */
.ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fldc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fldc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-fldc-danger: var(--aui-danger, #c4320a);
  --ui-fldc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-fldc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fldc[data-disabled] { opacity: 0.55; }

.ui-fldc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-fldc__label { min-width: 0; font-weight: 500; color: var(--ui-fldc-title); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word, never alone on a line */
.ui-fldc__required { margin-inline-start: 2px; color: var(--ui-fldc-subtle); font-weight: 400; white-space: nowrap; }
.ui-fldc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fldc-subtle); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fldc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-fldc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fldc-subtle);
  overflow-wrap: anywhere;
  animation: ui-fldc-message 260ms var(--ui-fldc-ease);
}
.ui-fldc[data-invalid] .ui-fldc__message { color: var(--ui-fldc-danger); }
.ui-fldc__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-fldc-faint); white-space: nowrap; }

@keyframes ui-fldc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fldc__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-fldc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fldc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fldc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fldc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fldc-danger: var(--aui-danger, #ff8a7a);
}
`;Z("g",Object.freeze(Object.defineProperty({__proto__:null,FormField:ji},Symbol.toStringTag,{value:"Module"})));function Ci({label:i,hint:s,error:c,required:n=!1,optional:o=!1,counter:m,disabled:r=!1,htmlFor:_,className:N,children:g,...w}){const M=a.useId(),x=typeof g=="function"?null:a.isValidElement(g)?g:null,f=x?.props??{},k=typeof f.id=="string"&&f.id||_||`${M}-control`,y=`${M}-label`,z=`${M}-message`,T=`${M}-count`,R=!!c,H=ge(c)?c:ge(s)?s:null,v=ge(m),E=[typeof f["aria-describedby"]=="string"?f["aria-describedby"]:null,H?z:null,v?T:null].filter(Boolean).join(" ")||void 0,A={id:k,"aria-describedby":E,"aria-invalid":R||void 0,"aria-required":n||void 0,labelId:y,disabled:r||void 0};let D=null;if(typeof g=="function")D=g(A);else if(x){const C=typeof x.type=="string"?x.type:null,O=C!==null&&$i.includes(C),F=f["aria-label"]!=null||f["aria-labelledby"]!=null;D=a.cloneElement(x,{id:k,"aria-describedby":E,"aria-invalid":R||f["aria-invalid"]||void 0,"aria-required":n||f["aria-required"]||void 0,...O&&n?{required:!0}:null,...C!==null&&!O&&!F&&i!=null?{"aria-labelledby":y}:null,...r?{disabled:!0}:null})}return e.jsxs("div",{...w,className:["ui-fld",N].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":r||void 0,children:[e.jsx("style",{href:"ui-form-field",precedence:"default",children:zi}),i!=null&&e.jsxs("div",{className:"ui-fld__head",children:[e.jsxs("label",{className:"ui-fld__label",id:y,htmlFor:k,children:[i,n&&e.jsx("span",{className:"ui-fld__required","aria-hidden":"true",children:"*"})]}),o&&!n&&e.jsx("span",{className:"ui-fld__optional",children:"Optional"})]}),D,(H||v)&&e.jsxs("div",{className:"ui-fld__foot",children:[e.jsx("p",{className:"ui-fld__message",id:z,dir:"auto","aria-live":ge(c)?"polite":void 0,children:H},ge(c)?"error":"hint"),v&&e.jsx("span",{className:"ui-fld__count",id:T,children:m})]})]})}const $i=["input","select","textarea"],ge=i=>i!=null&&typeof i!="boolean"&&i!=="",zi=`
/* Colors and motion as variables – override them on .ui-fld (see Theming in the docs) */
.ui-fld {
  --ui-fld-ink: var(--aui-ink, #171717);
  --ui-fld-muted: var(--aui-muted, #8f8f8f);
  --ui-fld-faint: var(--aui-placeholder, #b5b5b5);
  --ui-fld-danger: var(--aui-danger, #c4320a);
  --ui-fld-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-fld-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fld[data-disabled] { opacity: 0.55; }

.ui-fld__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-fld__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-fld-ink); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word */
.ui-fld__required { margin-inline-start: 2px; color: var(--ui-fld-muted); font-weight: 400; white-space: nowrap; }
.ui-fld__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fld-muted); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fld__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-fld__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-fld-muted);
  overflow-wrap: anywhere;
  animation: ui-fld-message 260ms var(--ui-fld-ease);
}
.ui-fld[data-invalid] .ui-fld__message { color: var(--ui-fld-danger); }
.ui-fld__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 17px; font-variant-numeric: tabular-nums; color: var(--ui-fld-faint); white-space: nowrap; }

@keyframes ui-fld-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fld__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fld {
  --ui-fld-ink: var(--aui-ink, #ededed);
  --ui-fld-muted: var(--aui-muted, #8b8b92);
  --ui-fld-faint: var(--aui-placeholder, #5c5c63);
  --ui-fld-danger: var(--aui-danger, #ff8a7a);
}
`;Z("h",Object.freeze(Object.defineProperty({__proto__:null,FormField:Ci},Symbol.toStringTag,{value:"Module"})));const de={current:null};function Ti({content:i,children:s,side:c="bottom",align:n="start",offset:o=8,openDelay:m=600,closeDelay:r=300,width:_,disabled:N,open:g,onOpenChange:w,className:M}){const x=a.useRef(null),f=a.useRef(null),k=a.useRef(0),y=a.useRef(null),z=a.useRef(!1),[T,R]=a.useState(!1),H=i==null||typeof i=="boolean"||i==="",v=!N&&!H&&(g??T),E=a.useRef(v);E.current=v;const A=a.useRef(()=>{});A.current=t=>{window.clearTimeout(k.current),y.current=null,g===void 0&&R(t),t!==E.current&&w?.(t)};const D=a.useRef({close:()=>A.current(!1)}),C=()=>{window.clearTimeout(k.current),!(N||H||z.current||E.current)&&(k.current=window.setTimeout(()=>A.current(!0),Math.max(0,m)))},O=()=>{window.clearTimeout(k.current),E.current&&(k.current=window.setTimeout(()=>A.current(!1),Math.max(0,r)))},F=()=>{window.clearTimeout(k.current),y.current=null};if(a.useEffect(()=>{if(!v)return;const t=D.current;return de.current&&de.current!==t&&de.current.close(),de.current=t,()=>{de.current===t&&(de.current=null)}},[v]),a.useEffect(()=>()=>window.clearTimeout(k.current),[]),a.useLayoutEffect(()=>{const t=f.current;if(!v||!t)return;Mi(t);const d=()=>x.current&&Ai(t,x.current,c,n,o);d(),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0);const b=typeof ResizeObserver>"u"?null:new ResizeObserver(d);return b?.observe(t),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),b?.disconnect(),Ri(t)}},[v,c,n,o]),a.useEffect(()=>{if(!v)return;const t=j=>{if(j.key!=="Escape"||j.defaultPrevented)return;j.preventDefault(),j.stopPropagation(),z.current=!0;const P=f.current?.contains(document.activeElement);A.current(!1),P&&x.current?.focus({preventScroll:!0})},d=j=>{const P=y.current;!P||j.pointerType==="touch"||qe(P,j.clientX,j.clientY)||(y.current=null,O())},b=j=>{const P=j.target;!f.current?.contains(P)&&!x.current?.contains(P)&&A.current(!1)};return window.addEventListener("keydown",t,!0),document.addEventListener("pointermove",d),document.addEventListener("pointerdown",b,!0),()=>{window.removeEventListener("keydown",t,!0),document.removeEventListener("pointermove",d),document.removeEventListener("pointerdown",b,!0)}},[v]),!a.isValidElement(s))return e.jsx(e.Fragment,{children:s});const q=s.props,V=(t,d)=>q[t]?.(d),L=(t,d)=>b=>{V(t,b),b.defaultPrevented||d(b)},K=(t,d)=>{if(z.current=!1,t.pointerType==="touch")return;const b=f.current?.getBoundingClientRect(),j=t.relatedTarget;if(j instanceof Node&&(f.current?.contains(j)||x.current?.contains(j)))return F();if(d&&E.current&&b&&(y.current=Ei([{x:t.clientX,y:t.clientY},{x:b.left,y:b.top},{x:b.right,y:b.top},{x:b.right,y:b.bottom},{x:b.left,y:b.bottom}]),qe(y.current,t.clientX,t.clientY)))return window.clearTimeout(k.current);y.current=null,E.current?O():window.clearTimeout(k.current)},h=a.cloneElement(s,{ref:t=>{x.current=t;const d=q.ref;typeof d=="function"?d(t):d&&(d.current=t)},onPointerEnter:L("onPointerEnter",t=>{t.pointerType!=="touch"&&(E.current?F():C())}),onPointerLeave:L("onPointerLeave",t=>K(t,!0)),onPointerDown:L("onPointerDown",()=>{z.current=!0,A.current(!1)}),onFocus:L("onFocus",t=>{let d=!0;try{d=t.currentTarget.matches(":focus-visible")}catch{}d&&C()}),onBlur:L("onBlur",t=>{z.current=!1,!(t.relatedTarget instanceof Node&&f.current?.contains(t.relatedTarget))&&(E.current?A.current(!1):window.clearTimeout(k.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card-clean",precedence:"default",children:Li}),h,v&&e.jsx("div",{ref:f,className:["ui-hvcc",M].filter(Boolean).join(" "),popover:"manual","data-side":c,"data-align":n,style:_!=null?{width:_,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:t=>t.pointerType!=="touch"&&F(),onPointerLeave:t=>K(t,!1),onBlur:t=>{const d=t.relatedTarget;d instanceof Node&&(f.current?.contains(d)||x.current?.contains(d))||A.current(!1)},children:i})]})}function Ei(i){const s=[...i].sort((m,r)=>m.x-r.x||m.y-r.y),c=(m,r,_)=>(r.x-m.x)*(_.y-m.y)-(r.y-m.y)*(_.x-m.x),n=[];for(const m of s){for(;n.length>=2&&c(n[n.length-2],n[n.length-1],m)<=0;)n.pop();n.push(m)}const o=[];for(const m of[...s].reverse()){for(;o.length>=2&&c(o[o.length-2],o[o.length-1],m)<=0;)o.pop();o.push(m)}return n.slice(0,-1).concat(o.slice(0,-1))}function qe(i,s,c){if(i.length<3)return!1;for(let n=0;n<i.length;n++){const o=i[n],m=i[(n+1)%i.length],r=Math.hypot(m.x-o.x,m.y-o.y)||1;if(((m.x-o.x)*(c-o.y)-(m.y-o.y)*(s-o.x))/r<-4)return!1}return!0}function Mi(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Ri(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Ai(i,s,c,n,o){const r=s.getBoundingClientRect(),_=document.documentElement.clientWidth||window.innerWidth,N=window.innerHeight;i.style.maxHeight="";const g=i.offsetWidth,w=i.offsetHeight,M={bottom:N-r.bottom-o-8,top:r.top-o-8,right:_-r.right-o-8,left:r.left-o-8},x={top:"bottom",bottom:"top",left:"right",right:"left"};let f=c;M[f]<(f==="top"||f==="bottom"?w:g)&&M[x[f]]>M[f]&&(f=x[f]),(f==="left"||f==="right")&&M[f]<g&&(f=M.bottom>=M.top?"bottom":"top");const k=getComputedStyle(s).direction==="rtl";let y=(f==="top"||f==="bottom")&&k&&n!=="center"?n==="start"?"end":"start":n,z,T;if(f==="top"||f==="bottom"){const R=Math.min(w,Math.max(120,M[f]));z=f==="bottom"?r.bottom+o:r.top-o-R,T=y==="start"?r.left:y==="end"?r.right-g:r.left+r.width/2-g/2,y==="start"&&T+g>_-8&&r.right-g>=8?(y="end",T=r.right-g):y==="end"&&T<8&&r.left+g<=_-8&&(y="start",T=r.left),T=Math.min(Math.max(8,T),_-8-g),w>R&&(i.style.maxHeight=`${R}px`)}else T=f==="right"?r.right+o:r.left-o-g,z=y==="start"?r.top:y==="end"?r.bottom-w:r.top+r.height/2-w/2,z=Math.min(Math.max(8,z),Math.max(8,N-8-w)),w>N-16&&(i.style.maxHeight=`${N-16}px`);i.style.top=`${Math.round(z)}px`,i.style.left=`${Math.round(T)}px`,i.dataset.side=f,i.dataset.align=y}const Li=`
/* Colors and motion as variables – override them on .ui-hvcc (see Theming in the docs) */
.ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvcc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-hvcc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvcc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-hvcc-surface);
  box-shadow: var(--ui-hvcc-shadow);
  color: var(--ui-hvcc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvcc-in 200ms var(--ui-hvcc-ease) both;
}
.ui-hvcc::backdrop { display: none; }
.ui-hvcc *, .ui-hvcc *::before, .ui-hvcc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvcc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvcc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvcc[data-align="end"] { transform-origin: top right; }
.ui-hvcc[data-align="center"] { transform-origin: top center; }
.ui-hvcc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvcc-in-up; }
.ui-hvcc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvcc[data-side="right"] { transform-origin: top left; animation-name: ui-hvcc-in-right; }
.ui-hvcc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvcc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvcc[data-side="left"] { transform-origin: top right; animation-name: ui-hvcc-in-left; }
.ui-hvcc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvcc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvcc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvcc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvcc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvcc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvcc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-hvcc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-hvcc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("i",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:Ti},Symbol.toStringTag,{value:"Module"})));const ue={current:null};function Ii({content:i,children:s,side:c="bottom",align:n="start",offset:o=8,openDelay:m=600,closeDelay:r=300,width:_,disabled:N,open:g,onOpenChange:w,className:M}){const x=a.useRef(null),f=a.useRef(null),k=a.useRef(0),y=a.useRef(null),z=a.useRef(!1),[T,R]=a.useState(!1),H=i==null||typeof i=="boolean"||i==="",v=!N&&!H&&(g??T),E=a.useRef(v);E.current=v;const A=a.useRef(()=>{});A.current=t=>{window.clearTimeout(k.current),y.current=null,g===void 0&&R(t),t!==E.current&&w?.(t)};const D=a.useRef({close:()=>A.current(!1)}),C=()=>{window.clearTimeout(k.current),!(N||H||z.current||E.current)&&(k.current=window.setTimeout(()=>A.current(!0),Math.max(0,m)))},O=()=>{window.clearTimeout(k.current),E.current&&(k.current=window.setTimeout(()=>A.current(!1),Math.max(0,r)))},F=()=>{window.clearTimeout(k.current),y.current=null};if(a.useEffect(()=>{if(!v)return;const t=D.current;return ue.current&&ue.current!==t&&ue.current.close(),ue.current=t,()=>{ue.current===t&&(ue.current=null)}},[v]),a.useEffect(()=>()=>window.clearTimeout(k.current),[]),a.useLayoutEffect(()=>{const t=f.current;if(!v||!t)return;Bi(t);const d=()=>x.current&&Di(t,x.current,c,n,o);d(),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0);const b=typeof ResizeObserver>"u"?null:new ResizeObserver(d);return b?.observe(t),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),b?.disconnect(),Pi(t)}},[v,c,n,o]),a.useEffect(()=>{if(!v)return;const t=j=>{if(j.key!=="Escape"||j.defaultPrevented)return;j.preventDefault(),j.stopPropagation(),z.current=!0;const P=f.current?.contains(document.activeElement);A.current(!1),P&&x.current?.focus({preventScroll:!0})},d=j=>{const P=y.current;!P||j.pointerType==="touch"||Ue(P,j.clientX,j.clientY)||(y.current=null,O())},b=j=>{const P=j.target;!f.current?.contains(P)&&!x.current?.contains(P)&&A.current(!1)};return window.addEventListener("keydown",t,!0),document.addEventListener("pointermove",d),document.addEventListener("pointerdown",b,!0),()=>{window.removeEventListener("keydown",t,!0),document.removeEventListener("pointermove",d),document.removeEventListener("pointerdown",b,!0)}},[v]),!a.isValidElement(s))return e.jsx(e.Fragment,{children:s});const q=s.props,V=(t,d)=>q[t]?.(d),L=(t,d)=>b=>{V(t,b),b.defaultPrevented||d(b)},K=(t,d)=>{if(z.current=!1,t.pointerType==="touch")return;const b=f.current?.getBoundingClientRect(),j=t.relatedTarget;if(j instanceof Node&&(f.current?.contains(j)||x.current?.contains(j)))return F();if(d&&E.current&&b&&(y.current=Oi([{x:t.clientX,y:t.clientY},{x:b.left,y:b.top},{x:b.right,y:b.top},{x:b.right,y:b.bottom},{x:b.left,y:b.bottom}]),Ue(y.current,t.clientX,t.clientY)))return window.clearTimeout(k.current);y.current=null,E.current?O():window.clearTimeout(k.current)},h=a.cloneElement(s,{ref:t=>{x.current=t;const d=q.ref;typeof d=="function"?d(t):d&&(d.current=t)},onPointerEnter:L("onPointerEnter",t=>{t.pointerType!=="touch"&&(E.current?F():C())}),onPointerLeave:L("onPointerLeave",t=>K(t,!0)),onPointerDown:L("onPointerDown",()=>{z.current=!0,A.current(!1)}),onFocus:L("onFocus",t=>{let d=!0;try{d=t.currentTarget.matches(":focus-visible")}catch{}d&&C()}),onBlur:L("onBlur",t=>{z.current=!1,!(t.relatedTarget instanceof Node&&f.current?.contains(t.relatedTarget))&&(E.current?A.current(!1):window.clearTimeout(k.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card",precedence:"default",children:Fi}),h,v&&e.jsx("div",{ref:f,className:["ui-hvc",M].filter(Boolean).join(" "),popover:"manual","data-side":c,"data-align":n,style:_!=null?{width:_,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:t=>t.pointerType!=="touch"&&F(),onPointerLeave:t=>K(t,!1),onBlur:t=>{const d=t.relatedTarget;d instanceof Node&&(f.current?.contains(d)||x.current?.contains(d))||A.current(!1)},children:i})]})}function Oi(i){const s=[...i].sort((m,r)=>m.x-r.x||m.y-r.y),c=(m,r,_)=>(r.x-m.x)*(_.y-m.y)-(r.y-m.y)*(_.x-m.x),n=[];for(const m of s){for(;n.length>=2&&c(n[n.length-2],n[n.length-1],m)<=0;)n.pop();n.push(m)}const o=[];for(const m of[...s].reverse()){for(;o.length>=2&&c(o[o.length-2],o[o.length-1],m)<=0;)o.pop();o.push(m)}return n.slice(0,-1).concat(o.slice(0,-1))}function Ue(i,s,c){if(i.length<3)return!1;for(let n=0;n<i.length;n++){const o=i[n],m=i[(n+1)%i.length],r=Math.hypot(m.x-o.x,m.y-o.y)||1;if(((m.x-o.x)*(c-o.y)-(m.y-o.y)*(s-o.x))/r<-4)return!1}return!0}function Bi(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Pi(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Di(i,s,c,n,o){const r=s.getBoundingClientRect(),_=document.documentElement.clientWidth||window.innerWidth,N=window.innerHeight;i.style.maxHeight="";const g=i.offsetWidth,w=i.offsetHeight,M={bottom:N-r.bottom-o-8,top:r.top-o-8,right:_-r.right-o-8,left:r.left-o-8},x={top:"bottom",bottom:"top",left:"right",right:"left"};let f=c;M[f]<(f==="top"||f==="bottom"?w:g)&&M[x[f]]>M[f]&&(f=x[f]),(f==="left"||f==="right")&&M[f]<g&&(f=M.bottom>=M.top?"bottom":"top");const k=getComputedStyle(s).direction==="rtl";let y=(f==="top"||f==="bottom")&&k&&n!=="center"?n==="start"?"end":"start":n,z,T;if(f==="top"||f==="bottom"){const R=Math.min(w,Math.max(120,M[f]));z=f==="bottom"?r.bottom+o:r.top-o-R,T=y==="start"?r.left:y==="end"?r.right-g:r.left+r.width/2-g/2,y==="start"&&T+g>_-8&&r.right-g>=8?(y="end",T=r.right-g):y==="end"&&T<8&&r.left+g<=_-8&&(y="start",T=r.left),T=Math.min(Math.max(8,T),_-8-g),w>R&&(i.style.maxHeight=`${R}px`)}else T=f==="right"?r.right+o:r.left-o-g,z=y==="start"?r.top:y==="end"?r.bottom-w:r.top+r.height/2-w/2,z=Math.min(Math.max(8,z),Math.max(8,N-8-w)),w>N-16&&(i.style.maxHeight=`${N-16}px`);i.style.top=`${Math.round(z)}px`,i.style.left=`${Math.round(T)}px`,i.dataset.side=f,i.dataset.align=y}const Fi=`
/* Colors and motion as variables – override them on .ui-hvc (see Theming in the docs) */
.ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvc-ink: var(--aui-ink, #171717);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-hvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 16px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-hvc-surface);
  box-shadow: var(--ui-hvc-shadow);
  color: var(--ui-hvc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvc-in 200ms var(--ui-hvc-ease) both;
}
.ui-hvc::backdrop { display: none; }
.ui-hvc *, .ui-hvc *::before, .ui-hvc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvc[data-align="end"] { transform-origin: top right; }
.ui-hvc[data-align="center"] { transform-origin: top center; }
.ui-hvc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvc-in-up; }
.ui-hvc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvc[data-side="right"] { transform-origin: top left; animation-name: ui-hvc-in-right; }
.ui-hvc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvc[data-side="left"] { transform-origin: top right; animation-name: ui-hvc-in-left; }
.ui-hvc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-hvc-ink: var(--aui-ink, #ededed);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-hvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("j",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:Ii},Symbol.toStringTag,{value:"Module"})));function Hi({icon:i,label:s,variant:c="ghost",size:n="md",pressed:o,title:m,className:r,type:_="button",...N}){const g=qi.includes(c)?c:"ghost",w=n==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button-clean",precedence:"default",children:Wi}),e.jsx("button",{type:_,className:["ui-icbc",r].filter(Boolean).join(" "),"data-variant":g,"data-size":w,"aria-label":s,title:m??s,"aria-pressed":o,...N,children:e.jsx("span",{className:"ui-icbc__icon","aria-hidden":"true",children:e.jsx(Vi,{icon:i})})})]})}const qi=["ghost","secondary","primary"],Ui=i=>Array.isArray(i)&&i.length>0&&i.every(s=>Array.isArray(s)&&typeof s[0]=="string");function Vi({icon:i}){return Ui(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([s,{key:c,...n}],o)=>a.createElement(s,{...n,key:String(c??o),..."strokeWidth"in n?{strokeWidth:Ki}:null}))}):e.jsx(e.Fragment,{children:i})}const Ki=1.9,Wi=`
/* Colors as variables – override them on .ui-icbc (see Theming in the docs) */
.ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-icbc-wash: rgba(0, 0, 0, 0.04);
  --ui-icbc-pressed: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-icbc-surface: var(--aui-surface, #ffffff);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-icbc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-icbc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-icbc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-icbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icbc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 28px;
  --icon: 15px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icbc-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-icbc-ease),
    opacity 140ms ease;
}
.ui-icbc[data-size="sm"] {
  --size: 24px;
  --icon: 14px;
}

.ui-icbc__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icbc__icon > svg,
.ui-icbc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, a soft wash on hover */
.ui-icbc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icbc-wash);
  color: var(--ui-icbc-ink);
}
.ui-icbc[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  color: var(--ui-icbc-ink);
}

/* secondary: the white tool with the card's hairline shadow */
.ui-icbc[data-variant="secondary"] {
  background: var(--ui-icbc-surface);
  box-shadow: var(--ui-icbc-shadow);
}
.ui-icbc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-icbc-shadow-hover);
  color: var(--ui-icbc-ink);
}
/* Pressed sinks into a gray fill with only the hairline left */
.ui-icbc[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  box-shadow: inset 0 0 0 0.5px var(--ui-icbc-line);
  color: var(--ui-icbc-ink);
}

/* primary: a dark chip */
.ui-icbc[data-variant="primary"] {
  background: var(--ui-icbc-solid);
  color: var(--ui-icbc-on-solid);
}
.ui-icbc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-icbc-solid-hover);
}

.ui-icbc:active:not(:disabled) {
  transform: scale(0.94);
}
.ui-icbc:focus-visible {
  outline: 2px solid var(--ui-icbc-focus);
  outline-offset: 2px;
}
.ui-icbc:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the look stays, an invisible ring around it takes the tap (36 × 36 at least) */
@media (pointer: coarse) {
  .ui-icbc::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  .ui-icbc[data-size="sm"]::after {
    inset: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icbc {
    transition-duration: 1ms;
  }
  .ui-icbc:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-icbc-wash: rgba(255, 255, 255, 0.06);
  --ui-icbc-pressed: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-icbc-surface: var(--aui-surface, #1b1b1e);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-icbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-icbc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-icbc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-icbc-on-solid: var(--aui-on-primary, #161618);
  --ui-icbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-icbc {
    --ui-icbc-solid-hover: color-mix(in srgb, var(--ui-icbc-solid) 91%, transparent);
  }
}
`;Z("k",Object.freeze(Object.defineProperty({__proto__:null,IconButton:Hi},Symbol.toStringTag,{value:"Module"})));function Yi({icon:i,label:s,variant:c="ghost",size:n="md",pressed:o,title:m,className:r,type:_="button",...N}){const g=Gi.includes(c)?c:"ghost",w=n==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button",precedence:"default",children:Ji}),e.jsx("button",{type:_,className:["ui-icb",r].filter(Boolean).join(" "),"data-variant":g,"data-size":w,"aria-label":s,title:m??s,"aria-pressed":o,...N,children:e.jsx("span",{className:"ui-icb__icon","aria-hidden":"true",children:e.jsx(Xi,{icon:i})})})]})}const Gi=["ghost","secondary","primary"],Zi=i=>Array.isArray(i)&&i.length>0&&i.every(s=>Array.isArray(s)&&typeof s[0]=="string");function Xi({icon:i}){return Zi(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([s,{key:c,...n}],o)=>a.createElement(s,{...n,key:String(c??o),..."strokeWidth"in n?{strokeWidth:Qi}:null}))}):e.jsx(e.Fragment,{children:i})}const Qi=1.75,Ji=`
/* Colors as variables – override them on .ui-icb (see Theming in the docs) */
.ui-icb {
  --ui-icb-icon: var(--aui-muted, #737373);
  --ui-icb-ink: var(--aui-ink, #171717);
  --ui-icb-hover: #404040;
  --ui-icb-fill: #f0f0f0;
  --ui-icb-pressed: #e8e8e8;
  --ui-icb-surface: var(--aui-surface, #ffffff);
  --ui-icb-surface-hover: #fafafa;
  --ui-icb-surface-shadow: rgba(0, 0, 0, 0.06);
  --ui-icb-line: var(--aui-border, #e5e5e5);
  --ui-icb-on-ink: #fafafa;
  --ui-icb-dark-top: #323137;
  --ui-icb-dark-bottom: #201e25;
  --ui-icb-dark-hover-top: #3c3b42;
  --ui-icb-dark-hover-bottom: #29272f;
  --ui-icb-edge-top: #4b4951;
  --ui-icb-edge-mid: #31303a;
  --ui-icb-edge-bottom: #18171b;
  --ui-icb-ring: #0d0d0d;
  --ui-icb-dark-shadow: rgba(0, 0, 0, 0.1);
  --ui-icb-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icb-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 40px;
  --icon: 18px;
  --radius: var(--aui-radius, 12px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 1px solid transparent;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icb-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms var(--ui-icb-ease),
    opacity 160ms ease;
}
.ui-icb[data-size="sm"] {
  --size: 32px;
  --icon: 16px;
  --radius: calc(var(--aui-radius, 12px) - 2px);
}

.ui-icb__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icb__icon > svg,
.ui-icb__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, the gray layer appears on hover */
.ui-icb[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icb-fill);
  color: var(--ui-icb-hover);
}
.ui-icb[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icb-pressed);
  color: var(--ui-icb-ink);
}

/* secondary: white with the card outline */
.ui-icb[data-variant="secondary"] {
  background: var(--ui-icb-surface);
  border-color: var(--ui-icb-line);
  box-shadow: 0 1px 2px var(--ui-icb-surface-shadow);
}
.ui-icb[data-variant="secondary"]:hover:not(:disabled) {
  background: var(--ui-icb-surface-hover);
  color: var(--ui-icb-hover);
}
/* Pressed sinks into the gray layer, the shadow goes */
.ui-icb[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icb-fill);
  box-shadow: none;
  color: var(--ui-icb-ink);
}

/* primary: a dark gradient with a light edge running down the border and a 1px ring, like the Button */
.ui-icb[data-variant="primary"] {
  background:
    linear-gradient(var(--ui-icb-dark-top), var(--ui-icb-dark-bottom)) padding-box,
    linear-gradient(var(--ui-icb-edge-top), var(--ui-icb-edge-mid), var(--ui-icb-edge-bottom)) border-box;
  color: var(--ui-icb-on-ink);
  box-shadow:
    0 0 0 1px var(--ui-icb-ring),
    0 2px 4px var(--ui-icb-dark-shadow);
}
.ui-icb[data-variant="primary"]:hover:not(:disabled) {
  background:
    linear-gradient(var(--ui-icb-dark-hover-top), var(--ui-icb-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-icb-edge-top), var(--ui-icb-edge-mid), var(--ui-icb-edge-bottom)) border-box;
}

.ui-icb:active:not(:disabled) {
  transform: scale(0.95);
}
.ui-icb:focus-visible {
  outline: 2px solid var(--ui-icb-focus);
  outline-offset: 2px;
}
.ui-icb:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the small size gets an invisible ring around it that takes the tap (40 × 40) */
@media (pointer: coarse) {
  .ui-icb[data-size="sm"]::after {
    content: "";
    position: absolute;
    inset: -5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icb {
    transition-duration: 1ms;
  }
  .ui-icb:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icb {
  --ui-icb-icon: var(--aui-muted, #8f8f8f);
  --ui-icb-ink: var(--aui-ink, #ededed);
  --ui-icb-hover: #ededed;
  --ui-icb-fill: rgba(255, 255, 255, 0.06);
  --ui-icb-pressed: rgba(255, 255, 255, 0.1);
  --ui-icb-surface: var(--aui-surface, #232326);
  --ui-icb-surface-hover: #2a2a2d;
  --ui-icb-surface-shadow: rgba(0, 0, 0, 0.4);
  --ui-icb-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  /* primary inverts: a light gradient with dark glyph */
  --ui-icb-on-ink: #121213;
  --ui-icb-dark-top: #f4f4f5;
  --ui-icb-dark-bottom: #e4e4e7;
  --ui-icb-dark-hover-top: #ffffff;
  --ui-icb-dark-hover-bottom: #ececef;
  --ui-icb-edge-top: #ffffff;
  --ui-icb-edge-mid: #ececef;
  --ui-icb-edge-bottom: #d4d4d8;
  --ui-icb-ring: rgba(0, 0, 0, 0.6);
  --ui-icb-dark-shadow: rgba(0, 0, 0, 0.4);
  --ui-icb-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;Z("l",Object.freeze(Object.defineProperty({__proto__:null,IconButton:Yi},Symbol.toStringTag,{value:"Module"})));function ea({keys:i,size:s="sm",platform:c,className:n,children:o,...m}){const r=sa(),_=c==="mac"||c==="other"?c:r,g=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(w=>typeof w=="string"&&w.trim()!=="")).map(w=>ra(w,_));return!g.length&&(o==null||o===!1||o==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd-clean",precedence:"default",children:ca}),e.jsx("kbd",{className:["ui-kbdc",n].filter(Boolean).join(" "),"data-size":s==="md"?"md":"sm","data-os":_,...m,children:g.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:g.map((w,M)=>e.jsx("span",{className:"ui-kbdc__key","data-glyph":w.glyph?"":void 0,children:w.label},M))}),e.jsx("span",{className:"ui-kbdc__sr",children:g.map(w=>w.spoken).join(" ")})]}):o})]})}const ia={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},aa={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},ta={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},ra=(i,s)=>{const c=i.trim(),n=aa[c.toLowerCase()]??c.toLowerCase(),o=ia[n];if(o){const r=s==="mac",_=r?o.mac:o.other;return{label:_,spoken:o.spoken[r?0:1],glyph:!!o.glyph&&_.length===1}}const m=c.length===1?c.toUpperCase():c;return{label:m,spoken:ta[c]??m,glyph:!1}},na=()=>()=>{},oa=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},sa=()=>a.useSyncExternalStore(na,oa,()=>!1)?"mac":"other",ca=`
/* Colors as variables – override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: ⌘K close together, "Ctrl K" with a small space – left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* ⌘ ⇧ ⌥ and arrows look small next to letters in most fonts – a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> – the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`;Z("m",Object.freeze(Object.defineProperty({__proto__:null,Kbd:ea},Symbol.toStringTag,{value:"Module"})));function da({keys:i,size:s="sm",platform:c,className:n,children:o,...m}){const r=xa(),_=c==="mac"||c==="other"?c:r,g=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(w=>typeof w=="string"&&w.trim()!=="")).map(w=>ma(w,_));return!g.length&&(o==null||o===!1||o==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd",precedence:"default",children:ba}),e.jsx("kbd",{className:["ui-kbd",n].filter(Boolean).join(" "),"data-size":s==="md"?"md":"sm","data-os":_,...m,children:g.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbd__keys","aria-hidden":"true",children:g.map((w,M)=>e.jsx("span",{className:"ui-kbd__key","data-glyph":w.glyph?"":void 0,children:w.label},M))}),e.jsx("span",{className:"ui-kbd__sr",children:g.map(w=>w.spoken).join(" ")})]}):o})]})}const ua={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},la={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},pa={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},ma=(i,s)=>{const c=i.trim(),n=la[c.toLowerCase()]??c.toLowerCase(),o=ua[n];if(o){const r=s==="mac",_=r?o.mac:o.other;return{label:_,spoken:o.spoken[r?0:1],glyph:!!o.glyph&&_.length===1}}const m=c.length===1?c.toUpperCase():c;return{label:m,spoken:pa[c]??m,glyph:!1}},ha=()=>()=>{},fa=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},xa=()=>a.useSyncExternalStore(ha,fa,()=>!1)?"mac":"other",ba=`
/* Colors as variables – override them on .ui-kbd (see Theming in the docs). A small white keycap with a 1px edge and a
   slightly heavier bottom, like a key on the keyboard */
.ui-kbd {
  --ui-kbd-bg: var(--aui-surface, #ffffff);
  --ui-kbd-ink: var(--aui-muted, #616161);
  --ui-kbd-line: var(--aui-border, #e3e3e3);
  --ui-kbd-depth: #d9d9d9;
  --h: 18px;
  --pad: 5px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 7px) - 2px);
  background: var(--ui-kbd-bg);
  box-shadow: inset 0 0 0 1px var(--ui-kbd-line), inset 0 -1px 0 var(--ui-kbd-depth);
  color: var(--ui-kbd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbd[data-size="md"] {
  --h: 22px;
  --pad: 6px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  font-size: 12px;
}

/* A combo sits in one chip: ⌘K close together, "Ctrl K" with a small space – left to right even in RTL text, like
   the keys are pressed */
.ui-kbd__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
  /* The heavier bottom edge takes a pixel – the glyphs sit a half pixel higher to look centred */
  translate: 0 -0.5px;
}
.ui-kbd[data-os="other"] .ui-kbd__keys { gap: 3px; }
/* ⌘ ⇧ ⌥ and arrows look small next to letters in most fonts – a touch larger */
.ui-kbd__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbd__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbd:has(.ui-kbd__sr) { position: relative; }

/* Windows high contrast: the shadows are dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbd { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-kbd {
  --ui-kbd-bg: var(--aui-surface, #232326);
  --ui-kbd-ink: var(--aui-muted, #a1a1a6);
  --ui-kbd-line: var(--aui-border, #34343a);
  --ui-kbd-depth: #1a1a1d;
}
`;Z("n",Object.freeze(Object.defineProperty({__proto__:null,Kbd:da},Symbol.toStringTag,{value:"Module"})));const ga=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function ve({id:i,children:s,className:c}){const n=a.useRef({id:i,node:s}),[o,m]=a.useState(i),[r,_]=a.useState(null);return o!==i&&(m(i),_(n.current)),n.current={id:i,node:s},a.useEffect(()=>{if(!r)return;const N=window.setTimeout(()=>_(null),300);return()=>window.clearTimeout(N)},[r]),e.jsxs("span",{className:["ui-mac__swap",c].filter(Boolean).join(" "),children:[r&&e.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:r.node},`out-${r.id}`),e.jsx("span",{className:"ui-mac__swap-item",children:s},i)]})}function va({version:i,children:s,className:c}){const n=a.useRef(null),[o,m]=a.useState(void 0);return a.useEffect(()=>{const r=n.current;if(!r||typeof ResizeObserver>"u")return;const _=new ResizeObserver(()=>m(r.offsetHeight));return _.observe(r),()=>_.disconnect()},[]),e.jsxs("div",{className:["ui-mac-text",c].filter(Boolean).join(" "),style:{height:o},children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Ve}),e.jsx("div",{ref:n,className:"ui-mac-text__inner",dir:"auto",children:e.jsx(ve,{id:String(i),className:"ui-mac-text__swap",children:s})})]})}const ae=({d:i,solid:s})=>e.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":s||void 0,"aria-hidden":"true",children:e.jsx("path",{d:i})}),_a=()=>e.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[e.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),e.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),te={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Ee=["copy","regenerate","feedback","speak"],wa=i=>Array.isArray(i)?[...new Set(i)].filter(s=>Ee.includes(s)):Ee,Me=(i,s)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):s,le=i=>i.toLocaleString("en-US"),ya=["Not accurate","Too long","Didn't follow instructions","Other"];function ka({text:i,actions:s=Ee,versions:c,version:n,defaultVersion:o,onVersionChange:m,onCopy:r,onRegenerate:_,regenerating:N=!1,onFeedback:g,reasons:w=ya,onSpeak:M,speaking:x,speakDuration:f,quiet:k=!0,label:y="Message actions",className:z}){const T=a.useId(),R=wa(s),H=a.useRef(null);a.useEffect(()=>{const l=H.current,B=k?l?.closest("[data-ui-message]"):null;if(!l||!B)return;let se=!1;const ce=()=>l.toggleAttribute("data-hot",se||B.contains(document.activeElement)),Se=()=>(se=!0,ce()),Ce=()=>(se=!1,ce()),re=()=>requestAnimationFrame(ce);return B.addEventListener("pointerenter",Se),B.addEventListener("pointerleave",Ce),B.addEventListener("focusin",re),B.addEventListener("focusout",re),()=>{B.removeEventListener("pointerenter",Se),B.removeEventListener("pointerleave",Ce),B.removeEventListener("focusin",re),B.removeEventListener("focusout",re),l.removeAttribute("data-hot")}},[k]);const v=Math.max(1,Me(typeof c=="number"?c:Array.isArray(c)?c.length:1,1)),[E,A]=a.useState(()=>Math.min(v-1,Math.max(0,Me(o,v-1)))),[D,C]=a.useState(v),[O,F]=a.useState(null),[q,V]=a.useState(!1),[L,K]=a.useState(null),[h,t]=a.useState(""),[d,b]=a.useState(!1);D!==v&&(v>D&&(A(v-1),F(null),V(!1)),C(v));const j=Math.min(v-1,Math.max(0,Me(n,E))),P=l=>{const B=Math.min(v-1,Math.max(0,l));B!==j&&(n===void 0&&A(B),m?.(B),$(`Version ${le(B+1)} of ${le(v)}`))},[p,S]=a.useState(""),$=l=>S(B=>B===l?`${l} `:l),[I,Y]=a.useState(0);a.useEffect(()=>{if(!I)return;const l=window.setTimeout(()=>Y(0),1600);return()=>window.clearTimeout(l)},[I]);const G=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}r?.(i),Y(Date.now()),$("Copied")},[u,U]=a.useState(0),W=()=>{U(l=>l+1),_?.(),$("Regenerating")},Q=()=>{if(O==="up"){F(null),g?.(null);return}F("up"),V(!1),g?.("up"),$("Marked as good response")},ne=()=>{if(O==="down"){F(null),V(!1),g?.(null);return}F("down"),V(!0),b(!1),K(null),t(""),g?.("down"),$("Marked as bad response. Tell us what went wrong below")},we=()=>{!L||d||(g?.("down",L==="Other"?h.trim()||"Other":L),b(!0),$("Thanks for the feedback"))};a.useEffect(()=>{if(!d)return;const l=window.setTimeout(()=>V(!1),ga()?1200:1500);return()=>window.clearTimeout(l)},[d]);const ye=a.useRef(null),ke=()=>{V(!1),ye.current?.focus()},[oe,je]=a.useState(!1),X=x??oe,Le=i?i.trim().split(/\s+/).length:0,Ne=typeof f=="number"&&f>0?f:Math.max(2600,Le*380);a.useEffect(()=>{if(x!==void 0||!oe)return;const l=window.setTimeout(()=>{je(!1),M?.(!1),$("Finished reading")},Ne);return()=>window.clearTimeout(l)},[oe,x,Ne]);const Ie=()=>{const l=!X;x===void 0&&je(l),M?.(l),$(l?"Reading aloud":"Stopped reading")},Oe=!!I||q||X||N,J=l=>e.jsxs("span",{className:"ui-mac__item","data-flash":l.flash?"":void 0,children:[e.jsx("button",{ref:l.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${l.key}`,"aria-label":l.labelText,"aria-pressed":l.pressed,"aria-expanded":l.expanded,"aria-controls":l.controls,onClick:l.onClick,...l.extra,children:l.children}),e.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:e.jsx(ve,{id:l.tip,children:l.tip})})]},l.key),Be=R.map(l=>l==="copy"?J({key:"copy",tip:I?"Copied":"Copy",labelText:I?"Copied":"Copy message",onClick:G,flash:!!I,extra:{"data-done":I?"":void 0},children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":I?void 0:"",children:e.jsx(ae,{d:te.copy,solid:!0})}),e.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":I?"":void 0,children:e.jsx(ae,{d:te.check,solid:!0})})]})}):l==="regenerate"?e.jsxs("span",{className:"ui-mac__regen",children:[J({key:"regenerate",tip:N?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:W,extra:{"data-busy":N?"":void 0},children:e.jsx("span",{className:"ui-mac__icon",children:e.jsx("span",{className:"ui-mac__spin","data-spin":u?"":void 0,children:e.jsx(ae,{d:te.redo})},u)})}),e.jsx("span",{className:"ui-mac__versions","data-open":v>1?"":void 0,inert:v<2,children:e.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:j===0,onClick:()=>P(j-1),children:e.jsx(ae,{d:te.next,solid:!0})}),e.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${le(j+1)} of ${le(v)}`,children:[e.jsx(ve,{id:String(j),className:"ui-mac__count-now",children:le(j+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(ve,{id:String(v),children:le(v)})]}),e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:j>=v-1,onClick:()=>P(j+1),children:e.jsx(ae,{d:te.next,solid:!0})})]})})]},"regenerate"):l==="feedback"?e.jsxs(a.Fragment,{children:[J({key:"up",tip:O==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:O==="up",onClick:Q,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(ae,{d:te.thumb,solid:!0})})}),J({key:"down",tip:"Bad response",labelText:"Bad response",pressed:O==="down",expanded:q,controls:`${T}-feedback`,onClick:ne,refEl:ye,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(ae,{d:te.thumb,solid:!0})})})]},"feedback"):J({key:"speak",tip:X?"Stop":"Read aloud",labelText:X?"Stop reading":"Read aloud",pressed:X,onClick:Ie,children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":X?void 0:"",children:e.jsx(_a,{})}),e.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":X?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),Pe=l=>{l.key==="Escape"&&(l.stopPropagation(),ke())};return e.jsxs("div",{ref:H,className:["ui-mac",z].filter(Boolean).join(" "),"data-quiet":k?"":void 0,"data-active":Oe?"":void 0,children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Ve}),e.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":y,children:Be}),R.includes("feedback")&&e.jsx("div",{id:`${T}-feedback`,className:"ui-mac__fold","data-open":q?"":void 0,inert:!q,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${T}-ask`,onKeyDown:Pe,children:[e.jsxs("div",{className:"ui-mac__panel-head",children:[e.jsx("span",{id:`${T}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:ke,children:e.jsx(ae,{d:te.close})})]}),e.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(w)?w:[]).map((l,B)=>e.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":L===l,disabled:d,onClick:()=>K(L===l?null:l),title:l,dir:"auto",children:l},`${l}-${B}`)),e.jsx("button",{type:"button",className:"ui-mac__send","data-sent":d?"":void 0,disabled:!L,"aria-disabled":d||void 0,onClick:we,children:e.jsx(ve,{id:d?"sent":"send",children:d?e.jsxs(e.Fragment,{children:[e.jsx(ae,{d:te.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(w)&&w.includes("Other")&&e.jsx("div",{className:"ui-mac__fold","data-open":L==="Other"&&!d?"":void 0,inert:L!=="Other"||d,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsx("input",{className:"ui-mac__input",value:h,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:l=>t(l.target.value),onKeyDown:l=>{l.key==="Enter"&&we()}})})})]})})}),e.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:p})]})}const Ve=`
/* Colors and motion as variables – override them on .ui-mac */
.ui-mac {
  --ui-mac-card: var(--aui-surface, #ffffff);
  --ui-mac-strong: var(--aui-ink, #000000);
  --ui-mac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mac-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mac-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mac-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mac-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: var(--aui-success, #1e8a4f);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-mac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-mac .ui-mac__input:is(:focus, :focus-visible) { outline: none; box-shadow: var(--ui-mac-shadow), inset 0 0 0 0.5px var(--aui-border-strong, var(--ui-mac-faint)); }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
.ui-mac[data-quiet][data-hot] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button – on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--aui-overlay, var(--ui-mac-card)); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--aui-placeholder, var(--ui-mac-faint)); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease backwards; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own – it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look – a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 7px) - 1px); background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--aui-placeholder, var(--ui-mac-faint)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1))); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease backwards; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: var(--aui-surface, #1c1c1e);
  --ui-mac-strong: var(--aui-ink, #ffffff);
  --ui-mac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mac-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mac-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mac-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mac-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #1c1c1e);
  --ui-mac-accent: var(--aui-blue, #4fb0fe);
  --ui-mac-ok: var(--aui-green, #5fc88a);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-mac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;Z("o",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:ka,MessageText:va},Symbol.toStringTag,{value:"Module"})));const ja=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function _e({id:i,children:s,className:c}){const n=a.useRef({id:i,node:s}),[o,m]=a.useState(i),[r,_]=a.useState(null);return o!==i&&(m(i),_(n.current)),n.current={id:i,node:s},a.useEffect(()=>{if(!r)return;const N=window.setTimeout(()=>_(null),300);return()=>window.clearTimeout(N)},[r]),e.jsxs("span",{className:["ui-ma__swap",c].filter(Boolean).join(" "),children:[r&&e.jsx("span",{className:"ui-ma__swap-item","data-out":"","aria-hidden":"true",children:r.node},`out-${r.id}`),e.jsx("span",{className:"ui-ma__swap-item",children:s},i)]})}function Na({version:i,children:s,className:c}){const n=a.useRef(null),[o,m]=a.useState(void 0);return a.useEffect(()=>{const r=n.current;if(!r||typeof ResizeObserver>"u")return;const _=new ResizeObserver(()=>m(r.offsetHeight));return _.observe(r),()=>_.disconnect()},[]),e.jsxs("div",{className:["ui-ma-text",c].filter(Boolean).join(" "),style:{height:o},children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:Ke}),e.jsx("div",{ref:n,className:"ui-ma-text__inner",dir:"auto",children:e.jsx(_e,{id:String(i),className:"ui-ma-text__swap",children:s})})]})}const ee=({d:i})=>e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-ma__glyph","aria-hidden":"true",children:e.jsx("path",{d:i})}),ie={copy:"M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",check:"M5.5 12.5l4.2 4.2L18.5 7.8",redo:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15",thumb:"M7.5 10.5v9M7.5 10.5l3.3-6a1.8 1.8 0 0 1 3.3 1.2l-.6 3.8H18a2 2 0 0 1 2 2.3l-1.2 6.4a2 2 0 0 1-2 1.8H5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z",speaker:"M11 5.5 6.8 9H4v6h2.8l4.2 3.5zM15.2 9.2a4 4 0 0 1 0 5.6M17.9 6.6a7.8 7.8 0 0 1 0 10.8",prev:"m14.5 7-5 5 5 5",next:"m9.5 7 5 5-5 5",close:"m7.5 7.5 9 9m0-9-9 9"},Re=["copy","regenerate","feedback","speak"],Sa=i=>Array.isArray(i)?[...new Set(i)].filter(s=>Re.includes(s)):Re,Ae=(i,s)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):s,pe=i=>i.toLocaleString("en-US"),Ca=["Not accurate","Too long","Didn't follow instructions","Other"];function $a({text:i,actions:s=Re,versions:c,version:n,defaultVersion:o,onVersionChange:m,onCopy:r,onRegenerate:_,regenerating:N=!1,onFeedback:g,reasons:w=Ca,onSpeak:M,speaking:x,speakDuration:f,quiet:k=!0,label:y="Message actions",className:z}){const T=a.useId(),R=Sa(s),H=a.useRef(null);a.useEffect(()=>{const l=H.current,B=k?l?.closest("[data-ui-message]"):null;if(!l||!B)return;let se=!1;const ce=()=>l.toggleAttribute("data-hot",se||B.contains(document.activeElement)),Se=()=>(se=!0,ce()),Ce=()=>(se=!1,ce()),re=()=>requestAnimationFrame(ce);return B.addEventListener("pointerenter",Se),B.addEventListener("pointerleave",Ce),B.addEventListener("focusin",re),B.addEventListener("focusout",re),()=>{B.removeEventListener("pointerenter",Se),B.removeEventListener("pointerleave",Ce),B.removeEventListener("focusin",re),B.removeEventListener("focusout",re),l.removeAttribute("data-hot")}},[k]);const v=Math.max(1,Ae(typeof c=="number"?c:Array.isArray(c)?c.length:1,1)),[E,A]=a.useState(()=>Math.min(v-1,Math.max(0,Ae(o,v-1)))),[D,C]=a.useState(v),[O,F]=a.useState(null),[q,V]=a.useState(!1),[L,K]=a.useState(null),[h,t]=a.useState(""),[d,b]=a.useState(!1);D!==v&&(v>D&&(A(v-1),F(null),V(!1)),C(v));const j=Math.min(v-1,Math.max(0,Ae(n,E))),P=l=>{const B=Math.min(v-1,Math.max(0,l));B!==j&&(n===void 0&&A(B),m?.(B),$(`Version ${pe(B+1)} of ${pe(v)}`))},[p,S]=a.useState(""),$=l=>S(B=>B===l?`${l} `:l),[I,Y]=a.useState(0);a.useEffect(()=>{if(!I)return;const l=window.setTimeout(()=>Y(0),1600);return()=>window.clearTimeout(l)},[I]);const G=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}r?.(i),Y(Date.now()),$("Copied")},[u,U]=a.useState(0),W=()=>{U(l=>l+1),_?.(),$("Regenerating")},Q=()=>{if(O==="up"){F(null),g?.(null);return}F("up"),V(!1),g?.("up"),$("Marked as good response")},ne=()=>{if(O==="down"){F(null),V(!1),g?.(null);return}F("down"),V(!0),b(!1),K(null),t(""),g?.("down"),$("Marked as bad response. Tell us what went wrong below")},we=()=>{!L||d||(g?.("down",L==="Other"?h.trim()||"Other":L),b(!0),$("Thanks for the feedback"))};a.useEffect(()=>{if(!d)return;const l=window.setTimeout(()=>V(!1),ja()?1200:1500);return()=>window.clearTimeout(l)},[d]);const ye=a.useRef(null),ke=()=>{V(!1),ye.current?.focus()},[oe,je]=a.useState(!1),X=x??oe,Le=i?i.trim().split(/\s+/).length:0,Ne=typeof f=="number"&&f>0?f:Math.max(2600,Le*380);a.useEffect(()=>{if(x!==void 0||!oe)return;const l=window.setTimeout(()=>{je(!1),M?.(!1),$("Finished reading")},Ne);return()=>window.clearTimeout(l)},[oe,x,Ne]);const Ie=()=>{const l=!X;x===void 0&&je(l),M?.(l),$(l?"Reading aloud":"Stopped reading")},Oe=!!I||q||X||N,J=l=>e.jsxs("span",{className:"ui-ma__item","data-flash":l.flash?"":void 0,children:[e.jsx("button",{ref:l.refEl,type:"button",className:`ui-ma__btn ui-ma__btn--${l.key}`,"aria-label":l.labelText,"aria-pressed":l.pressed,"aria-expanded":l.expanded,"aria-controls":l.controls,onClick:l.onClick,...l.extra,children:l.children}),e.jsx("span",{className:"ui-ma__tip","aria-hidden":"true",children:e.jsx(_e,{id:l.tip,children:l.tip})})]},l.key),Be=R.map(l=>l==="copy"?J({key:"copy",tip:I?"Copied":"Copy",labelText:I?"Copied":"Copy message",onClick:G,flash:!!I,extra:{"data-done":I?"":void 0},children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":I?void 0:"",children:e.jsx(ee,{d:ie.copy})}),e.jsx("span",{className:"ui-ma__layer ui-ma__layer--check","data-on":I?"":void 0,children:e.jsx(ee,{d:ie.check})})]})}):l==="regenerate"?e.jsxs("span",{className:"ui-ma__regen",children:[J({key:"regenerate",tip:N?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:W,extra:{"data-busy":N?"":void 0},children:e.jsx("span",{className:"ui-ma__icon",children:e.jsx("span",{className:"ui-ma__spin","data-spin":u?"":void 0,children:e.jsx(ee,{d:ie.redo})},u)})}),e.jsx("span",{className:"ui-ma__versions","data-open":v>1?"":void 0,inert:v<2,children:e.jsxs("span",{className:"ui-ma__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"prev","aria-label":"Previous version",disabled:j===0,onClick:()=>P(j-1),children:e.jsx(ee,{d:ie.prev})}),e.jsxs("span",{className:"ui-ma__count","aria-label":`Version ${pe(j+1)} of ${pe(v)}`,children:[e.jsx(_e,{id:String(j),className:"ui-ma__count-now",children:pe(j+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(_e,{id:String(v),children:pe(v)})]}),e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"next","aria-label":"Next version",disabled:j>=v-1,onClick:()=>P(j+1),children:e.jsx(ee,{d:ie.next})})]})})]},"regenerate"):l==="feedback"?e.jsxs(a.Fragment,{children:[J({key:"up",tip:O==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:O==="up",onClick:Q,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ee,{d:ie.thumb})})}),J({key:"down",tip:"Bad response",labelText:"Bad response",pressed:O==="down",expanded:q,controls:`${T}-feedback`,onClick:ne,refEl:ye,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ee,{d:ie.thumb})})})]},"feedback"):J({key:"speak",tip:X?"Stop":"Read aloud",labelText:X?"Stop reading":"Read aloud",pressed:X,onClick:Ie,children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":X?void 0:"",children:e.jsx(ee,{d:ie.speaker})}),e.jsxs("span",{className:"ui-ma__layer ui-ma__eq","data-on":X?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),Pe=l=>{l.key==="Escape"&&(l.stopPropagation(),ke())};return e.jsxs("div",{ref:H,className:["ui-ma",z].filter(Boolean).join(" "),"data-quiet":k?"":void 0,"data-active":Oe?"":void 0,children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:Ke}),e.jsx("div",{className:"ui-ma__bar",role:"group","aria-label":y,children:Be}),R.includes("feedback")&&e.jsx("div",{id:`${T}-feedback`,className:"ui-ma__fold","data-open":q?"":void 0,inert:!q,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsxs("div",{className:"ui-ma__panel",role:"group","aria-labelledby":`${T}-ask`,onKeyDown:Pe,children:[e.jsxs("div",{className:"ui-ma__panel-head",children:[e.jsx("span",{id:`${T}-ask`,className:"ui-ma__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-ma__close","aria-label":"Close feedback",onClick:ke,children:e.jsx(ee,{d:ie.close})})]}),e.jsxs("div",{className:"ui-ma__chips",children:[(Array.isArray(w)?w:[]).map((l,B)=>e.jsx("button",{type:"button",className:"ui-ma__chip","aria-pressed":L===l,disabled:d,onClick:()=>K(L===l?null:l),title:l,dir:"auto",children:l},`${l}-${B}`)),e.jsx("button",{type:"button",className:"ui-ma__send","data-sent":d?"":void 0,disabled:!L,"aria-disabled":d||void 0,onClick:we,children:e.jsx(_e,{id:d?"sent":"send",children:d?e.jsxs(e.Fragment,{children:[e.jsx(ee,{d:ie.check}),"Thanks!"]}):"Send"})})]}),Array.isArray(w)&&w.includes("Other")&&e.jsx("div",{className:"ui-ma__fold","data-open":L==="Other"&&!d?"":void 0,inert:L!=="Other"||d,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsx("input",{className:"ui-ma__input",value:h,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:l=>t(l.target.value),onKeyDown:l=>{l.key==="Enter"&&we()}})})})]})})}),e.jsx("span",{className:"ui-ma__sr","aria-live":"polite",children:p})]})}const Ke=`
.ui-ma {
  --ui-ma-card: var(--aui-surface, #ffffff);
  --ui-ma-line: #ececec;
  --ui-ma-ink: var(--aui-ink, #171717);
  --ui-ma-text: var(--aui-ink, #404040);
  --ui-ma-muted: var(--aui-muted, #8f8f8f);
  --ui-ma-well: var(--aui-subtle, #f4f4f5);
  --ui-ma-hover: var(--aui-subtle, rgba(23, 23, 23, 0.06));
  --ui-ma-accent: var(--aui-blue, #4fb0fe);
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-ma-ok: var(--aui-success, #1e8a4f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 11%, transparent);
  --ui-ma-tip-bg: #171717;
  --ui-ma-tip-text: #ffffff;
  --ui-ma-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ma-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ma-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-ma *, .ui-ma *::before, .ui-ma *::after { box-sizing: border-box; }
:where(.ui-ma) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ma button:focus-visible { outline: 2px solid var(--ui-ma-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-ma .ui-ma__input:is(:focus, :focus-visible) { outline: none; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-ma-ink) 14%, transparent); }
.ui-ma svg { display: block; flex: none; }
.ui-ma__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-ma__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 30px; transition: opacity 240ms ease; }
.ui-ma[data-quiet] .ui-ma__bar { opacity: 0.6; }
.ui-ma[data-quiet]:hover .ui-ma__bar,
.ui-ma[data-quiet]:focus-within .ui-ma__bar,
.ui-ma[data-quiet][data-active] .ui-ma__bar,
.ui-ma[data-quiet][data-hot] .ui-ma__bar { opacity: 1; }

.ui-ma__item { position: relative; display: inline-flex; flex: none; }
.ui-ma__btn { display: grid; place-items: center; width: 30px; height: 30px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__btn:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__btn:active .ui-ma__icon { transform: scale(0.9); }
.ui-ma__btn[aria-pressed="true"] { color: var(--ui-ma-ink); }
.ui-ma__btn--speak[aria-pressed="true"] { color: var(--ui-ma-accent); background: var(--ui-ma-accent-bg); }
.ui-ma__btn--copy[data-done] { color: var(--ui-ma-ok); }

.ui-ma__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-ma-ease); }
.ui-ma__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-ma__morph { display: grid; }
.ui-ma__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-ma-ease), filter 200ms ease; }
.ui-ma__layer[data-on] { opacity: 1; transform: none; filter: none; }
.ui-ma__layer--check .ui-ma__glyph { stroke-width: 2; stroke-dasharray: 22; stroke-dashoffset: 22; }
.ui-ma__layer--check[data-on] .ui-ma__glyph { stroke-dashoffset: 0; transition: stroke-dashoffset 340ms var(--ui-ma-ease) 60ms; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-ma__spin { display: grid; place-items: center; }
.ui-ma__spin[data-spin] { animation: ui-ma-spin 640ms var(--ui-ma-ease); }
.ui-ma__btn[data-busy] { color: var(--ui-ma-ink); }
.ui-ma__btn[data-busy] .ui-ma__spin { animation: ui-ma-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned around; a vote fills it with a little pop */
.ui-ma__btn--down .ui-ma__glyph { transform: rotate(180deg); }
.ui-ma__thumb .ui-ma__glyph { transition: fill 200ms ease; }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb { animation: ui-ma-pop 420ms var(--ui-ma-ease); }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb .ui-ma__glyph { fill: currentColor; }

/* Read aloud: four bars that bounce while it plays */
.ui-ma__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; }
.ui-ma__eq i { display: block; width: 2px; height: 12px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-ma__eq[data-on] i { animation: ui-ma-eq 900ms ease-in-out infinite; }
.ui-ma__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-ma__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-ma__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: above the button, on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-ma__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 3px 7px; border-radius: 6px; background: var(--ui-ma-tip-bg); font-size: 11.5px; font-weight: 500; line-height: 16px; color: var(--ui-ma-tip-text); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-ma-ease); }
.ui-ma__btn:focus-visible + .ui-ma__tip,
.ui-ma__item[data-flash] .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-ma__item:hover .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-ma__regen { display: inline-flex; align-items: center; flex: none; }
.ui-ma__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 320ms ease 100ms; }
.ui-ma__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-ma__step { display: grid; flex: none; place-items: center; width: 20px; height: 30px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-ma__step .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__step:hover:not(:disabled) { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__step:disabled { cursor: default; opacity: 0.4; }
.ui-ma__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 1px; font-size: 12px; color: var(--ui-ma-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-ma__count-now { color: var(--ui-ma-ink); font-weight: 500; }

/* ----- Swapping text ----- */
.ui-ma__swap { display: inline-grid; min-width: 0; }
.ui-ma__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-ma-in 300ms ease backwards; }
.ui-ma__swap-item[data-out] { animation: ui-ma-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar ----- */
.ui-ma__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 320ms ease 80ms; }
.ui-ma__clip { min-height: 0; overflow: hidden; margin: -1px; padding: 1px; }  /* the 1px keeps the card's hairline from being clipped */
.ui-ma__panel { max-width: 440px; margin: 6px 0 0; padding: 12px 14px 14px; border-radius: var(--aui-radius-lg, 16px); background: var(--ui-ma-card); box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, var(--ui-ma-line)), 0 1px 2px rgba(0, 0, 0, 0.04)); }
.ui-ma__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-ma__ask { font-size: 12.5px; font-weight: 500; color: var(--ui-ma-ink); }
.ui-ma__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__close .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__close:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px; }
.ui-ma__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 26px; padding: 0 9px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--ui-ma-well); font-size: 12px; color: var(--ui-ma-text); white-space: nowrap; transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease, opacity 200ms ease; }
.ui-ma__chip:hover:not(:disabled) { background: var(--ui-ma-line); color: var(--ui-ma-ink); }
.ui-ma__chip[aria-pressed="true"], .ui-ma__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-ma-accent-bg); color: var(--ui-ma-accent); }
.ui-ma__chip:disabled { cursor: default; }
.ui-ma__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
.ui-ma__send { display: inline-flex; align-items: center; justify-content: center; min-width: 58px; height: 26px; margin-left: auto; padding: 0 11px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--aui-primary, var(--ui-ma-ink)); font-size: 12px; font-weight: 500; color: var(--aui-on-primary, var(--ui-ma-card)); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-ma__send:disabled { cursor: default; opacity: 0.32; }
.ui-ma__send[data-sent] { cursor: default; background: var(--ui-ma-ok-bg); color: var(--ui-ma-ok); }
.ui-ma__send .ui-ma__glyph { width: 13px; height: 13px; stroke-width: 2.2; }
.ui-ma__input { display: block; width: 100%; height: 30px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 10px) - 2px); background: var(--ui-ma-well); font: inherit; font-size: 12.5px; color: var(--ui-ma-ink); outline: none; }
.ui-ma__input::placeholder { color: var(--aui-placeholder, var(--ui-ma-muted)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-ma-text { overflow: hidden; transition: height 360ms var(--ui-ma-ease, cubic-bezier(0.32, 0.72, 0.24, 1)); }
.ui-ma-text__swap { display: grid; }
.ui-ma-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-ma-text__swap > .ui-ma__swap-item { display: block; animation: ui-ma-text-in 420ms ease backwards; }
.ui-ma-text__swap > .ui-ma__swap-item[data-out] { animation: ui-ma-out 260ms ease both; }

@keyframes ui-ma-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-ma-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-ma-pop { 0% { transform: scale(1); } 40% { transform: scale(1.28) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-ma-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the chips */
@container (max-width: 320px) {
  .ui-ma__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-ma[data-quiet] .ui-ma__bar { opacity: 1; }
  .ui-ma__btn { width: 38px; height: 38px; border-radius: calc(var(--aui-radius-sm, 7px) + 3px); }
  .ui-ma__step { width: 28px; height: 38px; }
  .ui-ma__chip, .ui-ma__send { height: 34px; }
  .ui-ma__close { width: 32px; height: 32px; }
  .ui-ma__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ma *, .ui-ma *::before, .ui-ma *::after, .ui-ma-text, .ui-ma-text * { animation: none !important; transition: none !important; }
  .ui-ma__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-ma__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ma {
  --ui-ma-card: var(--aui-surface, #19191b);
  --ui-ma-line: #2a2a2e;
  --ui-ma-ink: var(--aui-ink, #ededed);
  --ui-ma-text: var(--aui-ink, #c8c8cc);
  --ui-ma-muted: var(--aui-muted, #8b8b92);
  --ui-ma-well: var(--aui-subtle, #222225);
  --ui-ma-hover: var(--aui-subtle, rgba(255, 255, 255, 0.07));
  --ui-ma-accent: #90cdfe;
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-ma-ok: var(--aui-success, #7dcf9f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 12%, transparent);
  --ui-ma-tip-bg: #ededed;
  --ui-ma-tip-text: #171717;
  --ui-ma-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;Z("p",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:$a,MessageText:Na},Symbol.toStringTag,{value:"Module"})))})}}));
