// 1/2・1/3 新春オーナー特別営業 店内POP（A4縦）
// 素材（人物写真・イラスト）は clients/birdie-house/assets/pop/（git管理外）。出力も同じ場所
const { chromium } = require('playwright');
const fs = require('fs');
const A = '/home/user/irodori/clients/birdie-house/assets/pop';
const img = f => `data:image/png;base64,${fs.readFileSync(`${A}/${f}`).toString('base64')}`;
const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
*{box-sizing:border-box;margin:0}
body{width:794px;height:1123px;background:#f4e4c4;color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP',sans-serif}
.f1{position:absolute;inset:22px;border:3px solid #b8923c;border-radius:18px}
.f2{position:absolute;inset:31px;border:1px solid #b8923c;border-radius:12px}
.brand{position:absolute;top:56px;left:66px;font:700 22px 'Playfair Display',serif;letter-spacing:.2em}
.brand small{display:block;font:600 10px 'Noto Serif JP',serif;color:#8a6a2a;letter-spacing:.4em;margin-top:2px}
.left{position:absolute;top:122px;left:66px;width:440px}
.ny{font:600 15px 'Noto Serif JP',serif;letter-spacing:.5em;color:#8a6a2a}
.sun{display:inline-flex;align-items:center;justify-content:center;width:118px;height:118px;border-radius:50%;background:#c8202a;color:#f4e4c4;font:900 42px 'Noto Serif JP',serif;box-shadow:0 0 0 6px #f4e4c4,0 0 0 8px #b8923c;margin:14px 0 0 4px;vertical-align:middle}
.h1{display:inline-block;vertical-align:middle;margin-left:20px;font:900 46px/1.15 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.06em}
.msg{margin-top:20px;font:600 19px/1.6 'Noto Serif JP',serif;color:#3a2a1a}
.dates{margin-top:16px;font:900 52px/1 'Noto Serif JP',serif;letter-spacing:.02em}
.dates em{font-style:normal;display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:50%;background:#c8202a;color:#fff;font:700 20px 'Noto Sans JP';vertical-align:10px;margin:0 6px 0 4px}
.dates i{font-style:normal;font-size:34px;margin:0 6px;vertical-align:8px;color:#8a6a2a}
.time{margin-top:16px;font:900 44px 'Noto Serif JP',serif}
.time small{font:700 16px 'Noto Sans JP';color:#6b5a45;margin-right:10px;vertical-align:10px;letter-spacing:.1em}
.note{margin-top:4px;font:500 13px 'Noto Sans JP';color:#6b5a45}
.owner{position:absolute;right:58px;top:96px;height:470px}
.ol{position:absolute;right:62px;top:536px;background:#1b1a19;color:#f4e4c4;font:700 13px 'Noto Sans JP';letter-spacing:.3em;padding:5px 12px 5px 16px;border-radius:4px}
.rule{position:absolute;top:578px;left:66px;right:66px;text-align:center;border-top:2px solid #b8923c}
.rule span{position:relative;top:-15px;background:#f4e4c4;padding:0 18px;font:900 20px 'Noto Serif JP',serif;letter-spacing:.3em;color:#8a2a1a}
.menu{position:absolute;top:604px;left:92px;right:92px;display:flex;gap:26px}
.dish{flex:1;text-align:center}
.dish img{width:100%;aspect-ratio:3/2;object-fit:cover;border:3px solid #b8923c;border-radius:10px;display:block}
.dish h3{font:900 27px 'Noto Serif JP',serif;margin-top:8px;letter-spacing:.08em}
.dish p{font:500 14px 'Noto Sans JP';color:#4a3a2a}
.alc{position:absolute;top:874px;left:0;right:0;text-align:center;font:700 15px 'Noto Sans JP';color:#4a3a2a;letter-spacing:.05em}
.drk{position:absolute;top:904px;left:66px;right:66px;height:80px;background:#c8202a;color:#f4e4c4;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:24px;box-shadow:inset 0 0 0 4px #c8202a,inset 0 0 0 6px #e9c77a}
.drk .tag{font:900 18px 'Noto Serif JP',serif;letter-spacing:.15em;border:2px solid #e9c77a;border-radius:6px;padding:6px 10px;color:#f6dc9c}
.drk .main{font:900 30px 'Noto Serif JP',serif;letter-spacing:.04em}
.drk .main b{font-size:56px;margin:0 4px 0 10px;letter-spacing:0}
.drk small{font:500 13px 'Noto Sans JP';color:#f6dc9c;align-self:flex-end;margin-bottom:18px;margin-left:-14px}
.bot{position:absolute;top:998px;left:66px;right:66px;display:flex;justify-content:space-between;align-items:center}
.bot .reg{font:700 17px 'Noto Sans JP'}
.bot .reg span{display:inline-block;background:#1b1a19;color:#f4e4c4;font-size:14px;padding:2px 10px;border-radius:4px;margin-right:10px}
.bot .rsv{text-align:right;font:500 13px/1.3 'Noto Sans JP'}
.bot .rsv b{display:block;font:700 24px 'Noto Sans JP';letter-spacing:.03em}
.foot{position:absolute;bottom:40px;left:0;right:0;text-align:center;font:600 italic 13px 'Playfair Display',serif;letter-spacing:.3em;color:#8a6a2a}
</style></head><body>
<div class="f1"></div><div class="f2"></div>
<div class="brand">BIRDIE HOUSE<small>OSAKA YAKITORI DINING</small></div>
<img class="owner" src="${img('owner_left.png')}">
<div class="ol">OWNER</div>
<div class="left">
  <div class="ny">2027 NEW YEAR</div>
  <div><span class="sun">新春</span><span class="h1">オーナー<br>特別営業</span></div>
  <div class="msg">オーナー自らお迎えする、<br>新春だけの二日間。</div>
  <div class="dates">1/2<em>土</em><i>・</i>1/3<em>日</em></div>
  <div class="time"><small>営業時間</small>15:00〜22:00</div>
  <div class="note">※営業時間は変更になる場合があります</div>
</div>
<div class="rule"><span>新春の特別メニュー</span></div>
<div class="menu">
  <div class="dish"><img src="${img('illust_kagoyaki.png')}"><h3>炭火かご焼き</h3><p>網かごに入れて、炭火でじっくり。</p></div>
  <div class="dish"><img src="${img('illust_oden.png')}"><h3>おでん</h3><p>お正月の、あったかい一品。</p></div>
</div>
<div class="alc">ほか新春の一品も ／ すべて単品でご注文いただけます</div>
<div class="drk"><div class="tag">新春特価</div><div class="main">全ドリンク<b>500</b>円</div><small>※一部対象外</small></div>
<div class="bot">
  <div class="reg"><span>1/4(月)</span>より通常営業</div>
  <div class="rsv">ご予約はお電話・Instagram DMで<b>070-8499-7077</b></div>
</div>
<div class="foot">粋に、遊ぶ。 — STAY PLAYFUL.</div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3 });
  await p.setContent(html, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${A}/pop_shinshun_0102-0103.png` });
  await p.pdf({ path: `${A}/pop_shinshun_0102-0103.pdf`, width: '210mm', height: '297mm', printBackground: true, pageRanges: '1' });
  await b.close();
})();
