System.register([],(function(e,t){"use strict";return{execute:(function(){e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'openai-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20260%22%3E%3Cpath%20d%3D%22M239.184%20106.203a64.72%2064.72%200%200%200-5.576-53.103C219.452%2028.459%20191%2015.784%20163.213%2021.74A65.586%2065.586%200%200%200%2052.096%2045.22a64.72%2064.72%200%200%200-43.23%2031.36c-14.31%2024.602-11.061%2055.634%208.033%2076.74a64.67%2064.67%200%200%200%205.525%2053.102c14.174%2024.65%2042.644%2037.324%2070.446%2031.36a64.72%2064.72%200%200%200%2048.754%2021.744c28.481.025%2053.714-18.361%2062.414-45.481a64.77%2064.77%200%200%200%2043.229-31.36c14.137-24.558%2010.875-55.423-8.083-76.483m-97.56%20136.338a48.4%2048.4%200%200%201-31.105-11.255l1.535-.87l51.67-29.825a8.6%208.6%200%200%200%204.247-7.367v-72.85l21.845%2012.636c.218.111.37.32.409.563v60.367c-.056%2026.818-21.783%2048.545-48.601%2048.601M37.158%20197.93a48.35%2048.35%200%200%201-5.781-32.589l1.534.921l51.722%2029.826a8.34%208.34%200%200%200%208.441%200l63.181-36.425v25.221a.87.87%200%200%201-.358.665l-52.335%2030.184c-23.257%2013.398-52.97%205.431-66.404-17.803M23.549%2085.38a48.5%2048.5%200%200%201%2025.58-21.333v61.39a8.29%208.29%200%200%200%204.195%207.316l62.874%2036.272l-21.845%2012.636a.82.82%200%200%201-.767%200L41.353%20151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466%2041.695l-63.08-36.63L161.73%2077.86a.82.82%200%200%201%20.768%200l52.233%2030.184a48.6%2048.6%200%200%201-7.316%2087.635v-61.391a8.54%208.54%200%200%200-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39%208.39%200%200%200-8.492%200L99.98%2099.808V74.587a.72.72%200%200%201%20.307-.665l52.233-30.133a48.652%2048.652%200%200%201%2072.236%2050.391zM88.061%20139.097l-21.845-12.585a.87.87%200%200%201-.41-.614V65.685a48.652%2048.652%200%200%201%2079.757-37.346l-1.535.87l-51.67%2029.825a8.6%208.6%200%200%200-4.246%207.367zm11.868-25.58L128.067%2097.3l28.188%2016.218v32.434l-28.086%2016.218l-28.188-16.218z%22%2F%3E%3C%2Fsvg%3E',
  'clickup-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20311%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGEobEabCc%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%237612fa%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2340ddff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMrRN4bVF%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fa12e3%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22gold%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGEobEabCc)%22%20d%3D%22m0%20238.388l47.24-36.553c25.098%2033.087%2051.764%2048.337%2081.444%2048.337c29.523%200%2055.435-15.07%2079.401-47.896L256%20237.947c-34.582%2047.336-77.556%2072.346-127.316%2072.346c-49.6%200-92.991-24.85-128.684-71.905%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGMrRN4bVF)%22%20d%3D%22M128.534%2079.52L44.45%20152.707L5.583%20107.176L128.712%200l122.157%20107.255l-39.046%2045.372z%22%2F%3E%3C%2Fsvg%3E',
  hubspot:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',
  'google-calendar':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20275%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGAUTqNcwQ%22%20x1%3D%2283%22%20x2%3D%2283%22%20y1%3D%2276%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%234fa0ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMJemac7b%22%20x1%3D%2289.06%22%20x2%3D%2289.06%22%20y1%3D%2221.75%22%20y2%3D%2296.39%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%23a9a8ff%22%2F%3E%3Cstop%20offset%3D%22.8%22%20stop-color%3D%22%233c90ff%22%2F%3E%3C%2FlinearGradient%3E%3Cfilter%20id%3D%22SVGGQyK4bRj%22%20width%3D%22152%22%20height%3D%22112%22%20x%3D%2220%22%20y%3D%22-4%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_37330_7673%22%20stdDeviation%3D%226%22%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Cmask%20id%3D%22SVGcTVVObIw%22%20width%3D%22154%22%20height%3D%22152%22%20x%3D%2219%22%20y%3D%2220%22%20maskUnits%3D%22userSpaceOnUse%22%20style%3D%22mask-type%3Aalpha%22%3E%3Cpath%20fill%3D%22%233c90ff%22%20d%3D%22M19.867%2049.392C17.818%2033.82%2029.94%2020%2045.645%2020h100.71c15.706%200%2027.827%2013.82%2025.778%2029.392L166%2096l6.133%2046.608C174.182%20158.18%20162.061%20172%20146.355%20172H45.645c-15.706%200-27.827-13.82-25.778-29.392L26%2096z%22%2F%3E%3C%2Fmask%3E%3Cmask%20id%3D%22SVGBwV4Xb4k%22%20width%3D%22154%22%20height%3D%22152%22%20x%3D%2219%22%20y%3D%2220%22%20maskUnits%3D%22userSpaceOnUse%22%20style%3D%22mask-type%3Aalpha%22%3E%3Cpath%20fill%3D%22%233186ff%22%20d%3D%22M19.867%2049.392C17.818%2033.82%2029.94%2020%2045.645%2020h100.71c15.706%200%2027.827%2013.82%2025.778%2029.392L166%2096l6.133%2046.608C174.182%20158.18%20162.061%20172%20146.355%20172H45.645c-15.706%200-27.827-13.82-25.778-29.392L26%2096z%22%2F%3E%3C%2Fmask%3E%3Cpath%20fill%3D%22%23bbe2ff%22%20d%3D%22M20.824%2048.078c0-26.641%2021.596-48.239%2048.238-48.239h117.917c26.641%200%2048.238%2021.598%2048.238%2048.239v50.918c0%2026.641-21.597%2048.239-48.238%2048.239H69.062c-26.642%200-48.238-21.598-48.238-48.239z%22%2F%3E%3Cpath%20fill%3D%22%233c90ff%22%20d%3D%22M.502%2069.169c-3.432-26.082%2016.871-49.23%2043.177-49.23h168.683c26.306%200%2046.609%2023.148%2043.178%2049.23l-10.273%2078.066l10.273%2078.066c3.431%2026.082-16.872%2049.23-43.178%2049.23H43.679c-26.307%200-46.609-23.148-43.177-49.23l10.272-78.066z%22%2F%3E%3Cg%20mask%3D%22url(%23SVGcTVVObIw)%22%20transform%3D%22translate(-32.775%20-13.56)scale(1.67495)%22%3E%3Cpath%20fill%3D%22url(%23SVGAUTqNcwQ)%22%20d%3D%22M0%200h166v76H0z%22%20transform%3D%22matrix(1%200%200%20-1%2013%20172)%22%2F%3E%3C%2Fg%3E%3Cg%20mask%3D%22url(%23SVGBwV4Xb4k)%22%20transform%3D%22translate(-32.775%20-13.56)scale(1.67495)%22%3E%3Cpath%20fill%3D%22url(%23SVGMJemac7b)%22%20d%3D%22M32%2027.2C32%2016.596%2040.596%208%2051.2%208h89.6c10.604%200%2019.2%208.596%2019.2%2019.2V96H32z%22%20filter%3D%22url(%23SVGGQyK4bRj)%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M93.438%20209.77q-10.521%200-18.051-3.421q-7.528-3.422-12.746-9.153q-5.133-5.82-7.273-11.379q-2.137-5.558-1.711-6.758a3.47%203.47%200%200%201%201.711-1.882l9.497-3.765q1.196-.598%202.395-.17q1.196.34%202.822%203.935q1.714%203.592%204.79%207.613a24%2024%200%200%200%207.529%206.245q4.368%202.226%2010.779%202.225q10.351%200%2016.426-5.99q6.16-5.986%206.16-15.226q0-10.01-6.503-15.4q-6.5-5.476-17.195-5.476h-8.981a3.17%203.17%200%200%201-2.225-.853q-.853-.94-.855-2.139v-9.153q0-1.284.854-2.14a3.06%203.06%200%200%201%202.226-.94h7.783q9.583%200%2015.4-5.22q5.817-5.218%205.816-13.517q.002-8.21-5.218-13.258t-14.371-5.049q-5.135.001-8.898%201.712a19.3%2019.3%200%200%200-6.502%204.791a38.3%2038.3%200%200%200-4.705%206.33q-1.964%203.252-3.165%203.593q-1.195.256-2.31-.426l-8.983-4.364q-1.11-.599-1.454-1.882q-.342-1.284%202.055-5.989q2.48-4.788%207.526-9.752a35.2%2035.2%200%200%201%2011.807-7.7q6.758-2.74%2015.741-2.738q16.681.001%2026.434%208.81q9.752%208.73%209.753%2023.099q0%209.926-4.79%2017.196q-4.706%207.27-13.347%2010.268v.341q10.438%203.08%2016.425%2011.291c4.05%205.421%206.075%2011.891%206.074%2019.419q0%2016.17-11.293%2026.522q-11.29%2010.35-29.429%2010.35zm85.841-1.967q-1.452%200-2.567-1.112a3.78%203.78%200%200%201-1.026-2.652v-95.131l-19.249%2013.859q-1.026.77-2.396.514a3.3%203.3%200%200%201-2.052-1.283l-5.561-7.871a3.32%203.32%200%200%201-.6-2.397q.258-1.365%201.369-2.136l34.133-24.382q.43-.343.942-.514q.515-.256%201.197-.256h7.188q1.455.001%202.31%201.027q.941.94.941%202.396v116.174q0%201.542-1.112%202.652a3.35%203.35%200%200%201-2.568%201.112z%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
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
export default function CommandMenu({ onAction }) {
  const [query, Q] = useState(''),
    [at, A] = useState(0),
    [action, S] = useState('')
  const commands = [
    ['Write an email', 'Gmail', logo('google-gmail-2020')],
    ['Ask assistant', 'Draft a summary', logo('openai-icon')],
    ['Create a task', 'ClickUp', logo('clickup-icon')],
    ['Add contact', 'HubSpot', logo('hubspot')],
    ['Schedule a meeting', 'Calendar', logo('google-calendar')],
    ['Post an update', 'Slack', logo('slack-icon')],
    ['Save as page', 'Notion', logo('notion-icon')],
  ].filter((t) => t.join(' ').toLowerCase().includes(query.toLowerCase()))
  const run = (i) => {
    if (commands[i]) {
      S(commands[i][0])
      onAction?.(commands[i][0])
    }
  }
  return (
    <div className="ex-command-menu" style={{ width: '100%', maxWidth: 490 }}>
      <style>{\`.ex-command-menu{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-command-menu *{box-sizing:border-box;min-width:0}
.ex-command-menu :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-command-menu :is(button,select,summary){cursor:pointer}
.ex-command-menu button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-command-menu button:hover,.ex-command-menu button[aria-pressed=true]{background:#8883}
.ex-command-menu button:disabled{opacity:.4;cursor:default}
.ex-command-menu .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-command-menu .primary:hover{opacity:.84}
.ex-command-menu .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-command-menu .r+.r{margin-top:9px}
.ex-command-menu .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-command-menu .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-command-menu .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-command-menu .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-command-menu .tabs button[aria-pressed=true],.ex-command-menu .tabs button:hover{color:inherit;background:#8883}
.ex-command-menu small,.ex-command-menu .quiet{color:var(--dim);font-weight:430}
.ex-command-menu small{font-size:11.5px}
.ex-command-menu .push{margin-left:auto}
.ex-command-menu .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-command-menu hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-command-menu progress{accent-color:var(--blue)}
.ex-command-menu :is(h2,h3,p){margin:0}
.ex-command-menu button svg{flex:none}
.ex-command-menu option{background:var(--plate)}
@container(max-width:620px){.ex-command-menu .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-command-menu .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-command-menu *{animation:none!important;transition:none!important}}
.ex-command-menu button{width:100%;background:none;justify-content:flex-start;border:0;margin-top:4px}\`}</style>
      <div
        className="box"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.target.tagName === 'INPUT') run(at)
          if (e.ctrlKey || e.metaKey) run(+e.key - 1)
          if (e.key === 'ArrowDown') A(Math.min(at + 1, commands.length - 1))
          if (e.key === 'ArrowUp') A(Math.max(0, at - 1))
        }}
      >
        <input
          aria-label="Command"
          style={{ width: '100%' }}
          placeholder="Type a command or search…"
          value={query}
          onChange={(e) => {
            Q(e.target.value)
            A(0)
          }}
        />
        <hr />
        <small>SUGGESTIONS</small>
        {commands.map(([t, app, icon], i) => (
          <button
            key={t}
            aria-pressed={i === at}
            onMouseEnter={() => A(i)}
            onClick={() => run(i)}
          >
            {icon}
            {t}
            <small>{app}</small>
            <small className="push">⌘ {i + 1}</small>
          </button>
        ))}
        <hr />
        <small>
          {action
            ? 'Selected · ' + action
            : commands.length
              ? '↑ ↓ to navigate　↵ to run'
              : 'No results'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
export default function CommentsPanel({ onAction }) {
  const [tab, T] = useState(0),
    [text, S] = useState(''),
    [rows, R] = useState([
      '/edit Rename “customers” to “members” on the pricing page.',
      'Should we mention the launch discount in the hero?',
    ])
  function resolve(t, i) {
    R(rows.filter((_, j) => j !== i))
    onAction?.(t)
  }
  return (
    <div className="ex-comments-panel" style={{ width: '100%', maxWidth: 400 }}>
      <style>{\`.ex-comments-panel{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-comments-panel *{box-sizing:border-box;min-width:0}
.ex-comments-panel :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-comments-panel :is(button,select,summary){cursor:pointer}
.ex-comments-panel button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-comments-panel button:hover,.ex-comments-panel button[aria-pressed=true]{background:#8883}
.ex-comments-panel button:disabled{opacity:.4;cursor:default}
.ex-comments-panel .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-comments-panel .primary:hover{opacity:.84}
.ex-comments-panel .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-comments-panel .r+.r{margin-top:9px}
.ex-comments-panel .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-comments-panel .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-comments-panel .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-comments-panel .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-comments-panel .tabs button[aria-pressed=true],.ex-comments-panel .tabs button:hover{color:inherit;background:#8883}
.ex-comments-panel small,.ex-comments-panel .quiet{color:var(--dim);font-weight:430}
.ex-comments-panel small{font-size:11.5px}
.ex-comments-panel .push{margin-left:auto}
.ex-comments-panel .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-comments-panel hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-comments-panel progress{accent-color:var(--blue)}
.ex-comments-panel :is(h2,h3,p){margin:0}
.ex-comments-panel button svg{flex:none}
.ex-comments-panel option{background:var(--plate)}
@container(max-width:620px){.ex-comments-panel .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-comments-panel .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-comments-panel *{animation:none!important;transition:none!important}}
.ex-comments-panel .tabs{margin-top:10px}\`}</style>
      <div className="box">
        <Row>
          <b>Comments</b>
          <small className="push">{rows.length} open</small>
        </Row>
        <Tabs names="All|Questions|Edits" value={tab} set={T} />
        {rows.map((t, i) =>
          !tab || (tab === 2 ? t.startsWith('/edit') : t.endsWith('?')) ? (
            <div key={i}>
              <hr />
              <Row>
                <b>
                  {t.startsWith('/edit') ? 'Mara Lindqvist' : 'Jonas Weber'}
                </b>
                <small className="push">{i + 2} min ago</small>
              </Row>
              <p style={{ margin: '8px 0' }}>{t}</p>
              <button onClick={() => resolve(t, i)}>
                {t.startsWith('/edit') ? '▷ Run edit' : '✓ Resolve'}
              </button>
            </div>
          ) : null,
        )}
        <hr />
        <form
          className="r"
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) {
              R([...rows, text])
              S('')
              T(0)
            }
          }}
        >
          <input
            aria-label="Add comment"
            placeholder="Add a comment or /edit…"
            style={{ flex: 1 }}
            value={text}
            onChange={(e) => S(e.target.value)}
          />
          <button disabled={!text.trim()}>↑</button>
        </form>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Check } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['Retry failed webhooks in', 'queue.ts', 'Fix', '11m'],
  ['Bump version in', 'package.json', 'Release', '26m'],
  ['Merge', 'invoice-pdf', '', '38m'],
  ['Render line items as a PDF table', '', '', '41m'],
  ['Embed fonts in invoice exports', '', '', '43m'],
  ['Add the PDF route in', 'routes.ts', '', '46m'],
  ['Fix rounding in', 'proration.ts', 'Fix', '44m'],
  ['Merge', 'tax-rates', '', '48m'],
  ['Update rate lookup', 'taxes.ts', '', '51m'],
  ['Test tax rates', 'taxes.test.ts', '', '56m'],
]

export default function CommitTrail() {
  const [selected, select] = useState(-1)
  const [open, toggle] = useState([2])
  const [branch, setBranch] = useState('main')
  return (
    <div className="local-commit-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <select
            aria-label="Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            {['main', 'invoice-pdf', 'tax-rates'].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <span className="fade end">
            {branch === 'main' ? 10 : branch === 'invoice-pdf' ? 3 : 2} commits
          </span>
        </div>
        <div className="rail">
          {rows.map(([title, file, type, time], i) => {
            const parent = i >= 3 && i <= 5 ? 2 : i >= 8 ? 7 : -1
            if (
              branch === 'main'
                ? parent >= 0 && !open.includes(parent)
                : parent < 0 || branch !== rows[parent][1]
            )
              return null
            return (
              <button
                type="button"
                key={i}
                className={'item line ' + (parent >= 0 ? 'sub' : '')}
                onClick={() =>
                  title === 'Merge'
                    ? toggle(
                        open.includes(i)
                          ? open.filter((x) => x !== i)
                          : [...open, i],
                      )
                    : select(i)
                }
              >
                <span className="point">
                  {parent >= 0 ? '•' : <Check size=".9em" />}
                </span>
                <span className="fill">
                  {title} {file && <code>{file}</code>}{' '}
                  {title === 'Merge' && (
                    <>
                      into <code>main</code>
                    </>
                  )}
                </span>
                {type && (
                  <Badge color={type === 'Fix' ? '#ffae58' : '#ff83c4'}>
                    {type}
                  </Badge>
                )}
                <small>{time}</small>
              </button>
            )
          })}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} {rows[selected][1]} ·{' '}
            {selected % 2 ? 'Maya' : 'Code agent'} · {rows[selected][3]} ago
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-commit-trail { width:100%; max-width:580px; margin:auto; container-type:inline-size; font:500 17px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(17px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.2em;width:calc(100% - 1.2em);border-left:1px solid var(--blue);font-size:.9em;color:var(--gray)} .sub .point{margin-left:-.85em;background:none} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function CompactBreakdown({ onAction }) {
  const [range, R] = useState(0),
    [focus, F] = useState(null)
  const labels = ['Direct', 'Organic search', 'Referrals', 'Social', 'Email']
  const amounts = [4820, 3910, 2240, 1680, 940].map((n) =>
    Math.round(n * [1, 4, 13][range]),
  )
  const total = amounts.reduce((a, b) => a + b)
  const colors = ['#4cbcff', '#2666bb', '#224279', '#3a4764', '#79808a']
  return (
    <div
      className="ex-compact-breakdown"
      style={{ width: '100%', maxWidth: 368 }}
    >
      <style>{\`.ex-compact-breakdown{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-compact-breakdown *{box-sizing:border-box;min-width:0}
.ex-compact-breakdown :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-compact-breakdown :is(button,select,summary){cursor:pointer}
.ex-compact-breakdown button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-compact-breakdown button:hover,.ex-compact-breakdown button[aria-pressed=true]{background:#8883}
.ex-compact-breakdown button:disabled{opacity:.4;cursor:default}
.ex-compact-breakdown .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-compact-breakdown .primary:hover{opacity:.84}
.ex-compact-breakdown .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-compact-breakdown .r+.r{margin-top:9px}
.ex-compact-breakdown .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-compact-breakdown .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-compact-breakdown .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-compact-breakdown .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-compact-breakdown .tabs button[aria-pressed=true],.ex-compact-breakdown .tabs button:hover{color:inherit;background:#8883}
.ex-compact-breakdown small,.ex-compact-breakdown .quiet{color:var(--dim);font-weight:430}
.ex-compact-breakdown small{font-size:11.5px}
.ex-compact-breakdown .push{margin-left:auto}
.ex-compact-breakdown .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-compact-breakdown hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-compact-breakdown progress{accent-color:var(--blue)}
.ex-compact-breakdown :is(h2,h3,p){margin:0}
.ex-compact-breakdown button svg{flex:none}
.ex-compact-breakdown option{background:var(--plate)}
@container(max-width:620px){.ex-compact-breakdown .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-compact-breakdown .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-compact-breakdown *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Revenue by channel</b>
          <div className="push">
            <Tabs names="7d|30d|90d" value={range} set={R} />
          </div>
        </Row>
        <br />
        <Row>
          <strong className="big">\${total.toLocaleString()}</strong>
          <Tag color="#4fbe97">↑ 12.4%</Tag>
        </Row>
        <div
          style={{
            display: 'flex',
            margin: '14px 0',
            borderRadius: 5,
            overflow: 'hidden',
            background: '#8882',
          }}
        >
          {amounts.map((v, i) => (
            <span
              key={i}
              style={{
                background: colors[i],
                height: focus === i ? 9 : 6,
                width: (v / total) * 100 + '%',
              }}
            />
          ))}
        </div>
        {labels.map((t, i) => (
          <button
            key={t}
            className="r"
            style={{
              width: '100%',
              background: focus === i ? '#8882' : 'transparent',
              border: 0,
            }}
            onClick={() => F(i)}
            onPointerEnter={() => F(i)}
          >
            <span style={{ color: colors[i] }}>■</span>
            {t}
            <b className="push">\${amounts[i].toLocaleString()}</b>
            <small>{Math.round((amounts[i] * 100) / total)}%</small>
          </button>
        ))}
        <hr />
        <small>
          {focus === null ? 'Largest' : 'Selected'} · {labels[focus ?? 0]}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
    </div>
  )
}
export default function ConflictRadar({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [kept, K] = useState({}),
    files = [
      'src/checkout/payment.ts',
      'src/checkout/receipt.tsx',
      'tests/checkout.spec.ts',
      'src/lib/stripe.ts',
      'src/lib/retry.ts',
      'package.json',
    ],
    branches = ['Checkout', 'Stripe v2', 'Retries']
  const file = at < 0 ? 0 : at
  return (
    <div className="ex-conflict-radar" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-conflict-radar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-conflict-radar *{box-sizing:border-box;min-width:0}
.ex-conflict-radar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-conflict-radar :is(button,select,summary){cursor:pointer}
.ex-conflict-radar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-conflict-radar button:hover,.ex-conflict-radar button[aria-pressed=true]{background:#8883}
.ex-conflict-radar button:disabled{opacity:.4;cursor:default}
.ex-conflict-radar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-conflict-radar .primary:hover{opacity:.84}
.ex-conflict-radar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-conflict-radar .r+.r{margin-top:9px}
.ex-conflict-radar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-conflict-radar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-conflict-radar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-conflict-radar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-conflict-radar .tabs button[aria-pressed=true],.ex-conflict-radar .tabs button:hover{color:inherit;background:#8883}
.ex-conflict-radar small,.ex-conflict-radar .quiet{color:var(--dim);font-weight:430}
.ex-conflict-radar small{font-size:11.5px}
.ex-conflict-radar .push{margin-left:auto}
.ex-conflict-radar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-conflict-radar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-conflict-radar progress{accent-color:var(--blue)}
.ex-conflict-radar :is(h2,h3,p){margin:0}
.ex-conflict-radar button svg{flex:none}
.ex-conflict-radar option{background:var(--plate)}
@container(max-width:620px){.ex-conflict-radar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-conflict-radar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-conflict-radar *{animation:none!important;transition:none!important}}
.ex-conflict-radar .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-conflict-radar .line+.line{border-top:1px solid var(--line)}.ex-conflict-radar button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-conflict-radar .strip{overflow:auto}.ex-conflict-radar .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-conflict-radar table{border-collapse:collapse;width:100%;margin-bottom:16px}.ex-conflict-radar :is(th,td){border:1px solid var(--line);padding:8px;font-weight:500}.ex-conflict-radar td button{background:none;border:none;padding:0}.ex-conflict-radar p{margin:9px 0}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Parallel work</b>
          <small className="push">
            {2 - Object.keys(kept).length} conflicts to settle
          </small>
        </Row>
        <hr />
        <div className="strip">
          <table>
            <thead>
              <tr>
                <th>Changed · Conflict · Kept</th>
                {branches.map((b) => (
                  <th key={b}>{b}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map((s, i) => (
                <tr
                  key={s}
                  style={{ background: file === i ? '#c980231c' : '' }}
                >
                  <td>
                    <button onClick={() => pick(i)}>{s}</button>
                  </td>
                  {branches.map((b, j) => (
                    <td key={b}>
                      <Meter
                        v={
                          kept[i] === j
                            ? 100
                            : i === 0 || (i === 2 && j !== 1)
                              ? 70
                              : i % 3 === j
                                ? 55
                                : 0
                        }
                        color={
                          kept[i] === j
                            ? '#23ad78'
                            : i % 2 || i === 4
                              ? colors[0]
                              : colors[3]
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Pick a way · {files[file]}</p>
        <Grid n={3}>
          {branches.map((b, i) => (
            <button
              key={b}
              disabled={![0, 2].includes(file) || (file === 2 && i === 1)}
              aria-pressed={kept[file] === i}
              onClick={() => K({ ...kept, [file]: i })}
            >
              <div>
                {b}
                <p>
                  <small>
                    {
                      [
                        'Wait for charge before rendering',
                        'Move to PaymentIntents.confirm',
                        'Wrap in three retries',
                      ][i]
                    }
                  </small>
                </p>
              </div>
            </button>
          ))}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['System prompt', '3.2K'],
  ['14 tools', '9.8K'],
  ['The cart total is off by a cent – can you fix it?', '400'],
  ['Looking at how the cart adds up', '800'],
  ['search_code · cart total', '6.2K'],
  ['src/cart/cart.ts', '18.4K'],
  ['read_file · pricing.ts', '14.1K'],
]

export default function ContextCompaction() {
  const [compact, set] = useState(false)
  return (
    <div className="local-context-compaction">
      <style>{styles}</style>
      <div className="surface">
        <div className="line wrap head">
          <b>Fix the cart total</b>
          <Badge>Claude Sonnet</Badge>
          <span className="end">
            <Badge color="#77aaff">
              {compact ? 'Compacted' : 'Compacting 11'}
            </Badge>
          </span>
          {compact ? '42%' : '80%'}
        </div>
        <div className="strip">
          {[2, 5, 12, 9, 14, 10, 13, 15].map((v, i) => (
            <i
              key={i}
              style={{
                width: v * (compact ? 0.51 : 1) + '%',
                background: colors[i],
              }}
            />
          ))}
        </div>
        <div className="line head">
          {compact ? '83K' : '161K'}
          <small>of 200K</small>
          <small className="end">
            {compact ? '117K' : '39.1K'} left · compacts at 160K
          </small>
        </div>
        {rows.slice(0, compact ? 2 : 7).map(([s, t], i) => (
          <div className="item line fade" key={s}>
            <Dot i={i} />
            {s}
            <small className="end">{t}</small>
          </div>
        ))}
        {compact && (
          <div className="panel">
            Summary · 11 entries combined. Investigating the 1¢ rounding
            difference in cart.ts and pricing.ts.
          </div>
        )}
        <div className="line foot">
          <button
            type="button"
            className="chip end"
            onClick={() => set(!compact)}
          >
            {compact ? 'Restore preview' : 'Compact now'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-context-compaction {
  width: 100%;
  max-width: 494px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(15px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .strip {
    display: flex;
    gap: 1px;
    background: #303034;
    height: 0.6em;
    margin: 0.55em 0;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, {useState} from 'react'
import {Boxes,Minimize2,Undo2} from 'lucide-react'

const groups = [
  ['Conversation', 62400, 26200, '#62c5ff', 'Messages and tool calls'],
  ['Project files', 48200, 48200, '#55d5bb', 'Checkout, cart and payment sources'],
  ['Search results', 23400, 12600, '#ffa761', 'Retrieved docs and snippets'],
  ['Tools', 16200, 16200, '#ad9cf9','Schemas for 12 connected tools'],
  ['Instructions', 9800, 9800, '#ed879b','System prompt and workspace rules']
]
const capacity = 200000
const format = n => (n / 1000).toFixed(1) + 'k'

export default function ContextMap(){
 const [compact,setCompact]=useState(false)
 const [focus, select]=useState(0)
 const used=groups.reduce((sum,row)=>sum+row[compact?2:1],0)
 const free=capacity-used
 const items=[...groups,['Available',free,free,'#97a3b8','Room for new messages']]
 const size=i=>items[i][compact?2:1]
 const top=size(0)+size(1)
 const mid=size(2)+size(3)+size(4)
 const info=items[focus]
 return <section className="context-treemap">
 <style>{css}</style>
 <div className="ct-panel">
 <header><Boxes size={18} color="#66caff"/>Context window <span>{Math.round(used/capacity*100)}% used</span></header>
 <div className="ct-total">{format(used)} <small>/ 200k tokens</small></div>
 <div className="ct-grid" style={{gridTemplateColumns:used+'fr '+free+'fr'}}>
 <div className="ct-rows" style={{gridTemplateRows:top+'fr '+mid+'fr'}}>
 {[[0,1],[2,3,4]].map(indices=><div key={indices[0]} style={{gridTemplateColumns:indices.map(i=>size(i)+'fr').join(' ')}}>{indices.map(cell)}</div>)}
 </div>{cell(5)}
 </div>
 <div className="ct-info" aria-live="polite"><b style={{color:info[3]}}>{info[0]} · {format(size(focus))}</b> {info[4]}</div>
 <footer><small>{compact?'47k tokens saved':'Keep files and instructions'}</small><button type="button" onClick={()=>setCompact(!compact)}>{compact?<Undo2 size={15}/>:<Minimize2 size={15}/>}{compact?'Restore':'Compact'}</button></footer>
 </div>
 </section>
 function cell(i){
 const [label,,,color]=items[i]
 return <button type="button" key={i} onClick={()=>select(i)} aria-pressed={focus===i} style={{'--tint':color}} title={label+' · '+format(size(i))}><b>{label}</b>{format(size(i))}</button>
 }
}
const css=\`
.context-treemap{width:min(100%,620px);container-type:inline-size;font:500 13px/1.45 system-ui,sans-serif;text-align:left;letter-spacing:-.015em;color:#f0f4fb;color-scheme:dark}
.context-treemap *{box-sizing:border-box;min-width:0}
.context-treemap .ct-panel{padding:clamp(12px,4cqw,22px);background:#171b22;border:1px solid #303740;border-radius:18px}
.context-treemap :is(header,footer,footer button){display:flex;align-items:center;gap:8px;font-weight:600}
.context-treemap header span{margin-left:auto;color:#94dcfc;font-size:12px}
.context-treemap .ct-total{font-size:30px;font-weight:650;letter-spacing:-.045em;margin:12px 0}
.context-treemap small{color:#abb6c6;font:500 12px system-ui;letter-spacing:0}
.context-treemap :is(.ct-grid,.ct-grid div){display:grid;gap:4px;transition:grid-template-columns .45s,grid-template-rows .45s}
.context-treemap .ct-grid{height:clamp(175px,40cqw,232px)}
.context-treemap button{font:inherit;color:inherit;cursor:pointer;border:0;border-radius:8px;padding:8px 12px;background:#343d49}
.context-treemap .ct-grid button{text-align:left;display:flex;flex-direction:column;align-items:start;background:color-mix(in srgb,var(--tint) 21%,#111822);color:var(--tint);font-size:clamp(11px,2.2cqw,13px);padding:clamp(5px,1.6cqw,10px);overflow:hidden;container-type:inline-size}
.context-treemap .ct-grid b{color:#f0f4fb;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;margin-bottom:3px}
.context-treemap .ct-grid>button{background:repeating-linear-gradient(-45deg,#94a3b80d 0 2px,transparent 2px 8px);border:1px solid #384150}
.context-treemap button:is(:hover,[aria-pressed=true]){box-shadow:inset 0 0 0 1.5px var(--tint,#8597af);filter:brightness(1.15)}
.context-treemap .ct-info{color:#adbaca;margin:14px 0;font-size:12px}
.context-treemap .ct-info b{margin-right:6px}
.context-treemap footer{justify-content:space-between;border-top:1px solid #303740;padding-top:14px}
@container(max-width:445px){.context-treemap .ct-grid{grid-template-columns:100%!important;grid-template-rows:1fr 42px;height:239px}.context-treemap .ct-grid>button{flex-direction:row;align-items:center;justify-content:space-between;padding:10px}.context-treemap .ct-info b{display:block}}
@media(prefers-reduced-motion:reduce){.context-treemap *{transition:none!important}}
\``},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['System prompt', '4.2'],
  ['Tools', '12.8'],
  ['Files', '36.7'],
  ['Conversation', '30.4'],
  ['Memory', '3.9'],
]

export default function ContextWindow() {
  const [selected, select] = useState(-1)
  const [fresh, set] = useState(false)
  return (
    <div className="local-context-window">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Context window</b>
          <small className="end chip">✳ claude-sonnet-5-5</small>
        </div>
        <div className="line">
          <b style={{ fontSize: '1.8em' }}>{fresh ? '17.0K' : '88.0K'}</b>
          <small>of 200K tokens</small>
          <span className="chip end">{fresh ? 9 : 44}%</span>
        </div>
        <div className="grid">
          {Array.from({ length: 216 }, (_, i) => (
            <i
              key={i}
              style={{
                background:
                  i < (fresh ? 18 : 95)
                    ? colors[
                        i < 5 ? 0 : i < 18 ? 7 : i < 58 ? 1 : i < 91 ? 2 : 5
                      ]
                    : '#303033',
              }}
            />
          ))}
        </div>
        {rows.map(([s, v], i) => (
          <button
            type="button"
            key={s}
            className="line item"
            onClick={() => select(selected === i ? -1 : i)}
          >
            <Dot i={[0, 7, 1, 2, 5][i]} />
            {s}
            {i === 2 ? ' ⌄' : ''}
            <span className="end">{fresh && i > 1 ? 0 : v}K</span>
          </button>
        ))}
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {fresh && selected > 1
              ? 'Empty'
              : [
                  'System instructions',
                  '14 tool definitions',
                  'cart.ts · pricing.ts · receipt.tsx',
                  '11 recent messages',
                  'Saved preferences',
                ][selected]}
          </Detail>
        )}
        <div className="line foot">
          <small style={{ color: 'var(--green)' }}>Saved 78.2K tokens</small>
          <button
            type="button"
            className="chip end"
            onClick={() => set(!fresh)}
          >
            {fresh ? 'Restore' : 'New chat →'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-context-window {
  width: 100%;
  max-width: 362px;
  margin: auto;
  container-type: inline-size;
  font:
    500 13px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(13px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(36, 1fr);
    gap: 2px;
    margin: 1em 0;
  }
  .grid i {
    aspect-ratio: 1;
    background: #333;
    border-radius: 2px;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
