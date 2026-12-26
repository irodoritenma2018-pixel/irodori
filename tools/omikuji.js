// 新春運試しおみくじキャンペーン（2027/1/4〜1/6）: おみくじ紙100枚(PDF)・ストーリーズ・店内POP(A4)
// 出力: clients/birdie-house/omikuji/
const { chromium } = require('playwright');
const OUT = '/home/user/irodori/clients/birdie-house/omikuji';
const NAME1 = '大吉でドリンク代無料！', NAME2 = '新春運試しおみくじキャンペーン';
const COUNTS = { 大吉: 3, 中吉: 5, 小吉: 10, 吉: 82 };
const PRIZE = {
  大吉: { p: '組の皆さま全員<br><b>本日のドリンク代<br>全額無料</b>', n: '※ボトルは除きます', f: [['願望', 'すべて叶う'], ['商売', '大繁盛'], ['待ち人', '隣の席にあり'], ['酒', '今宵は心ゆくまで']] },
  中吉: { p: '組の皆さま全員に<br><b>ドリンク1杯無料</b><br>＋北京ダック1貫', n: '※780円以下のドリンク（ボトル不可）', f: [['願望', 'おおむね叶う'], ['仕事', '上り調子'], ['恋愛', '焼き加減が肝心'], ['酒', 'ほどよく進む']] },
  小吉: { p: '組の皆さま全員に<br><b>ドリンク1杯無料</b><br>＋次回ドリンク1杯券', n: '※780円以下のドリンク（ボトル不可）<br>次回券はこのおみくじをお持ちください（1/31まで）', f: [['願望', '少しずつ叶う'], ['仕事', '炭火のごとく焦らず'], ['金運', '次の一杯に福あり'], ['酒', '次回また吉']] },
  吉: { p: '組の皆さま全員に<br><b>ドリンク1杯無料</b>', n: '※780円以下のドリンク（ボトル不可）', f: [['願望', '叶う兆しあり'], ['健康', 'よく食べよく笑え'], ['縁', 'カウンターに良縁あり'], ['酒', 'まずは一杯、乾杯を']] },
};
const P = [0, 72, 144, 216, 288], rad = d => d * Math.PI / 180;
const ume = (c, sz, x, y, r = 0) => `<svg class="deco" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;transform:rotate(${r}deg)" viewBox="-50 -50 100 100">${P.map(a => `<circle cx="${Math.sin(rad(a)) * 24}" cy="${-Math.cos(rad(a)) * 24}" r="22" fill="${c}"/>`).join('')}<circle r="10" fill="#f6dc9c"/></svg>`;
const kado = (x, y, h, flip) => `<svg class="deco" style="left:${x}px;top:${y}px;height:${h}px;${flip ? 'transform:scaleX(-1)' : ''}" viewBox="0 0 130 180">
 <g fill="#2f5e2a">${[[20,112],[34,100],[100,104],[112,116],[60,96],[82,98]].map(([cx,cy])=>`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="9"/>`).join('')}</g>
 ${[[30,52,40],[52,74,10],[74,96,30]].map(([a,b,t])=>`<polygon points="${a},${t+16} ${b},${t} ${b},135 ${a},135" fill="#4f8a3c" stroke="#2f5e2a" stroke-width="1.5"/><polygon points="${a},${t+16} ${b},${t} ${b-3},${t+5} ${a+3},${t+18}" fill="#d8e6a8"/><line x1="${a}" y1="${t+60}" x2="${b}" y2="${t+60}" stroke="#2f5e2a" stroke-width="2"/>`).join('')}
 <polygon points="16,128 114,128 106,178 24,178" fill="#c9a24a" stroke="#8a6a2a" stroke-width="1.5"/>
 ${[140,152,164].map(yy=>`<line x1="18" y1="${yy}" x2="112" y2="${yy}" stroke="#8a6a2a" stroke-width="2"/>`).join('')}
 <path d="M20 146 Q65 156 110 146" stroke="#c8202a" stroke-width="4" fill="none"/><path d="M20 151 Q65 161 110 151" stroke="#fff" stroke-width="3" fill="none"/></svg>`;
const seigaiha = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><g fill="none" stroke="#b8923c" stroke-opacity=".22" stroke-width="1.2">${[0,60,30].map((cx,i)=>[26,19,12,5].map(r=>`<circle cx="${cx}" cy="${i<2?30:15}" r="${r}"/>`).join('')).join('')}</g></svg>`);
const FONT = `@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600;900&family=Noto+Sans+JP:wght@500;700;900&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');*{box-sizing:border-box;margin:0}.deco{position:absolute;z-index:2}`;

// ---- おみくじ紙: 63x88mm を A4 に 3x3 ----
const slip = k => { const d = PRIZE[k], big = k === '大吉';
  return `<div class="slip ${big ? 'gold' : ''}"><div class="in">
  <div class="hd">BIRDIE HOUSE<small>新春運試しおみくじ</small></div>
  <div class="un">${k.split('').join('<br>')}</div>
  <div class="fo">${d.f.map(([a, b]) => `<div><i>${a}</i>${b}</div>`).join('')}</div>
  <div class="pr">${d.p}</div><div class="nt">${d.n}</div>
  <div class="ft">スタッフにお見せください ／ 1/4〜1/6 当日限り<br>組の中で一番いい運勢の特典をお受けいただけます</div></div></div>`; };
const slips = Object.entries(COUNTS).flatMap(([k, n]) => Array(n).fill(k));
const pages = []; for (let i = 0; i < slips.length; i += 9) pages.push(slips.slice(i, i + 9));
const slipHtml = `<html><head><style>${FONT}
@page{size:A4;margin:0}body{font-family:'Noto Sans JP'}
.page{width:210mm;height:297mm;padding:16.5mm 10.5mm;display:grid;grid-template-columns:repeat(3,63mm);grid-template-rows:repeat(3,88mm);page-break-after:always}
.slip{border:.2mm dashed #999;padding:2.2mm;background:#fff}
.in{height:100%;border:.6mm solid #c8202a;outline:.25mm solid #b8923c;outline-offset:-1.3mm;background:#fbf3e4 url("${seigaiha}");background-size:12mm 6mm;position:relative;padding:3mm 3mm 0}
.gold .in{background:#f6dc9c url("${seigaiha}");background-size:12mm 6mm}
.hd{text-align:center;font:700 3.2mm 'Playfair Display',serif;letter-spacing:.15em}.hd small{display:block;font:900 2.6mm 'Noto Serif JP';color:#c8202a;letter-spacing:.2em;margin-top:.5mm}
.un{position:absolute;left:3.5mm;top:11mm;width:13mm;background:#c8202a;color:#fff;text-align:center;font:900 9.5mm/1.1 'Noto Serif JP';padding:2mm 0;border-radius:1mm}
.gold .un{background:#1b1a19;color:#f6dc9c}
.fo{margin:3mm 0 0 15.5mm;font:700 2.5mm/1.65 'Noto Serif JP'}.fo i{font-style:normal;color:#8a2a1a;margin-right:1.5mm}
.pr{margin:3mm 0 0 15.5mm;font:700 2.6mm/1.4 'Noto Sans JP';color:#1b1a19;border-top:.3mm solid #b8923c;padding-top:2mm}.pr b{font:900 3.4mm/1.3 'Noto Serif JP';color:#c8202a}
.nt{margin:1mm 0 0 15.5mm;font:500 1.8mm/1.4 'Noto Sans JP';color:#6b5a45}
.ft{position:absolute;left:2mm;right:2mm;bottom:2.5mm;text-align:center;font:700 1.75mm/1.5 'Noto Sans JP';color:#4a3a2a;border-top:.2mm solid #b8923c;padding-top:1.2mm}
</style></head><body>${pages.map(pg => `<div class="page">${pg.map(slip).join('')}</div>`).join('')}</body></html>`;

// ---- 共通の中身（ストーリーズ・POP） ----
const table = `<table class="tb">${[['大吉', '組全員　本日のドリンク代 <b>全額無料</b>', '3本'], ['中吉', '組全員に1杯無料 ＋ 北京ダック1貫', '5本'], ['小吉', '組全員に1杯無料 ＋ 次回ドリンク1杯券', '10本'], ['吉', '組全員に1杯無料', '']].map(([a, b, c]) => `<tr class="${a === '大吉' ? 'top' : ''}"><th>${a}</th><td>${b}</td><td class="c">${c}</td></tr>`).join('')}</table>`;
const common = `.kohaku{position:absolute;left:0;right:0;background:repeating-linear-gradient(90deg,#c8202a 0 var(--k),#fffaf0 var(--k) calc(var(--k)*2))}
body{background:#f4e4c4 url("${seigaiha}");color:#1b1a19;position:relative;overflow:hidden;font-family:'Noto Sans JP'}
.c{position:absolute;left:0;right:0;text-align:center}
.tb{border-collapse:separate;border-spacing:0 var(--g);width:100%}
.tb th{background:#c8202a;color:#fff;font-family:'Noto Serif JP';font-weight:900;border-radius:8px 0 0 8px}
.tb td{background:#fffaf0;border-top:2px solid #b8923c;border-bottom:2px solid #b8923c;font-weight:700}
.tb td.c{position:static;border-right:2px solid #b8923c;border-radius:0 8px 8px 0;color:#8a6a2a;text-align:center}
.tb td b{color:#c8202a;font-family:'Noto Serif JP'}
.tb tr.top th{background:#1b1a19;color:#f6dc9c}.tb tr.top td{background:#f6dc9c}`;

const storyHtml = `<html><head><style>${FONT}${common}
body{width:1080px;height:1920px;--k:30px;--g:14px}
.f1{position:absolute;inset:34px;border:4px solid #b8923c;border-radius:26px}
.brand{top:250px;font:700 32px 'Playfair Display',serif;letter-spacing:.24em}
.n1{top:315px;font:900 74px 'Noto Serif JP',serif;color:#c8202a;letter-spacing:.02em}
.n1 span{display:inline-block;background:#1b1a19;color:#f6dc9c;padding:0 18px;border-radius:10px;margin-right:6px}
.n2{top:420px;font:900 50px 'Noto Serif JP',serif;letter-spacing:.06em}
.mk{top:520px;left:50%;transform:translateX(-50%);width:300px;height:300px;right:auto}
.box{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#d8262e,#a8141b);box-shadow:0 0 0 10px #f4e4c4,0 0 0 14px #b8923c;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff6dc}
.box small{font:900 30px 'Noto Serif JP';letter-spacing:.3em;color:#f6dc9c}
.box b{font:900 120px/1 'Noto Serif JP';text-shadow:3px 3px 0 #7a0f14}
.dt{top:860px;font:900 64px 'Noto Serif JP'}
.dt em{font-style:normal;display:inline-block;width:52px;height:52px;line-height:52px;border-radius:50%;background:#c8202a;color:#fff;font:700 28px 'Noto Sans JP';vertical-align:12px;margin:0 6px}
.dt i{font-style:normal;font-size:40px;color:#8a6a2a}
.dt small{display:block;font:700 28px 'Noto Sans JP';color:#6b5a45;margin-top:4px}
.how{top:1010px;font:900 34px/1.5 'Noto Serif JP'}.how b{color:#c8202a}
.tw{position:absolute;top:1130px;left:90px;right:90px}
.tb th{font-size:40px;width:120px;padding:18px 0}.tb td{font-size:28px;padding:0 18px}.tb td.c{font-size:24px;width:80px;padding:0}
.nt{top:1592px;font:700 24px/1.6 'Noto Sans JP';color:#4a3a2a}
</style></head><body>
<div class="kohaku" style="top:0;height:18px"></div><div class="kohaku" style="bottom:0;height:18px"></div><div class="f1"></div>
${ume('#c8202a', 50, 110, 520, 10)}${ume('#d9a640', 32, 170, 590, 30)}${ume('#c8202a', 50, 920, 520, -10)}${ume('#d9a640', 32, 880, 600, 20)}
${kado(50, 1700, 175, false)}${kado(900, 1700, 175, true)}
<div class="c brand">BIRDIE HOUSE</div>
<div class="c n1"><span>大吉</span>でドリンク代無料！</div>
<div class="c n2">新春運試しおみくじキャンペーン</div>
<div class="c mk"><div class="box"><small>おみくじ</small><b>大吉</b></div></div>
<div class="c dt">1/4<em>月</em><i>・</i>5<em>火</em><i>・</i>6<em>水</em><small>3日間だけ ／ 17:00〜23:30</small></div>
<div class="c how">ご来店の皆さま <b>1人1枚</b> 引いて、<br>組で<b>一番いい運勢</b>の特典をプレゼント</div>
<div class="tw">${table}</div>
<div class="c nt">ハズレなし！吉でも全員に1杯無料<br>※1杯無料は780円以下のドリンク（ボトル不可）　※数に限りがあります<br>ご予約：お電話 070-8499-7077・Instagram DM・TableCheck</div>
</body></html>`;

const popHtml = `<html><head><style>${FONT}${common}
@page{size:A4;margin:0}
body{width:794px;height:1123px;--k:22px;--g:9px}
.f1{position:absolute;inset:22px;border:3px solid #b8923c;border-radius:18px}.f2{position:absolute;inset:31px;border:1px solid #b8923c;border-radius:12px}
.brand{top:58px;font:700 22px 'Playfair Display',serif;letter-spacing:.22em}
.n1{top:100px;font:900 54px 'Noto Serif JP',serif;color:#c8202a}
.n1 span{display:inline-block;background:#1b1a19;color:#f6dc9c;padding:0 12px;border-radius:8px;margin-right:4px}
.n2{top:178px;font:900 36px 'Noto Serif JP',serif;letter-spacing:.06em}
.mk{top:240px;left:50%;transform:translateX(-50%);width:200px;height:200px;right:auto}
.box{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#d8262e,#a8141b);box-shadow:0 0 0 7px #f4e4c4,0 0 0 10px #b8923c;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff6dc}
.box small{font:900 21px 'Noto Serif JP';letter-spacing:.3em;color:#f6dc9c}.box b{font:900 84px/1 'Noto Serif JP';text-shadow:3px 3px 0 #7a0f14}
.dt{top:462px;font:900 46px 'Noto Serif JP'}
.dt em{font-style:normal;display:inline-block;width:38px;height:38px;line-height:38px;border-radius:50%;background:#c8202a;color:#fff;font:700 20px 'Noto Sans JP';vertical-align:9px;margin:0 4px}
.dt i{font-style:normal;font-size:30px;color:#8a6a2a}
.how{top:536px;font:900 23px/1.55 'Noto Serif JP'}.how b{color:#c8202a}
.tw{position:absolute;top:596px;left:70px;right:70px}
.tb th{font-size:28px;width:90px;padding:12px 0}.tb td{font-size:19px;padding:0 14px}.tb td.c{font-size:16px;width:60px;padding:0}
.nt{top:905px;font:700 15px/1.7 'Noto Sans JP';color:#4a3a2a}
.foot{bottom:42px;font:600 italic 13px 'Playfair Display',serif;letter-spacing:.3em;color:#8a6a2a}
</style></head><body>
<div class="kohaku" style="top:0;height:12px"></div><div class="kohaku" style="bottom:0;height:12px"></div><div class="f1"></div><div class="f2"></div>
${ume('#c8202a', 36, 210, 280, 10)}${ume('#d9a640', 22, 250, 328, 30)}${ume('#c8202a', 36, 548, 280, -10)}${ume('#d9a640', 22, 524, 334, 20)}
${kado(44, 960, 130, false)}${kado(656, 960, 130, true)}
<div class="c brand">BIRDIE HOUSE</div>
<div class="c n1"><span>大吉</span>でドリンク代無料！</div>
<div class="c n2">新春運試しおみくじキャンペーン</div>
<div class="c mk"><div class="box"><small>おみくじ</small><b>大吉</b></div></div>
<div class="c dt">1/4<em>月</em><i>・</i>5<em>火</em><i>・</i>6<em>水</em></div>
<div class="c how">ご来店の皆さま <b>1人1枚</b> 引いて、組で<b>一番いい運勢</b>の特典をプレゼント</div>
<div class="tw">${table}</div>
<div class="c nt">ハズレなし！吉でも全員に1杯無料<br>※1杯無料は780円以下のドリンク（ボトル不可）<br>※大吉のドリンク代無料はボトルを除きます　※数に限りがあります</div>
<div class="c foot">粋に、遊ぶ。 — STAY PLAYFUL.</div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(slipHtml, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: `${OUT}/omikuji_slips_100.pdf`, format: 'A4', printBackground: true });
  await p.setViewportSize({ width: 794, height: 1123 });
  await p.screenshot({ path: `${OUT}/omikuji_slips_p1.png` });
  const s = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await s.setContent(storyHtml, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await s.evaluate(() => document.fonts.ready);
  await s.screenshot({ path: `${OUT}/omikuji_story.png` });
  const q = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3 });
  await q.setContent(popHtml, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await q.evaluate(() => document.fonts.ready);
  await q.screenshot({ path: `${OUT}/omikuji_pop_A4.png` });
  await q.pdf({ path: `${OUT}/omikuji_pop_A4.pdf`, width: '210mm', height: '297mm', printBackground: true, pageRanges: '1' });
  await b.close();
})();
