'use client'
import React, { useState } from 'react'
export default function GlassFolder({ onAction }) {
  const [open, O] = useState(false)
  return (
    <div className="ex-glass-folder" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-glass-folder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-glass-folder *{box-sizing:border-box;min-width:0}
.ex-glass-folder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-glass-folder :is(button,select,summary){cursor:pointer}
.ex-glass-folder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-glass-folder button:hover,.ex-glass-folder button[aria-pressed=true]{background:#8883}
.ex-glass-folder button:disabled{opacity:.4;cursor:default}
.ex-glass-folder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-glass-folder .primary:hover{opacity:.84}
.ex-glass-folder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-glass-folder .r+.r{margin-top:9px}
.ex-glass-folder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-glass-folder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-glass-folder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-glass-folder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-glass-folder .tabs button[aria-pressed=true],.ex-glass-folder .tabs button:hover{color:inherit;background:#8883}
.ex-glass-folder small,.ex-glass-folder .quiet{color:var(--dim);font-weight:430}
.ex-glass-folder small{font-size:11.5px}
.ex-glass-folder .push{margin-left:auto}
.ex-glass-folder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-glass-folder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-glass-folder progress{accent-color:var(--blue)}
.ex-glass-folder :is(h2,h3,p){margin:0}
.ex-glass-folder button svg{flex:none}
.ex-glass-folder option{background:var(--plate)}
@container(max-width:620px){.ex-glass-folder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-glass-folder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-glass-folder *{animation:none!important;transition:none!important}}
.ex-glass-folder .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glass-folder .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glass-folder .art button{font-size:inherit}.ex-glass-folder .art small{font-size:.85em}.ex-glass-folder .art{perspective:700px}.ex-glass-folder button.folder{position:relative;width:38%;height:47%;background:linear-gradient(160deg,#51a5df,#0c466d);border-radius:2.5cqw;box-shadow:0 3cqw 5cqw #0006;transform-style:preserve-3d}
.ex-glass-folder .folder:before{content:'';position:absolute;left:0;top:-2cqw;width:36%;height:4cqw;background:#51a5df;border-radius:2cqw 3cqw 0 0}
.ex-glass-folder .sheet,.ex-glass-folder .cover{position:absolute;bottom:0;border-radius:2cqw;transition:transform .55s cubic-bezier(.2,.7,.3,1)}
.ex-glass-folder .sheet{width:80%;height:89%;background:#263643;transform:rotate(5deg);color:#8196a8;padding:1cqw}
.ex-glass-folder .sheet:nth-child(2){background:#334658;transform:rotate(-5deg)}
.ex-glass-folder .cover{inset:13% 0 0;background:linear-gradient(#71ceff55,#0970ad88);backdrop-filter:blur(2cqw);box-shadow:inset 0 0 2cqw #8bd4ff99;transform-origin:bottom}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .cover{transform:rotateX(-40deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:first-child{transform:translate(4cqw,-9cqw) rotate(16deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:nth-child(2){transform:translate(-5cqw,-6cqw) rotate(-15deg)}`}</style>
      <div className="art">
        <button
          aria-label="Open folder"
          aria-pressed={open}
          className="folder"
          onClick={() => O(!open)}
        >
          <span className="sheet">Brief</span>
          <span className="sheet">Design</span>
          <span className="cover" />
        </button>
      </div>
    </div>
  )
}
