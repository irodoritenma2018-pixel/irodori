// 表紙 新フォーマット（12/8〜試作）: 料理に寄る・ロゴは1色固定・文字は名前と価格だけ・名前は再生数にかぶらない位置
// usage: node cover5.js OUTDIR items.json   item: {name, photo, scale, x, y, head, sub, price, label}
const { chromium } = require('playwright');
const fs = require('fs');
const P = '/home/user/irodori/clients/birdie-house/assets/photos';
const out = process.argv[2]; const items = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const img = f => `data:image/jpeg;base64,${fs.readFileSync(`${P}/${f}`).toString('base64')}`;
const css = `@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500;6..96,700&family=Noto+Sans+JP:wght@700;900&family=Shippori+Mincho+B1:wght@800&display=swap');
*{margin:0;box-sizing:border-box}body{width:1080px;height:1440px;position:relative;overflow:hidden;background:#111}
img.ph{position:absolute;filter:brightness(1.12) contrast(1.06) saturate(1.06)}
.shade{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.35) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 70%,rgba(0,0,0,.78) 100%)}
.mast{position:absolute;top:22px;left:0;right:0;text-align:center;font:500 290px/0.86 'Bodoni Moda',serif;font-variation-settings:'opsz' 96;color:#f4ead6;letter-spacing:-.035em}
.house{position:absolute;top:272px;left:0;right:0;text-align:center;font:700 32px 'Bodoni Moda',serif;letter-spacing:.9em;padding-left:.9em;color:#f4ead6}
.box{position:absolute;left:0;right:0;bottom:230px;text-align:center;color:#fff;text-shadow:0 3px 18px rgba(0,0,0,.7)}
.lab{font:700 34px 'Bodoni Moda',serif;letter-spacing:.4em;color:#f1d8a6}
.head{font:900 120px/1.1 'Noto Sans JP';letter-spacing:.02em;margin-top:6px}
.sub{font:800 40px/1.4 'Shippori Mincho B1',serif;margin-top:10px}
.pr{display:inline-block;margin-top:22px;font:900 54px 'Noto Sans JP';color:#fff;border-top:2px solid #f1d8a6;border-bottom:2px solid #f1d8a6;padding:4px 34px}`;
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1440 } });
  for (const it of items) {
    const html = `<img class="ph" src="${img(it.photo)}" style="height:${it.h}px;left:${it.x}px;top:${it.y}px"><div class="shade"></div>
<div class="mast">BIRDIE</div><div class="house">HOUSE</div>
<div class="box">${it.label?`<div class="lab">${it.label}</div>`:''}<div class="head">${it.head}</div>${it.sub?`<div class="sub">${it.sub}</div>`:''}<div class="pr">${it.price}</div></div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle', timeout: 20000 }).catch(() => {});
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${out}/${it.name}.jpg`, type: 'jpeg', quality: 92 }); console.log(it.name);
  }
  await b.close();
})();
