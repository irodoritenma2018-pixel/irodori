// 1月営業カレンダーにオーナー出勤日の顔写真を重ねる（元画像の「最終入店 21:30」は消した版 base_edit を使う）
const { chromium } = require('playwright');
const fs = require('fs');
const D = '/home/user/irodori/clients/birdie-house/assets/calendar';
const base = `data:image/png;base64,${fs.readFileSync(`${D}/cal_2027-01_base_edit.png`).toString('base64')}`;
const face = `data:image/png;base64,${fs.readFileSync(`${D}/owner_face.png`).toString('base64')}`;
const days = [12, 13, 15, 16, 19, 22, 23, 26, 27, 29, 30];
const colX = [50, 200, 345, 490, 635, 778, 925, 1072];
const rowY = [515, 625, 727, 812, 893, 973, 1040]
// 1/2・1/3 は新春オーナー特別営業なので札なし;
const first = 5; // 1/1 は金曜
const pills = days.map(d => {
  const i = d - 1 + first, c = i % 7, r = Math.floor(i / 7);
  const x = colX[c], w = colX[c + 1] - x, bottom = rowY[r + 1];
  return `<img class="face" src="${face}" style="left:${x + w - 55}px;top:${bottom - 54}px">`;
}).join('');
const html = `<html><head><style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=swap');
*{margin:0;box-sizing:border-box}body{width:1122px;height:1402px;position:relative}
.base{position:absolute;inset:0}
.face{position:absolute;width:50px;height:50px;border-radius:50%;border:3px solid #d9a640;box-shadow:0 0 0 2px #8f1218,0 2px 4px rgba(0,0,0,.3)}
.leg .face{position:static;width:28px;height:28px;border-width:2px;box-shadow:0 0 0 1px #8f1218}
.pill{position:absolute;height:24px;line-height:20px;text-align:center;border-radius:12px;background:#8f1218;border:2px solid #d9a640;color:#fbe7b0;font:900 14px 'Noto Sans JP';letter-spacing:.06em}
.leg{position:absolute;left:868px;top:1236px;display:flex;align-items:center;gap:6px;font:700 15px 'Noto Sans JP';color:#2a1a12;background:rgba(251,240,216,.92);padding:3px 8px;border-radius:6px}
.leg .pill{position:static;width:58px;height:22px;line-height:18px;font-size:11px}
</style></head><body><img class="base" src="${base}">${pills}<div class="leg"><img class="face" src="${face}">… オーナー出勤日</div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1122, height: 1402 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${D}/cal_2027-01_owner.png` });
  await b.close();
})();
