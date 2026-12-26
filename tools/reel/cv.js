// usage: node cv.js frame.png out.png "title(html)" "sub(html)" [top|bottom]  -> 1080x1920 reel cover
const { chromium } = require('playwright'); const fs=require('fs');
const [,,fr,out,title,sub,pos]=process.argv; const B=pos==='bottom';
const IMG='data:image/png;base64,'+fs.readFileSync(fr).toString('base64');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<html><head><style>@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=swap');
body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;font-family:'Noto Sans JP'}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.g{position:absolute;inset:0;background:${B?'linear-gradient(0deg,rgba(0,0,0,.8) 0%,rgba(0,0,0,.35) 35%,rgba(0,0,0,0) 55%)':'linear-gradient(180deg,rgba(0,0,0,.75) 0%,rgba(0,0,0,.25) 38%,rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)'}}
.s{position:absolute;top:${B?1250:300}px;left:0;right:0;text-align:center;font:900 56px 'Noto Sans JP';color:#ffd54a;letter-spacing:.08em;text-shadow:0 3px 12px rgba(0,0,0,.8)}
.h{position:absolute;top:${B?1330:380}px;left:30px;right:30px;text-align:center;font:900 150px/1.12 'Noto Sans JP';color:#fff;text-shadow:0 7px 0 #c8202a,0 12px 34px rgba(0,0,0,.7)}
</style></head><body><img src="${IMG}"><div class="g"></div><div class="s">${sub||''}</div><div class="h">${title}</div></body></html>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out});await b.close();})();
