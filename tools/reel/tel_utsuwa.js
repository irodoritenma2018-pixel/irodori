const { chromium } = require('playwright');
const L=[["t1","うちの"],["t2","オリジナル"],["t3","もらいました。"],["t4","へー。"]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [f,t] of L){await p.setContent(`<html><head><style>@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap');body{margin:0;background:transparent}div{position:absolute;top:1245px;left:0;right:0;text-align:center;font:900 100px 'Noto Sans JP';color:#fff;text-shadow:0 0 6px #000,0 3px 14px rgba(0,0,0,.9)}</style></head><body><div>${t}</div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:f+'.png',omitBackground:true});}
await b.close();})();
