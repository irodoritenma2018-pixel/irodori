// 21:30以降（レイト）販促: 店頭看板(A3/A4)・店内POP(ハガキ)・ストーリーズ(1080x1920)
const { chromium } = require('playwright');
const OUT = process.argv[2];
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Bodoni+Moda:opsz,wght@6..96,500;6..96,700&family=Zen+Old+Mincho:wght@700;900&display=swap');`;
const base = `${FONTS}*{margin:0;padding:0;box-sizing:border-box}body{background:#efe0c4;color:#1b1a19;font-family:'Noto Sans JP';-webkit-print-color-adjust:exact;print-color-adjust:exact}
.mast{font-family:'Bodoni Moda';font-weight:500;color:#c8202a;text-align:center;line-height:.9;letter-spacing:-.01em}
.house{font-family:'Bodoni Moda';font-weight:700;color:#a8862f;text-align:center;letter-spacing:.8em;padding-left:.8em}
.red{color:#c8202a}.c{text-align:center}`;

// 看板（単位: mm、A3縦。A4でもそのまま縮小印刷可）
const sign = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}
@page{size:A3;margin:0}html,body{width:297mm;height:420mm}
.p{width:297mm;height:420mm;padding:14mm}
.f{height:100%;border:3pt solid #1b1a19;outline:1.2pt solid #a8862f;outline-offset:-7pt;padding:20mm 16mm;display:flex;flex-direction:column;align-items:center}
.time{font:900 46pt/1 'Noto Sans JP';margin-top:16mm}
.time b{font-size:96pt;color:#c8202a;letter-spacing:-.02em}
.big{font:900 54pt/1.35 'Noto Sans JP';text-align:center;margin-top:12mm}
.price{margin-top:14mm;background:#c8202a;color:#fff;border-radius:6mm;padding:8mm 14mm;text-align:center;font:900 30pt/1.4 'Noto Sans JP'}
.price b{font-size:64pt}
.sub{font:700 20pt/1.6 'Noto Sans JP';text-align:center;margin-top:10mm}
.en{font:500 22pt/1.3 'Bodoni Moda';color:#5b4a3e;text-align:center;margin-top:auto}
.small{font:400 12pt 'Noto Sans JP';color:#5b4a3e;margin-top:3mm}
</style></head><body><div class="p"><div class="f">
<div class="mast" style="font-size:96pt">BIRDIE</div><div class="house" style="font-size:20pt;margin-top:3mm">HOUSE</div>
<div class="time"><b>21:30</b>から</div>
<div class="big">予約なしで、<br>ふらっと<span class="red">二軒目</span>に。</div>
<div class="price">焼鳥 1本 <b>330</b>円〜</div>
<div class="sub">1杯と串3本で 約2,200円<br><span style="font-size:15pt;font-weight:400">（突き出し500円＋串330円×3＋ドリンク680円）</span></div>
<div class="en">Walk-ins welcome after 9:30 pm<br>Yakitori from ¥330</div>
<div class="small">料金はすべて税込／一部の串は440円／フードL.O. 22:45・ドリンクL.O. 23:00</div>
</div></div></body></html>`;

// 店内POP（ハガキ 100x148mm）
const pop = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}
@page{size:100mm 148mm;margin:0}html,body{width:100mm;height:148mm}
.p{width:100mm;height:148mm;padding:4mm}
.f{height:100%;border:1.2pt solid #1b1a19;outline:.5pt solid #a8862f;outline-offset:-3pt;padding:7mm 6mm;display:flex;flex-direction:column;align-items:center}
.time{font:900 14pt/1 'Noto Sans JP';margin-top:6mm}.time b{font-size:34pt;color:#c8202a}
.big{font:900 15pt/1.5 'Noto Sans JP';text-align:center;margin-top:5mm}
.list{margin-top:5mm;font:700 9.5pt/1.9 'Noto Sans JP'}
.list li{list-style:none}.list li::before{content:'◆ ';color:#c8202a}
.note{margin-top:auto;font:400 7.5pt/1.6 'Noto Sans JP';color:#5b4a3e;text-align:center}
</style></head><body><div class="p"><div class="f">
<div class="mast" style="font-size:30pt">BIRDIE</div><div class="house" style="font-size:7pt;margin-top:1mm">HOUSE</div>
<div class="time"><b>21:30</b>からは</div>
<div class="big">1本から<br>ふらっとどうぞ。</div>
<ul class="list"><li>予約なしでOK</li><li>焼鳥1本 330円〜</li><li>お連れ様の合流も歓迎です</li></ul>
<div class="note">二軒目にお使いください。<br>突き出し500円／フードL.O. 22:45</div>
</div></div></body></html>`;

// ストーリーズ（1080x1920）。セーフゾーン: 上250px・下340pxは文字を置かない
const story = seats => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}
html,body{width:1080px;height:1920px;overflow:hidden}
.fr{position:absolute;inset:40px;border:6px solid #1b1a19;outline:2px solid #a8862f;outline-offset:-16px}
.a{position:absolute;left:0;right:0}
</style></head><body><div class="fr"></div>
<div class="a mast" style="top:300px;font-size:200px">BIRDIE</div>
<div class="a house" style="top:490px;font-size:40px">HOUSE</div>
<div class="a c" style="top:640px;font:900 64px 'Noto Sans JP'">今夜 <span class="red" style="font-size:130px">21:30</span> から</div>
<div class="a c" style="top:850px;font:900 84px/1.35 'Noto Sans JP'">${seats === 0 ? 'カウンター<br><span class="red">空きあります</span>' : `カウンター<br><span class="red" style="font-size:150px">${seats}</span><span class="red">席</span> あいてます`}</div>
<div class="a c" style="top:1220px;font:900 54px/1.6 'Noto Sans JP'">予約なし・焼鳥1本330円〜</div>
<div class="a c" style="top:1320px;font:700 44px/1.6 'Noto Sans JP';color:#5b4a3e">天神橋筋六丁目駅 13番出口</div>
<div style="position:absolute;top:1440px;left:200px;right:200px;text-align:center;font:900 50px 'Noto Sans JP';color:#fff;background:#c8202a;border-radius:18px;padding:24px 0">二軒目にどうぞ</div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const render = async (html, w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); return p; };
  let p = await render(sign, 1123, 1587);
  await p.pdf({ path: `${OUT}/late_sign_A3.pdf`, width: '297mm', height: '420mm', printBackground: true });
  await p.screenshot({ path: `${OUT}/late_sign_preview.png` }); await p.close();
  p = await render(pop, 378, 560);
  await p.pdf({ path: `${OUT}/late_pop_postcard.pdf`, width: '100mm', height: '148mm', printBackground: true });
  await p.screenshot({ path: `${OUT}/late_pop_preview.png` }); await p.close();
  for (const s of [0, 1, 2, 3, 4, 5, 6]) {
    p = await render(story(s), 1080, 1920);
    await p.screenshot({ path: `${OUT}/late_story_${s === 0 ? 'aki' : s + 'seki'}.png` }); await p.close();
  }
  await b.close();
})();
