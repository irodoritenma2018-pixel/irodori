// 「串、全部見せます」新フォーマット（明るく・太字・来店目的）
const { chromium } = require('playwright');
const fs = require('fs');
const P = '/home/user/irodori/clients/birdie-house/assets/photos';
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const K = [['8930','つくね'],['8933','セセリ'],['8934','柿'],['8938','ハツ'],['8936','カブ'],['8932','もも'],['8940','サツマイモ'],['8974','ヤゲン軟骨'],['8935','里芋'],['8971','豚タン'],['8975','レンコン'],['8972','はらみ'],['8973','さつま揚げ'],['8937','ササミ'],['8976','雲仙ハム'],['8977','ズリ'],['8931','手羽']];
const img = f => `data:image/jpeg;base64,${fs.readFileSync(`${P}/IMG_${f}.jpeg`).toString('base64')}`;
const LOGO='data:image/png;base64,'+fs.readFileSync('/home/user/irodori/clients/birdie-house/assets/logo_full.png').toString('base64');
const css = `@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap');
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:#222}
.bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(40px) brightness(1.05) saturate(1.3)}
.ph{position:absolute;left:0;right:0;top:560px;height:900px;background-size:cover;background-position:center;filter:brightness(1.08) saturate(1.28) contrast(1.05);box-shadow:0 20px 60px rgba(0,0,0,.35)}
.h{position:absolute;left:60px;right:60px;top:280px;text-align:center;font:900 112px/1.22 'Noto Sans JP';color:#fff;-webkit-text-stroke:14px #111;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.5)}
.h b{color:#ffd23f}.no{position:absolute;top:1490px;left:0;right:0;text-align:center;font:900 54px 'Noto Sans JP';color:#fff;-webkit-text-stroke:10px #111;paint-order:stroke fill}
.grid{position:absolute;left:0;right:0;top:560px;height:900px;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.grid div{background-size:cover;background-position:center;filter:brightness(1.08) saturate(1.28)}`;
const pages = {};
pages.k00 = `<div class="bg" style="background-image:url(${img('8930')})"></div><div class="grid">${K.slice(0,16).map(k=>`<div style="background-image:url(${img(k[0])})"></div>`).join('')}</div><div class="h">串、<b>全部</b><br>見せます。</div>`;
K.forEach((k,i)=>{ pages['k'+String(i+1).padStart(2,'0')] = `<div class="bg" style="background-image:url(${img(k[0])})"></div><div class="ph" style="background-image:url(${img(k[0])})"></div><div class="h"><b>${k[1]}</b></div><div class="no">${i+1} / ${K.length}</div>`; });
pages.k98 = `<div class="bg" style="background-image:url(${img('8933')})"></div><div class="grid">${K.slice(0,16).map(k=>`<div style="background-image:url(${img(k[0])})"></div>`).join('')}</div><div class="h">どれから<br><b>食べたい？</b></div>`;
pages.end = `<div style="position:absolute;inset:0;background:#efe0c4"></div><img src="${LOGO}" style="position:absolute;top:150px;left:240px;width:600px;height:600px">
<div style="position:absolute;top:790px;left:60px;right:60px;text-align:center;font:900 70px/1.3 'Noto Sans JP';color:#c8202a">この中から、<br>お任せで一本ずつ</div>
<div style="position:absolute;top:1010px;left:110px;right:110px;text-align:center;font:900 46px/1.65 'Noto Sans JP';color:#1b1a19">「ストップ」と言うまで<br><span style="font-size:72px;color:#c8202a">4,400円</span><br>天神橋筋六丁目駅 13番出口<br>17:00〜23:30／木曜定休</div>
<div style="position:absolute;top:1395px;left:170px;right:170px;text-align:center;font:900 48px 'Noto Sans JP';color:#fff;background:#c8202a;border-radius:16px;padding:22px 0">ご予約はプロフィールから</div>`;
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const[k,v] of Object.entries(pages)){await p.setContent(`<html><head><style>${css}</style></head><body>${v}</body></html>`,{waitUntil:'networkidle',timeout:20000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${OUT}/${k}.png`});}
await b.close();})();
