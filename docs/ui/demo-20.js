System.register(["./runtime.js"],(function(m,G){"use strict";var p,e,S;return{setters:[f=>{p=f.r,e=f.j,S=f.O}],execute:(function(){const f={shopify:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E"};function z(r){return e.jsx("img",{src:f[r],width:18,height:18,alt:"",style:{flexShrink:0}})}function N({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function P({onAction:r}){const[t,o]=p.useState(!0),[a,l]=p.useState(""),[n,s]=p.useState("lumen-studio.com"),[i,d]=p.useState("Berlin");return e.jsxs("div",{className:"ex-integration-settings",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-integration-settings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-integration-settings *{box-sizing:border-box;min-width:0}
.ex-integration-settings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-integration-settings :is(button,select,summary){cursor:pointer}
.ex-integration-settings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-integration-settings button:hover,.ex-integration-settings button[aria-pressed=true]{background:#8883}
.ex-integration-settings button:disabled{opacity:.4;cursor:default}
.ex-integration-settings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-integration-settings .primary:hover{opacity:.84}
.ex-integration-settings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-integration-settings .r+.r{margin-top:9px}
.ex-integration-settings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-integration-settings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-integration-settings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-integration-settings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-integration-settings .tabs button[aria-pressed=true],.ex-integration-settings .tabs button:hover{color:inherit;background:#8883}
.ex-integration-settings small,.ex-integration-settings .quiet{color:var(--dim);font-weight:430}
.ex-integration-settings small{font-size:11.5px}
.ex-integration-settings .push{margin-left:auto}
.ex-integration-settings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-integration-settings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-integration-settings progress{accent-color:var(--blue)}
.ex-integration-settings :is(h2,h3,p){margin:0}
.ex-integration-settings button svg{flex:none}
.ex-integration-settings option{background:var(--plate)}
@container(max-width:620px){.ex-integration-settings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-settings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-integration-settings *{animation:none!important;transition:none!important}}
.ex-integration-settings label>input,.ex-integration-settings select{width:100%;margin-top:8px}.ex-integration-settings fieldset input{flex:1}.ex-integration-settings fieldset:disabled{opacity:.5}`}),e.jsxs("div",{className:"box",children:[e.jsxs(N,{children:[z("shopify"),e.jsx("b",{children:"Shopify store"}),e.jsx("small",{children:t?"Connected":"Off"}),e.jsx("input",{className:"push","aria-label":"Enable integration",type:"checkbox",role:"switch",checked:t,onChange:()=>{o(!t),r?.(!t)}})]}),e.jsx("hr",{}),e.jsxs("fieldset",{disabled:!t,style:{border:0,padding:0},children:[e.jsxs("label",{children:["API key",e.jsxs(N,{children:[e.jsx("input",{placeholder:"Enter a key",type:"password",value:a,onChange:c=>l(c.target.value)}),e.jsx("button",{onClick:()=>l(crypto.randomUUID()),children:"Generate sample key"})]})]}),e.jsx("hr",{}),e.jsxs("label",{children:["Site address",e.jsx("input",{value:n,onChange:c=>s(c.target.value)})]}),e.jsx("small",{children:/^[a-z0-9.-]+[.][a-z]+$/i.test(n)?"✓ Valid domain":"Enter a domain name without https://"}),e.jsx("hr",{}),e.jsxs("label",{children:["Time zone",e.jsx("select",{value:i,onChange:c=>d(c.target.value),children:["Berlin","London","Tokyo","Hanoi","Toronto"].map(c=>e.jsx("option",{children:c},c))})]})]})]})]})}m("i",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const _=`.demo-judge-bracket {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 640px;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
`;function M({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,o,a,l,n="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${o} C${(t+a)/2} ${o},${(t+a)/2} ${l},${a} ${l}`,vectorEffect:"non-scaling-stroke",stroke:n,strokeWidth:s,fill:"none"},i))})}function R(){const[r,t]=p.useState(null),o=["Idempotency key","Retry guard","Row lock","No retries","Webhook dedupe","State machine","Button debounce","Refund later"],a=[[0,1,2,3,4,5,6,7],[0,2,4,7],[0,4]],l=[[9.1,6.2,8.3,4.1,8.7,7.2,3.8,5.1],[9.2,8,8.8,4.6],[9.4,8.6]];return e.jsxs("div",{className:"demo-judge-bracket",children:[e.jsx("style",{children:_}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Judge"}),e.jsx("small",{children:"Fix duplicate charges when a payment is retried"}),e.jsx("span",{className:"end",children:"Idempotency key wins"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{minWidth:485,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"4%",position:"relative",isolation:"isolate"},children:[e.jsx(M,{paths:a.slice(0,2).flatMap((n,s)=>n.map((i,d)=>[25+35*s,5+(d+.5)*95/n.length,39+35*s,5+(Math.floor(d/2)*2+1)*95/n.length,a[s+1].includes(i)?"#4ea5f2":"#444"]))}),a.map((n,s)=>e.jsxs("div",{children:[e.jsx("small",{children:["QUARTERFINAL","SEMIFINAL","FINAL"][s]}),e.jsx("div",{className:"stack",style:{height:320,justifyContent:"space-around"},children:n.map((i,d)=>e.jsxs("button",{className:"row node",style:{color:(a[s+1]??[0]).includes(i)?"white":"#969699"},onClick:()=>t([s,d-d%2]),children:["✦ ",o[i],e.jsx("b",{className:"end",children:l[s][d]})]},i))})]},s))]})}),r&&e.jsxs("div",{className:"tile",children:[[0,1].map(n=>{let[s,i]=r;return e.jsxs("div",{children:[o[a[s][i+n]],"　",l[s][i+n]," ·"," ",["Deduplicates before charging","Race window during retry","Serializes competing writes","Loses legitimate payments","Catches repeated events","Requires extra states","Only protects the client","Refund comes after the charge"][a[s][i+n]]]},n)}),e.jsx("button",{onClick:()=>t(null),children:"Close"})]})]})]})}m("j",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));function j({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function O({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function $({values:r=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:o=55,bars:a=!1,fill:l=!0}){const n=p.useId().replaceAll(":",""),s=r.map((i,d)=>[d*300/(r.length-1),100-i].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:o,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:n,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),a?r.map((i,d)=>e.jsx("rect",{x:d*300/r.length,y:100-i,width:175/r.length,height:i,rx:"2",fill:t},d)):e.jsxs(e.Fragment,{children:[l&&e.jsx("polygon",{points:"0,100 "+s+" 300,100",fill:"url(#"+n+")"}),e.jsx("polyline",{points:s,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function I({series:r,colors:t=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:o=!1,fill:a=!0,labels:l=["Mar 3","Mar 6","Mar 9"],height:n=180,unit:s="$"}){const[i,d]=p.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:c=>{c.key.startsWith("Arrow")&&d(Math.max(0,Math.min(r[0].length-1,(i??0)+(c.key==="ArrowRight"?1:-1))))},onBlur:()=>d(null),onPointerMove:c=>{let x=c.currentTarget.getBoundingClientRect();d(Math.max(0,Math.min(r[0].length-1,Math.floor((c.clientX-x.left)*r[0].length/x.width))))},onPointerLeave:()=>d(null),style:{position:"relative",height:n,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[r.map((c,x)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx($,{h:n,color:t[x%t.length],values:c,bars:o,fill:a&&x===0})},x)),i!==null&&e.jsx("div",{style:{position:"absolute",left:(i+.3)/r[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:i>r[0].length/2?"translateX(-100%)":"",minWidth:70},children:r.map((c,x)=>e.jsxs("div",{style:{color:t[x%t.length]},children:[s,c[i]]},x))})})]}),e.jsx(j,{style:{justifyContent:"space-between"},children:l.map(c=>e.jsx("small",{children:c},c))})]})}function A({onAction:r}){const[t,o]=p.useState(-1),a=["Direct","Organic","Social","Partners","Other"],l=["#68bef8","#ff57a8","#be77f4","#2ed2ae","#ababab"],n=[[62,70,56,74,85,79,95],[51,44,61,68,54,64,59],[21,28,24,17,30,25,34],[14,10,20,26,18,14,10],[3,6,4,7,9,10,14]];return e.jsxs("div",{className:"ex-kpi-chart",style:{width:"100%",maxWidth:495},children:[e.jsx("style",{children:`.ex-kpi-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-chart *{box-sizing:border-box;min-width:0}
.ex-kpi-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-chart :is(button,select,summary){cursor:pointer}
.ex-kpi-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-chart button:hover,.ex-kpi-chart button[aria-pressed=true]{background:#8883}
.ex-kpi-chart button:disabled{opacity:.4;cursor:default}
.ex-kpi-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-chart .primary:hover{opacity:.84}
.ex-kpi-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-chart .r+.r{margin-top:9px}
.ex-kpi-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-chart .tabs button[aria-pressed=true],.ex-kpi-chart .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-chart small,.ex-kpi-chart .quiet{color:var(--dim);font-weight:430}
.ex-kpi-chart small{font-size:11.5px}
.ex-kpi-chart .push{margin-left:auto}
.ex-kpi-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-chart progress{accent-color:var(--blue)}
.ex-kpi-chart :is(h2,h3,p){margin:0}
.ex-kpi-chart button svg{flex:none}
.ex-kpi-chart option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-chart *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsx("b",{children:"Revenue"}),e.jsxs(j,{children:[e.jsx("strong",{className:"big",children:"$96.4k"}),e.jsx(O,{color:"#4aca89",children:"+$7.9k"})]}),e.jsx("br",{}),e.jsx(I,{series:t===-1?n:[n[t]],colors:t===-1?l:[l[t]],fill:!1}),e.jsx("hr",{}),e.jsx(j,{children:a.map((s,i)=>e.jsx("button",{style:{fontSize:11,padding:"4px 6px",color:l[i]},onClick:()=>o(t===i?-1:i),"aria-pressed":t===i,children:s},s))})]})]})}m("k",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));const T=`.demo-latency-range {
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
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
`;function E(){const[r,t]=p.useState(!1),o=[2.2,2.3,2.6,3.1,3.1,3.1,3.9,2.7,2.1,1.9,2,1.9,1.6,1.7,1.8,1.8],[a,l]=p.useState(15),n=o[a],s=+(n*.42).toFixed(1);return e.jsxs("div",{className:"demo-latency-range",children:[e.jsx("style",{children:T}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(S,{size:16,color:"#ff5ba6"}),e.jsx("b",{children:"Support agent latency"}),e.jsx("button",{className:"node end","aria-expanded":r,onClick:()=>t(!r),children:r?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",children:[e.jsxs("div",{style:{width:"39%"},children:[e.jsxs("small",{children:["NOW · ",n,"s"]}),e.jsxs("div",{className:"big",style:{fontSize:"1.32em",marginTop:10},children:[s," – ",n,"s"]}),e.jsx("small",{children:n>2.5?"Above target":"Stable range"})]}),e.jsxs("div",{className:"grow",children:[e.jsx("div",{className:"row",style:{height:92,gap:2,background:"linear-gradient(transparent 37%,#cb4593 38%,transparent 39%)"},children:o.map((i,d)=>e.jsx("button",{"aria-label":"Hour "+(d+9),className:"grow",onClick:()=>l(d),style:{height:"100%",position:"relative",padding:0},children:e.jsx("span",{style:{position:"absolute",width:5,borderRadius:3,left:"25%",bottom:i*10+"%",height:i*15+"%",background:d===a?"#289aff":i>2.5?"linear-gradient(salmon,#ee4a9a "+(i-2.5)*100/(i*.6)+"%,#255269 0)":"#255269"}})},d))}),e.jsxs("small",{className:"row",style:{justifyContent:"space-between"},children:["09",e.jsx("span",{children:"12"}),e.jsx("span",{children:"16"}),e.jsx("span",{children:"20"}),"00"]})]})]}),r&&e.jsxs("div",{className:"rule",children:["Hour ",(a+9)%24,":00　·　p50 ",s,"s　·　p95 ",n,"s　·　Target 2.5s"]})]})]})]})}m("l",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));const F=`.demo-memory-graph {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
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
`;function D({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,o,a,l,n="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${o} C${(t+a)/2} ${o},${(t+a)/2} ${l},${a} ${l}`,vectorEffect:"non-scaling-stroke",stroke:n,strokeWidth:s,fill:"none"},i))})}function L(){const[r,t]=p.useState(0),[o,a]=p.useState(""),[l,n]=p.useState(0),s=["Likes dark mockups|redesign-drafts.fig","Redesign ships Dec 4|kickoff-notes.docx","Prefers short answers|Chat · Feedback","Product designer at Lumen|maya-cv.pdf","Q4 design budget €48k|Finance · Notion"],i=["Vercel|Deployed a preview","Notion|Read standup notes","GitHub|Opened PR #482","Linear|Listed redesign issues","Figma|Reviewed a draft"],d=["Assistant"];function c(x){return e.jsx("div",{className:"stack",children:x.map(g=>e.jsxs("button",{className:"node",style:{padding:9},"aria-pressed":o===g,onClick:()=>a(g),children:[e.jsxs("b",{children:["◈　",g.split("|")[0]]}),e.jsx("br",{}),e.jsx("small",{children:g.split("|")[1]})]},g))})}return e.jsxs("div",{className:"demo-memory-graph",children:[e.jsx("style",{children:F}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"What Assistant knows and can reach"}),e.jsx("small",{className:"end",children:"5 memories · 5 tools"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",gap:"7%",position:"relative",isolation:"isolate"},children:[e.jsx(D,{paths:[...s.map((x,g)=>[25,10+20*g,45,50]),...i.map((x,g)=>[54,50,76,(g+.5)*100/i.length,g>0&&i.length===4?"#444":"#388ad2"])]}),c(s),e.jsxs("div",{className:"node",children:[e.jsxs("b",{children:["⠿　",d[r]]}),e.jsx("p",{children:e.jsx("small",{children:"Personal assistant"})})]}),c(i)]}),o&&e.jsxs("div",{className:"tile row wrap",children:[o.replace("|"," · "),e.jsx("button",{className:"end",onClick:()=>a(""),children:"Close"})]})]})]})}m("m",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));const W=`.demo-memory-panel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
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
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
`;function B({labels:r,value:t,onChange:o}){return e.jsx("div",{className:"tabs",children:r.map((a,l)=>e.jsx("button",{"aria-pressed":l===t,onClick:()=>o(l),children:a},a))})}function H(){const[r,t]=p.useState(!0),[o,a]=p.useState(0),[l,n]=p.useState(""),[s,i]=p.useState(-1),[d,c]=p.useState(null),[x,g]=p.useState(["Prefers TypeScript examples over plain JavaScript","Likes short answers first, details only when asked","Designs with Inter and a 4px spacing grid","Product designer and front-end developer at a small studio","Ships with React, Vite and Tailwind","Works in Central European Time","Pricing launch in December","Redesign the workspace"].map((h,u)=>({text:h,paused:u===1,group:u<3?1:u<6?2:3}))),y=["All","Preferences","Work","Projects"];function k(h,u){c(x),g(u?x.map((b,v)=>v===h?{...b,...u}:b):x.filter((b,v)=>v!==h)),i(-1)}return e.jsxs("div",{className:"demo-memory-panel",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("b",{children:["Memory　",x.length]}),e.jsxs("label",{className:"end",children:["Use memory"," ",e.jsx("input",{type:"checkbox",checked:r,onChange:()=>t(!r)})]})]}),e.jsx(B,{labels:y,value:o,onChange:a}),e.jsx("input",{placeholder:"Search memories…",value:l,onChange:h=>n(h.target.value)}),e.jsx("div",{className:"rule stack scroll",style:{maxHeight:275,opacity:r?1:.5},children:x.map((h,u)=>(!o||h.group===o)&&h.text.toLowerCase().includes(l.toLowerCase())&&e.jsxs("div",{children:[x[u-1]?.group!==h.group&&e.jsx("small",{children:y[h.group].toUpperCase()}),s===u?e.jsxs("form",{className:"tile",onSubmit:b=>{b.preventDefault(),k(u,{text:b.target.elements.memory.value})},children:[e.jsx("input",{style:{width:"100%"},defaultValue:h.text,name:"memory",autoFocus:!0,required:!0}),e.jsx("button",{children:"Save"}),e.jsx("button",{type:"button",onClick:()=>k(u,{paused:!h.paused}),children:h.paused?"Resume":"Pause"}),e.jsx("button",{type:"button",onClick:()=>k(u,null),children:"Forget"})]}):e.jsxs("button",{disabled:!r,onClick:()=>i(u),children:[h.text,e.jsx("br",{}),e.jsxs("small",{children:["From chat · Oct ",12-u,"　",h.paused?"Paused":""]})]})]},u))}),e.jsxs("div",{className:"row rule",children:[e.jsx("button",{disabled:!r,onClick:()=>{g([{text:"",group:o||1},...x]),n(""),i(0)},children:"＋ New memory"}),d&&e.jsx("button",{className:"end",onClick:()=>{g(d),c(null),i(-1)},children:"Undo"})]})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function w({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function V({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function q({onAction:r}){const[t,o]=p.useState(20),a=[1800,2200,2800,2750,3100,2150,2420,2510,2600,1700,990,3300,3100,1450,2360,2320,1780,2180,2460,3100,2228];return e.jsxs("div",{className:"ex-metering-chart",style:{width:"100%",maxWidth:635},children:[e.jsx("style",{children:`.ex-metering-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metering-chart *{box-sizing:border-box;min-width:0}
.ex-metering-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metering-chart :is(button,select,summary){cursor:pointer}
.ex-metering-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metering-chart button:hover,.ex-metering-chart button[aria-pressed=true]{background:#8883}
.ex-metering-chart button:disabled{opacity:.4;cursor:default}
.ex-metering-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metering-chart .primary:hover{opacity:.84}
.ex-metering-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metering-chart .r+.r{margin-top:9px}
.ex-metering-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metering-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metering-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metering-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metering-chart .tabs button[aria-pressed=true],.ex-metering-chart .tabs button:hover{color:inherit;background:#8883}
.ex-metering-chart small,.ex-metering-chart .quiet{color:var(--dim);font-weight:430}
.ex-metering-chart small{font-size:11.5px}
.ex-metering-chart .push{margin-left:auto}
.ex-metering-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metering-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metering-chart progress{accent-color:var(--blue)}
.ex-metering-chart :is(h2,h3,p){margin:0}
.ex-metering-chart button svg{flex:none}
.ex-metering-chart option{background:var(--plate)}
@container(max-width:620px){.ex-metering-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metering-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metering-chart *{animation:none!important;transition:none!important}}
.ex-metering-chart .columns{margin:18px 0 6px;height:205px;display:flex;align-items:flex-end;justify-content:space-evenly;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 33%)}.ex-metering-chart .columns button{padding:0;width:2.5%;border-radius:5px 5px 0 0;transition:height .35s}`}),e.jsxs("div",{className:"box",children:[e.jsxs(w,{children:[e.jsx("b",{children:"API calls"}),e.jsx(V,{color:"#ff6ab0",children:"● Real-time"}),e.jsx("small",{className:"push",children:"Sep 1 – Sep 21"})]}),e.jsxs(w,{children:[e.jsx("small",{children:"Total volume"}),"$53,838　",e.jsxs("small",{children:["Sep ",t+1]}),a[t].toLocaleString()," calls"]}),e.jsx("div",{className:"columns",children:a.map((l,n)=>e.jsx("button",{"aria-label":"Sep "+(n+1)+" · "+l,onPointerEnter:()=>o(n),onFocus:()=>o(n),style:{height:l/42+"%",background:"linear-gradient(hsl("+(188+90*Math.sin(n*.15))+" 58% 75%),#6776ff33)",opacity:t===n?1:.75}},n))}),e.jsxs(w,{style:{justifyContent:"space-around"},children:[e.jsx("small",{children:"Sep 5"}),e.jsx("small",{children:"Sep 11"}),e.jsx("small",{children:"Sep 17"})]})]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));function C({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function U({onAction:r}){const[t,o]=p.useState(1),[a,l]=p.useState(!0),[n,s]=p.useState(0),i=[["Opus 5.5","Hardest problems",2,5,5],["Sonnet 5.5","Everyday work",4,4,3],["Haiku 5.5","Quick and light",5,2,1],["Auto","Picks per message",3,4,2]];return e.jsxs("div",{className:"ex-model-picker",style:{width:"100%",maxWidth:350},children:[e.jsx("style",{children:`.ex-model-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-picker *{box-sizing:border-box;min-width:0}
.ex-model-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-picker :is(button,select,summary){cursor:pointer}
.ex-model-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-picker button:hover,.ex-model-picker button[aria-pressed=true]{background:#8883}
.ex-model-picker button:disabled{opacity:.4;cursor:default}
.ex-model-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-picker .primary:hover{opacity:.84}
.ex-model-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-picker .r+.r{margin-top:9px}
.ex-model-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-picker .tabs button[aria-pressed=true],.ex-model-picker .tabs button:hover{color:inherit;background:#8883}
.ex-model-picker small,.ex-model-picker .quiet{color:var(--dim);font-weight:430}
.ex-model-picker small{font-size:11.5px}
.ex-model-picker .push{margin-left:auto}
.ex-model-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-picker progress{accent-color:var(--blue)}
.ex-model-picker :is(h2,h3,p){margin:0}
.ex-model-picker button svg{flex:none}
.ex-model-picker option{background:var(--plate)}
@container(max-width:620px){.ex-model-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-picker *{animation:none!important;transition:none!important}}
.ex-model-picker .model{width:100%;border:0;background:none;gap:10px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(C,{children:[e.jsxs("button",{onClick:()=>l(!a),children:[i[t][0]," ⌄"]}),e.jsx("button",{className:"push primary",onClick:()=>r?.(i[t][0]),children:"↑"})]}),a&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),e.jsxs(C,{children:[e.jsx("small",{children:"MODEL"}),e.jsx("small",{className:"push",children:"SPEED　QUALITY　COST"})]}),i.map(([d,c,...x],g)=>e.jsxs("button",{className:"model","aria-pressed":n===g,onPointerEnter:()=>s(g),onFocus:()=>s(g),onClick:()=>{o(g),l(!1)},children:[e.jsxs("div",{style:{flex:1,textAlign:"left"},children:[d,g===t?" ✓":"",e.jsx("br",{}),e.jsx("small",{children:c})]}),x.map((y,k)=>e.jsx("div",{style:{display:"flex",gap:2},children:Array.from({length:5},(h,u)=>e.jsx("span",{style:{height:5,width:5,background:u<y&&n===g?"#479eff":"#8885"}},u))},k))]},d)),e.jsx("hr",{}),["Extended thinking","Web search"].map(d=>e.jsxs("label",{className:"r",children:[d,e.jsx("input",{type:"checkbox",role:"switch",className:"push"})]},d)),e.jsx("hr",{}),e.jsxs("small",{children:[6-i[n][2],"s first token · $",i[n][4]*5," / M tokens"]})]})]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})))})}}));
