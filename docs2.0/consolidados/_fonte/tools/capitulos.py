#!/usr/bin/env python3
"""Separa um consolidado em um arquivo por capítulo (para revisão em paralelo) e junta de volta.

  python capitulos.py separar <doc>   # conteudo/<doc>.html -> conteudo/caps/<doc>-NN.html
  python capitulos.py juntar <doc>    # conteudo/caps/<doc>-NN.html -> conteudo/<doc>.html
                                      # e aplica conteudo/caps/<doc>-NN.glossario-patch.json no glossário

Um "patch" de glossário é uma lista JSON de entradas completas (k, termo, nome, o_que_e, exemplo, no_redepill).
Entrada com chave que já existe substitui a antiga; chave nova entra no fim.
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
CONTEUDO = RAIZ / "conteudo"
CAPS = CONTEUDO / "caps"
CAMPOS = ("k", "termo", "nome", "o_que_e", "exemplo", "no_redepill")


def separar(doc):
    CAPS.mkdir(exist_ok=True)
    txt = (CONTEUDO / f"{doc}.html").read_text(encoding="utf-8")
    partes = [p for p in re.split(r'(?=<section\b[^>]*class="cap")', txt) if p.strip()]
    for p in partes:
        n = int(re.search(r'data-num="(\d+)"', p[:400]).group(1))
        (CAPS / f"{doc}-{n:02d}.html").write_text(p.strip() + "\n", encoding="utf-8", newline="\n")
    print(f"{doc}: {len(partes)} capítulos em conteudo/caps/")


def juntar(doc):
    arqs = sorted(CAPS.glob(f"{doc}-[0-9][0-9].html"))
    partes, problemas = [], []
    for i, a in enumerate(arqs, 1):
        t = a.read_text(encoding="utf-8").strip()
        if not t.startswith("<section") or not t.endswith("</section>"):
            problemas.append(f"{a.name}: não começa com <section> ou não termina com </section>")
        if len(re.findall(r'<section\b', t)) != 1 or len(re.findall(r'</section>', t)) != 1:
            problemas.append(f"{a.name}: precisa ter exatamente uma <section>")
        m = re.search(r'data-num="(\d+)"', t[:400])
        if not m or int(m.group(1)) != i:
            problemas.append(f"{a.name}: data-num errado")
        for tag in ("div", "table", "ul", "ol", "aside", "article", "blockquote", "span", "p", "tr", "td", "th", "li", "h2", "h3", "h4"):
            ab, fe = len(re.findall(rf"<{tag}\b", t)), len(re.findall(rf"</{tag}>", t))
            if ab != fe:
                problemas.append(f"{a.name}: <{tag}> abre {ab} e fecha {fe}")
        partes.append(t)
    if problemas:
        print("NÃO JUNTEI. Problemas:")
        for p in problemas:
            print("  ", p)
        return 1
    (CONTEUDO / f"{doc}.html").write_text("\n\n".join(partes) + "\n", encoding="utf-8", newline="\n")

    arq_g = CONTEUDO / f"{doc}.glossario.json"
    gloss = json.loads(arq_g.read_text(encoding="utf-8"))
    por_k = {e["k"]: i for i, e in enumerate(gloss)}
    novos = trocados = 0
    for patch in sorted(CAPS.glob(f"{doc}-[0-9][0-9].glossario-patch.json")):
        try:
            itens = json.loads(patch.read_text(encoding="utf-8"))
        except Exception as e:
            print(f"  AVISO: {patch.name} inválido ({e}); ignorado")
            continue
        for e in itens:
            if not isinstance(e, dict) or not e.get("k") or not e.get("termo") or not e.get("o_que_e"):
                print(f"  AVISO: entrada incompleta em {patch.name}: {str(e)[:80]}")
                continue
            limpo = {c: str(e.get(c, "") or "").strip() for c in CAMPOS}
            if limpo["k"] in por_k:
                gloss[por_k[limpo["k"]]] = limpo
                trocados += 1
            else:
                por_k[limpo["k"]] = len(gloss)
                gloss.append(limpo)
                novos += 1
    arq_g.write_text(json.dumps(gloss, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"{doc}: {len(partes)} capítulos juntados; glossário com {len(gloss)} entradas ({novos} novas, {trocados} trocadas)")
    return 0


if __name__ == "__main__":
    sys.exit((separar if sys.argv[1] == "separar" else juntar)(sys.argv[2]) or 0)
