"""Imagens do site do Dhow Tattoos a partir de _ref/ig (python site/tools/prep.py [chaves])."""
import json, os, sys
from PIL import Image
sys.stdout.reconfigure(encoding='utf-8')
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REF = os.path.join(RAIZ, "_ref"); SITE = os.path.join(RAIZ, "site"); sys.path.insert(0, REF)
from obras import OBRAS, HERO, CIC
PASTA = {"p": "pretocinza", "l": "letras", "c": "cicatrizadas"}
# ajustes por peça: (dx do centro, fim do recorte em fração da altura, escala)
AJ = {}
def out(p):
    p = os.path.join(SITE, p); os.makedirs(os.path.dirname(p), exist_ok=True); return p
def fonte(k): return Image.open(os.path.join(REF, "ig/destaques", PASTA[k[0]], k[1:] + ".jpg")).convert("RGB")
def recorta(k):
    im = fonte(k); W, H = im.size
    cx, fim, s = AJ.get(k, (.5, .74, 1.0))
    w = W * s; h = w * 1.25
    y1 = min(H * fim, H); y0 = max(0, y1 - h); x0 = min(max(cx * W - w / 2, 0), W - w)
    return im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h)))
def salva(im, path, w, q=82):
    if im.width != w: im = im.resize((w, round(im.width and im.height * w / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=q, method=6)
if __name__ == "__main__":
    so = sys.argv[1:]; dados = []
    for k, f, t in OBRAS:
        if not so or k in so:
            im = recorta(k); salva(im, out(f"img/p/{k}.webp"), 720, 80); salva(im, out(f"img/g/{k}.webp"), min(im.width, 1179), 84)
        dados.append({"c": k, "f": f, "t": t})
    for k in HERO:
        if not so or k in so: salva(recorta(k), out(f"img/h/{k}.webp"), min(1179, recorta(k).width), 84)
    for k, t in CIC:
        if not so or k in so: salva(recorta(k), out(f"img/c/{k}.webp"), 720, 82)
    with open(out("js/obras.js"), "w", encoding="utf8") as fh:
        fh.write("window.OBRAS=" + json.dumps(dados, ensure_ascii=False) + ";\n")
    print("ok", len(dados))
