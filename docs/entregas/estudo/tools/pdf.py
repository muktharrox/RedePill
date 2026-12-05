#!/usr/bin/env python3
"""Utilidades do PDF do estudo.

  python pdf.py destinos <arq.pdf> <saida.json>  # página de cada id com link (destinos nomeados do PDF)
  python pdf.py marcas  <arq.pdf> <saida.json>   # alternativa antiga: marcas @@chave@@ no texto
  python pdf.py meta    <entrada.pdf> <saida.pdf> # grava título, autor, assunto e palavras-chave
  python pdf.py conferir <arq.pdf>                # páginas, tamanho, metadados, fontes embutidas
  python pdf.py png     <arq.pdf> <pasta> [escala] # renderiza cada página em PNG para revisão
"""
import json
import re
import sys
from pathlib import Path


def destinos(arq, saida):
    """Lê os destinos nomeados que o Chrome grava para cada id que recebe link (#cap1, #c1-i01...)."""
    from pypdf import PdfReader
    r = PdfReader(arq)
    mapa = {}
    for nome, d in r.named_destinations.items():
        k = str(nome).lstrip("/")
        pag = r.get_destination_page_number(d) + 1
        mapa[k] = pag
        mapa[k.replace("-", "")] = pag
    Path(saida).write_text(json.dumps(mapa, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    print(f"{len(mapa) // 2} destinos em {len(r.pages)} páginas")
    return mapa


def marcas(arq, saida):
    import pypdfium2 as pdfium
    doc = pdfium.PdfDocument(arq)
    mapa = {}
    for i in range(len(doc)):
        tp = doc[i].get_textpage()
        txt = tp.get_text_range()
        for k in re.findall(r"@@([a-z0-9-]+)@@", txt):
            mapa.setdefault(k, i + 1)
    Path(saida).write_text(json.dumps(mapa, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(mapa)} marcas em {len(doc)} páginas")
    return mapa


def meta(ent, sai):
    from pypdf import PdfReader, PdfWriter
    w = PdfWriter(clone_from=PdfReader(ent))
    w.add_metadata({
        "/Title": "Estudo de referências · RedePill",
        "/Author": "RedePill",
        "/Subject": "O que as melhores empresas de saúde por assinatura ensinam ao RedePill. Documento interno e confidencial, 29/11/2026.",
        "/Keywords": "RedePill, telemedicina, assinatura, referências, Hims & Hers, Joi + Blokes, Voy, Hone, Doctronic, CFM, Anvisa",
        "/Creator": "estudo.html (docs/entregas/estudo/tools/montar.py)",
    })
    w.page_mode = "/UseOutlines"
    with open(sai, "wb") as f:
        w.write(f)


def conferir(arq):
    from pypdf import PdfReader
    r = PdfReader(arq)
    p = Path(arq)
    print(f"arquivo: {p} · {p.stat().st_size / 1024 / 1024:.2f} MB · {len(r.pages)} páginas")
    tamanhos = {(round(float(pg.mediabox.width) * 25.4 / 72, 1), round(float(pg.mediabox.height) * 25.4 / 72, 1)) for pg in r.pages}
    print("tamanhos (mm):", tamanhos)
    print("metadados:", {k: v for k, v in (r.metadata or {}).items()})
    fontes, n_img = {}, 0
    for pg in r.pages:
        res = pg.get("/Resources") or {}
        for nome, f in (res.get("/Font") or {}).items():
            f = f.get_object()
            base = str(f.get("/BaseFont"))
            emb = False
            for d in [f] + [x.get_object() for x in (f.get("/DescendantFonts") or [])]:
                fd = d.get("/FontDescriptor")
                if fd:
                    fd = fd.get_object()
                    emb = emb or any(k in fd for k in ("/FontFile", "/FontFile2", "/FontFile3"))
            fontes[base] = fontes.get(base, False) or emb
        for nome, x in ((res.get("/XObject") or {}).items()):
            if x.get_object().get("/Subtype") == "/Image":
                n_img += 1
    print("fontes (BaseFont):", fontes)
    from collections import Counter
    tipos, tu = Counter(), 0
    for pg in r.pages:
        for nome, f in (((pg.get("/Resources") or {}).get("/Font")) or {}).items():
            f = f.get_object(); tipos[str(f.get("/Subtype"))] += 1; tu += "/ToUnicode" in f
    print("tipos de fonte:", dict(tipos), "· com ToUnicode (texto pesquisável):", tu,
          "· Type3 = contornos dos glifos embutidos no próprio PDF (o Skia grava assim a Archivo variável)")
    print("objetos de imagem por página (soma):", n_img)
    print("contorno (marcadores):", len(r.outline))


def png(arq, pasta, escala=1.0):
    import pypdfium2 as pdfium
    Path(pasta).mkdir(parents=True, exist_ok=True)
    doc = pdfium.PdfDocument(arq)
    for i in range(len(doc)):
        im = doc[i].render(scale=escala).to_pil()
        im.save(Path(pasta) / f"p{i + 1:03d}.png")
    print(f"{len(doc)} páginas em {pasta}")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "destinos":
        destinos(sys.argv[2], sys.argv[3])
    elif cmd == "marcas":
        marcas(sys.argv[2], sys.argv[3])
    elif cmd == "meta":
        meta(sys.argv[2], sys.argv[3])
    elif cmd == "conferir":
        conferir(sys.argv[2])
    elif cmd == "png":
        png(sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 1.0)
