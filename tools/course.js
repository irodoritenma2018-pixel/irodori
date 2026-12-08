// 「4,400円で、ここまで出てくる」写真スライド（来店目的・明るめ）
const { chromium } = require('playwright'); const fs=require('fs');
const P='/home/user/irodori/clients/birdie-house/assets/photos/orig/pre_customer'; const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const K=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const img=f=>`data:image/jpeg;base64,${fs.readFileSync(`${P}/${f}.jpg`).toString('base64')}`;
const LOGO='data:image/png;base64,'+fs.readFileSync('/home/user/irodori/clients/birdie-house/assets/logo_full.png').toString('base64');
const css=`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=swap');
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:#111}
.ph{position:absolute;inset:0;background-size:cover;background-position:center 60%;filter:brightness(1.1) saturate(1.25) contrast(1.04)}
.g{position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,0))}
.h{position:absolute;left:60px;right:60px;top:270px;text-align:center;font:900 108px/1.22 'Noto Sans JP';color:#fff;-webkit-text-stroke:14px #111;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.5)}
.h b{color:#ffd23f}.h small{display:block;font-size:54px;margin-top:16px;color:#fff}
.tag{position:absolute;top:210px;left:0;right:0;text-align:center;font:900 40px 'Noto Sans JP';color:#fff;-webkit-text-stroke:8px #111;paint-order:stroke fill}
.grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);gap:4px}.grid div{background-size:cover;background-position:center;filter:brightness(1.05) saturate(1.2)}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.35)}`;
const grid=`<div class="grid">${K.items.slice(0,12).map(k=>`<div style="background-image:url(${img(k[0])})"></div>`).join('')}</div><div class="dim"></div>`;
const pages={};
pages.a=grid+`<div class="h">お任せ<b>4,400円</b>で<br>ここまで出てくる<small>焼鳥・箸休め・〆・デザート</small></div>`;
K.items.forEach((k,i)=>{pages['p'+String(i+1).padStart(2,'0')]=`<div class="ph" style="background-image:url(${img(k[0])})"></div><div class="g"></div><div class="tag">${k[2]||'お任せの一本'}</div><div class="h"><b>${k[1]}</b>${k[3]?`<small>${k[3]}</small>`:''}</div>`;});
pages.q=grid+`<div class="h">あなたは何本で<br>「<b>ストップ</b>」？<small>焼鳥は75分間・最大16本</small></div>`;
pages.end=`<div style="position:absolute;inset:0;background:#efe0c4"></div><img src="${LOGO}" style="position:absolute;top:150px;left:240px;width:600px;height:600px">
<div style="position:absolute;top:790px;left:60px;right:60px;text-align:center;font:900 70px/1.3 'Noto Sans JP';color:#c8202a">お任せで、一本ずつ<br>「ストップ」と言うまで</div>
<div style="position:absolute;top:1010px;left:110px;right:110px;text-align:center;font:900 46px/1.65 'Noto Sans JP';color:#1b1a19">お一人様<br><span style="font-size:72px;color:#c8202a">4,400円</span><br>天神橋筋六丁目駅 13番出口<br>17:00〜23:30／木曜定休</div>
<div style="position:absolute;top:1395px;left:170px;right:170px;text-align:center;font:900 48px 'Noto Sans JP';color:#fff;background:#c8202a;border-radius:16px;padding:22px 0">ご予約はプロフィールから</div>`;
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const[k,v] of Object.entries(pages)){await p.setContent(`<html><head><style>${css}</style></head><body>${v}</body></html>`,{waitUntil:'networkidle',timeout:20000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${OUT}/${k}.png`});}
await b.close();})();
