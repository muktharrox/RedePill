"""Amplia uma imagem do Codex (máx. 1536 px) para largura 4K (3840 px).

Ampliação, não render nativo: LANCZOS + UnsharpMask. Uso: python upscale.py entrada.png saida.png
"""
import sys
from PIL import Image, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
img = Image.open(src).convert("RGB")
w, h = img.size
target_w = 3840
target_h = round(h * target_w / w)
big = img.resize((target_w, target_h), Image.LANCZOS)
big = big.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
big.save(dst, optimize=True)
print(f"{src} {w}x{h} -> {dst} {target_w}x{target_h} (ampliada)")
