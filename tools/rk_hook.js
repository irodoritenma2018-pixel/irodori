// フック型リール（TikTok/IG共通の新フォーマット）用テロップ 1080x1920 透過PNG
// 0秒目から太字の一言。最後だけ世界観（金枠・BIRDIE・明朝）
const { chromium } = require('playwright');
const fs = require('fs');
const P = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const OUT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });
const css = `@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&family=Bodoni+Moda:opsz,wght@6..96,500;6..96,700&family=Zen+Antique&family=Zen+Old+Mincho:wght@700&display=swap');
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:transparent;position:relative;overflow:hidden}
.h{position:absolute;left:70px;right:70px;top:290px;text-align:center;font:900 104px/1.25 'Noto Sans JP';color:#fff;letter-spacing:.01em;
 -webkit-text-stroke:14px #111;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.55)}
.h b{color:#ffd23f;font-weight:900}.h small{display:block;font-size:58px;margin-top:18px}
.card{position:absolute;inset:0;background:radial-gradient(#2a1d14,#0e0a08)}
.fr{position:absolute;inset:40px;border:3px solid #c9a24a;outline:1px solid rgba(201,162,74,.6);outline-offset:-14px}
.mast{position:absolute;top:300px;left:0;right:0;text-align:center;font:500 230px/0.9 'Bodoni Moda';color:#f3e6c8;letter-spacing:-.02em}
.house{position:absolute;top:515px;left:0;right:0;text-align:center;font:700 40px 'Bodoni Moda';letter-spacing:.9em;padding-left:.9em;color:#c9a24a}
.q{position:absolute;top:640px;left:80px;right:80px;text-align:center;font:400 84px/1.4 'Zen Antique';color:#f3e6c8}
.q b{color:#e0b85a;font-weight:400}
b{color:#1b1a19}
.e3{position:absolute;top:1000px;left:0;right:0;text-align:center;font:700 44px/1.7 'Zen Old Mincho';color:#f3e6c8}
`;
const LOGO='data:image/png;base64,'+fs.readFileSync('/home/user/irodori/clients/birdie-house/assets/logo_full.png').toString('base64');
const END_OLD = q => `<div class="card"></div><div class="fr"></div><div class="mast">BIRDIE</div><div class="house">HOUSE</div><div class="q">${q}</div><div class="e3">お任せオーダーストップ制 4,400円<br>天神橋筋六丁目駅 13番出口<br>17:00〜23:30／木曜定休</div>`;
const END = q => `<div style="position:absolute;inset:0;background:#efe0c4"></div>
<img src="${LOGO}" style="position:absolute;top:150px;left:240px;width:600px;height:600px">
<div style="position:absolute;top:790px;left:60px;right:60px;text-align:center;font:900 76px/1.3 'Noto Sans JP';color:#c8202a">${q}</div>
<div style="position:absolute;top:1010px;left:110px;right:110px;text-align:center;font:900 46px/1.65 'Noto Sans JP';color:#1b1a19">お任せオーダーストップ制<br><span style="font-size:72px;color:#c8202a">4,400円</span><br>天神橋筋六丁目駅 13番出口<br>17:00〜23:30／木曜定休</div>
<div style="position:absolute;top:1395px;left:170px;right:170px;text-align:center;font:900 48px 'Noto Sans JP';color:#fff;background:#c8202a;border-radius:16px;padding:22px 0">ご予約はプロフィールから</div>`;
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, v] of Object.entries(P)) {
    const html = v.startsWith('END:') ? END(v.slice(4)) : `<div class="h">${v}</div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle', timeout: 20000 }).catch(() => {});
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
  }
  await b.close();
})();
