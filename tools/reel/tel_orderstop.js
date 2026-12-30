const { chromium } = require('playwright');
const L=[["a","おまかせでえー"],["b","お時間内に"],["c","最大16品焼き"],["d","ますもしお腹"],["e","いっぱいになっ"],["f","たら"],["g","そこの"]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [f,t] of L){await p.setContent(`<html><head><style>@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap');body{margin:0;background:transparent}div{position:absolute;top:1285px;left:0;right:0;text-align:center;font:900 118px 'Noto Sans JP';letter-spacing:.04em;color:#fff;text-shadow:0 0 5px rgba(0,0,0,.7),0 2px 10px rgba(0,0,0,.6)}</style></head><body><div>${t}</div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'t_'+f+'.png',omitBackground:true});}
await b.close();})();
