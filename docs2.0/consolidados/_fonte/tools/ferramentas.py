#!/usr/bin/env python3
"""Utilidades dos PDFs consolidados.

  python ferramentas.py imagens                         # img/bruta/*.png -> img/*.jpg (para o PDF)
  python ferramentas.py destinos <arq.pdf> <saida.json> # em que página caiu cada id com link
  python ferramentas.py meta <entrada.pdf> <saida.pdf> <doc>   # título, autor, assunto
  python ferramentas.py conferir <arq.pdf>              # páginas, tamanho, fontes embutidas, marcadores
  python ferramentas.py folhas <arq.pdf> <pasta> [por_folha] [escala]  # folhas de contato para revisão visual
"""
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
TITULOS = {"vendas": "Vendas", "marketing": "Marketing", "produto": "Produto", "_teste": "Teste"}


def imagens():
    from PIL import Image
    bruta, dest = RAIZ / "img" / "bruta", RAIZ / "img"
    feitas = 0
    for png in sorted(bruta.glob("*.png")):
        jpg = dest / (png.stem + ".jpg")
        if jpg.exists() and jpg.stat().st_mtime >= png.stat().st_mtime:
            continue
        Image.open(png).convert("RGB").save(jpg, quality=90, optimize=True, progressive=True)
        feitas += 1
    print(f"{feitas} imagens convertidas, {len(list(dest.glob('*.jpg')))} em img/")


def destinos(arq, saida):
    from pypdf import PdfReader
    r = PdfReader(arq)
    mapa = {}
    for nome, d in r.named_destinations.items():
        k = str(nome).lstrip("/")
        mapa[k] = r.get_destination_page_number(d) + 1
    Path(saida).write_text(json.dumps(mapa, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    print(f"{len(mapa)} destinos em {len(r.pages)} páginas")


def meta(ent, sai, doc):
    from pypdf import PdfReader, PdfWriter
    w = PdfWriter(clone_from=PdfReader(ent))
    t = TITULOS.get(doc, doc)
    w.add_metadata({
        "/Title": f"Consolidado de {t} · RedePill",
        "/Author": "RedePill",
        "/Subject": f"Consolidado estratégico de {t} do RedePill. Documento interno e confidencial, 05/12/2026.",
        "/Keywords": f"RedePill, {t}, consolidado, telemedicina, assinatura, marca Ele, marca Ela",
        "/Creator": f"{doc}.html (docs2.0/consolidados/_fonte/tools/montar.py)",
    })
    w.page_mode = "/UseOutlines"
    with open(sai, "wb") as f:
        w.write(f)


def conferir(arq):
    from pypdf import PdfReader
    r = PdfReader(arq)
    p = Path(arq)
    tamanhos = {(round(float(pg.mediabox.width) * 25.4 / 72), round(float(pg.mediabox.height) * 25.4 / 72)) for pg in r.pages}
    fontes = set()
    for pg in r.pages:
        for _, f in ((pg.get("/Resources") or {}).get("/Font") or {}).items():
            fontes.add(str(f.get_object().get("/BaseFont")))
    print(f"{p.name}: {p.stat().st_size / 1024 / 1024:.1f} MB · {len(r.pages)} páginas · tamanhos (mm) {tamanhos} · marcadores {len(r.outline)}")
    print("  título:", (r.metadata or {}).get("/Title"), "· fontes:", sorted(fontes)[:6])
    # conferência de paginação pelo texto: rótulo de caixa de termos sozinho no fim da página e páginas quase vazias
    import pypdfium2 as pdfium
    doc = pdfium.PdfDocument(arq)
    rotulo_solto, vazias = [], []
    for i in range(len(doc)):
        linhas = [l.strip() for l in doc[i].get_textpage().get_text_range().replace(chr(13), "").split(chr(10)) if l.strip()]
        corpo = [l for l in linhas if "documento interno" not in l and not l.isdigit() and l != "RedePill"]
        if corpo and corpo[-1].replace(" ", "").upper().startswith("EMPORTUGU"):
            rotulo_solto.append(i + 1)
        if 0 < i and sum(len(l) for l in corpo) < 120 and len(linhas) < 8:
            vazias.append(i + 1)
    reduzidas = []
    for i in range(len(doc)):
        if i > 0 and len(doc[i].get_textpage().get_text_range()) > 2500:
            continue                                   # página de texto: não é capa nem abertura
        im = doc[i].render(scale=0.2).to_pil().convert("L")
        w, h = im.size
        cantos = [im.getpixel((w - 2, h - 2)), im.getpixel((w - 2, 2)), im.getpixel((2, h - 2))]
        # página escura de ponta a ponta (capa ou abertura): o meio da borda esquerda e o centro são escuros
        pagina_escura = im.getpixel((w // 2, h // 3)) < 60 and im.getpixel((6, h // 2)) < 60
        if pagina_escura and max(cantos) > 200:
            reduzidas.append(i + 1)
    if reduzidas:
        print("  AVISO: página escura sem encostar na borda (documento reduzido pelo Chrome):", reduzidas)
    if rotulo_solto:
        print("  AVISO: caixa de termos partida (rótulo sozinho no fim) nas páginas", rotulo_solto)
    if vazias:
        print("  AVISO: páginas quase vazias:", vazias)


def folhas(arq, pasta, por_folha=12, escala=0.42):
    import pypdfium2 as pdfium
    from PIL import Image
    Path(pasta).mkdir(parents=True, exist_ok=True)
    doc = pdfium.PdfDocument(arq)
    n = len(doc)
    col = 4 if por_folha >= 8 else 3
    for ini in range(0, n, por_folha):
        ims = [doc[i].render(scale=escala).to_pil() for i in range(ini, min(n, ini + por_folha))]
        w, h = ims[0].size
        lin = -(-len(ims) // col)
        folha = Image.new("RGB", (col * (w + 8) + 8, lin * (h + 8) + 8), "#777")
        for k, im in enumerate(ims):
            folha.paste(im, (8 + (k % col) * (w + 8), 8 + (k // col) * (h + 8)))
        nome = Path(pasta) / f"{Path(arq).stem}-p{ini + 1:03d}.jpg"
        folha.save(nome, quality=82)
        print(nome.name, folha.size)
    print(f"{n} páginas")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "imagens":
        imagens()
    elif cmd == "destinos":
        destinos(sys.argv[2], sys.argv[3])
    elif cmd == "meta":
        meta(sys.argv[2], sys.argv[3], sys.argv[4])
    elif cmd == "conferir":
        conferir(sys.argv[2])
    elif cmd == "folhas":
        folhas(sys.argv[2], sys.argv[3], *(int(sys.argv[4]),) if len(sys.argv) > 4 else (), **({"escala": float(sys.argv[5])} if len(sys.argv) > 5 else {}))
