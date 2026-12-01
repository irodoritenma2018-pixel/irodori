"""口コミPOPを作る。review_urls.json にURLを入れて実行すると QR を差し込んだ review_b5_out.html を作る。"""
import json, base64, io, sys, pathlib
import qrcode
d = pathlib.Path(__file__).parent
urls = json.loads((d / "review_urls.json").read_text())
html = (d / "review_b5.html").read_text()
for key, name in [("tabelog", "QR_TABELOG"), ("google", "QR_GOOGLE")]:
    u = urls.get(key, "").strip()
    if u:
        q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0, box_size=20)
        q.add_data(u); q.make(fit=True)
        buf = io.BytesIO(); q.make_image(fill_color="black", back_color="white").save(buf, format="PNG")
        tag = '<img src="data:image/png;base64,%s" alt="%s">' % (base64.b64encode(buf.getvalue()).decode(), key)
    else:
        tag = '<div class="ph">QRコード</div>'
    html = html.replace("{{%s}}" % name, tag)
(d / "review_b5_out.html").write_text(html)
print("ok", {k: bool(v) for k, v in urls.items()})
