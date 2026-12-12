'use client'
import React, { useState } from 'react'
const marks = {
  shopify:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function IntegrationSettings({ onAction }) {
  const [active, A] = useState(true),
    [key, K] = useState(''),
    [site, S] = useState('lumen-studio.com'),
    [tz, T] = useState('Berlin')
  return (
    <div
      className="ex-integration-settings"
      style={{ width: '100%', maxWidth: 490 }}
    >
      <style>{`.ex-integration-settings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-integration-settings label>input,.ex-integration-settings select{width:100%;margin-top:8px}.ex-integration-settings fieldset input{flex:1}.ex-integration-settings fieldset:disabled{opacity:.5}`}</style>
      <div className="box">
        <Row>
          {logo('shopify')}
          <b>Shopify store</b>
          <small>{active ? 'Connected' : 'Off'}</small>
          <input
            className="push"
            aria-label="Enable integration"
            type="checkbox"
            role="switch"
            checked={active}
            onChange={() => {
              A(!active)
              onAction?.(!active)
            }}
          />
        </Row>
        <hr />
        <fieldset disabled={!active} style={{ border: 0, padding: 0 }}>
          <label>
            API key
            <Row>
              <input
                placeholder="Enter a key"
                type="password"
                value={key}
                onChange={(e) => K(e.target.value)}
              />
              <button onClick={() => K(crypto.randomUUID())}>
                Generate sample key
              </button>
            </Row>
          </label>
          <hr />
          <label>
            Site address
            <input value={site} onChange={(e) => S(e.target.value)} />
          </label>
          <small>
            {/^[a-z0-9.-]+[.][a-z]+$/i.test(site)
              ? '✓ Valid domain'
              : 'Enter a domain name without https://'}
          </small>
          <hr />
          <label>
            Time zone
            <select value={tz} onChange={(e) => T(e.target.value)}>
              {['Berlin', 'London', 'Tokyo', 'Hanoi', 'Toronto'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>
    </div>
  )
}
