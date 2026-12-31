// B5ポスター2種（おみくじ／新年会特典）を PDF と PNG で書き出す: node b5.js 素材フォルダ フォントのnode_modules 出力先
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,S,NM,OUT]=process.argv;const img=n=>`file://${path.resolve(S)}/${n}.png`;
const css=['kaisei-tokumin/700','kaisei-tokumin/800','zen-kaku-gothic-new/700','zen-kaku-gothic-new/900'].map(f=>`<link rel=stylesheet href="file://${path.resolve(NM)}/@fontsource/${f}.css">`).join('');
const base=`<meta charset=utf-8>${css}<style>
@page{size:182mm 257mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html{width:182mm;height:257mm;overflow:hidden}body{width:182mm;height:257mm;position:relative;overflow:hidden;background:#fbf0d8;color:#1d1916;font-family:'Kaisei Tokumin';font-weight:800;-webkit-print-color-adjust:exact}
.a{position:absolute}.c{left:0;width:182mm;text-align:center;white-space:nowrap}.g{font-family:'Zen Kaku Gothic New';font-weight:700}
.r{color:#b5121b}img{position:absolute;display:block}svg{position:absolute;left:0;top:0}</style>`;
const plate=(x,y,w,h,q,fill,st,sw=.5)=>`<path d="M${x+q} ${y}H${x+w-q}A${q} ${q} 0 0 0 ${x+w} ${y+q}V${y+h-q}A${q} ${q} 0 0 0 ${x+w-q} ${y+h}H${x+q}A${q} ${q} 0 0 0 ${x} ${y+h-q}V${y+q}A${q} ${q} 0 0 0 ${x+q} ${y}Z" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
const svg=s=>`<svg width="182mm" height="257mm" viewBox="0 0 182 257">${s}</svg>`;
const R='#b5121b',G='#b08a2e',K='#1d1916',C='#fbf0d8';
let str='';for(let i=0;i<14;i++)str+=`<rect x="${i*13+3.25}" y="0" width="6.5" height="5.5" fill="${R}"/><rect x="${i*13+3.25}" y="251.5" width="6.5" height="5.5" fill="${R}"/>`;
const rows=[['大吉','組全員　本日のドリンク代 <b class=r>全額無料</b>','1本'],['中吉','組全員に1杯無料 ＋ 北京ダック人数分','3本'],['小吉','組全員に1杯無料 ＋ アラカルトから一品','6本'],['吉','組全員に1杯無料','']];
const T=166,H=11.6;
const omikuji=base+`<style>.d{display:inline-flex;align-items:center;justify-content:center;width:11mm;height:11mm;border-radius:50%;background:${R};color:${C};font-size:6.6mm;line-height:1;margin:0 1mm;vertical-align:1.6mm}</style>
<img src="${img('art')}" style="left:5mm;top:71mm;width:172mm">
${svg(str+`<path d="M0 36Q91 29 182 36V62Q91 55 0 62Z" fill="${R}"/><path d="M0 37.3Q91 30.3 182 37.3M0 60.7Q91 53.7 182 60.7" fill="none" stroke="#f0cf86" stroke-width=".5"/>`
+`<g transform="rotate(-3 33 48)"><path d="M12 35H54L58 39V57L54 61H12L8 57V39Z" fill="${K}" stroke="#f0cf86" stroke-width="1"/></g>`
+plate(24,124,134,17,3,C,R,.8)+plate(25.3,125.3,131.4,14.4,2.6,'none',R,.3)
+rows.map((_,i)=>plate(9,T+i*H,164,H-1,2,'#fffaf0',R,.5)+`<path d="M11 ${T+i*H}H41V${T+i*H+H-1}H11A2 2 0 0 0 9 ${T+i*H+H-3}V${T+i*H+2}A2 2 0 0 0 11 ${T+i*H}Z" fill="${R}"/>`+(i<3?`<path d="M153 ${T+i*H+2}v${H-5}" stroke="${R}" stroke-width=".35"/>`:'')).join('')
+plate(9,236,164,12.5,2.4,R,R)+plate(10.1,237.1,161.8,10.3,2,'none','#f0cf86',.35)
+`<g stroke="${G}" stroke-width=".5"><path d="M20 145.200h27M20 146.500h27M135 145.200h27M135 146.500h27"/></g>`)}
<img src="${img('sw_l')}" style="left:14mm;top:10mm;width:27mm"><img src="${img('sw_r')}" style="left:141mm;top:11mm;width:27mm">
<img src="${img('logo')}" style="left:77.5mm;top:6mm;width:27mm">
<div class=a style="left:10mm;top:35.5mm;width:46mm;text-align:center;font-size:20.5mm;line-height:25mm;color:#f6d48a;transform:rotate(-3deg);letter-spacing:-.5mm">大吉</div>
<div class=a id=hl style="left:60mm;top:36.5mm;font-size:14.8mm;line-height:19mm;color:${C};white-space:nowrap;letter-spacing:-1.15mm;transform:skewX(-6deg);transform-origin:0 50%"><span style="font-size:11.5mm">で</span>ドリンク代無料<span style="margin-left:-1mm;letter-spacing:-6mm">！</span></div>
<div class="a c" style="top:61.5mm;font-size:8.6mm;line-height:11mm">新春運試しおみくじキャンペーン</div>
<div class="a c" style="top:124.4mm;font-size:13.5mm;line-height:16mm">1/4<span class=d>月</span>・5<span class=d>火</span>・6<span class=d>水</span></div>
<div class="a c" style="top:142.2mm;font-size:5.2mm;line-height:7mm">3日間だけ　17:00〜23:30</div>
<div class="a c" style="top:149.300mm;font-size:6.100mm;line-height:7.400mm">ご来店の皆さま<span class=r>1人1枚</span>引いて、<br>組で<span class=r>一番いい運勢</span>の特典をプレゼント</div>
${rows.map((r,i)=>`<div class=a style="left:9mm;width:32mm;text-align:center;top:${T+i*H}mm;line-height:${H-1.2}mm;font-size:7.4mm;color:${C}">${r[0]}</div><div class=a style="left:45mm;top:${T+i*H}mm;line-height:${H-1.2}mm;font-size:5.25mm;white-space:nowrap">${r[1]}</div><div class=a style="left:153mm;width:19mm;text-align:center;top:${T+i*H}mm;line-height:${H-1.2}mm;font-size:6mm;color:#94701c">${r[2]}</div>`).join('')}
<div class="a c" style="top:212.3mm;font-size:6.3mm;line-height:8.4mm">ハズレなし！吉でも<span class=r>組全員に1杯無料</span><span style="font-size:4.6mm">（全60枚）</span></div>
<div class="a c g" style="top:220.5mm;font-size:3.35mm;line-height:4.3mm">※1杯無料は2杯目のご注文が条件です（780円以下のドリンク・ボトル不可）<br>※大吉のドリンク代無料はボトルを除きます　※数に限りがあります<br>※新年会特典との併用不可（中吉以上が出た場合は、おみくじの特典を優先）</div>
<div class="a c g" style="top:236mm;font-size:5.2mm;line-height:12.3mm;color:${C}">ご予約：お電話 <b style="font-weight:900;font-size:6mm">070-8499-7077</b>・Instagram DM・TableCheck</div>`;

const D='#9c1420';
const shinnen=base+`<style>.r{color:${D}}.sk{transform:skewX(-9deg)}.card{position:absolute;text-align:center;white-space:nowrap}</style>
${svg(`<rect x="5" y="5" width="172" height="247" rx="6" fill="none" stroke="${D}" stroke-width=".9"/><rect x="6.6" y="6.6" width="168.8" height="243.8" rx="4.8" fill="none" stroke="${D}" stroke-width=".35"/>
<path d="M38 78Q88 63 146 71Q92 70 40 83Z" fill="${G}"/>
<path d="M20 92H168L162 107H14Z" fill="${K}"/><path d="M16 92h2.5l-6 15H10ZM169.500 92h2.500l-6 15h-2.500Z" fill="${G}"/>
<rect x="12" y="118" width="70" height="58" rx="4" fill="#fffaf0" stroke="${G}" stroke-width=".9"/>
<rect x="92" y="118" width="78" height="58" rx="4" fill="${D}"/><rect x="93.300" y="119.300" width="75.400" height="55.400" rx="3" fill="none" stroke="${C}" stroke-width=".45"/>
<rect x="30" y="113" width="34" height="10" rx="5" fill="${G}"/><rect x="114" y="113" width="34" height="10" rx="5" fill="${G}" stroke="${C}" stroke-width=".6"/>
<circle cx="87" cy="147" r="7" fill="${K}" stroke="${C}" stroke-width="1"/>
<rect x="24" y="179.300" width="58" height="14" rx="2.500" fill="${D}"/>
<path d="M14 207H168" stroke="${G}" stroke-width=".4"/>`)}
<img src="${img('sign')}" style="left:8.200mm;top:11mm;width:41mm"><img src="${img('star')}" style="left:146mm;top:13mm;width:20mm">
<img src="${img('birds')}" style="left:127mm;top:63.500mm;width:45mm">
<img src="${img('logo')}" style="left:76mm;top:8.5mm;width:30mm">
<div class="a c sk" style="left:6mm;top:35mm;font-size:35mm;line-height:41mm;letter-spacing:-1mm" ><span class=r>新年会</span></div>
<div class="a c sk" style="top:78mm;font-size:9mm;line-height:12mm">のご予約に</div>
<div class="a c sk" style="top:92mm;font-size:9mm;line-height:14.400mm;color:${C}"><span style="font-size:11mm">4</span>名様以上で選べる、<span style="font-size:11mm">2</span>つの特典</div>
<div class=card style="left:30mm;width:34mm;top:113mm;font-size:6mm;line-height:9.600mm;color:${C}">特典 A</div>
<div class=card style="left:114mm;width:34mm;top:113mm;font-size:6mm;line-height:9.600mm;color:${C}">特典 B</div>
<div class=card style="left:80mm;width:14mm;top:143mm;font-size:5.500mm;line-height:7mm;color:${C};font-style:italic">or</div>
<div class=card style="left:12mm;width:70mm;top:126mm;font-size:7mm;line-height:9mm">乾杯の</div>
<div class="card r" style="left:12mm;width:70mm;top:134mm;font-size:18mm;line-height:18mm;letter-spacing:-.5mm">1杯目</div>
<div class="card r" style="left:12mm;width:70mm;top:151mm;font-size:12mm;line-height:14mm;letter-spacing:-.5mm">サービス</div>
<div class="card g" style="left:12mm;width:70mm;top:166.500mm;font-size:3.700mm;line-height:6mm">780円以下のドリンク（ボトル不可）</div>
<div class=card style="left:92mm;width:78mm;top:125mm;font-size:11mm;line-height:14mm;color:${C}">飲み放題</div>
<div class=card style="left:92mm;width:78mm;top:138mm;font-size:21.500mm;line-height:25mm;letter-spacing:-.6mm;color:${C}">2,500<span style="font-size:11mm">円</span></div>
<div class="card g" style="left:92mm;width:78mm;top:164mm;font-size:3.500mm;line-height:6mm;color:${C}">120分 ／ お任せセット（4,400円）にプラス</div>
<div class=card style="left:24mm;width:58mm;top:179.300mm;font-size:9mm;line-height:13.500mm;color:${C}">日〜水 限定</div>
<div class="card r" style="left:86mm;width:76mm;top:178.800mm;font-size:13mm;line-height:14mm">1/4〜1/31</div>
<div class="a c g" style="top:194.700mm;font-size:4.100mm;line-height:5.300mm">4名様以上・要予約 ／ A・Bの併用不可 ／ ※一部対象外<br><span style="font-size:3.500mm">※1/4〜6のおみくじとの併用不可（中吉以上が出た場合は、おみくじの特典を優先）</span></div>
<div class="a c" style="top:208.500mm;font-size:5mm;line-height:7mm">ご予約はお電話・Instagram DM・TableCheckで</div>
<div class="a c sk" style="top:214.500mm;font-size:14.500mm;line-height:16mm">070-8499-7077</div>
<div class="a c g" style="top:231mm;font-size:3.700mm;line-height:5.300mm">お電話・DMでは「特典A」「特典B」とお伝えください<br><span class=r>TableCheck</span>の場合は、ご要望欄に<br>「特典A」または「特典B」とご記入のうえご予約ください</div>
<img src="${img('kado')}" style="left:11mm;top:222mm;width:22mm"><img src="${img('kado')}" style="left:149mm;top:222mm;width:22mm;transform:scaleX(-1)">`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:688,height:971},deviceScaleFactor:1});
for(const [n,h] of [['B5_おみくじ',omikuji],['B5_新年会特典',shinnen]]){const f=path.resolve(S,n+'.html');fs.writeFileSync(f,h);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:`${OUT}/${n}.pdf`,width:'182mm',height:'257mm',printBackground:true,pageRanges:'1'});}
await b.close()})();
