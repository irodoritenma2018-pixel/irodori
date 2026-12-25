# 1月カレンダー（個人用）をインスタのストーリーズサイズ 1080x1920 にする
# 背景は同じ画像をぼかして敷き、カレンダーを中央に置く（上下のUIに文字がかからない）
import sys
from PIL import Image, ImageFilter, ImageEnhance
name = sys.argv[1] if len(sys.argv) > 1 else 'owner'  # owner（個人用）/ store（店用）
D = '/home/user/irodori/clients/birdie-house/assets/calendar'
src = Image.open(f'{D}/cal_2027-01_{name}.png').convert('RGB')
W, H = 1080, 1920
s = max(W / src.width, H / src.height)
bg = src.resize((round(src.width * s), round(src.height * s)), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(28))).enhance(0.8)
fg = src.resize((W, round(src.height * W / src.width)), Image.LANCZOS)
sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
y = (H - fg.height) // 2
shadow = Image.new('RGBA', fg.size, (0, 0, 0, 110))
sh.paste(shadow, (0, y + 10))
bg = Image.alpha_composite(bg.convert('RGBA'), sh.filter(ImageFilter.GaussianBlur(14)))
bg.paste(fg, (0, y))
bg.convert('RGB').save(f'{D}/cal_2027-01_{name}_story.png')
print(fg.size, y)
