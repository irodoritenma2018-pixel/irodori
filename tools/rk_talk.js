// 会話字幕（透過PNG 1080x1920）。種類: hook(冒頭太字) / q(聞き手・白) / a(店主・黄) / note(補足)
const { chromium } = require('playwright'); const fs=require('fs');
const P=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const OUT=process.argv[3]; fs.mkdirSync(OUT,{recursive:true});
const css=`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=swap');
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:transparent;position:relative;overflow:hidden}
.t{position:absolute;left:70px;right:70px;text-align:center;font-family:'Noto Sans JP';-webkit-text-stroke:12px #111;paint-order:stroke fill;text-shadow:0 5px 16px rgba(0,0,0,.5)}
.hook{top:290px;font-weight:900;font-size:104px;line-height:1.22;color:#fff}.hook b{color:#ffd23f}
.q{top:300px;font-weight:900;font-size:72px;line-height:1.3;color:#fff}
.a{top:300px;font-weight:900;font-size:72px;line-height:1.3;color:#ffd23f}
.who{display:block;font-size:40px;-webkit-text-stroke:8px #111;margin-bottom:10px;opacity:.95}
.note{top:300px;font-weight:700;font-size:58px;line-height:1.45;color:#fff;-webkit-text-stroke:0;background:rgba(200,32,42,.88);border-radius:22px;padding:28px 34px;text-shadow:none;left:80px;right:80px}`;
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const[k,v] of Object.entries(P)){const [cls,txt]=v; await p.setContent(`<html><head><style>${css}</style></head><body><div class="t ${cls}">${txt}</div></body></html>`,{waitUntil:'networkidle',timeout:20000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${OUT}/${k}.png`,omitBackground:true});}
await b.close();})();
