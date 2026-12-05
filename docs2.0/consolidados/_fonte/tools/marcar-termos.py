#!/usr/bin/env python3
"""Garante, por script, que todo termo técnico esteja marcado na primeira vez em que aparece em cada capítulo.

Uso:  python marcar-termos.py <vendas|marketing|produto> [--conferir]

Fontes de termos:
  1. o glossário do próprio documento (conteudo/<doc>.glossario.json);
  2. o inventário feito a partir das fontes (conteudo/_inventario/*.json), com todas as grafias de cada termo.

Para cada capítulo e cada termo: se o termo aparece no texto e ainda não está marcado naquele capítulo,
o script envolve a primeira ocorrência em <span class="t" data-g="chave">. Se o termo não tinha entrada
no glossário do documento, a entrada vem do inventário.
Com --conferir, só lista o que falta, sem alterar nada.
Com --so-glossario, usa só as chaves do glossário do documento (e as grafias delas).
Com --candidatos, grava conteudo/<doc>.candidatos.json: termos do inventário que aparecem sem explicação,
  com os capítulos e um trecho de contexto, para um curador decidir (explicar, apelido de outro termo, ou ignorar).
Com --curadoria, aplica a decisão do curador (conteudo/<doc>.curadoria.json):
  {"explicar": [entrada completa + "formas"], "apelidos": [{"k", "de", "formas"}], "ignorar": [chaves]}
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
CONTEUDO = RAIZ / "conteudo"
INVENTARIO = CONTEUDO / "_inventario"
CAMPOS = ("k", "termo", "nome", "o_que_e", "exemplo", "no_redepill")

# palavras do dia a dia que nunca são marcadas sozinhas, mesmo que apareçam como "forma" no inventário
COMUNS = set("""plano planos meta metas marca marcas canal canais piloto escala teste testes consulta consultas assinatura assinaturas
cliente clientes oferta preço preços campanha campanhas conteúdo retorno médico médicos receita receitas onda ondas fase fases
venda vendas produto produtos mercado risco riscos regra regras prazo prazos custo custos valor valores resultado resultados
página páginas mensagem mensagens equipe time sócio sócios contrato parceiro parceiros dado dados controle processo processos
avaliação avaliações programa indicação indicações suporte acompanhamento experimento experimentos versão lançamento cancelamento
reembolso desconto descontos mensalidade pagamento atendimento consultor consultores paciente pacientes saúde tratamento tratamentos
ele ela base perfil perfis etapa etapas semana semanas mês meses dia dias ano anos pessoa pessoas rede site app""".split())

# chaves do inventário que não viram termo: palavra do dia a dia ou conceito explicado no próprio texto
NEGAR = set()
arq_negar = Path(__file__).resolve().parent / "termos-negados.txt"
if arq_negar.exists():
    NEGAR = {l.strip() for l in arq_negar.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")}

VAZIOS = {"br", "hr", "img", "input", "meta", "link", "wbr", "col"}


def chave_ok(s):
    s = unicodedata.normalize("NFD", str(s).lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def norm(s):
    s = unicodedata.normalize("NFD", str(s).lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9+]+", " ", s).strip()


def padrao(forma):
    f = forma.strip()
    sigla = (f.upper() == f and len(f) <= 9) or bool(re.search(r"\d", f)) or bool(re.search(r"[a-z][A-Z]", f))
    corpo = re.escape(f)
    if not sigla and " " not in f and len(f) >= 4:
        corpo += r"(?:s|es)?"
    return re.compile(r"(?<![\w-])" + corpo + r"(?![\w-])", 0 if sigla else re.I)


def carregar(doc):
    gloss = json.loads((CONTEUDO / f"{doc}.glossario.json").read_text(encoding="utf-8"))
    por_k = {e["k"]: e for e in gloss}
    formas = {k: {e["termo"]} for k, e in por_k.items()}
    inv = {}
    # ordem: lotes da própria área primeiro, depois os extras e as outras áreas
    arquivos = sorted(INVENTARIO.glob("*.json"), key=lambda p: (not p.name.startswith(doc), "extra" in p.name, p.name))
    for arq in arquivos:
        try:
            itens = json.loads(arq.read_text(encoding="utf-8"))
        except Exception as e:                       # arquivo inválido: avisa e segue
            print(f"  AVISO: {arq.name} não é JSON válido ({e})")
            continue
        extra = "extra" in arq.name
        for e in itens:
            k = chave_ok(e.get("k") or e.get("termo") or "")
            if not k:
                continue
            e["k"] = k
            if k not in inv or (extra and arq.name.startswith(doc)):
                antigo = inv.get(k, {})
                inv[k] = {**antigo, **{c: e.get(c, "") for c in CAMPOS if e.get(c)}, "tipo": e.get("tipo", antigo.get("tipo", ""))}
            if k in por_k:
                continue                         # chave do glossário: só o termo dele e o que a curadoria aprovar
            fs = formas.setdefault(k, set())
            for f in [e.get("termo", "")] + list(e.get("formas") or []):
                f = str(f).strip()
                if len(f) >= 2:
                    fs.add(f)
    # apelidos: chave do inventário cujo termo é o mesmo de uma chave do glossário (ou de outra chave do inventário já aceita)
    dono = {}                                    # forma normalizada -> chave que responde por ela
    for k, e in por_k.items():
        dono.setdefault(norm(e["termo"]), k)
    apelido = {}
    for k in list(inv):
        if k in por_k:
            continue
        fs = {norm(f) for f in formas.get(k, ())} - {""}
        alvo = next((dono[f] for f in sorted(fs, key=len, reverse=True) if f in dono), None)
        if alvo:
            apelido[k] = alvo
        else:
            for f in fs:
                dono.setdefault(f, k)
    return gloss, por_k, inv, formas, apelido


def tokens(html_txt):
    return re.split(r"(<[^>]+>)", html_txt)


def analisar(tk):
    """Para cada token de texto, diz se pode receber marcação e se está em título."""
    pilha, info = [], []
    for t in tk:
        if t.startswith("<"):
            m = re.match(r"<\s*(/?)\s*([a-zA-Z0-9]+)([^>]*)>", t)
            if m:
                fecha, nome, resto = m.group(1), m.group(2).lower(), m.group(3)
                if fecha:
                    for i in range(len(pilha) - 1, -1, -1):
                        if pilha[i][0] == nome:
                            del pilha[i:]
                            break
                elif nome not in VAZIOS and not resto.rstrip().endswith("/"):
                    cls = re.search(r'class="([^"]*)"', resto)
                    pilha.append((nome, set(cls.group(1).split()) if cls else set()))
            info.append(None)
            continue
        bloqueado = any((n == "span" and ("t" in c or "ref" in c or "pill" in c or "etiqueta" in c)) or (n == "p" and "fontes" in c) for n, c in pilha)
        titulo = any(n in ("h2", "h3", "h4") for n, c in pilha)
        info.append({"ok": not bloqueado, "titulo": titulo})
    return info


def aplicar_curadoria(doc, gloss, por_k, formas):
    arq = CONTEUDO / f"{doc}.curadoria.json"
    cur = json.loads(arq.read_text(encoding="utf-8"))
    novas = 0
    for e in cur.get("explicar", []):
        k = chave_ok(e.get("k") or e.get("termo") or "")
        if not k or not e.get("termo") or not e.get("o_que_e"):
            continue
        if k not in por_k:
            ent = {c: str(e.get(c, "") or "").strip() for c in CAMPOS}
            ent["k"] = k
            por_k[k] = ent
            gloss.append(ent)
            novas += 1
        formas[k] = {str(f).strip() for f in [e["termo"]] + list(e.get("formas") or []) if len(str(f).strip()) >= 2}
    for a in cur.get("apelidos", []):
        de = a.get("de")
        if de in por_k:
            formas.setdefault(de, set()).update(str(f).strip() for f in (a.get("formas") or []) if len(str(f).strip()) >= 2)
    return novas, len(cur.get("apelidos", [])), len(cur.get("ignorar", []))


def contexto(texto, mm, largura=90):
    a, b = max(0, mm.start() - largura), min(len(texto), mm.end() + largura)
    return re.sub(r"\s+", " ", texto[a:b]).strip()


def processar(doc, conferir=False, so_glossario=False, candidatos=False, curadoria=False):
    gloss, por_k, inv, formas, apelido = carregar(doc)
    if curadoria:
        n1, n2, n3 = aplicar_curadoria(doc, gloss, por_k, formas)
        print(f"{doc}: curadoria com {n1} termos novos, {n2} apelidos, {n3} ignorados")
        so_glossario = True
    if candidatos:
        conferir = True
    cand = {}
    html_txt = (CONTEUDO / f"{doc}.html").read_text(encoding="utf-8")
    partes = re.split(r"(?=<section\b[^>]*class=\"cap\")", html_txt)
    saida, relatorio, novas_entradas = [], [], []
    # termos mais longos primeiro (para "hard gate" ganhar de "gate")
    ordem = sorted(formas, key=lambda k: -max(len(f) for f in formas[k]))
    for parte in partes:
        m = re.search(r'data-num="(\d+)"', parte[:400])
        if not m or '<section' not in parte[:20]:
            saida.append(parte)
            continue
        num = m.group(1)
        marcados = set(re.findall(r'data-g="([^"]+)"', parte))
        textos_marcados = [re.sub(r"<[^>]+>", "", x) for x in re.findall(r'<span class="t" data-g="[^"]+">(.*?)</span>', parte, flags=re.S)]
        tk = tokens(parte)
        acrescentados = []
        for k in ordem:
            if k in marcados:
                continue
            if k not in por_k and (so_glossario or k not in inv or k in NEGAR or k in apelido):
                continue
            pads = [padrao(f) for f in sorted(formas[k], key=len, reverse=True) if f.lower() not in COMUNS]
            if not pads:
                continue
            if k not in por_k and any(p.search(x) for p in pads for x in textos_marcados):
                continue                          # já explicado neste capítulo com outra chave
            info = analisar(tk)
            achou = None
            for so_corpo in (True, False):
                for i, t in enumerate(tk):
                    if info[i] is None or not info[i]["ok"] or (so_corpo and info[i]["titulo"]):
                        continue
                    melhor = None
                    for p in pads:
                        mm = p.search(t)
                        if mm and (melhor is None or mm.start() < melhor.start()):
                            melhor = mm
                    if melhor:
                        achou = (i, melhor)
                        break
                if achou:
                    break
            if not achou:
                continue
            i, mm = achou
            acrescentados.append(k)
            marcados.add(k)
            if candidatos and k not in por_k:
                c = cand.setdefault(k, {**{x: inv[k].get(x, "") for x in CAMPOS}, "k": k, "tipo": inv[k].get("tipo", ""),
                                        "formas": sorted(formas[k]), "capitulos": [], "trechos": []})
                c["capitulos"].append(int(num))
                if len(c["trechos"]) < 2:
                    c["trechos"].append(contexto(tk[i], mm))
            if not conferir:
                t = tk[i]
                tk[i:i + 1] = [t[:mm.start()], f'<span class="t" data-g="{k}">', mm.group(0), "</span>", t[mm.end():]]
                textos_marcados.append(mm.group(0))
                if k not in por_k:
                    e = {c: inv[k].get(c, "") for c in CAMPOS}
                    e["k"] = k
                    por_k[k] = e
                    gloss.append(e)
                    novas_entradas.append(k)
        saida.append("".join(tk))
        relatorio.append((num, acrescentados))

    total = sum(len(a) for _, a in relatorio)
    print(f"{doc}: {'faltam' if conferir else 'marcados agora'} {total} termos" + (f", {len(novas_entradas)} entradas novas no glossário (vindas do inventário)" if novas_entradas else ""))
    for num, a in relatorio:
        if a:
            print(f"  cap {num}: " + ", ".join(a))
    if novas_entradas:
        print("  entradas novas:", ", ".join(novas_entradas))
    if candidatos:
        (CONTEUDO / f"{doc}.candidatos.json").write_text(json.dumps(list(cand.values()), ensure_ascii=False, indent=1) + chr(10), encoding="utf-8", newline=chr(10))
        print(f"  {len(cand)} candidatos gravados em conteudo/{doc}.candidatos.json")
    if not conferir and total:
        (CONTEUDO / f"{doc}.html").write_text("".join(saida), encoding="utf-8", newline="\n")
        (CONTEUDO / f"{doc}.glossario.json").write_text(json.dumps(gloss, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    return total


if __name__ == "__main__":
    processar(sys.argv[1], "--conferir" in sys.argv, "--so-glossario" in sys.argv, "--candidatos" in sys.argv, "--curadoria" in sys.argv)
