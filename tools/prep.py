"""Imagens do site do Dhow Tattoos a partir de _ref/ig (python site/tools/prep.py [chaves])."""
import json, os, subprocess, sys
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
ESR = os.path.expanduser("~/Documents/L R G Z/Ferramentas/ferramentas/realesrgan")
UP = os.path.join(REF, "tmp", "up"); os.makedirs(UP, exist_ok=True)
def fonte(k):
    src = os.path.join(REF, "ig/destaques", PASTA[k[0]], k[1:] + ".jpg")
    im = Image.open(src).convert("RGB")
    if im.width >= 1000: return im
    o = os.path.join(UP, k + ".png")
    if not os.path.exists(o):
        subprocess.run([os.path.join(ESR, "realesrgan-ncnn-vulkan.exe"), "-i", src, "-o", o, "-n", "realesrgan-x4plus", "-m", os.path.join(ESR, "models")], capture_output=True)
    up = Image.open(o).convert("RGB")
    return up.resize((1440, round(up.height * 1440 / up.width)), Image.LANCZOS)
def recorta(k):
    im = fonte(k); W, H = im.size
    cx, fim, s = AJ.get(k, (.5, .74, 1.0))
    w = W * s; h = w * 1.25
    y1 = min(H * fim, H); y0 = max(0, y1 - h); x0 = min(max(cx * W - w / 2, 0), W - w)
    im = im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h)))
    return limpa(k, im)
# restos de figurinha do story: inpaint pela cor saturada numa área
LIMPA = {"p33": ((.3, .8, .55, .98), lambda r, g, b: (r > 170) & (r - g > 80) & (b > 60))}
def limpa(k, im):
    if k not in LIMPA: return im
    import cv2, numpy as np
    (a, b0, c, d), cond = LIMPA[k]; W, H = im.size
    arr = np.asarray(im).copy(); m = np.zeros(arr.shape[:2], np.uint8)
    x0, y0, x1, y1 = int(a * W), int(b0 * H), int(c * W), int(d * H)
    sub = arr[y0:y1, x0:x1].astype(int)
    m[y0:y1, x0:x1] = cond(sub[..., 0], sub[..., 1], sub[..., 2]).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((9, 9), np.uint8))
    out = cv2.inpaint(cv2.cvtColor(arr, cv2.COLOR_RGB2BGR), m, 7, cv2.INPAINT_TELEA)
    print(k, "limpo", int(m.sum() / 255), "px")
    return Image.fromarray(cv2.cvtColor(out, cv2.COLOR_BGR2RGB))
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
