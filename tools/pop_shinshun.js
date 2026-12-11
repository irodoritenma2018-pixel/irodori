// 1/2・1/3 新春オーナー特別営業 店内POP（A4縦）
const { chromium } = require('playwright');
const out = process.argv[2] || '/home/user/irodori/clients/birdie-house/pop';
const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0}
body{width:794px;height:1123px;background:#fbf3e4;color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP',sans-serif}
.f1{position:absolute;inset:26px;border:3px solid #c9a24a;border-radius:20px}
.f2{position:absolute;inset:36px;border:1px solid #c9a24a;border-radius:14px}
.top{position:absolute;top:84px;left:0;right:0;text-align:center}
.brand{font:700 30px 'Playfair Display',serif;letter-spacing:.22em}
.sub{font:600 13px 'Noto Serif JP',serif;color:#8a6a2a;letter-spacing:.4em;margin-top:4px}
.sun{position:absolute;top:180px;left:50%;transform:translateX(-50%);width:200px;height:200px;border-radius:50%;background:#c8202a;box-shadow:0 0 0 10px #fbf3e4,0 0 0 13px #c9a24a}
.sun span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fbf3e4;font:900 74px 'Noto Serif JP',serif;letter-spacing:.06em;writing-mode:horizontal-tb}
.ttl{position:absolute;top:410px;left:0;right:0;text-align:center}
.ttl small{display:block;font:600 22px 'Noto Serif JP',serif;letter-spacing:.5em;color:#8a6a2a}
.ttl h1{font:900 64px 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.1em;margin-top:6px}
.days{position:absolute;top:556px;left:90px;right:90px;display:flex;gap:26px}
.day{flex:1;border:3px solid #1b1a19;border-radius:14px;padding:16px 0 14px;text-align:center;background:#fff8ec}
.day b{font:900 74px/1 'Noto Serif JP',serif}
.day b i{font-style:normal;font-size:40px;margin:0 4px}
.day em{display:inline-block;margin-left:6px;font:700 26px 'Noto Sans JP',sans-serif;font-style:normal;color:#fff;background:#c8202a;border-radius:50%;width:44px;height:44px;line-height:44px;vertical-align:14px}
.time{position:absolute;top:688px;left:0;right:0;text-align:center;font:900 52px 'Noto Serif JP',serif;letter-spacing:.06em}
.time small{font:600 22px 'Noto Sans JP',sans-serif;letter-spacing:.1em;margin-right:14px;color:#6b5a45;vertical-align:10px}
.cal{position:absolute;top:908px;left:110px;right:110px;border-top:2px solid #e3d3b3;border-bottom:2px solid #e3d3b3;padding:12px 0;display:flex;justify-content:space-around;font:700 19px 'Noto Sans JP',sans-serif}
.cal span{color:#6b5a45;font-weight:500;margin-right:8px}
.rsv{position:absolute;top:970px;left:0;right:0;text-align:center;font:500 19px/1.6 'Noto Sans JP',sans-serif}
.rsv b{font:700 26px 'Noto Sans JP',sans-serif;letter-spacing:.04em}
.drk{position:absolute;top:772px;left:90px;right:90px;height:116px;background:#c8202a;color:#fbf3e4;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:22px;padding:0 18px;box-shadow:inset 0 0 0 4px #c8202a,inset 0 0 0 6px #e9c77a}
.drk .tag{writing-mode:vertical-rl;font:900 17px 'Noto Serif JP',serif;letter-spacing:.08em;border:2px solid #e9c77a;border-radius:6px;padding:6px 3px;color:#f6dc9c}
.drk .main{font:900 34px 'Noto Serif JP',serif;letter-spacing:.04em;text-align:center;line-height:1}
.drk .main small{display:block;font:500 14px 'Noto Sans JP',sans-serif;color:#f6dc9c;margin-top:6px;letter-spacing:.1em}
.drk .main b{font-size:66px;margin:0 4px 0 10px;letter-spacing:0}
.drk .side{font:700 18px/1.5 'Noto Sans JP',sans-serif;border-left:2px solid #e9c77a;padding-left:22px}
.drk .side small{display:block;font-weight:500;font-size:14px;color:#f6dc9c}
.foot{position:absolute;bottom:52px;left:0;right:0;text-align:center;font:600 italic 16px 'Playfair Display',serif;letter-spacing:.3em;color:#8a6a2a}
</style></head><body>
<div class="f1"></div><div class="f2"></div>
<div class="top"><div class="brand">BIRDIE HOUSE</div><div class="sub">OSAKA YAKITORI DINING</div></div>
<div class="sun"><span>新春</span></div>
<div class="ttl"><small>2027 NEW YEAR</small><h1>オーナー特別営業</h1></div>
<div class="days">
  <div class="day"><b>1<i>/</i>2</b><em>土</em></div>
  <div class="day"><b>1<i>/</i>3</b><em>日</em></div>
</div>
<div class="time"><small>営業時間</small>17:00〜23:00</div>
<div class="drk"><div class="tag">新春特価</div><div class="main">全ドリンク<b>500</b>円<small>※一部対象外</small></div><div class="side">乾杯の<br>振る舞い酒つき</div></div>
<div class="cal"><div><span>1/1(金)</span>お休み</div><div><span>1/4(月)</span>より通常営業</div><div><span>毎週木曜</span>定休</div></div>
<div class="rsv">ご予約はお電話・Instagram DMで<br><b>070-8499-7077</b></div>
<div class="foot">粋に、遊ぶ。 — STAY PLAYFUL.</div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3 });
  await p.setContent(html, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/pop_shinshun_0102-0103.png` });
  await p.pdf({ path: `${out}/pop_shinshun_0102-0103.pdf`, format: 'A4', printBackground: true });
  await b.close();
})();
