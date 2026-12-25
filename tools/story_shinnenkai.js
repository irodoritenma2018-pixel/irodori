// 1月 新年会クーポン（A 1杯目サービス／B 飲み放題2,500円）のストーリーズ 1080x1920
const { chromium } = require('playwright');
const out = '/home/user/irodori/clients/birdie-house/assets/story/story_shinnenkai_2027-01.png';
const P = [0, 72, 144, 216, 288], rad = d => d * Math.PI / 180;
const ume = (c, sz, x, y, r = 0) => `<svg class="deco" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;transform:rotate(${r}deg)" viewBox="-50 -50 100 100">${P.map(a => `<circle cx="${Math.sin(rad(a)) * 24}" cy="${-Math.cos(rad(a)) * 24}" r="22" fill="${c}"/>`).join('')}<circle r="10" fill="#f6dc9c"/></svg>`;
const kado = (x, y, h, flip) => `<svg class="deco" style="left:${x}px;top:${y}px;height:${h}px;${flip ? 'transform:scaleX(-1)' : ''}" viewBox="0 0 130 180">
 <g fill="#2f5e2a">${[[20,112],[34,100],[100,104],[112,116],[60,96],[82,98]].map(([cx,cy])=>`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="9"/>`).join('')}</g>
 ${[[30,52,40],[52,74,10],[74,96,30]].map(([a,b,t])=>`<polygon points="${a},${t+16} ${b},${t} ${b},135 ${a},135" fill="#4f8a3c" stroke="#2f5e2a" stroke-width="1.5"/><polygon points="${a},${t+16} ${b},${t} ${b-3},${t+5} ${a+3},${t+18}" fill="#d8e6a8"/><line x1="${a}" y1="${t+60}" x2="${b}" y2="${t+60}" stroke="#2f5e2a" stroke-width="2"/>`).join('')}
 <polygon points="16,128 114,128 106,178 24,178" fill="#c9a24a" stroke="#8a6a2a" stroke-width="1.5"/>
 ${[140,152,164].map(yy=>`<line x1="18" y1="${yy}" x2="112" y2="${yy}" stroke="#8a6a2a" stroke-width="2"/>`).join('')}
 <path d="M20 146 Q65 156 110 146" stroke="#c8202a" stroke-width="4" fill="none"/><path d="M20 151 Q65 161 110 151" stroke="#fff" stroke-width="3" fill="none"/></svg>`;
const sasa = (x, y, w, r) => `<svg class="deco" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)" viewBox="0 0 120 80"><path d="M5 70 Q60 50 115 10" stroke="#2f5e2a" stroke-width="2.5" fill="none"/>${[[30,60,-30],[55,48,-55],[75,36,-20],[95,24,-60],[62,44,10]].map(([cx,cy,a])=>`<ellipse cx="${cx}" cy="${cy}" rx="22" ry="6" fill="#4f8a3c" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</svg>`;
const seigaiha = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40" viewBox="0 0 60 30"><g fill="none" stroke="#b8923c" stroke-opacity=".22" stroke-width="1.2">${[0,60,30].map((cx,i)=>[26,19,12,5].map(r=>`<circle cx="${cx}" cy="${i<2?30:15}" r="${r}"/>`).join('')).join('')}</g></svg>`);

const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700;900&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;background:#f4e4c4 url("${seigaiha}");color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP',sans-serif}
.kohaku{position:absolute;left:0;right:0;height:18px;background:repeating-linear-gradient(90deg,#c8202a 0 30px,#fffaf0 30px 60px)}
.f1{position:absolute;inset:34px;border:4px solid #b8923c;border-radius:26px}
.f2{position:absolute;inset:46px;border:1.5px solid #b8923c;border-radius:18px}
.deco{position:absolute;z-index:2}
.c{position:absolute;left:0;right:0;text-align:center}
.brand{top:250px;font:700 34px 'Playfair Display',serif;letter-spacing:.24em}
.brand small{display:block;font:600 15px 'Noto Serif JP',serif;color:#8a6a2a;letter-spacing:.45em;margin-top:4px}
.ttlw{top:340px}
.ttl{display:inline-block;position:relative;isolation:isolate;font:900 170px/1 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.06em;text-shadow:4px 4px 0 #f6dc9c}
.ttl::before{content:'';position:absolute;left:50%;top:50%;width:640px;height:640px;margin:-320px 0 0 -320px;opacity:.55;background:repeating-conic-gradient(#d9a640 0 4deg,transparent 4deg 12deg);-webkit-mask:radial-gradient(circle,#000 25%,transparent 62%);z-index:-1}
.sub{top:530px;font:900 46px 'Noto Serif JP',serif;letter-spacing:.2em}
.rib{top:620px;left:110px;right:110px;background:#1b1a19;color:#f6dc9c;font:900 40px 'Noto Serif JP',serif;letter-spacing:.08em;padding:16px 0;border-radius:8px}
.rib b{color:#fff;font-size:52px;margin:0 4px}
.card{position:absolute;left:110px;right:110px;border-radius:22px;text-align:center}
.a{top:765px;height:218px;background:#fffaf0;border:4px solid #b8923c}
.b{top:1090px;height:330px;background:radial-gradient(ellipse at 50% 40%,#d8262e,#a8141b);box-shadow:inset 0 0 0 7px #a8141b,inset 0 0 0 10px #e9c77a,0 8px 0 #7a0f14;color:#fbf0d8}
.lab{position:absolute;top:-26px;left:50%;transform:translateX(-50%);font:900 30px 'Noto Serif JP',serif;letter-spacing:.2em;padding:6px 28px 6px 34px;border-radius:30px}
.a .lab{background:#b8923c;color:#fff}
.b .lab{top:-24px;background:#f6dc9c;color:#a8141b;border:3px solid #b8923c}
.a .t{padding-top:28px;font:900 34px 'Noto Serif JP',serif;letter-spacing:.06em}
.a .t2{font:900 70px/1.15 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.08em}
.b .t{padding-top:38px;font:900 64px 'Noto Serif JP',serif;letter-spacing:.12em}
.b .t2{font:900 122px/1 'Noto Serif JP',serif;color:#fff6dc;text-shadow:4px 4px 0 #7a0f14;letter-spacing:-.01em}
.b .t2 span{font-size:64px;margin-left:6px}
.b .n{font:700 24px 'Noto Sans JP';color:#f6dc9c;margin-top:10px;letter-spacing:.06em}
.a .n2{font:700 24px 'Noto Sans JP';color:#6b4a2a;margin-top:4px;letter-spacing:.04em}
.or{position:absolute;top:994px;left:50%;transform:translateX(-50%);width:84px;height:84px;border-radius:50%;background:#1b1a19;color:#f6dc9c;font:600 italic 36px 'Playfair Display',serif;display:flex;align-items:center;justify-content:center;z-index:3;box-shadow:0 0 0 5px #f4e4c4}
.cond{top:1440px;left:110px;right:110px;border-top:3px solid #b8923c;border-bottom:3px solid #b8923c;padding:12px 0}
.cond .big{font:900 40px 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.08em}
.cond .big i{font-style:normal;display:inline-block;background:#c8202a;color:#fff;border-radius:8px;padding:0 14px;margin-right:12px}
.cond p{font:700 25px/1.5 'Noto Sans JP';margin-top:8px}
.rsv{top:1578px;font:700 25px 'Noto Sans JP'}
.rsv b{display:block;font:900 50px/1.15 'Noto Sans JP';letter-spacing:.04em;margin-top:2px}
.rsv p{font:700 23px/1.5 'Noto Sans JP';margin-top:8px;color:#3a2a1a}
.rsv em{font-style:normal;color:#c8202a}
</style></head><body>
<div class="kohaku" style="top:0"></div><div class="kohaku" style="bottom:0"></div><div class="f1"></div><div class="f2"></div>
${sasa(80, 90, 170, -20)}${sasa(830, 90, 170, 20)}${ume('#c8202a', 46, 120, 300, 10)}${ume('#d9a640', 30, 170, 345, 30)}${ume('#c8202a', 46, 914, 300, -10)}${ume('#d9a640', 30, 880, 350, 20)}
${kado(50, 1660, 210, false)}${kado(878, 1660, 210, true)}
<div class="c brand">BIRDIE HOUSE<small>OSAKA YAKITORI DINING</small></div>
<div class="c ttlw"><span class="ttl">新年会</span></div>
<div class="c sub">のご予約に</div>
<div class="c rib"><b>4</b>名様以上で選べる、2つの特典</div>
<div class="card a"><div class="lab">特典 A</div><div class="t">乾杯の</div><div class="t2">1杯目サービス</div><div class="n2">780円以下のドリンク（ボトル不可）</div></div>
<div class="or">or</div>
<div class="card b"><div class="lab">特典 B</div><div class="t">飲み放題</div><div class="t2">2,500<span>円</span></div><div class="n">120分 ／ お任せセット（4,400円）にプラス</div></div>
<div class="c cond"><div class="big"><i>日〜水</i>限定　1/4〜1/31</div><p>4名様以上・要予約 ／ A・Bの併用不可 ／ ※一部対象外</p></div>
<div class="c rsv">ご予約はお電話・Instagram DM・TableCheckで<b>070-8499-7077</b><p>お電話・DMでは「特典A」「特典B」とお伝えください<br><em>TableCheck</em>の場合は、ご要望欄に<br>「特典A」または「特典B」とご記入のうえご予約ください</p></div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out });
  await b.close();
})();
