#!/usr/bin/env python3
"""Monta o HTML de um consolidado a partir do fragmento de conteúdo e do glossário.

Uso:  python montar.py <vendas|marketing|produto|_teste> [--paginas arq.json]

Entrada:  conteudo/<doc>.html (só as <section class="cap">) e conteudo/<doc>.glossario.json
Saída:    <doc>.html na pasta _fonte (abre no navegador e imprime em PDF A4)
O script não reescreve o conteúdo. Ele confere (classes fora do kit, termos sem definição,
imagens que faltam) e junta tudo com base.css e base.js, que montam capa, sumário, aberturas,
caixas "Em português claro" e o glossário final.
"""
import html
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]          # docs2.0/consolidados/_fonte
CONTEUDO = RAIZ / "conteudo"

DOCS = {
    "vendas": dict(
        titulo="Vendas", n=1, prefixo="v",
        sub="Como o RedePill vende, o que o consultor diz, quanto cobra e que números acompanha.",
        sobre="Este documento junta, num só lugar, tudo o que foi decidido para a área de vendas do RedePill: a oferta, o passo a passo da venda, os roteiros, o preço em teste, os indicadores, as regras que o consultor não pode quebrar e os parceiros diretos e indiretos para fomentar novos negócios.",
        origem="O conteúdo vem dos seis documentos de vendas da pasta docs2.0/estrategia (playbook, processo, roteiros, objeções, monetização e indicadores), na versão revisada depois das quatro auditorias, de 05/12/2026.",
    ),
    "marketing": dict(
        titulo="Marketing", n=2, prefixo="m",
        sub="Para quem o RedePill fala, com qual marca e mensagem, por quais canais e em que ordem.",
        sobre="Este documento junta, num só lugar, tudo o que foi decidido para o marketing do RedePill: o cliente ideal, a marca, as mensagens permitidas, os canais, o plano de lançamento, as campanhas prontas, os números de controle e os parceiros diretos e indiretos de audiência e marca.",
        origem="O conteúdo vem dos seis documentos de marketing da pasta docs2.0/estrategia (estratégia, posicionamento, mensagens, plano de lançamento, campanhas e textos de página), na versão revisada depois das quatro auditorias, de 05/12/2026.",
    ),
    "produto": dict(
        titulo="Produto", n=3, prefixo="p",
        sub="O que o RedePill vai construir, em que ordem, com quais regras e quais riscos.",
        sobre="Este documento junta, num só lugar, tudo o que foi decidido para o produto do RedePill: a visão, quem usa, o que entra na primeira versão, como funciona por dentro, a ordem de construção, o cronograma, as regras para marketing e vendas, os riscos e os parceiros diretos e indiretos de tecnologia, clínica e regulação.",
        origem="O conteúdo vem dos seis documentos de produto da pasta docs2.0/estrategia (visão, requisitos, lista de prioridades, cronograma, riscos e contrato com marketing e vendas), na versão revisada depois das quatro auditorias, de 05/12/2026.",
    ),
}
FONTES = {'vendas': ['estrategia/03_VENDAS_PLAYBOOK.md', 'estrategia/vendas/PROCESSO_COMERCIAL.md', 'estrategia/vendas/SCRIPTS_COMERCIAIS.md', 'estrategia/vendas/MATRIZ_OBJECOES.md', 'estrategia/vendas/ESTRATEGIA_MONETIZACAO.md', 'estrategia/vendas/INDICADORES_COMERCIAIS.md'], 'marketing': ['estrategia/02_MARKETING.md', 'estrategia/marketing/POSICIONAMENTO_MARCA.md', 'estrategia/marketing/MATRIZ_MENSAGENS.md', 'estrategia/marketing/PLANO_GTM.md', 'estrategia/marketing/CAMPANHAS_E_EXPERIMENTOS.md', 'estrategia/marketing/LANDING_PAGE_COPY.md'], 'produto': ['estrategia/01_PRODUTO_PO.md', 'estrategia/produto/PRD_REDEPILL.md', 'estrategia/produto/BACKLOG_PRIORIZADO.md', 'estrategia/produto/ROADMAP.md', 'estrategia/produto/MATRIZ_RISCOS.md', 'estrategia/produto/CONTRATO_PRODUTO_GTM.md']}
COMUNS = {'vendas': ['00_RESUMO_EXECUTIVO.md', 'estrategia/06_MODELO_NEGOCIO.md', 'estrategia/produto/CONTRATO_PRODUTO_GTM.md', 'governanca/04_PENDENCIAS_VALIDACAO.md'], 'marketing': ['00_RESUMO_EXECUTIVO.md', 'estrategia/06_MODELO_NEGOCIO.md', 'estrategia/produto/CONTRATO_PRODUTO_GTM.md', 'governanca/04_PENDENCIAS_VALIDACAO.md'], 'produto': ['00_RESUMO_EXECUTIVO.md', 'estrategia/06_MODELO_NEGOCIO.md', 'governanca/04_PENDENCIAS_VALIDACAO.md']}
REVISAO = {'vendas': {'achados': 57, 'aplicadas': 38}, 'marketing': {'achados': 78, 'aplicadas': 66}, 'produto': {'achados': 87, 'aplicadas': 60}}
DOCS["_teste"] = dict(DOCS["vendas"], titulo="Vendas")
DATA = "5 de dezembro de 2026"
ORDEM_GLOSSARIOS = ["vendas", "marketing", "produto"]

KIT = set("""cap resumo lead destaque kicker kpis kpi cards c2 c3 c4 card ele ela b2b ok alerta veto suave etiqueta
tabela zebra compacta num total passos fluxo funil ondas onda quando nota regra exemplo decisao pendente pode-nao pode nao
fala cliente check duas ref pill pend teste fase fontes t quebra junto""".split())


def css_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def ler_glossario(doc):
    """Glossário do próprio documento primeiro; chaves que faltarem vêm dos outros dois."""
    juntos, origem = {}, {}
    ordem = [doc] + [d for d in ORDEM_GLOSSARIOS if d != doc]
    for d in ordem:
        arq = CONTEUDO / f"{d}.glossario.json"
        if not arq.exists():
            continue
        for e in json.loads(arq.read_text(encoding="utf-8")):
            k = e.get("k")
            if k and k not in juntos:
                juntos[k] = {c: (e.get(c) or "").strip() if isinstance(e.get(c), str) else (e.get(c) or "") for c in ("k", "termo", "nome", "o_que_e", "exemplo", "no_redepill")}
                origem[k] = d
    # aspas simples usadas como citação viram aspas duplas, para ficar igual ao resto do documento
    cit = re.compile("(?<![0-9A-Za-zÀ-ÿ])'([^']{2,240})'(?![0-9A-Za-zÀ-ÿ])")
    for e in juntos.values():
        for c in ("nome", "o_que_e", "exemplo", "no_redepill"):
            if isinstance(e.get(c), str):
                e[c] = cit.sub(lambda m: '"' + m.group(1) + '"', e[c])
    return juntos, origem


def main():
    args = sys.argv[1:]
    doc = args[0]
    meta = DOCS[doc]
    paginas = {}
    arq_pag = RAIZ / "tools" / f"paginas-{doc}.json"
    if "--paginas" in args:
        arq_pag = Path(args[args.index("--paginas") + 1])
    if arq_pag.exists() and "--sem-paginas" not in args:
        paginas = json.loads(arq_pag.read_text(encoding="utf-8"))

    corpo = (CONTEUDO / f"{doc}.html").read_text(encoding="utf-8").strip()
    gloss, origem = ler_glossario(doc)

    avisos = []
    # capítulos
    caps = []
    for m in re.finditer(r"<section\b([^>]*)>", corpo):
        at = dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(1)))
        if "cap" in at.get("class", "").split():
            caps.append(at)
    if not caps:
        avisos.append("nenhum <section class=\"cap\"> encontrado")
    for i, c in enumerate(caps, 1):
        for campo in ("data-num", "data-titulo", "data-pergunta"):
            if not c.get(campo):
                avisos.append(f"capítulo {i}: falta {campo}")
        if c.get("data-num") != str(i):
            avisos.append(f"capítulo {i}: data-num é {c.get('data-num')}")
        img = RAIZ / "img" / f"{meta['prefixo']}-{int(c.get('data-num', i)):02d}.jpg"
        if not img.exists():
            avisos.append(f"falta a imagem {img.name}")
    if not (RAIZ / "img" / f"{meta['prefixo']}-00-capa.jpg").exists():
        avisos.append(f"falta a imagem {meta['prefixo']}-00-capa.jpg")

    # conferências do fragmento
    classes = set()
    for m in re.finditer(r'class="([^"]*)"', corpo):
        classes.update(m.group(1).split())
    fora = sorted(classes - KIT)
    if fora:
        avisos.append("classes fora do kit: " + ", ".join(fora))
    for proibido in ("style=", "<img", "<script", "<style", "<html", "<body"):
        n = corpo.count(proibido)
        if n:
            avisos.append(f"{n}x '{proibido}' no fragmento")
    usados = re.findall(r'data-g="([^"]+)"', corpo)
    sem = sorted(set(usados) - set(gloss))
    if sem:
        avisos.append("termos marcados sem definição: " + ", ".join(sem))
    emprestados = sorted({k for k in set(usados) if origem.get(k) not in (None, doc)})
    n_secoes = len(re.findall(r"<h2\b", corpo))
    palavras = len(re.sub(r"<[^>]+>", " ", corpo).split())

    regras = [f'@page {{ @bottom-left {{ content: {css_str("Consolidado de " + meta["titulo"] + " · RedePill · documento interno")}; }} }}']
    for c in caps:
        n = c.get("data-num", "0")
        regras.append(f'@page cap{n} {{ @top-left {{ content: {css_str(f"{int(n):02d} · " + html.unescape(c.get("data-titulo", "")))}; }} }}')
        regras.append(f".pg-cap-{n} {{ page: cap{n}; }}")

    dados_doc = dict(id=doc, titulo=meta["titulo"], n=meta["n"], prefixo=meta["prefixo"], sub=meta["sub"],
                     sobre=meta["sobre"], origem=meta["origem"], data=DATA,
                     fontes=FONTES.get(doc, FONTES["vendas"]), comuns=COMUNS.get(doc, COMUNS["vendas"]),
                     revisao=REVISAO.get(doc, {"achados": 0, "aplicadas": 0}))
    arq_div = CONTEUDO / f"{doc}.divergencias.json"
    if arq_div.exists():
        try:
            dados_doc["divergencias"] = [d for d in json.loads(arq_div.read_text(encoding="utf-8")) if isinstance(d, dict) and d.get("tema")]
        except Exception as e:
            avisos.append(f"{arq_div.name} inválido: {e}")
    usados_set = set(usados)
    gl_lista = [gloss[k] for k in gloss if k in usados_set]

    def js(o):
        return json.dumps(o, ensure_ascii=False).replace("</", "<\\/")

    saida = f"""<!doctype html>
<html lang="pt-BR" data-doc="{'vendas' if doc == '_teste' else doc}">
<head>
<meta charset="utf-8">
<title>Consolidado de {meta['titulo']} · RedePill</title>
<link rel="stylesheet" href="base.css">
<style>
{chr(10).join(regras)}
</style>
</head>
<body>
<div id="frente"></div>
{corpo}
<div id="fim"></div>
<script>window.DOC = {js(dados_doc)};
window.GLOSSARIO = {js(gl_lista)};
window.PAGINAS = {js(paginas)};</script>
<script src="base.js"></script>
</body>
</html>
"""
    (RAIZ / f"{doc}.html").write_text(saida, encoding="utf-8", newline="\n")
    print(f"{doc}.html: {len(caps)} capítulos, {n_secoes} seções, {palavras} palavras, {len(usados_set)} termos marcados"
          + (f", {len(emprestados)} definições vindas de outro documento" if emprestados else "")
          + (f", páginas preenchidas ({len(paginas)} destinos)" if paginas else ", páginas ainda em 00"))
    for a in avisos:
        print("  AVISO:", a)
    return 1 if avisos else 0


if __name__ == "__main__":
    main()
