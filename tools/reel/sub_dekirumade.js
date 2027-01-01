const { chromium } = require('playwright');
const L=[["u1","2026年、冬。<br>天六の路地で、"],["u1b","ひとつの物語が<br>始まりました。"],["u2","朝引鶏を、ひとつずつ、<br>手で串に。"],["u3","仲間と一緒に、<br>オープンの日を迎えました。"],["u4","炭の前に立つのは、<br>店主、キョウスケ。"],["u5","一本ずつ、<br>目の前のお客さまへ。"],["u6","2027年も、<br>この場所で。"]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [f,t] of L){await p.setContent(`<html><head><style>@import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@800&display=swap');body{margin:0;background:transparent}div{position:absolute;top:1340px;left:0;right:0;text-align:center;font:800 70px/1.45 'Shippori Mincho';color:#fff;letter-spacing:.04em;text-shadow:0 0 8px rgba(0,0,0,.95),0 3px 18px rgba(0,0,0,.85)}</style></head><body><div>${t}</div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:f+'.png',omitBackground:true});}
await b.close();})();
