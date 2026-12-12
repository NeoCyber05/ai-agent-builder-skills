'use client'
import React, { useState } from 'react'
import {
  Plus,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

const appIcons = {
  Notion:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
  Linear:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  Figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
  Stripe:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E',
  Shopify:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',
  Vercel:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E',
  Airtable:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20215%22%3E%3Cpath%20fill%3D%22%23ffbf00%22%20d%3D%22M114.259%202.701L18.86%2042.176c-5.305%202.195-5.25%209.73.089%2011.847l95.797%2037.989a35.54%2035.54%200%200%200%2026.208%200l95.799-37.99c5.337-2.115%205.393-9.65.086-11.846L141.442%202.7a35.55%2035.55%200%200%200-27.183%200%22%2F%3E%3Cpath%20fill%3D%22%2326b5f8%22%20d%3D%22M136.35%20112.757v94.902c0%204.514%204.55%207.605%208.746%205.942l106.748-41.435a6.39%206.39%200%200%200%204.035-5.941V71.322c0-4.514-4.551-7.604-8.747-5.941l-106.748%2041.434a6.39%206.39%200%200%200-4.035%205.942%22%2F%3E%3Cpath%20fill%3D%22%23ed3049%22%20d%3D%22m111.423%20117.654l-31.68%2015.296l-3.217%201.555L9.65%20166.548C5.411%20168.593%200%20165.504%200%20160.795V71.72c0-1.704.874-3.175%202.046-4.283a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3Cpath%20fill-opacity%3D%22.25%22%20d%3D%22m111.423%20117.654l-31.68%2015.296L2.045%2067.438a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3C%2Fsvg%3E',
  HubSpot:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',
  ClickUp:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20311%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGEobEabCc%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%237612fa%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2340ddff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMrRN4bVF%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fa12e3%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22gold%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGEobEabCc)%22%20d%3D%22m0%20238.388l47.24-36.553c25.098%2033.087%2051.764%2048.337%2081.444%2048.337c29.523%200%2055.435-15.07%2079.401-47.896L256%20237.947c-34.582%2047.336-77.556%2072.346-127.316%2072.346c-49.6%200-92.991-24.85-128.684-71.905%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGMrRN4bVF)%22%20d%3D%22M128.534%2079.52L44.45%20152.707L5.583%20107.176L128.712%200l122.157%20107.255l-39.046%2045.372z%22%2F%3E%3C%2Fsvg%3E',
  Webflow:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20129%22%3E%3Cpath%20fill%3D%22%234353ff%22%20d%3D%22M165.325%2050.358c0-9.185-8.932-18.94-24.387-18.94c-17.356%200-36.422%2012.732-39.336%2038.132c-2.977%2025.654%2012.985%2037.056%2029.074%2037.056s24.514-6.271%2033.129-14.632c-7.412-9.312-16.976-5.004-18.813-4.054c-2.027%201.013-4.624%202.407-9.945%202.407c-6.208%200-12.542-2.787-12.542-14.379c39.78-3.927%2042.82-16.406%2042.82-25.59m-19.7%201.52c-.253%202.85-1.393%207.728-21.536%2010.451c4.244-15.075%2012.351-16.215%2016.089-16.215c3.484%200%205.7%202.723%205.447%205.764m-67.397%202.47s-8.55%2026.857-9.248%2029.074c-.253-2.28-6.524-50.484-6.524-50.484c-14.569%200-22.36%2010.388-26.477%2021.347c0%200-10.389%2026.92-11.275%2029.2c-.064-2.09-1.584-28.883-1.584-28.883c-.887-13.43-13.175-21.6-23.12-21.6l12.035%2073.034c15.266-.063%2023.5-10.388%2027.808-21.347c0%200%209.184-23.753%209.564-24.83c.064%201.013%206.588%2046.177%206.588%2046.177c15.329%200%2023.564-9.692%2027.998-20.27l21.473-52.764c-15.14%200-23.12%2010.324-27.238%2021.346m143.345-23.057c-9.438%200-16.659%205.131-22.74%2012.669v-.063L204.281%200c-12.542%200-22.74%2010.895-24.704%2027.11l-9.502%2078.356c7.222%200%2014.886-2.09%2019.003-7.411c3.674%204.75%209.185%208.551%2017.356%208.551c21.157%200%2035.662-24.577%2035.662-47.634c-.126-21.03-10.325-27.68-20.523-27.68m-1.963%2037.69c-2.217%2012.858-9.375%2021.6-16.28%2021.6c-6.967%200-9.944-3.105-9.944-3.105c1.33-11.275%202.153-18.179%204.687-24.133s8.551-15.456%2014.822-15.456c6.144%200%208.932%208.171%206.715%2021.093M294.924%2033h-14.759l.064-.76c1.013-9.628%203.293-14.695%2010.831-15.518c5.131-.507%207.411-3.168%207.981-6.081c.444-2.28%201.837-10.199%201.837-10.199c-29.644-.19-38.955%2012.606-41.362%2032.115l-.064.444h-.317c-4.814%200-10.134%205.447-11.021%2012.351l-.317%202.534h9.882l-8.298%2068.537l-2.534%2012.289c.317%200%20.697.063%201.013.063c13.873-.507%2022.74-11.465%2024.704-27.364l6.461-53.525h4.624c4.56%200%209.882-4.56%2010.832-12.162zm76.772-1.266c-17.04%200-33.129%2012.542-38.07%2032.241c-4.94%2019.7%202.534%2043.01%2027.618%2043.01c25.02%200%2039.463-24.26%2039.463-44.467c0-20.08-13.619-30.784-29.011-30.784m6.904%2036.612c-.887%208.931-4.814%2022.487-15.582%2022.487c-10.832%200-9.312-15.836-8.235-23.374c1.14-8.044%205.638-19.51%2015.33-19.51c8.677%200%209.5%2010.325%208.487%2020.397m106.29-13.999s-8.552%2026.857-9.249%2029.074c-.253-2.28-6.524-50.484-6.524-50.484c-14.569%200-22.36%2010.388-26.477%2021.347c0%200-10.389%2026.92-11.275%2029.2c-.064-2.09-1.584-28.883-1.584-28.883c-.887-13.43-13.175-21.6-23.12-21.6l11.972%2073.034c15.265-.063%2023.5-10.388%2027.807-21.347c0%200%209.185-23.753%209.502-24.83c.063%201.013%206.587%2046.177%206.587%2046.177c15.33%200%2023.564-9.692%2027.998-20.27L512%2033.002c-15.076%200-23.057%2010.324-27.11%2021.346M308.86.443l-12.416%20100.145l-2.533%2012.352c.316%200%20.696.064%201.013.064c13.365-.19%2022.867-11.909%2024.64-26.668l7.158-57.452c2.154-17.546-8.298-28.44-17.862-28.44%22%2F%3E%3C%2Fsvg%3E',
}
export default function CrmScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    if (Object.hasOwn(appIcons, name))
      return (
        <img
          width={18}
          height={18}
          src={appIcons[name]}
          alt=""
          style={{
            background: ['GitHub', 'Vercel', 'Linear'].includes(name)
              ? '#eee'
              : 'transparent',
            borderRadius: 4,
          }}
        />
      )
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  function tabs(labels, key = 'tab') {
    return (
      <div className="row wrap" style={{ gap: 2 }}>
        {labels.split('|').map((x, i) => (
          <button
            key={x}
            aria-pressed={(state[key] || 0) === i}
            className={(state[key] || 0) === i ? 'active' : 'ghost'}
            onClick={() => put(key, i)}
          >
            {x}
          </button>
        ))}
      </div>
    )
  }
  function search(label = 'Search…') {
    return (
      <input
        type="search"
        style={{ width: 175 }}
        placeholder={label}
        aria-label={label}
        value={state.query || ''}
        onChange={(e) => put('query', e.target.value)}
      />
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Notion|Linear|Figma|Stripe|Shopify|Vercel|Airtable|HubSpot|ClickUp|Webflow'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-crm">
      <style>{`.workspace-crm{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
& table{width:100%;text-align:left;white-space:nowrap;border-collapse:collapse}& td{border-top:1px solid var(--line)}& th{padding:9px;color:var(--sub)}}[data-theme=light] .workspace-crm{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Home|Companies|Contacts|Deals|Reports|#Pipelines|New business|Renewals|Partnerships'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Companies') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Companies' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            Sales / Head of Sales {search('Search records')}
          </div>
          <div className="bar">
            {tabs('Company CRM|Deals|Contacts|Renewals')}
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              Add row
            </button>
            {state.dialog && (
              <div className="pop">
                <form
                  className="box stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (state.name?.trim())
                      setState((s) => ({
                        ...s,
                        added: [...(s.added || []), s.name.trim()],
                        selected: data.length,
                        dialog: false,
                        name: '',
                        query: '',
                        tab: 0,
                      }))
                  }}
                >
                  <h2>Add row</h2>
                  <input
                    autoFocus
                    aria-label="Name"
                    placeholder="Name"
                    required
                    value={state.name || ''}
                    onChange={(e) => put('name', e.target.value)}
                  />
                  <div className="between">
                    <button type="button" onClick={() => put('dialog', false)}>
                      Cancel
                    </button>
                    <button className="primary">Create</button>
                  </div>
                </form>
              </div>
            )}
          </div>
          <div className="list" style={{ overflow: 'auto' }}>
            <table>
              <thead>
                <tr>
                  {[
                    'Company',
                    'Category',
                    'Domain',
                    'Owner',
                    'Value',
                    'Stage',
                    'Last contact',
                  ].map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(
                  (s, i) =>
                    matches(s) &&
                    (tab === 0 || i % 3 === tab - 1) && (
                      <tr key={i}>
                        {[
                          s,
                          ['Productivity', 'Planning', 'Design', 'Payments'][
                            i % 4
                          ],
                          s.toLowerCase() + '.com',
                          ['Mara Klein', 'Jonas Weber', 'Lea Braun'][i % 3],
                          48 + i * 7 + ',000',
                          ['Negotiation', 'Proposal', 'Won', 'Qualified'][
                            i % 4
                          ],
                          i ? i + 'd ago' : 'Today',
                        ].map((v, j) => (
                          <td key={j}>
                            <button
                              className="ghost"
                              onClick={() =>
                                setState((t) => ({
                                  ...t,
                                  editing: i + ':' + j,
                                  value: t[i + ':' + j] ?? v,
                                }))
                              }
                            >
                              {j === 0 && mark(s, i)}
                              {j === 1 || j === 5
                                ? pill(state[i + ':' + j] ?? v, i)
                                : (state[i + ':' + j] ?? v)}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ),
                )}
              </tbody>
            </table>
          </div>
          {state.editing && (
            <div className="pop">
              <form
                className="box stack"
                onSubmit={(e) => {
                  e.preventDefault()
                  put(state.editing, state.value)
                  put('editing', null)
                }}
              >
                <h2>Edit cell</h2>
                <input
                  autoFocus
                  value={state.value}
                  onChange={(e) => put('value', e.target.value)}
                />
                <button className="primary">Save</button>
                <button type="button" onClick={() => put('editing', null)}>
                  Cancel
                </button>
              </form>
            </div>
          )}
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Companies</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
