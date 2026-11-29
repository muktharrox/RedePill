"""Leva uma imagem de conceito para 4K e registra se é nativa ou ampliada.

Uso: python ampliar.py entrada.jpg saida.jpg
- Paisagem perto de 16:9 sai em 3840x2160 exatos (amplia e corta poucos pixels das bordas).
- Retrato perto de 9:16 sai em 2160x3840 exatos.
- Outras proporções saem com o lado maior em 3840 px, sem corte.
A ampliação usa LANCZOS + UnsharpMask: aumenta o tamanho, não cria detalhe novo.
O registro fica em REGISTRO.txt, na pasta de saída (uma linha por imagem).
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter

LADO = 3840
QUADROS = {16 / 9: (3840, 2160), 9 / 16: (2160, 3840)}

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
img = Image.open(src).convert("RGB")
w, h = img.size

alvo = next((q for r, q in QUADROS.items() if abs(w / h - r) / r < 0.03), None)
if alvo:
    escala = max(alvo[0] / w, alvo[1] / h)  # cobre o quadro inteiro
else:
    escala = LADO / max(w, h)

if escala <= 1.0 and not alvo:
    final, origem = img, "nativa"
else:
    nw, nh = round(w * escala), round(h * escala)
    final = img.resize((nw, nh), Image.LANCZOS) if escala != 1.0 else img
    if alvo:
        x, y = (nw - alvo[0]) // 2, (nh - alvo[1]) // 2
        final = final.crop((x, y, x + alvo[0], y + alvo[1]))
    if escala > 1.0:
        final = final.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
        origem = f"ampliada de {w}x{h}"
    else:
        origem = "nativa"

dst.parent.mkdir(parents=True, exist_ok=True)
final.save(dst, quality=95, subsampling=0, optimize=True)

linha = f"{dst.name}\t{final.size[0]}x{final.size[1]}\t{origem}"
registro = dst.parent / "REGISTRO.txt"
linhas = registro.read_text(encoding="utf-8").splitlines() if registro.exists() else []
linhas = [l for l in linhas if not l.startswith(dst.name + "\t")] + [linha]
registro.write_text("\n".join(sorted(linhas)) + "\n", encoding="utf-8")
print(linha)
