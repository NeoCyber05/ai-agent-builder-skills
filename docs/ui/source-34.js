System.register([],(function(e,i){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
  'linear-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
  'github-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E',
  stripe:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E',
  hubspot:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',
  shopify:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',
  airtable:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20215%22%3E%3Cpath%20fill%3D%22%23ffbf00%22%20d%3D%22M114.259%202.701L18.86%2042.176c-5.305%202.195-5.25%209.73.089%2011.847l95.797%2037.989a35.54%2035.54%200%200%200%2026.208%200l95.799-37.99c5.337-2.115%205.393-9.65.086-11.846L141.442%202.7a35.55%2035.55%200%200%200-27.183%200%22%2F%3E%3Cpath%20fill%3D%22%2326b5f8%22%20d%3D%22M136.35%20112.757v94.902c0%204.514%204.55%207.605%208.746%205.942l106.748-41.435a6.39%206.39%200%200%200%204.035-5.941V71.322c0-4.514-4.551-7.604-8.747-5.941l-106.748%2041.434a6.39%206.39%200%200%200-4.035%205.942%22%2F%3E%3Cpath%20fill%3D%22%23ed3049%22%20d%3D%22m111.423%20117.654l-31.68%2015.296l-3.217%201.555L9.65%20166.548C5.411%20168.593%200%20165.504%200%20160.795V71.72c0-1.704.874-3.175%202.046-4.283a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3Cpath%20fill-opacity%3D%22.25%22%20d%3D%22m111.423%20117.654l-31.68%2015.296L2.045%2067.438a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3C%2Fsvg%3E',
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
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
export default function AppDirectory({ onAction }) {
  const apps = [
    [
      'Slack',
      'Communication',
      'Share updates with your channels.',
      logo('slack-icon'),
    ],
    [
      'Notion',
      'Docs',
      'Search team notes and project pages.',
      logo('notion-icon'),
    ],
    [
      'Linear',
      'Product',
      'Create issues and track progress.',
      logo('linear-icon'),
    ],
    ['Figma', 'Design', 'Preview frames and design libraries.', logo('figma')],
    [
      'GitHub',
      'Development',
      'Review pull requests and repositories.',
      logo('github-icon'),
    ],
    [
      'Stripe',
      'Billing',
      'Read invoices and customer details.',
      logo('stripe'),
    ],
    ['HubSpot', 'CRM', 'Update contact records.', logo('hubspot')],
    ['Shopify', 'Automation', 'Sync product information.', logo('shopify')],
    ['Airtable', 'Storage', 'Find records in a base.', logo('airtable')],
  ]
  const [query, Q] = useState(''),
    [connected, C] = useState(['Slack'])
  const toggle = (name) => {
    C(
      connected.includes(name)
        ? connected.filter((x) => x !== name)
        : [...connected, name],
    )
    onAction?.(name)
  }
  const list = apps.filter((row) =>
    row.slice(0, 3).join(' ').toLowerCase().includes(query.toLowerCase()),
  )
  const [cat, F] = useState('All apps'),
    [only, O] = useState(false)
  return (
    <div className="ex-app-directory" style={{ width: '100%', maxWidth: 980 }}>
      <style>{\`.ex-app-directory{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-app-directory *{box-sizing:border-box;min-width:0}
.ex-app-directory :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-app-directory :is(button,select,summary){cursor:pointer}
.ex-app-directory button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-app-directory button:hover,.ex-app-directory button[aria-pressed=true]{background:#8883}
.ex-app-directory button:disabled{opacity:.4;cursor:default}
.ex-app-directory .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-app-directory .primary:hover{opacity:.84}
.ex-app-directory .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-app-directory .r+.r{margin-top:9px}
.ex-app-directory .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-app-directory .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-app-directory .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-app-directory .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-app-directory .tabs button[aria-pressed=true],.ex-app-directory .tabs button:hover{color:inherit;background:#8883}
.ex-app-directory small,.ex-app-directory .quiet{color:var(--dim);font-weight:430}
.ex-app-directory small{font-size:11.5px}
.ex-app-directory .push{margin-left:auto}
.ex-app-directory .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-app-directory hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-app-directory progress{accent-color:var(--blue)}
.ex-app-directory :is(h2,h3,p){margin:0}
.ex-app-directory button svg{flex:none}
.ex-app-directory option{background:var(--plate)}
@container(max-width:620px){.ex-app-directory .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-app-directory .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-app-directory *{animation:none!important;transition:none!important}}
.ex-app-directory .directory{display:grid;grid-template-columns:150px 1fr;gap:12px}.ex-app-directory .cat{border:0;display:block;text-align:left;width:100%;margin-bottom:4px}@container(max-width:620px){.ex-app-directory .directory{grid-template-columns:1fr}.ex-app-directory .cat{display:inline-block;width:auto}}\`}</style>
      <Row>
        <h2>Integrations</h2>
        <small className="push">{connected.length} connected</small>
      </Row>
      <small>Connect the tools your team already works in.</small>
      <hr />
      <Row>
        <input
          style={{ flex: 1 }}
          placeholder="Search apps…"
          value={query}
          onChange={(e) => Q(e.target.value)}
        />
        <button aria-pressed={only} onClick={() => O(!only)}>
          Connected only
        </button>
      </Row>
      <br />
      <div className="directory">
        <div>
          {['All apps', ...apps.map((a) => a[1])].map((c) => (
            <button
              className="cat"
              key={c}
              aria-pressed={cat === c}
              onClick={() => F(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <Grid n={3}>
          {list
            .filter(
              ([name, type]) =>
                (!only || connected.includes(name)) &&
                (cat === 'All apps' || type === cat),
            )
            .map(([name, type, desc, icon]) => (
              <div key={name} className="box">
                <Row>
                  {icon}
                  <b>{name}</b>
                </Row>
                <p
                  style={{ margin: '13px 0', minHeight: 42 }}
                  className="quiet"
                >
                  {desc}
                </p>
                <button onClick={() => toggle(name)}>
                  {connected.includes(name) ? '✓ Connected' : 'Connect'}
                </button>
              </div>
            ))}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function ClientContext({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  const [client, C] = useState(0),
    [notes, N] = useState([
      [
        'CFO requested the monthly report in EUR.',
        'Reviewed project milestones.',
        'Added the Q3 forecast.',
      ],
      ['Updated onboarding plan.'],
    ]),
    [text, D] = useState(''),
    [filter, F] = useState(''),
    [tab, T] = useState(0)
  return (
    <div className="ex-client-context" style={{ width: '100%', maxWidth: 930 }}>
      <style>{\`.ex-client-context{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-client-context *{box-sizing:border-box;min-width:0}
.ex-client-context :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-client-context :is(button,select,summary){cursor:pointer}
.ex-client-context button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-client-context button:hover,.ex-client-context button[aria-pressed=true]{background:#8883}
.ex-client-context button:disabled{opacity:.4;cursor:default}
.ex-client-context .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-client-context .primary:hover{opacity:.84}
.ex-client-context .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-client-context .r+.r{margin-top:9px}
.ex-client-context .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-client-context .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-client-context .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-client-context .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-client-context .tabs button[aria-pressed=true],.ex-client-context .tabs button:hover{color:inherit;background:#8883}
.ex-client-context small,.ex-client-context .quiet{color:var(--dim);font-weight:430}
.ex-client-context small{font-size:11.5px}
.ex-client-context .push{margin-left:auto}
.ex-client-context .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-client-context hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-client-context progress{accent-color:var(--blue)}
.ex-client-context :is(h2,h3,p){margin:0}
.ex-client-context button svg{flex:none}
.ex-client-context option{background:var(--plate)}
@container(max-width:620px){.ex-client-context .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-client-context .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-client-context *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <Tag>◆</Tag>
        <h2>{client ? 'Lumen Labs' : 'Northwind Logistics'}</h2>
        <small className="push">Synced 3m ago</small>
        <button
          onClick={() => {
            C(1 - client)
            F('')
            D('')
          }}
        >
          Switch client
        </button>
      </Row>
      <hr />
      <Grid n={4}>
        {['MRR', 'Cash', 'Gross margin', 'Net burn'].map((name, i) => (
          <div className="box" key={name}>
            <small>{name}</small>
            <h2>
              {
                (client
                  ? ['$67k', '$882k', '52%', '$32k']
                  : ['€48.2k', '€612k', '64.1%', '€36k'])[i]
              }
            </h2>
            <Spark values={line(i + client)} h={32} />
          </div>
        ))}
      </Grid>
      <hr />
      <Row>
        <Tabs names="Context|Reports|Financials|Settings" value={tab} set={T} />
        <input
          className="push"
          placeholder="Search"
          value={filter}
          onChange={(e) => F(e.target.value)}
        />
      </Row>
      <br />
      {tab === 0 ? (
        <>
          <div className="box">
            <textarea
              style={{ width: '100%' }}
              placeholder="Add a goal, request or decision…"
              value={text}
              onChange={(e) => D(e.target.value)}
            />
            <button
              disabled={!text.trim()}
              onClick={() => {
                N(notes.map((a, i) => (client === i ? [text, ...a] : a)))
                D('')
                F('')
              }}
            >
              ＋ Add context
            </button>
          </div>
          {notes[client]
            .filter((n) => n.toLowerCase().includes(filter.toLowerCase()))
            .map((t, i) => (
              <div key={i}>
                <hr />
                <small>{i % 2 ? 'Jonas Weber' : 'Lena Hart'} · Today</small>
                <p>{t}</p>
              </div>
            ))}
        </>
      ) : tab === 3 ? (
        <label>
          <input type="checkbox" defaultChecked /> Monthly reports
        </label>
      ) : (
        <Plot series={[line(client + tab, 20)]} />
      )}
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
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
export default function InvoiceCredit({ onAction }) {
  const [view, V] = useState(0),
    [sel, S] = useState([0]),
    [saved, D] = useState(false)
  const products = [
    ['Platform subscription', 4999],
    ['Team seats', 3200],
    ['Data processing', 3160.68],
  ]
  const money = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  const total = products.reduce(
    (n, [, v], i) => (!view || sel.includes(i) ? n + v : n),
    0,
  )
  return (
    <div className="ex-invoice-credit" style={{ width: '100%', maxWidth: 760 }}>
      <style>{\`.ex-invoice-credit{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-invoice-credit *{box-sizing:border-box;min-width:0}
.ex-invoice-credit :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-invoice-credit :is(button,select,summary){cursor:pointer}
.ex-invoice-credit button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-invoice-credit button:hover,.ex-invoice-credit button[aria-pressed=true]{background:#8883}
.ex-invoice-credit button:disabled{opacity:.4;cursor:default}
.ex-invoice-credit .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-invoice-credit .primary:hover{opacity:.84}
.ex-invoice-credit .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-invoice-credit .r+.r{margin-top:9px}
.ex-invoice-credit .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-invoice-credit .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-invoice-credit .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-invoice-credit .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-invoice-credit .tabs button[aria-pressed=true],.ex-invoice-credit .tabs button:hover{color:inherit;background:#8883}
.ex-invoice-credit small,.ex-invoice-credit .quiet{color:var(--dim);font-weight:430}
.ex-invoice-credit small{font-size:11.5px}
.ex-invoice-credit .push{margin-left:auto}
.ex-invoice-credit .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-invoice-credit hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-invoice-credit progress{accent-color:var(--blue)}
.ex-invoice-credit :is(h2,h3,p){margin:0}
.ex-invoice-credit button svg{flex:none}
.ex-invoice-credit option{background:var(--plate)}
@container(max-width:620px){.ex-invoice-credit .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-invoice-credit .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-invoice-credit *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <Tabs names="Invoice|Credit note" value={view} set={V} />
        <button className="push" onClick={() => window.print()}>
          Print
        </button>
        <button
          disabled={!total}
          onClick={() => {
            if (view) {
              D(true)
              onAction?.(sel)
            } else V(1)
          }}
        >
          {view
            ? saved
              ? 'Credit recorded'
              : 'Issue credit'
            : 'Credit invoice'}
        </button>
      </Row>
      <br />
      <div className="box">
        <Row>
          <b className="big">
            {view ? '−' : ''}
            {money(total)}
          </b>
          <b className="push">● Lumen Labs, Inc.</b>
        </Row>
        <small>Due 31 Oct 2026</small>
        <br />
        <br />
        <Grid>
          <div>
            <small>FROM</small>
            <h3>Lumen Labs, Inc.</h3>Bristol
            <br />
            United Kingdom
          </div>
          <div>
            <small>TO</small>
            <h3>Northwind Logistics</h3>Hamburg
            <br />
            Germany
          </div>
        </Grid>
        <hr />
        <small>TERMS</small>
        <p>Invoice no　INV-2041</p>
        <p>Invoice date　1 Oct 2026</p>
        <hr />
        {products.map(([name, n], i) => (
          <label key={name} className="r">
            {!!view && (
              <input
                type="checkbox"
                checked={sel.includes(i)}
                onChange={() => {
                  D(false)
                  S(sel.includes(i) ? sel.filter((j) => j !== i) : [...sel, i])
                }}
              />
            )}
            {name}
            <b className="push">{money(n)}</b>
          </label>
        ))}
        <hr />
        <Row>
          Total<b className="push">{money(total)}</b>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function KpiBoard({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  const [compare, C] = useState(false)
  const labels = ['Total revenue', 'Emails sent', 'Refunds']
  const data = ['$6,061.00', '50,786', '107']
  return (
    <div className="ex-kpi-board" style={{ width: '100%', maxWidth: 940 }}>
      <style>{\`.ex-kpi-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-board *{box-sizing:border-box;min-width:0}
.ex-kpi-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-board :is(button,select,summary){cursor:pointer}
.ex-kpi-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-board button:hover,.ex-kpi-board button[aria-pressed=true]{background:#8883}
.ex-kpi-board button:disabled{opacity:.4;cursor:default}
.ex-kpi-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-board .primary:hover{opacity:.84}
.ex-kpi-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-board .r+.r{margin-top:9px}
.ex-kpi-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-board .tabs button[aria-pressed=true],.ex-kpi-board .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-board small,.ex-kpi-board .quiet{color:var(--dim);font-weight:430}
.ex-kpi-board small{font-size:11.5px}
.ex-kpi-board .push{margin-left:auto}
.ex-kpi-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-board progress{accent-color:var(--blue)}
.ex-kpi-board :is(h2,h3,p){margin:0}
.ex-kpi-board button svg{flex:none}
.ex-kpi-board option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-board *{animation:none!important;transition:none!important}}
.ex-kpi-board .chartbox{display:grid;grid-template-columns:3fr 1fr;gap:10px}@container(max-width:620px){.ex-kpi-board .chartbox{grid-template-columns:1fr}}\`}</style>
      <Row>
        <h3>Dashboard</h3>
        <div className="push">
          <Tabs names="Week|Month|Quarter" value={period} set={P} />
        </div>
        <a
          download="metrics.csv"
          href={
            'data:text/csv,' +
            encodeURIComponent(
              [
                'Metric,Value',
                ...labels.map((l, i) => l + ',' + data[i].replaceAll(',', '')),
              ].join('\\n'),
            )
          }
        >
          Export ↓
        </a>
      </Row>
      <br />
      <Grid n={labels.length}>
        {labels.map((t, i) => (
          <button
            key={t}
            aria-pressed={i === metric}
            style={{ textAlign: 'left', display: 'block' }}
            onClick={() => M(i)}
          >
            <small>{t}</small>
            <div className="big">{data[i]}</div>
            <Tag color={i === 3 ? '#f47759' : '#5ac98b'}>
              {i === 3 ? '↓' : '↑'} {12 - i * 2 + period}%
            </Tag>
            <Spark values={line(i, 23)} />
          </button>
        ))}
      </Grid>
      <br />
      <div className="chartbox">
        <div className="box">
          <Row>
            <b>{labels[metric]}</b>
            <div className="push">
              <Tabs names="Line|Area|Bars" value={kind} set={K} />
            </div>
            <label>
              <input
                type="checkbox"
                checked={compare}
                onChange={() => C(!compare)}
              />
              Compare
            </label>
          </Row>
          <br />
          <Plot
            series={compare ? [line(metric), line(metric + 4)] : [line(metric)]}
            bars={kind === 2}
            fill={kind === 1}
            height={250}
            labels={['Start', period ? 'This period' : 'This week', 'Today']}
          />
        </div>
        <div className="box">
          <b>Pro license</b>
          <hr />
          <small>Licenses sold</small>
          <div className="big">883</div>
          <Spark h={135} values={line(4, 19)} />
          <small>Last period · 785</small>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function LiveSession({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  const [who, W] = useState(0),
    [messages, M] = useState([
      [2, 'I drafted the copy for the three plans.'],
      [2, 'Do any caps scale on the paid tiers?'],
      [1, 'Team includes 10 seats, Pro covers one.'],
      [2, 'I will include the seat count.'],
    ]),
    [text, D] = useState('')
  return (
    <div className="ex-live-session" style={{ width: '100%', maxWidth: 945 }}>
      <style>{\`.ex-live-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-live-session *{box-sizing:border-box;min-width:0}
.ex-live-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-live-session :is(button,select,summary){cursor:pointer}
.ex-live-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-live-session button:hover,.ex-live-session button[aria-pressed=true]{background:#8883}
.ex-live-session button:disabled{opacity:.4;cursor:default}
.ex-live-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-live-session .primary:hover{opacity:.84}
.ex-live-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-live-session .r+.r{margin-top:9px}
.ex-live-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-live-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-live-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-live-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-live-session .tabs button[aria-pressed=true],.ex-live-session .tabs button:hover{color:inherit;background:#8883}
.ex-live-session small,.ex-live-session .quiet{color:var(--dim);font-weight:430}
.ex-live-session small{font-size:11.5px}
.ex-live-session .push{margin-left:auto}
.ex-live-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-live-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-live-session progress{accent-color:var(--blue)}
.ex-live-session :is(h2,h3,p){margin:0}
.ex-live-session button svg{flex:none}
.ex-live-session option{background:var(--plate)}
@container(max-width:620px){.ex-live-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-live-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-live-session *{animation:none!important;transition:none!important}}
.ex-live-session .session{display:grid;grid-template-columns:1.7fr 1fr;gap:18px}@container(max-width:580px){.ex-live-session .session{grid-template-columns:auto}}\`}</style>
      <div className="session">
        <div>
          <Tabs value={who} set={W} names="Everyone|Researcher|Writer" />
          <hr />
          {messages.map(
            ([n, t], i) =>
              (!who || n === who || n === 0) && (
                <div style={{ marginBottom: 15 }} key={i}>
                  <Row>
                    <Tag>✦</Tag>
                    {n ? names[n] : 'You'}
                    <small>14:0{i}</small>
                  </Row>
                  <p className="box">{t}</p>
                </div>
              ),
          )}
          <form
            className="r"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim()) {
                M([...messages, [0, text]])
                D('')
                onAction?.(text)
              }
            }}
          >
            <input
              style={{ flex: 1 }}
              value={text}
              onChange={(e) => D(e.target.value)}
              placeholder="Message the team"
            />
            <button>Send ↑</button>
          </form>
        </div>
        <div>
          <div className="box">
            <b>Team plan</b>
            <hr />
            {steps.slice(0, 4).map((t, i) => (
              <label key={t} className="r">
                <input
                  type="checkbox"
                  checked={statuses[i] === 'Done'}
                  onChange={() =>
                    S(
                      statuses.map((s, j) =>
                        i === j ? (s === 'Done' ? 'Running' : 'Done') : s,
                      ),
                    )
                  }
                />
                {t}
              </label>
            ))}
          </div>
          <br />
          <div className="box">
            <b>Shared context</b>
            <div className="big">
              65.3k <small>of 200k tokens</small>
            </div>
            <Meter v={33} />
            <hr />
            System prompt　4.2k
            <br />
            Tools　10.5k
            <br />
            Files　19.2k
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function MetricsDashboard({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  const [compare, C] = useState(false)
  const labels = ['Revenue', 'Orders', 'Avg. order', 'Refund rate']
  const data = ['$299,774', '4,547', '$65.93', '1.2%']
  return (
    <div
      className="ex-metrics-dashboard"
      style={{ width: '100%', maxWidth: 940 }}
    >
      <style>{\`.ex-metrics-dashboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metrics-dashboard *{box-sizing:border-box;min-width:0}
.ex-metrics-dashboard :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metrics-dashboard :is(button,select,summary){cursor:pointer}
.ex-metrics-dashboard button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metrics-dashboard button:hover,.ex-metrics-dashboard button[aria-pressed=true]{background:#8883}
.ex-metrics-dashboard button:disabled{opacity:.4;cursor:default}
.ex-metrics-dashboard .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metrics-dashboard .primary:hover{opacity:.84}
.ex-metrics-dashboard .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metrics-dashboard .r+.r{margin-top:9px}
.ex-metrics-dashboard .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metrics-dashboard .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metrics-dashboard .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metrics-dashboard .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metrics-dashboard .tabs button[aria-pressed=true],.ex-metrics-dashboard .tabs button:hover{color:inherit;background:#8883}
.ex-metrics-dashboard small,.ex-metrics-dashboard .quiet{color:var(--dim);font-weight:430}
.ex-metrics-dashboard small{font-size:11.5px}
.ex-metrics-dashboard .push{margin-left:auto}
.ex-metrics-dashboard .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metrics-dashboard hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metrics-dashboard progress{accent-color:var(--blue)}
.ex-metrics-dashboard :is(h2,h3,p){margin:0}
.ex-metrics-dashboard button svg{flex:none}
.ex-metrics-dashboard option{background:var(--plate)}
@container(max-width:620px){.ex-metrics-dashboard .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metrics-dashboard .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metrics-dashboard *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <h3>Sales</h3>
        <div className="push">
          <Tabs names="Week|Month|Quarter" value={period} set={P} />
        </div>
        <a
          download="metrics.csv"
          href={
            'data:text/csv,' +
            encodeURIComponent(
              [
                'Metric,Value',
                ...labels.map((l, i) => l + ',' + data[i].replaceAll(',', '')),
              ].join('\\n'),
            )
          }
        >
          Export ↓
        </a>
      </Row>
      <br />
      <Grid n={labels.length}>
        {labels.map((t, i) => (
          <button
            key={t}
            aria-pressed={i === metric}
            style={{ textAlign: 'left', display: 'block' }}
            onClick={() => M(i)}
          >
            <small>{t}</small>
            <div className="big">{data[i]}</div>
            <Tag color={i === 3 ? '#f47759' : '#5ac98b'}>
              {i === 3 ? '↓' : '↑'} {12 - i * 2 + period}%
            </Tag>
          </button>
        ))}
      </Grid>
      <br />
      <div className="chartbox">
        <div className="box">
          <Row>
            <b>{labels[metric]}</b>
            <div className="push">
              <Tabs names="Line|Area|Bars" value={kind} set={K} />
            </div>
            <label>
              <input
                type="checkbox"
                checked={compare}
                onChange={() => C(!compare)}
              />
              Compare
            </label>
          </Row>
          <br />
          <Plot
            series={compare ? [line(metric), line(metric + 4)] : [line(metric)]}
            bars={kind === 2}
            fill={kind === 1}
            height={250}
            labels={['Start', period ? 'This period' : 'This week', 'Today']}
          />
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function MissionControl({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  const [filter, F] = useState(0),
    filters = ['All', 'Running', 'Needs you', 'Failed']
  return (
    <div
      className="ex-mission-control"
      style={{ width: '100%', maxWidth: 960 }}
    >
      <style>{\`.ex-mission-control{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-mission-control *{box-sizing:border-box;min-width:0}
.ex-mission-control :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-mission-control :is(button,select,summary){cursor:pointer}
.ex-mission-control button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-mission-control button:hover,.ex-mission-control button[aria-pressed=true]{background:#8883}
.ex-mission-control button:disabled{opacity:.4;cursor:default}
.ex-mission-control .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-mission-control .primary:hover{opacity:.84}
.ex-mission-control .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-mission-control .r+.r{margin-top:9px}
.ex-mission-control .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-mission-control .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-mission-control .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-mission-control .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-mission-control .tabs button[aria-pressed=true],.ex-mission-control .tabs button:hover{color:inherit;background:#8883}
.ex-mission-control small,.ex-mission-control .quiet{color:var(--dim);font-weight:430}
.ex-mission-control small{font-size:11.5px}
.ex-mission-control .push{margin-left:auto}
.ex-mission-control .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-mission-control hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-mission-control progress{accent-color:var(--blue)}
.ex-mission-control :is(h2,h3,p){margin:0}
.ex-mission-control button svg{flex:none}
.ex-mission-control option{background:var(--plate)}
@container(max-width:620px){.ex-mission-control .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-mission-control .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-mission-control *{animation:none!important;transition:none!important}}
.ex-mission-control .agentsGrid{display:grid;grid-template-columns:2fr 1fr;gap:10px}@container(max-width:630px){.ex-mission-control .agentsGrid{grid-template-columns:1fr}}\`}</style>
      <Row>
        <b>Mission control</b>
        <div className="push">
          <Tabs names={filters.join('|')} value={filter} set={F} />
        </div>
      </Row>
      <br />
      <div className="box">
        <b>Since you last looked</b>
        <Plot
          series={[
            [3, 20, 72, 21, 11, 38, 8, 3, 9, 83, 25, 3, 35, 43, 29, 4, 9, 55],
          ]}
          height={92}
          labels={['1:20', '1:35', 'Now']}
          colors={['#aaa']}
          unit=""
        />
      </div>
      <br />
      <div className="agentsGrid">
        <div className="box">
          <b>Agents</b>
          <hr />
          <Grid n={2}>
            {names.map(
              (name, i) =>
                (!filter || statuses[i] === filters[filter]) && (
                  <button
                    key={name}
                    style={{ display: 'block', textAlign: 'left' }}
                    onClick={() => A(i)}
                    aria-pressed={active === i}
                  >
                    <Row>
                      <b>{name}</b>
                      <span className="push">
                        <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                      </span>
                    </Row>
                    <small>{steps[i]}</small>
                    <br />
                    <Meter v={statuses[i] === 'Done' ? 100 : 28 + i * 9} />
                  </button>
                ),
            )}
          </Grid>
        </div>
        <div className="box">
          <b>{active === null ? 'Needs you' : names[active]}</b>
          <hr />
          {steps.map(
            (t, i) =>
              (active === null
                ? ['Needs you', 'Failed'].includes(statuses[i])
                : i === active) && (
                <div className="box" key={t}>
                  {t}
                  <br />
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                  {statuses[i] !== 'Done' && (
                    <button onClick={() => resolve(i)}>
                      {statuses[i] === 'Failed'
                        ? 'Retry'
                        : statuses[i] === 'Running'
                          ? 'Finish'
                          : 'Approve'}
                    </button>
                  )}
                </div>
              ),
          )}
          {active !== null && <button onClick={() => A(null)}>Close</button>}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function MissionTimeline({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  const [filter, F] = useState(0),
    filters = ['All', 'Running', 'Needs you', 'Failed']
  return (
    <div
      className="ex-mission-timeline"
      style={{ width: '100%', maxWidth: 960 }}
    >
      <style>{\`.ex-mission-timeline{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-mission-timeline *{box-sizing:border-box;min-width:0}
.ex-mission-timeline :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-mission-timeline :is(button,select,summary){cursor:pointer}
.ex-mission-timeline button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-mission-timeline button:hover,.ex-mission-timeline button[aria-pressed=true]{background:#8883}
.ex-mission-timeline button:disabled{opacity:.4;cursor:default}
.ex-mission-timeline .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-mission-timeline .primary:hover{opacity:.84}
.ex-mission-timeline .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-mission-timeline .r+.r{margin-top:9px}
.ex-mission-timeline .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-mission-timeline .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-mission-timeline .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-mission-timeline .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-mission-timeline .tabs button[aria-pressed=true],.ex-mission-timeline .tabs button:hover{color:inherit;background:#8883}
.ex-mission-timeline small,.ex-mission-timeline .quiet{color:var(--dim);font-weight:430}
.ex-mission-timeline small{font-size:11.5px}
.ex-mission-timeline .push{margin-left:auto}
.ex-mission-timeline .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-mission-timeline hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-mission-timeline progress{accent-color:var(--blue)}
.ex-mission-timeline :is(h2,h3,p){margin:0}
.ex-mission-timeline button svg{flex:none}
.ex-mission-timeline option{background:var(--plate)}
@container(max-width:620px){.ex-mission-timeline .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-mission-timeline .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-mission-timeline *{animation:none!important;transition:none!important}}
.ex-mission-timeline .agentsGrid{display:grid;grid-template-columns:2fr 1fr;gap:10px}@container(max-width:630px){.ex-mission-timeline .agentsGrid{grid-template-columns:1fr}}\`}</style>
      <Row>
        <b>Mission timeline</b>
        <div className="push">
          <Tabs names={filters.join('|')} value={filter} set={F} />
        </div>
      </Row>
      <br />
      <div className="box">
        <b>Since you last looked</b>
        <Plot
          series={[
            [3, 20, 72, 21, 11, 38, 8, 3, 9, 83, 25, 3, 35, 43, 29, 4, 9, 55],
          ]}
          height={92}
          labels={['1:20', '1:35', 'Now']}
          colors={['#aaa']}
          unit=""
        />
      </div>
      <br />
      <div className="agentsGrid">
        <div className="box">
          <b>Agents</b>
          <hr />
          <Grid n={1}>
            {names.map(
              (name, i) =>
                (!filter || statuses[i] === filters[filter]) && (
                  <button
                    key={name}
                    style={{ display: 'block', textAlign: 'left' }}
                    onClick={() => A(i)}
                    aria-pressed={active === i}
                  >
                    <Row>
                      <b>{name}</b>
                      <span className="push">
                        <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                      </span>
                    </Row>
                    <div
                      style={{
                        background: colors[statuses[i]] + '33',
                        marginLeft: i * 6 + '%',
                        padding: 5,
                        borderRadius: 5,
                      }}
                    >
                      {steps[i]}
                    </div>
                  </button>
                ),
            )}
          </Grid>
        </div>
        <div className="box">
          <b>{active === null ? 'Needs you' : names[active]}</b>
          <hr />
          {steps.map(
            (t, i) =>
              (active === null
                ? ['Needs you', 'Failed'].includes(statuses[i])
                : i === active) && (
                <div className="box" key={t}>
                  {t}
                  <br />
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                  {statuses[i] !== 'Done' && (
                    <button onClick={() => resolve(i)}>
                      {statuses[i] === 'Failed'
                        ? 'Retry'
                        : statuses[i] === 'Running'
                          ? 'Finish'
                          : 'Approve'}
                    </button>
                  )}
                </div>
              ),
          )}
          {active !== null && <button onClick={() => A(null)}>Close</button>}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
