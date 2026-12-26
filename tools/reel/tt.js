// usage: node tt.js cfg.json outdir  -> telop PNGs (top:290) + end.png (booking card)
// cfg: {"telops":[["a","text"],...],"end":{"head":"..","mid":"..","button":"ご予約はプロフィールから"}}
const { chromium } = require('playwright'); const fs=require('fs');
const cfg=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const out=process.argv[3];
const LOGO='data:image/png;base64,'+fs.readFileSync(__dirname+'/logo_full.png').toString('base64');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const css=`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=swap');body{margin:0;background:transparent;width:1080px;height:1920px;position:relative}`;
  for (const [f,t] of cfg.telops){
    await p.setContent(`<html><head><style>${css}div{position:absolute;top:290px;left:0;right:0;text-align:center;font:700 70px/1.35 'Noto Sans JP';color:#fff;letter-spacing:.06em;text-shadow:0 2px 16px rgba(0,0,0,.9),0 0 5px rgba(0,0,0,.7)}</style></head><body><div>${t}</div></body></html>`,{waitUntil:'networkidle'});
    await p.evaluate(()=>document.fonts.ready); await p.screenshot({path:`${out}/${f}.png`,omitBackground:true});}
  const e=cfg.end;
  await p.setContent(`<html><head><style>${css}</style></head><body><div style="position:absolute;inset:0;background:#efe0c4"></div>
<img src="${LOGO}" style="position:absolute;top:150px;left:240px;width:600px;height:600px">
<div style="position:absolute;top:790px;left:60px;right:60px;text-align:center;font:900 76px/1.3 'Noto Sans JP';color:#c8202a">${e.head}</div>
<div style="position:absolute;top:1010px;left:60px;right:60px;text-align:center;font:900 44px/1.6 'Noto Sans JP';color:#1b1a19">${e.mid}<br>天神橋筋六丁目駅 13番出口<br>17:00〜23:30／木曜定休</div>
<div style="position:absolute;top:1500px;left:170px;right:170px;text-align:center;font:900 48px 'Noto Sans JP';color:#fff;background:#c8202a;border-radius:16px;padding:22px 0;line-height:1.5">${e.button||'ご予約はプロフィールから'}</div></body></html>`,{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready); await p.screenshot({path:`${out}/end.png`});
  await b.close();
})();
