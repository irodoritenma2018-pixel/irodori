// 1/2・1/3 新春オーナー特別営業 店内POP（A4縦）
// 素材（人物写真・イラスト）は clients/birdie-house/assets/pop/（git管理外）。出力も同じ場所
const { chromium } = require('playwright');
const fs = require('fs');
const A = '/home/user/irodori/clients/birdie-house/assets/pop';
const img = f => `data:image/png;base64,${fs.readFileSync(`${A}/${f}`).toString('base64')}`;
const ume = (c, sz, x, y, r = 0) => `<svg class="ume" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;transform:rotate(${r}deg)" viewBox="-50 -50 100 100">${[0,72,144,216,288].map(a=>`<circle cx="${Math.sin(a*Math.PI/180)*24}" cy="${-Math.cos(a*Math.PI/180)*24}" r="22" fill="${c}"/>`).join('')}<circle r="10" fill="#f6dc9c"/>${[0,72,144,216,288].map(a=>`<circle cx="${Math.sin((a+36)*Math.PI/180)*15}" cy="${-Math.cos((a+36)*Math.PI/180)*15}" r="2.6" fill="#8a2a1a"/>`).join('')}</svg>`;
const seigaiha = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><g fill="none" stroke="#b8923c" stroke-opacity=".22" stroke-width="1.2">${[0,60,30].map((cx,i)=>[26,19,12,5].map(r=>`<circle cx="${cx}" cy="${i<2?30:15}" r="${r}"/>`).join('')).join('')}</g></svg>`);
const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
*{box-sizing:border-box;margin:0}
body{width:794px;height:1123px;background:#f4e4c4 url("${seigaiha}");color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP',sans-serif}
.kohaku{position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(90deg,#c8202a 0 22px,#fffaf0 22px 44px)}
.ume{position:absolute;z-index:2}
.kinga{position:absolute;top:60px;left:52px;writing-mode:vertical-rl;font:900 24px 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.25em;background:#f4e4c4;padding:10px 4px;border-top:2px solid #b8923c;border-bottom:2px solid #b8923c;z-index:3}
.sunw{position:relative;display:inline-block;vertical-align:middle;isolation:isolate}
.sunw::before{content:'';position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px 0 0 -100px;opacity:.75;background:repeating-conic-gradient(#d9a640 0 5deg,transparent 5deg 15deg);-webkit-mask:radial-gradient(circle,#000 40%,transparent 70%);z-index:-1}
.f1{position:absolute;inset:22px;border:3px solid #b8923c;border-radius:18px}
.f2{position:absolute;inset:31px;border:1px solid #b8923c;border-radius:12px}
.brand{position:absolute;top:56px;left:330px;font:700 22px 'Playfair Display',serif;letter-spacing:.2em}
.brand small{display:block;font:600 10px 'Noto Serif JP',serif;color:#8a6a2a;letter-spacing:.4em;margin-top:2px}
.left{position:absolute;top:122px;left:330px;width:420px}
.ny{font:600 15px 'Noto Serif JP',serif;letter-spacing:.5em;color:#8a6a2a;margin:-8px 0 16px}
.sun{display:inline-flex;align-items:center;justify-content:center;width:118px;height:118px;border-radius:50%;background:#c8202a;color:#f4e4c4;font:900 42px 'Noto Serif JP',serif;box-shadow:0 0 0 6px #f4e4c4,0 0 0 8px #b8923c;margin:14px 0 0 4px;vertical-align:middle}
.h1{display:inline-block;vertical-align:middle;margin-left:20px;font:900 46px/1.15 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.06em}
.msg{margin-top:20px;font:600 19px/1.6 'Noto Serif JP',serif;color:#3a2a1a}
.dates{margin-top:16px;font:900 52px/1 'Noto Serif JP',serif;letter-spacing:.02em}
.dates em{font-style:normal;display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:50%;background:#c8202a;color:#fff;font:700 20px 'Noto Sans JP';vertical-align:10px;margin:0 6px 0 4px}
.dates i{font-style:normal;font-size:34px;margin:0 6px;vertical-align:8px;color:#8a6a2a}
.time{margin-top:16px;font:900 44px 'Noto Serif JP',serif}
.time small{font:700 16px 'Noto Sans JP';color:#6b5a45;margin-right:10px;vertical-align:10px;letter-spacing:.1em}
.note{margin-top:4px;font:500 13px 'Noto Sans JP';color:#6b5a45}
.owner{position:absolute;left:40px;top:96px;height:470px}
.ol{position:absolute;left:62px;top:536px;background:#1b1a19;color:#f4e4c4;font:700 13px 'Noto Sans JP';letter-spacing:.3em;padding:5px 12px 5px 16px;border-radius:4px}
.rule{position:absolute;top:578px;left:66px;right:66px;text-align:center;border-top:2px solid #b8923c}
.rule span{position:relative;top:-15px;background:#f4e4c4;padding:0 18px;font:900 20px 'Noto Serif JP',serif;letter-spacing:.3em;color:#8a2a1a}
.menu{position:absolute;top:606px;left:66px;right:66px;display:flex;gap:20px}
.dish{flex:1;text-align:center}
.dish img{width:100%;aspect-ratio:3/2;object-fit:cover;border:3px solid #b8923c;border-radius:10px;display:block}
.dish h3{font:900 24px 'Noto Serif JP',serif;margin-top:8px;letter-spacing:.08em}
.dish p{white-space:nowrap;font:500 13px 'Noto Sans JP';color:#4a3a2a}
.more{width:100%;aspect-ratio:1/1;border:3px solid #b8923c;border-radius:10px;background:radial-gradient(circle at 50% 40%,#d22a30,#8f1218);color:#f4e4c4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.more .en{font:600 italic 26px 'Playfair Display',serif;color:#f6dc9c;letter-spacing:.08em}
.more .jp{font:900 25px/1.5 'Noto Serif JP',serif;letter-spacing:.1em}
.more .dots{color:#e9c77a;letter-spacing:.5em;font-size:14px}
.dtxt{position:absolute;top:832px;left:0;right:0;text-align:center;font:900 30px 'Noto Serif JP',serif;letter-spacing:.08em}
.dtxt span{font-size:22px;color:#c8202a;margin-left:10px;letter-spacing:.15em}
.alc{position:absolute;top:878px;left:0;right:0;text-align:center;font:700 15px 'Noto Sans JP';color:#4a3a2a;letter-spacing:.05em}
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
<div class="kohaku" style="top:0"></div><div class="kohaku" style="bottom:0"></div><div class="f1"></div><div class="f2"></div>
<div class="kinga">謹賀新年</div>
${ume('#c8202a',34,700,70,10)}${ume('#d9a640',22,738,104,30)}${ume('#c8202a',26,300,290,-12)}${ume('#d9a640',18,700,470,20)}${ume('#c8202a',24,44,1068,15)}${ume('#d9a640',16,74,1060,40)}
<div class="brand">BIRDIE HOUSE<small>OSAKA YAKITORI DINING</small></div>
<img class="owner" src="${img('owner_left.png')}">
<div class="ol">OWNER</div>
<div class="left">
  <div class="ny">2027 NEW YEAR</div>
  <div><span class="sunw"><span class="sun" style="margin:14px 4px">新春</span></span><span class="h1">オーナー<br>特別営業</span></div>
  <div class="msg">オーナー自らお迎えする、<br>新春だけの二日間。</div>
  <div class="dates">1/2<em>土</em><i>・</i>1/3<em>日</em></div>
  <div class="time"><small>営業時間</small>15:00〜22:00</div>
  <div class="note">※営業時間は変更になる場合があります</div>
</div>
<div class="rule"><span>✦ 新春の特別メニュー ✦</span></div>
<div class="menu">
  <div class="dish"><img src="${img('illust_kagoyaki.png')}"></div>
  <div class="dish"><img src="${img('illust_oden.png')}"></div>
</div>
<div class="dtxt">炭火籠焼き、おでん<span>などなど</span></div>
<div class="alc">お好きなものを、お好きなだけ。すべて単品でご注文いただけます</div>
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
