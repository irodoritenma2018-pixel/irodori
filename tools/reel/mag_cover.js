// 雑誌表紙風フィード（1080x1440）: node mag_cover.js photo.jpg out.jpg cfg.json
const { chromium } = require('playwright'); const fs=require('fs');
const [,,ph,out,cf]=process.argv; const c=JSON.parse(fs.readFileSync(cf,'utf8'));
const IMG='data:image/jpeg;base64,'+fs.readFileSync(ph).toString('base64');
const bars=Array.from({length:46},(_,i)=>`<i style="width:${[2,4,2,6,2,3][i*7%6]}px"></i>`).join('');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1440}});
await p.setContent(`<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500&family=Noto+Sans+JP:wght@500;700;900&family=Shippori+Mincho+B1:wght@800&display=swap');
*{margin:0;box-sizing:border-box}body{width:1080px;height:1440px;position:relative;overflow:hidden;font-family:'Noto Sans JP';color:#fff}
.ph{position:absolute;inset:0;background:url(${IMG}) ${c.pos||'center'}/${c.zoom||'cover'} no-repeat}
.sh{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,0) 22%,rgba(0,0,0,0) 55%,rgba(0,0,0,.78))}
.top{position:absolute;top:22px;left:44px;right:44px;display:flex;justify-content:space-between;font:700 22px 'Bodoni Moda',serif;letter-spacing:.25em;text-shadow:0 1px 6px #000}
.mast{position:absolute;top:44px;left:0;right:0;text-align:center;font:500 300px/0.86 'Bodoni Moda',serif;font-variation-settings:'opsz' 96;color:${c.mc};letter-spacing:-.035em}
.house{position:absolute;top:302px;left:0;right:0;text-align:center;font:700 30px 'Bodoni Moda',serif;letter-spacing:.9em;padding-left:.9em;color:${c.mc}}
.cl{position:absolute;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.cl .k{display:inline-block;background:${c.kc||c.mc};color:${c.kt||'#fff'};font:700 20px 'Bodoni Moda',serif;letter-spacing:.18em;padding:3px 12px;margin-bottom:8px;text-shadow:none}
.cl .t{font:900 38px/1.2 'Noto Sans JP'}.cl .s{font:700 22px/1.45 'Noto Sans JP';color:#f1d8a6}
.L{left:44px;top:390px;width:${c.lw||330}px}.L>div{margin-bottom:34px}
.R{right:44px;top:390px;text-align:right;width:${c.rw||300}px}.R>div{margin-bottom:34px}
.big{position:absolute;left:44px;right:44px;bottom:150px;font:800 ${c.bs||136}px/1.08 'Shippori Mincho B1',serif;text-shadow:0 4px 22px rgba(0,0,0,.7);white-space:nowrap}
.en{position:absolute;left:50px;bottom:${c.eb||300}px;font:italic 500 54px 'Bodoni Moda',serif;color:#f1d8a6;text-shadow:0 2px 10px #000}
.foot{position:absolute;left:48px;bottom:56px;font:700 34px 'Noto Sans JP';text-shadow:0 2px 10px #000}
.bc{position:absolute;right:44px;bottom:44px;background:#fff;padding:10px 12px 6px;color:#111;text-align:center}
.bc .b{display:flex;gap:2px;height:70px;align-items:stretch}.bc i{background:#111;display:block}
.bc small{display:block;font:700 13px monospace;letter-spacing:.12em;margin-top:4px}
</style></head><body><div class="ph"></div><div class="sh"></div>
<div class="top"><span>${c.topL}</span><span>${c.topR}</span></div>
<div class="mast">BIRDIE</div><div class="house">HOUSE</div>
<div class="cl L">${c.left}</div><div class="cl R">${c.right}</div>
<div class="en">${c.en}</div><div class="big">${c.big}</div><div class="foot">${c.foot}</div>
${c.barcode?`<div class="bc"><div class="b">${bars}</div><small>${c.code}</small></div>`:""}
</body></html>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out,type:'jpeg',quality:92});await b.close();})();
