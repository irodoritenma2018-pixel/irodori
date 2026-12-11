// 1/2・1/3 新春オーナー特別営業 店内POP（A4縦）
// 素材（人物写真・イラスト）は clients/birdie-house/assets/pop/（git管理外）。出力も同じ場所
const { chromium } = require('playwright');
const fs = require('fs');
const A = '/home/user/irodori/clients/birdie-house/assets/pop';
const img = f => `data:image/png;base64,${fs.readFileSync(`${A}/${f}`).toString('base64')}`;
const P = [0, 72, 144, 216, 288], rad = d => d * Math.PI / 180;
const ume = (c, sz, x, y, r = 0) => `<svg class="deco" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;transform:rotate(${r}deg)" viewBox="-50 -50 100 100">${P.map(a => `<circle cx="${Math.sin(rad(a)) * 24}" cy="${-Math.cos(rad(a)) * 24}" r="22" fill="${c}"/>`).join('')}<circle r="10" fill="#f6dc9c"/></svg>`;
// 門松
const kado = (x, y, h, flip) => `<svg class="deco" style="left:${x}px;top:${y}px;height:${h}px;${flip ? 'transform:scaleX(-1)' : ''}" viewBox="0 0 130 180">
 <g fill="#2f5e2a">${[[20,112],[34,100],[100,104],[112,116],[60,96],[82,98]].map(([cx,cy])=>`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="9"/>`).join('')}</g>
 <g stroke="#1f4a1e" stroke-width="1.4">${[[20,112],[34,100],[100,104],[112,116],[60,96],[82,98]].map(([cx,cy])=>[-14,-7,0,7,14].map(d=>`<line x1="${cx}" y1="${cy}" x2="${cx+d}" y2="${cy-10}"/>`).join('')).join('')}</g>
 ${[[30,52,40],[52,74,10],[74,96,30]].map(([a,b,t])=>`<polygon points="${a},${t+16} ${b},${t} ${b},135 ${a},135" fill="#4f8a3c" stroke="#2f5e2a" stroke-width="1.5"/><polygon points="${a},${t+16} ${b},${t} ${b-3},${t+5} ${a+3},${t+18}" fill="#d8e6a8"/><line x1="${a}" y1="${t+60}" x2="${b}" y2="${t+60}" stroke="#2f5e2a" stroke-width="2"/><line x1="${a+6}" y1="${t+30}" x2="${a+6}" y2="130" stroke="#7fb06a" stroke-width="2"/>`).join('')}
 <polygon points="16,128 114,128 106,178 24,178" fill="#c9a24a" stroke="#8a6a2a" stroke-width="1.5"/>
 ${[140,152,164].map(yy=>`<line x1="18" y1="${yy}" x2="112" y2="${yy}" stroke="#8a6a2a" stroke-width="2"/>`).join('')}
 <path d="M20 146 Q65 156 110 146" stroke="#c8202a" stroke-width="4" fill="none"/><path d="M20 151 Q65 161 110 151" stroke="#fff" stroke-width="3" fill="none"/>
</svg>`;
// 笹
const sasa = (x, y, w, r) => `<svg class="deco" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)" viewBox="0 0 120 80"><path d="M5 70 Q60 50 115 10" stroke="#2f5e2a" stroke-width="2.5" fill="none"/>${[[30,60,-30],[55,48,-55],[75,36,-20],[95,24,-60],[62,44,10]].map(([cx,cy,a])=>`<ellipse cx="${cx}" cy="${cy}" rx="22" ry="6" fill="#4f8a3c" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</svg>`;
const seigaiha = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><g fill="none" stroke="#b8923c" stroke-opacity=".22" stroke-width="1.2">${[0,60,30].map((cx,i)=>[26,19,12,5].map(r=>`<circle cx="${cx}" cy="${i<2?30:15}" r="${r}"/>`).join('')).join('')}</g></svg>`);

const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700;900&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
*{box-sizing:border-box;margin:0}
body{width:794px;height:1123px;background:#f4e4c4 url("${seigaiha}");color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP',sans-serif}
.kohaku{position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(90deg,#c8202a 0 22px,#fffaf0 22px 44px)}
.f1{position:absolute;inset:22px;border:3px solid #b8923c;border-radius:18px}
.f2{position:absolute;inset:31px;border:1px solid #b8923c;border-radius:12px}
.deco{position:absolute;z-index:2}
.owner{position:absolute;left:44px;top:84px;height:400px;z-index:1}
.ol{position:absolute;left:58px;top:452px;background:#1b1a19;color:#f4e4c4;font:700 12px 'Noto Sans JP';letter-spacing:.3em;padding:4px 10px 4px 14px;border-radius:4px;z-index:3}
.kinga{position:absolute;top:58px;left:52px;writing-mode:vertical-rl;font:900 22px 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.25em;background:#f4e4c4;padding:8px 3px;border-top:2px solid #b8923c;border-bottom:2px solid #b8923c;z-index:3}
.right{position:absolute;top:56px;left:300px;right:58px}
.brand{font:700 21px 'Playfair Display',serif;letter-spacing:.2em}
.brand small{display:block;font:600 10px 'Noto Serif JP',serif;color:#8a6a2a;letter-spacing:.4em;margin-top:2px}
.ttl{display:flex;align-items:center;gap:20px;margin-top:22px}
.sunw{position:relative;isolation:isolate;flex:none}
.sunw::before{content:'';position:absolute;left:50%;top:50%;width:180px;height:180px;margin:-90px 0 0 -90px;opacity:.75;background:repeating-conic-gradient(#d9a640 0 5deg,transparent 5deg 15deg);-webkit-mask:radial-gradient(circle,#000 40%,transparent 70%);z-index:-1}
.sun{display:flex;align-items:center;justify-content:center;width:104px;height:104px;border-radius:50%;background:#c8202a;color:#f4e4c4;font:900 38px 'Noto Serif JP',serif;box-shadow:0 0 0 5px #f4e4c4,0 0 0 7px #b8923c}
.h1{font:900 46px/1.12 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.06em}
.msg{margin-top:18px;font:600 17px/1.6 'Noto Serif JP',serif;color:#3a2a1a}
.dates{margin-top:10px;font:900 50px/1 'Noto Serif JP',serif}
.dates em{font-style:normal;display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border-radius:50%;background:#c8202a;color:#fff;font:700 19px 'Noto Sans JP';vertical-align:10px;margin:0 4px}
.dates i{font-style:normal;font-size:30px;margin:0 4px;vertical-align:8px;color:#8a6a2a}
.time{margin-top:10px;font:900 40px 'Noto Serif JP',serif}
.time small{font:700 15px 'Noto Sans JP';color:#6b5a45;margin-right:10px;vertical-align:9px;letter-spacing:.1em}
.note{font:500 12px 'Noto Sans JP';color:#6b5a45}
/* ドリンク */
.drk{position:absolute;top:500px;left:46px;right:46px;height:220px;background:radial-gradient(ellipse at 50% 40%,#d8262e,#a8141b);border-radius:16px;box-shadow:inset 0 0 0 6px #a8141b,inset 0 0 0 9px #e9c77a,0 6px 0 #7a0f14;color:#fbf0d8;text-align:center;z-index:2}
.drk .tag{position:absolute;top:22px;left:50%;transform:translateX(-50%);font:900 20px 'Noto Serif JP',serif;letter-spacing:.4em;color:#f6dc9c;padding:4px 18px 4px 26px;border-top:2px solid #e9c77a;border-bottom:2px solid #e9c77a}
.drk .main{position:absolute;top:58px;left:0;right:0;font:900 52px 'Noto Serif JP',serif;letter-spacing:.04em;white-space:nowrap}
.drk .main b{font-size:150px;line-height:1;letter-spacing:-.02em;margin:0 6px 0 14px;color:#fff6dc;text-shadow:3px 3px 0 #7a0f14;vertical-align:-14px}
.drk .main span{font-size:60px}
.drk .ex{position:absolute;top:28px;left:36px;font:500 13px 'Noto Sans JP';color:#f6dc9c}
.badge{position:absolute;top:470px;right:30px;width:112px;height:112px;border-radius:50%;background:#f6dc9c;border:3px solid #b8923c;box-shadow:0 0 0 4px #f4e4c4;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(10deg);z-index:4;color:#a8141b}
.badge small{font:700 15px 'Noto Sans JP';letter-spacing:.1em}
.badge b{font:900 34px/1 'Noto Serif JP',serif}
/* 料理 */
.food{position:absolute;top:742px;left:58px;right:58px;display:flex;align-items:center;gap:18px}
.food img{width:150px;aspect-ratio:3/2;object-fit:cover;border:3px solid #b8923c;border-radius:10px;flex:none}
.ft{flex:1;text-align:center}
.ft .hd{font:900 15px 'Noto Serif JP',serif;letter-spacing:.3em;color:#8a2a1a}
.ft .nm{font:900 30px/1.3 'Noto Serif JP',serif;margin-top:4px;letter-spacing:.04em}
.ft .nm span{color:#c8202a;font-size:24px;letter-spacing:.3em}
.ft .al{font:700 14px 'Noto Sans JP';color:#4a3a2a;margin-top:6px}
/* 下 */
.bot{position:absolute;top:908px;left:0;right:0;text-align:center}
.bot .reg{font:700 18px 'Noto Sans JP'}
.bot .reg span{display:inline-block;background:#1b1a19;color:#f4e4c4;font-size:15px;padding:2px 10px;border-radius:4px;margin-right:10px}
.bot .rsv{margin-top:14px;font:500 14px 'Noto Sans JP'}
.bot .rsv b{display:block;font:700 30px 'Noto Sans JP';letter-spacing:.04em}
.foot{position:absolute;bottom:44px;left:0;right:0;text-align:center;font:600 italic 13px 'Playfair Display',serif;letter-spacing:.3em;color:#8a6a2a}
</style></head><body>
<div class="kohaku" style="top:0"></div><div class="kohaku" style="bottom:0"></div><div class="f1"></div><div class="f2"></div>
<div class="kinga">謹賀新年</div>
<img class="owner" src="${img('owner_left.png')}"><div class="ol">OWNER</div>
${sasa(640, 40, 110, 20)}${ume('#c8202a', 30, 700, 104, 10)}${ume('#d9a640', 20, 734, 136, 30)}
<div class="right">
  <div class="brand">BIRDIE HOUSE<small>OSAKA YAKITORI DINING</small></div>
  <div class="ttl"><div class="sunw"><div class="sun">新春</div></div><div class="h1">オーナー<br>特別営業</div></div>
  <div class="msg">オーナー自らお迎えする、新春だけの二日間。</div>
  <div class="dates">1/2<em>土</em><i>・</i>1/3<em>日</em></div>
  <div class="time"><small>営業時間</small>15:00〜22:00</div>
  <div class="note">※営業時間は変更になる場合があります</div>
</div>
<div class="drk"><div class="tag">新春特価</div><div class="main">全ドリンク<b>500</b><span>円</span></div><div class="ex">※一部対象外</div></div>
<div class="badge"><small>突き出し</small><b>なし</b></div>
<div class="food">
  <img src="${img('illust_kagoyaki.png')}">
  <div class="ft"><div class="hd">✦ 新春の特別メニュー ✦</div><div class="nm">炭火籠焼き、おでん<br><span>などなど</span></div><div class="al">すべて単品で、お好きなものをお好きなだけ。</div></div>
  <img src="${img('illust_oden.png')}">
</div>
<div class="bot"><div class="reg"><span>1/4(月)</span>より通常営業</div><div class="rsv">ご予約はお電話・Instagram DMで<b>070-8499-7077</b></div></div>
${kado(40, 905, 170, false)}${kado(624, 905, 170, true)}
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
