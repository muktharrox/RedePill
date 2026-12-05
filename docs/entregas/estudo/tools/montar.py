#!/usr/bin/env python3
"""Monta docs/entregas/estudo/estudo.html a partir dos capítulos em Markdown.

Uso:
  python montar.py                      # HTML final, números de página de paginas.json (se existir)
  python montar.py --marcas             # inclui marcas invisíveis @@chave@@ para medir as páginas
  python montar.py --paginas arq.json   # usa outro mapa de páginas

O script entende a estrutura dos capítulos (itens, campos e veredito; ideias, tabelas,
linha do tempo e decisões do capítulo 6) e gera o HTML com as classes de estudo.css.
Não reescreve o conteúdo: só formata (aspas curvas, espaço fixo depois de R$/US$).
"""
import html
import json
import re
import sys
from collections import Counter, OrderedDict
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]          # docs/entregas/estudo
CONTEUDO = RAIZ / "conteudo"
IMG = RAIZ / "img"
SAIDA = RAIZ / "estudo.html"

ARGS = sys.argv[1:]
MARCAS = "--marcas" in ARGS
ARQ_PAGINAS = RAIZ / "tools" / "paginas.json"
if "--paginas" in ARGS:
    ARQ_PAGINAS = Path(ARGS[ARGS.index("--paginas") + 1])
PAGINAS = json.loads(ARQ_PAGINAS.read_text(encoding="utf-8")) if ARQ_PAGINAS.exists() and not MARCAS else {}
if MARCAS and "--com-numeros" in ARGS and ARQ_PAGINAS.exists():
    PAGINAS = json.loads(ARQ_PAGINAS.read_text(encoding="utf-8"))

VEREDITOS = ["ADOTAR", "ADAPTAR", "TESTAR", "EVITAR"]

CAPITULOS = [
    ("01-marcas.md", "01-marcas.jpg", "claro"),
    ("02-longevidade.md", "02-longevidade.jpg", "claro"),
    ("03-ia-assincrono.md", "03-ia-assincrono.jpg", "escuro"),
    ("04-wearables.md", "04-wearables.jpg", "claro"),
    ("05-brasil.md", "05-brasil.jpg", "claro"),
    ("06-aproveitar.md", "06-aproveitar.jpg", "azul"),
]


# ---------------------------------------------------------------- utilidades
def marca(chave):
    """Marca invisível usada só na passagem de medição de páginas."""
    return f'<span class="marca">@@{chave}@@</span>' if MARCAS else ""


def pg(chave):
    return f'<span class="num">{PAGINAS.get(chave.replace("-", ""), PAGINAS.get(chave, "00"))}</span>'


def inline(s):
    s = html.escape(s.strip(), quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    # aspas curvas
    s = re.sub(r'"(?=[\w(À-ú$\d])', "“", s)
    s = s.replace('"', "”")
    # espaço fixo depois de moeda e antes de unidades curtas
    s = re.sub(r"(R\$|US\$) ", r"\1&nbsp;", s)
    s = re.sub(r"(\d) (mi|bi|mil|h|min|kg|%)\b", r"\1&nbsp;\2", s)
    s = s.replace(" · ", "&nbsp;· ")
    return s


def blocos(linhas):
    """Converte um trecho de Markdown em blocos: p, ul, ol, table, quote."""
    out, i = [], 0
    linhas = [l.rstrip("\n") for l in linhas]
    while i < len(linhas):
        l = linhas[i]
        if not l.strip():
            i += 1
            continue
        if l.lstrip().startswith("|"):
            tab = []
            while i < len(linhas) and linhas[i].lstrip().startswith("|"):
                tab.append(linhas[i].strip())
                i += 1
            celulas = [[c.strip() for c in t.strip("|").split("|")] for t in tab]
            celulas = [c for c in celulas if not all(re.fullmatch(r":?-{2,}:?", x) for x in c)]
            out.append(("table", celulas[0], celulas[1:]))
            continue
        if re.match(r"^\s*[-*] ", l):
            itens = []
            while i < len(linhas) and (re.match(r"^\s*[-*] ", linhas[i]) or (linhas[i].startswith("  ") and itens)):
                if re.match(r"^\s*[-*] ", linhas[i]):
                    itens.append(re.sub(r"^\s*[-*] ", "", linhas[i]))
                else:
                    itens[-1] += " " + linhas[i].strip()
                i += 1
            out.append(("ul", itens))
            continue
        if re.match(r"^\s*\d+\. ", l):
            itens = []
            while i < len(linhas) and (re.match(r"^\s*\d+\. ", linhas[i]) or (linhas[i].startswith("   ") and itens)):
                if re.match(r"^\s*\d+\. ", linhas[i]):
                    itens.append(re.sub(r"^\s*\d+\. ", "", linhas[i]))
                else:
                    itens[-1] += " " + linhas[i].strip()
                i += 1
            out.append(("ol", itens))
            continue
        if l.startswith(">"):
            out.append(("quote", l.lstrip("> ").strip()))
            i += 1
            continue
        out.append(("p", l))
        i += 1
    return out


def html_blocos(bs, classe_ul=""):
    h = []
    for b in bs:
        if b[0] == "p":
            h.append(f"<p>{inline(b[1])}</p>")
        elif b[0] in ("ul", "ol"):
            c = f' class="{classe_ul}"' if classe_ul else ""
            h.append(f"<{b[0]}{c}>" + "".join(f"<li>{inline(x)}</li>" for x in b[1]) + f"</{b[0]}>")
        elif b[0] == "table":
            h.append(tabela(b[1], b[2]))
        elif b[0] == "quote":
            h.append(f"<blockquote>{inline(b[1])}</blockquote>")
    return "\n".join(h)


def tabela(cab, linhas, classe=""):
    c = f' class="{classe}"' if classe else ""
    t = f"<table{c}><thead><tr>" + "".join(f"<th>{inline(x)}</th>" for x in cab) + "</tr></thead><tbody>"
    for l in linhas:
        t += "<tr>" + "".join(f"<td>{inline(x)}</td>" for x in l) + "</tr>"
    return t + "</tbody></table>"


def secoes(texto, nivel="## "):
    """Divide o texto em [(titulo, [linhas])] pelo nível de título."""
    out, atual = [], None
    for l in texto.splitlines():
        if l.startswith(nivel):
            atual = (l[len(nivel):].strip(), [])
            out.append(atual)
        elif atual is not None:
            atual[1].append(l)
    return out


def campos(linhas):
    """Lê campos **Rótulo:** texto (com linhas seguintes) em ordem."""
    out = OrderedDict()
    atual = None
    for l in linhas:
        m = re.match(r"^\*\*([^*]+?):\*\*\s*(.*)$", l)
        if m:
            atual = m.group(1).strip()
            out[atual] = [m.group(2)] if m.group(2).strip() else []
        elif atual is not None:
            out[atual].append(l)
    return out


def texto_campo(linhas):
    return " ".join(x.strip() for x in linhas if x.strip())


def cap1(t):
    t = t.strip()
    return t[:1].upper() + t[1:] if t else t


def separa_veredito(texto):
    m = re.match(r"^(ADOTAR|ADAPTAR|TESTAR|EVITAR)(.*)$", texto.strip())
    if not m:
        raise ValueError("veredito sem selo: " + texto)
    resto = m.group(2)
    resto = re.sub(r"^[.,;:]\s*", "", resto).strip()
    return m.group(1), resto


# ---------------------------------------------------------------- cores das aberturas
def cores_imagem(arquivo):
    """Cor do topo da faixa visível da imagem (esquerda e direita), para emendar o fundo."""
    from PIL import Image
    im = Image.open(IMG / arquivo).convert("RGB")
    w, h = im.size
    # a imagem ocupa 311,1 mm de largura alinhada à direita numa página de 210 mm: some 32,5% à esquerda
    x0 = int(w * 0.325)
    def media(box):
        return "#%02x%02x%02x" % im.crop(box).resize((1, 1), Image.LANCZOS).getpixel((0, 0))
    return media((x0, 0, x0 + w // 12, h // 60)), media((w - w // 12, 0, w, h // 60))


# ---------------------------------------------------------------- leitura dos capítulos
def ler_capitulo(arq):
    texto = (CONTEUDO / arq).read_text(encoding="utf-8")
    linhas = texto.splitlines()
    m = re.match(r"^# (\d+)\. (.+)$", linhas[0])
    num, titulo = int(m.group(1)), m.group(2).strip()
    sub = next(l[2:].strip() for l in linhas[1:5] if l.startswith("> "))
    return num, titulo, sub, texto


def itens_do_capitulo(texto):
    itens = []
    for t, ls in secoes(texto):
        if t.startswith("Item: "):
            c = campos(ls)
            ver_txt = texto_campo(c["Veredito para o RedePill"])
            v, motivo = separa_veredito(ver_txt)
            itens.append({"titulo": t[6:].strip(), "campos": c, "veredito": v, "motivo": motivo})
    return itens


CAPS = []
for arq, img, tom in CAPITULOS:
    num, titulo, sub, texto = ler_capitulo(arq)
    CAPS.append({"num": num, "titulo": titulo, "sub": sub, "texto": texto, "img": img, "tom": tom,
                 "itens": itens_do_capitulo(texto) if num <= 5 else []})

CONTAGEM = {c["num"]: Counter(i["veredito"] for i in c["itens"]) for c in CAPS if c["num"] <= 5}
TOTAL = sum(CONTAGEM.values(), Counter())
N_ITENS = sum(len(c["itens"]) for c in CAPS)


def minibarra(itens):
    ordem = sorted(itens, key=lambda i: VEREDITOS.index(i["veredito"]))
    return '<div class="minibarra">' + "".join(f'<i class="cor-{i["veredito"]}"></i>' for i in ordem) + "</div>"


def resumo_vereditos(cont):
    partes = [f"{cont[v]} {v.lower()}" for v in VEREDITOS if cont[v]]
    return ", ".join(partes)


# ---------------------------------------------------------------- páginas fixas
def capa():
    return f"""
<section class="capa pg-capa">
  <img src="img/00-capa.jpg" alt="">
  <div class="capa-topo ancora">{marca("capa")}<div class="marca-texto">RedePill<i></i></div><div class="capa-conf">Documento interno · confidencial</div></div>
  <div class="capa-titulo">
    <div class="kicker">Estudo estratégico · 6 capítulos · {N_ITENS} práticas avaliadas</div>
    <h1>Estudo de<br>referências</h1>
    <p class="sub">O que as melhores empresas de saúde por assinatura ensinam ao RedePill</p>
    <div class="data">29 de novembro de 2026</div>
  </div>
  <div class="capa-pe"><span>Para Helio, Renato e Malu</span><span>Imagens ilustrativas geradas por IA</span></div>
</section>"""


def como_ler():
    selos = {
        "ADOTAR": "Copiar como está, no lançamento ou na fase indicada no item.",
        "ADAPTAR": "A ideia serve, mas muda para caber na regra brasileira ou no tamanho do RedePill.",
        "TESTAR": "Vale um experimento pequeno, com número para medir, antes de decidir.",
        "EVITAR": "Não fazer, pelo menos agora. O motivo está escrito no item.",
    }
    leg = "".join(f'<div><span><span class="selo {v}">{v}</span></span><span>{t}</span></div>' for v, t in selos.items())
    grupos = [
        ("01", "Hims & Hers e Joi + Blokes", "capítulo 1"),
        ("02", "Longevidade: KINSYN, Hone Health, Soul8 e Voy", "capítulo 2"),
        ("03", "Assíncrono e IA: Brello, Form Health, Doctronic e Counsel", "capítulo 3"),
        ("04", "Wearables: Noom, Natural Cycles, Impulso+, Veryfit e B-Life Care", "capítulo 4"),
        ("05", "Brasil: mercado, concorrentes e regulação", "capítulo 5"),
    ]
    fontes = "".join(f"<li><b>{n}</b><span>{inline(t)} <span style='color:#8A8F99'>· {c}</span></span></li>" for n, t, c in grupos)
    return f"""
<section class="pg-geral" id="como-ler">
  <div class="ancora">{marca("como-ler")}<div class="kicker">Antes de começar</div></div>
  <h2 class="secao-titulo">Como ler este estudo</h2>
  <p class="lead">Este estudo reúne o que 23 referências de saúde por assinatura, dos Estados Unidos, do Reino Unido e do Brasil, ensinam ao RedePill. Cada capítulo pega um grupo de referências, escolhe as práticas mais interessantes e dá a cada uma um veredito. O capítulo 6 junta tudo no que o RedePill leva para o negócio.</p>
  <div class="atalho" style="margin:5mm 0 6mm"><b>Sem tempo?</b> Leia o Painel geral (pág. {pg("painel")}), o capítulo 6 (pág. {pg("cap6")}) e O que ainda não fecha (pág. {pg("nao-fecha")}). São as páginas que pedem decisão dos sócios.</div>
  <div class="duas-col">
    <div>
      <h3 class="secao-titulo menor">De onde vem o conteúdo</h3>
      <p style="font-size:9.3pt;line-height:1.45">Para cada grupo de referências há duas fontes: uma <b>pesquisa de mercado</b> (números, empresas, regras) e uma <b>análise de referência</b> (sites, preços, regras de negócio). São 5 pesquisas e 5 análises, feitas em 28/11/2026.</p>
      <ul class="lista-fontes">{fontes}</ul>
      <p style="font-size:8.6pt;line-height:1.45;color:#5B606B;margin-top:3mm">Também entram o compilado de negócio, o briefing e o plano final do site.</p>
    </div>
    <div>
      <h3 class="secao-titulo menor">Os quatro selos</h3>
      <div class="legenda-selos">{leg}</div>
      <h3 class="secao-titulo menor" style="margin-top:6mm">Como ler as fontes</h3>
      <div class="citacoes">
        <div><span>(pesquisa 01)</span><span>pesquisa de mercado do grupo 1</span></div>
        <div><span>(análise 03)</span><span>análise de referência do grupo 3</span></div>
        <div><span>(compilado 4.5)</span><span>seção 4.5 do compilado de negócio</span></div>
        <div><span>(leitura nossa)</span><span>conclusão de quem escreveu, não está na fonte</span></div>
        <div><span>não verificado</span><span>a fonte não conseguiu confirmar o dado</span></div>
      </div>
    </div>
  </div>
  <div class="duas-col" style="margin-top:5mm">
    <div>
      <h3 class="secao-titulo menor">Como cada item é montado</h3>
      <ol class="anatomia">
        <li><span>Nome da prática e <b>quem faz</b></span></li>
        <li><span><b>Selo de veredito</b> no canto direito</span></li>
        <li><span><b>O que é</b>, em duas ou três linhas</span></li>
        <li><span><span class="ico mais" style="vertical-align:-.8mm">+</span> Por que funciona &nbsp; <span class="ico atencao" style="vertical-align:-.8mm">!</span> Por que pode não funcionar</span></li>
        <li><span><b>No Brasil</b>: a regra ou o hábito que muda a conta</span></li>
        <li><span>O <b>veredito</b> com o motivo, e a <b>fonte</b></span></li>
      </ol>
    </div>
    <div>
      <p class="aviso">As imagens são ilustrações geradas por IA (Gemini 4 Neon) e ampliadas para 4K. Nenhuma mostra produto, marca ou pessoa real.</p>
      <p class="aviso" style="border-color:#2340FF">Nada aqui é parecer jurídico. Toda regra citada é leitura de norma feita pela pesquisa e precisa passar pela advogada antes de virar regra de produto (pesquisa 05).</p>
      <p class="aviso" style="border-color:#101114">Valores em dólar ou libra ficam na moeda original, sem conversão.</p>
    </div>
  </div>
</section>"""


def sumario():
    linhas = []
    linhas.append(f'<li class="extra"><span></span><a href="#como-ler" class="st">Como ler este estudo</a><span class="sp">{pg("como-ler")}</span></li>')
    linhas.append(f'<li class="extra"><span></span><a href="#painel" class="st">Painel geral</a><span class="sp">{pg("painel")}</span></li>')
    for c in CAPS:
        extra = ""
        if c["num"] <= 5:
            extra = f'<span class="ss">{len(c["itens"])} itens: {resumo_vereditos(CONTAGEM[c["num"]])}</span>' + minibarra(c["itens"])
        else:
            subs = [("c6-ideias", "As 10 ideias que levamos"), ("c6-fora", "O que deixamos de fora, de propósito"),
                    ("c6-briefing", "O que muda no briefing original"), ("c6-tempo", "Linha do tempo sugerida"),
                    ("c6-decisoes", "As decisões que só os sócios tomam")]
            extra = '<ul class="sub-lista">' + "".join(f'<li><a href="#{k}">{t}</a><span>{pg(k)}</span></li>' for k, t in subs) + "</ul>"
        linhas.append(f'<li><span class="sn">{c["num"]:02d}</span><div><a href="#cap{c["num"]}" class="st">{inline(c["titulo"])}</a>{extra}</div><span class="sp">{pg("cap" + str(c["num"]))}</span></li>')
    linhas.append(f'<li class="extra"><span></span><a href="#nao-fecha" class="st">O que ainda não fecha</a><span class="sp">{pg("nao-fecha")}</span></li>')
    linhas.append(f'<li class="extra"><span></span><a href="#fontes" class="st">Fontes e método</a><span class="sp">{pg("fontes")}</span></li>')
    return f"""
<section class="pg-geral nova-pagina" id="sumario">
  <div class="ancora">{marca("sumario")}<div class="kicker">Sumário</div></div>
  <h2 class="secao-titulo">O que tem aqui</h2>
  <ol class="sumario">{"".join(linhas)}</ol>
</section>"""


def painel():
    tiles = "".join(f'<div class="cor-{v} {v}"><b>{TOTAL[v]}</b><span>{v}</span></div>' for v in VEREDITOS)
    barras = []
    for c in CAPS[:5]:
        cont = CONTAGEM[c["num"]]
        n = sum(cont.values())
        seg = "".join(f'<div class="cor-{v}" style="width:{cont[v] / 12 * 100:.4f}%">{cont[v]}</div>' for v in VEREDITOS if cont[v])
        vazio = f'<div style="width:{(12 - n) / 12 * 100:.4f}%;background:#F2F4F7"></div>' if n < 12 else ""
        barras.append(f'<div class="barra-linha"><div class="barra-rotulo">{c["num"]}. {inline(c["titulo"])}<small>{n} itens</small></div><div class="barra">{seg}{vazio}</div></div>')
    legenda = "".join(f'<span><i class="cor-{v}"></i>{v.capitalize()}</span>' for v in VEREDITOS)
    fortes = [
        ("A mensalidade paga o médico, não o remédio", "O remédio é comprado na farmácia que o paciente escolher. A frase “a assinatura não garante receita” vai na tela de pagamento.", "c6-i01"),
        ("A IA organiza, o médico decide", "A IA trabalha nos bastidores e nunca fala de diagnóstico com o paciente. Desde 26/08/2026 essa é a regra do CFM.", "c6-i02"),
        ("Cobrança sem susto", "Entrada paga e barata, cobrança só depois do sim do médico, aviso antes de renovar e cancelamento em 1 clique.", "c6-i04"),
        ("Programa, não receita: uma entrega visível por mês", "Retorno marcado, ajuste e exame de controle. Sem isso o cliente pega a receita e cancela.", "c6-i06"),
        ("Crescer primeiro pelo que não paga mídia", "Marketing levou 39% da receita da Hims em 2025. Renato, conteúdo, indicação e academias vêm antes do anúncio.", "c6-i08"),
    ]
    lf = "".join(f'<li><div><a href="#{k}"><b>{inline(t)}</b></a><span class="d">{inline(d)}</span></div><span class="p">{pg(k)}</span></li>' for t, d, k in fortes)
    return f"""
<section class="pg-geral nova-pagina" id="painel">
  <div class="ancora">{marca("painel")}<div class="kicker">Painel geral</div></div>
  <h2 class="secao-titulo">{N_ITENS} práticas avaliadas, um veredito para cada</h2>
  <div class="painel-total">{tiles}</div>
  <div class="barras">{"".join(barras)}</div>
  <div class="legenda-linha">{legenda}</div>
  <div class="secao" style="margin-top:12mm">
    <div class="kicker">Do capítulo 6</div>
    <h3 class="secao-titulo menor">As 5 ideias mais fortes</h3>
    <ol class="fortes">{lf}</ol>
  </div>
</section>"""


# ---------------------------------------------------------------- capítulos 1 a 5
def abertura(c):
    f1, f2 = cores_imagem(c["img"])
    if c["tom"] == "escuro":
        texto, acento = "#FFFFFF", "#C8F031"
    elif c["tom"] == "azul":
        texto, acento = "#FFFFFF", "#C8F031"
    else:
        texto, acento = "#101114", "#2340FF"
    if c["itens"]:
        meta = f'{minibarra(c["itens"])}<span>{len(c["itens"])} itens · {resumo_vereditos(CONTAGEM[c["num"]])}</span>'
    else:
        meta = "<span>10 ideias · linha do tempo · 7 decisões para os sócios</span>"
    return f"""
<section class="abertura pg-abertura ab-{c["tom"]}" id="cap{c["num"]}" style="--f1:{f1};--f2:{f2};--ab-texto:{texto};--ab-acento:{acento}">
  <div class="ab-img"><img src="img/{c["img"]}" alt=""></div>
  <div class="ab-fade"></div>
  <div class="ab-texto">
    <div class="ab-topo ancora">{marca("cap" + str(c["num"]))}<span>Capítulo {c["num"]} de 6</span><span>Estudo de referências · RedePill</span></div>
    <div class="ab-num">{c["num"]:02d}</div>
    <h1>{inline(c["titulo"])}</h1>
    <p class="ab-sub">{inline(c["sub"])}</p>
    <div class="ab-meta">{meta}</div>
  </div>
</section>"""


def kpi(linha):
    numero, sig, fonte = linha[0], linha[1], linha[2]
    fonte = fonte.strip().strip("()")
    curto = len(numero) <= 24
    if curto:
        grande = f'<div class="grande">{inline(numero)}</div>'
        rot = ""
    else:
        m = re.search(r"(?:US\$|R\$)\s?[\d.,]*\d(?:\s?(?:mi|bi|mil))?|\d[\d.,]*%?", numero)
        g = m.group(0) if m else numero[:12]
        grande = f'<div class="grande m">{inline(g)}</div>'
        rot = f'<div class="linha">{inline(numero)}</div>'
    return f'<div class="kpi">{grande}{rot}<p class="sig">{inline(sig)}</p><div class="fonte">{inline(fonte)}</div></div>'


def item_html(c, n, it):
    k = f"c{c['num']}-i{n:02d}"
    cp = it["campos"]
    rot_pro = next(x for x in cp if x.startswith("Por que funciona"))
    extra_pro = rot_pro[len("Por que funciona"):].strip()
    pro = blocos(cp[rot_pro])
    contra = blocos(cp["Por que pode não funcionar"])

    def lista(bs):
        itens = []
        for b in bs:
            itens += b[1] if b[0] in ("ul", "ol") else [b[1]]
        return "<ul>" + "".join(f"<li>{inline(x)}</li>" for x in itens) + "</ul>"

    v = it["veredito"]
    # item muito longo: corpo um pouco menor para caber numa página
    denso = " denso" if sum(len(" ".join(x)) for x in cp.values()) > 2000 else ""
    return f"""
<article class="item{denso}" id="{k}">
  <div class="item-cab ancora">{marca(k.replace("-", ""))}
    <div>
      <div class="item-num">Item {n:02d} de {len(c["itens"])}</div>
      <h3>{inline(it["titulo"])}</h3>
      <div class="quem"><span class="rot">Quem faz</span>{inline(cap1(texto_campo(cp["Quem faz"])))}</div>
    </div>
    <span class="selo grande {v}">{v}</span>
  </div>
  <p class="oque"><span class="rot">O que é</span>{inline(cap1(texto_campo(cp["O que é"])))}</p>
  <div class="pc">
    <div class="pro"><h4><span class="ico mais">+</span>Por que funciona{(" <small>" + inline(extra_pro) + "</small>") if extra_pro else ""}</h4>{lista(pro)}</div>
    <div class="contra"><h4><span class="ico atencao">!</span>Por que pode não funcionar</h4>{lista(contra)}</div>
  </div>
  <div class="brasil"><span class="rot">No Brasil</span><span>{inline(cap1(texto_campo(cp["No Brasil"])))}</span></div>
  <div class="veredito {v}"><span class="selo {v}">{v}</span><span>{inline(it["motivo"])}</span></div>
  <p class="fonte-item"><b>Fonte:</b> {inline(texto_campo(cp["Fonte"]))}</p>
</article>"""


def licoes(ls):
    itens = []
    for b in blocos(ls):
        if b[0] in ("ul", "ol"):
            itens += b[1]
    out = []
    for x in itens:
        h = inline(x)
        h = h.replace("Ação:", '<span class="acao">AÇÃO</span>')
        out.append(f"<li><div>{h}</div></li>")
    return '<ol class="licoes">' + "".join(out) + "</ol>"


def perguntas(ls):
    itens = []
    for b in blocos(ls):
        itens += b[1] if b[0] in ("ul", "ol") else [b[1]]
    return '<ul class="perguntas">' + "".join(f"<li><span>{inline(x)}</span></li>" for x in itens) + "</ul>"


def capitulo(c):
    h = [abertura(c)]
    corpo = []
    n = 0
    for t, ls in secoes(c["texto"]):
        if t == "Em uma página":
            ps = [l for l in ls if l.strip()]
            corpo.append(f'<div class="kicker">Em uma página</div><div class="em-uma">' + "".join(f"<p>{inline(p)}</p>" for p in ps) + "</div>")
        elif t == "Os números que importam":
            tab = [b for b in blocos(ls) if b[0] == "table"][0]
            cn = c["num"]
            lista = "".join(
                f'<li><span class="n">{i:02d}</span><span><span class="selo mini {it["veredito"]}">{it["veredito"]}</span></span>'
                f'<a class="t" href="#c{cn}-i{i:02d}">{inline(it["titulo"])}</a><span class="p">{pg("c%di%02d" % (cn, i))}</span></li>'
                for i, it in enumerate(c["itens"], 1))
            corpo.append(f'<div class="secao" style="break-inside:avoid"><div class="kicker">Neste capítulo · {len(c["itens"])} itens</div><ol class="indice-itens">{lista}</ol></div>')
            corpo.append('<div class="nova-pagina"><div class="kicker">Os números que importam</div><h2 class="secao-titulo">Os números que importam</h2><div class="kpis">' + "".join(kpi(l) for l in tab[2]) + "</div></div>")
        elif t.startswith("Item: "):
            n += 1
            corpo.append(item_html(c, n, c["itens"][n - 1]))
        elif t.startswith("O que este capítulo ensina"):
            corpo.append(f'<div class="secao" style="break-before:page"><div class="kicker">Capítulo {c["num"]} · fechamento</div><h2 class="secao-titulo">{inline(t)}</h2>{licoes(ls)}</div>')
        elif t == "Perguntas em aberto":
            corpo.append(f'<div class="secao" style="break-inside:avoid"><div class="kicker">Para a próxima rodada</div><h2 class="secao-titulo menor">Perguntas em aberto</h2>{perguntas(ls)}</div>')
    h.append(f'<div class="capitulo pg-cap{c["num"]}">' + "\n".join(corpo) + "</div>")
    return "\n".join(h)


# ---------------------------------------------------------------- capítulo 6
def divide_e(s):
    """Divide 'a (x e y) e b' em ['a (x e y)', 'b'] respeitando parênteses."""
    partes, nivel, atual, i = [], 0, "", 0
    while i < len(s):
        ch = s[i]
        if ch == "(":
            nivel += 1
        elif ch == ")":
            nivel -= 1
        if nivel == 0 and s.startswith(" e ", i):
            partes.append(atual.strip()); atual = ""; i += 3; continue
        if nivel == 0 and s.startswith(", ", i):
            partes.append(atual.strip()); atual = ""; i += 2; continue
        atual += ch
        i += 1
    partes.append(atual.strip())
    return [p for p in partes if p]


def classe_fase(t):
    if t.startswith("Lançamento"):
        return "f0"
    if t.startswith("Fase 2"):
        return "f2"
    if t.startswith("Fase 3"):
        return "f3"
    return ""


def ideia_html(n, titulo, ls):
    # junta a linha de Quando/Depende antes de ler campos
    linha_qd = next((l for l in ls if l.startswith("**Quando:**")), "")
    resto = [l for l in ls if l is not linha_qd]
    cp = campos(resto)
    m = re.match(r"\*\*Quando:\*\*\s*(.+?)\s*·\s*\*\*Depende de:\*\*\s*(.+)$", linha_qd)
    quando = [q.strip() for q in m.group(1).split(" · ")]
    depende = divide_e(m.group(2).strip())
    chips_q = "".join(f'<span class="chip {classe_fase(q)}">{inline(q)}</span>' for q in quando)
    chips_d = "".join(f'<span class="chip">{inline(d)}</span>' for d in depende)

    def lista(bs, evitar=False):
        itens = []
        for b in bs:
            itens += b[1] if b[0] in ("ul", "ol") else [b[1]]
        out = []
        for x in itens:
            h = inline(x)
            if evitar:
                h = h.replace("Como evitar:", '<span class="como-evitar">Como evitar:</span>')
            out.append(f"<li>{h}</li>")
        return "<ul>" + "".join(out) + "</ul>"

    k = f"c6-i{n:02d}"
    return f"""
<section class="ideia" id="{k}">
  <div class="ideia-cab ancora">{marca(k.replace("-", ""))}
    <div class="ideia-num">{n:02d}</div>
    <div><div class="kicker">Ideia {n} de 10</div><h3>{inline(titulo)}</h3></div>
  </div>
  <p class="origem"><span class="rot">De onde vem</span>{inline(texto_campo(cp["De onde vem"]))}</p>
  <div class="como"><h4>Como fica no RedePill</h4>{lista(blocos(cp["Como fica no RedePill"]))}</div>
  <div class="pc">
    <div class="pro"><h4><span class="ico mais">+</span>Por que vai funcionar aqui</h4>{lista(blocos(cp["Por que vai funcionar aqui"]))}</div>
    <div class="contra"><h4><span class="ico atencao">!</span>O risco</h4>{lista(blocos(cp["O risco"]), evitar=True)}</div>
  </div>
  <div class="etiquetas"><span class="rot">Quando</span><div class="chips">{chips_q}</div><span class="rot">Depende de</span><div class="chips">{chips_d}</div></div>
</section>"""


def frases(s):
    return [f.strip() for f in re.split(r"(?<=[.)])\s+(?=[A-ZÁÉÍÓÚÂÊÔ])", s.strip()) if f.strip()]


def linha_do_tempo(ls):
    tab = [b for b in blocos(ls) if b[0] == "table"][0]
    cols = []
    for i, (fase, entra, antes) in enumerate(tab[2]):
        mm = re.match(r"\*\*(.+?)\*\*\s*(.*)", fase)
        nome, quando = mm.group(1), mm.group(2).strip().strip("()")
        cls = ["fase-0", "fase-2", "fase-3"][i]
        e = "".join(f"<li>{inline(f.rstrip('.'))}</li>" for f in frases(entra))
        a = "".join(f"<li>{inline(f.rstrip('.'))}</li>" for f in frases(antes))
        cols.append(f'<div class="{cls}"><div class="fase-seta"><b>{inline(nome)}</b><span>{inline(quando) if quando else "&nbsp;"}</span></div>'
                    f'<div class="fase-corpo"><h4>O que entra</h4><ul>{e}</ul><h4 class="antes-t">Antes, precisa estar resolvido</h4><ul class="antes">{a}</ul></div></div>')
    return '<div class="fases">' + "".join(cols) + "</div>"


def decisoes(ls):
    itens = [b for b in blocos(ls) if b[0] == "ol"][0][1]
    out = []
    for i, x in enumerate(itens, 1):
        m = re.match(r"\*\*(.+?)\*\*\s*(.*)$", x)
        titulo, resto = m.group(1).rstrip("."), m.group(2)
        m2 = re.match(r"(Opção|Posição) A:\s*(.+?)\s*(?:Opção|Posição) B:\s*(.+?)\s*\*\*Recomendação:\*\*\s*(.+?)\s*Fonte:\s*(.+)$", resto)
        rot = m2.group(1)
        out.append(f"""
<div class="decisao"><div class="dn">{i}</div><div>
  <h3>{inline(titulo)}</h3>
  <div class="opcoes"><div><b>{rot} A</b>{inline(cap1(m2.group(2)))}</div><div><b>{rot} B</b>{inline(cap1(m2.group(3)))}</div></div>
  <div class="recomenda"><b>Recomendação</b>{inline(cap1(m2.group(4)))}</div>
  <div class="df">Fonte: {inline(m2.group(5))}</div>
</div></div>""")
    return out


def capitulo6(c):
    h = [abertura(c)]
    corpo = []
    for t, ls in secoes(c["texto"]):
        if t == "Em uma página":
            itens = [b for b in blocos(ls) if b[0] == "ol"][0][1]
            tiles = "".join(f"<div><span class=\"n6\">{i}</span><span>{inline(x)}</span></div>" for i, x in enumerate(itens, 1))
            corpo.append(f'<div class="kicker">Em uma página</div><h2 class="secao-titulo">O RedePill em seis frases</h2><div class="em-uma-6">{tiles}</div>')
        elif t.startswith("As 10 ideias"):
            ideias = secoes("\n".join(ls), "### ")
            for t2, ls2 in ideias:
                m = re.match(r"(\d+)\. (.+)", t2)
                html_i = ideia_html(int(m.group(1)), m.group(2), ls2)
                if m.group(1) == "1":
                    html_i = html_i.replace('<section class="ideia" id="c6-i01">',
                        f'<section class="ideia" id="c6-i01"><div class="ancora">{marca("c6ideias")}</div><span id="c6-ideias"></span>', 1)
                corpo.append(html_i)
        elif t.startswith("O que deixamos de fora"):
            tab = [b for b in blocos(ls) if b[0] == "table"][0]
            corpo.append(f'<div class="secao nova-pagina" id="c6-fora"><div class="ancora">{marca("c6fora")}<div class="kicker">Capítulo 6</div></div><h2 class="secao-titulo">{inline(t)}</h2>{tabela(tab[1], tab[2], "tab-fora")}</div>')
        elif t.startswith("O que muda no briefing"):
            tab = [b for b in blocos(ls) if b[0] == "table"][0]
            corpo.append(f'<div class="secao nova-pagina" id="c6-briefing"><div class="ancora">{marca("c6briefing")}<div class="kicker">Capítulo 6</div></div><h2 class="secao-titulo">{inline(t)}</h2>{tabela(tab[1], tab[2], "tab-briefing")}</div>')
        elif t.startswith("Linha do tempo"):
            corpo.append(f'<div class="secao nova-pagina" id="c6-tempo"><div class="ancora">{marca("c6tempo")}<div class="kicker">Capítulo 6</div></div><h2 class="secao-titulo">{inline(t)}</h2>{linha_do_tempo(ls)}</div>')
        elif t.startswith("As decisões"):
            ds = decisoes(ls)
            dec = f"""
<section class="decisoes pg-escuro" id="c6-decisoes">
  <div class="ancora">{marca("c6decisoes")}<div class="kicker">Capítulo 6 · para decidir</div></div>
  <h2 class="secao-titulo">As decisões que só os sócios tomam</h2>
  <p class="intro">Sete escolhas que nenhuma pesquisa resolve. Cada uma tem duas opções, a recomendação do estudo e a fonte. A decisão é de Helio, Renato e Malu.</p>
  {"".join(ds)}
</section>"""
    h.append(f'<div class="capitulo pg-cap6">' + "\n".join(corpo) + "</div>")
    h.append(dec)
    return "\n".join(h)


# ---------------------------------------------------------------- páginas finais
def nao_fecha():
    pontos = [
        ("Preço e momento da cobrança",
         "O “R$ 79 + R$ 150” mistura as duas posições de preço do compilado. O compilado manda cobrar só depois do sim do médico.",
         "O funil do plano final cobra antes. E não está decidido se a garantia devolve os R$ 79 da avaliação.",
         "sócios, com a advogada (decisões 3 e 5 do capítulo 6)"),
        ("Receita com QR code",
         "O plano final usa a Memed para a “receita com QR code”.",
         "O compilado diz que QR code não basta para controlados: precisa de integração com o SNCR, o sistema de receitas da Anvisa.",
         "sócios e fornecedor do prescritor"),
        ("Chatbot com o paciente",
         "O plano final proíbe chatbot conversando com o paciente.",
         "A análise 05 e o compilado recomendam uma pré-triagem com IA no site.",
         "sócios, com a advogada (Res. CFM 2.454/2026)"),
        ("Hormônio no lançamento",
         "A pesquisa 01 abre com hormônio.",
         "A pesquisa 03 deixa todo remédio controlado fora do lançamento.",
         "sócios (decisão 1 do capítulo 6)"),
        ("Preço da consulta particular",
         "Uma parte do briefing cita a consulta particular a R$ 600.",
         "Outra parte cita de R$ 700 a R$ 1.500.",
         "sócios: escolher o número e a fonte antes de usá-lo na comunicação"),
        ("Cancelamento em 1 clique e devolução",
         "“Cancelamento em 1 clique” e “devolução se o médico não indicar” aparecem como recomendação nos capítulos 1 e 6.",
         "Na página de conceito do site, os dois foram retirados até o parecer da advogada.",
         "advogada, e depois os sócios"),
    ]
    cards = "".join(
        f'<div class="conflito"><div class="cn">Ponto {i}</div><h3>{inline(t)}</h3>'
        f'<div class="lado a"><span>{inline(a)}</span></div><div class="lado b"><span>{inline(b)}</span></div>'
        f'<div class="quem-decide"><b>Quem resolve</b>{inline(q)}</div></div>'
        for i, (t, a, b, q) in enumerate(pontos, 1))
    return f"""
<section class="pg-geral" id="nao-fecha">
  <div class="ancora">{marca("nao-fecha")}<div class="kicker">Para decisão</div></div>
  <h2 class="secao-titulo">O que ainda não fecha</h2>
  <p class="lead" style="font-size:11.5pt;margin-bottom:7mm">Pontos em que as fontes deste estudo dizem coisas diferentes. Nenhum deles impede a leitura, mas cada um precisa de uma decisão antes de virar produto, preço ou texto público.</p>
  <div class="conflitos">{cards}</div>
</section>"""


def fontes_metodo():
    arqs = [
        ("docs/referencias/pesquisa/01-hims-hers-joi-blokes.md", "pesquisa 01"),
        ("docs/referencias/pesquisa/02-longevidade-kinsyn-hone-soul8-voy.md", "pesquisa 02"),
        ("docs/referencias/pesquisa/03-assincrono-ia-brello-form-doctronic.md", "pesquisa 03"),
        ("docs/referencias/pesquisa/04-wearables-noom-naturalcycles-impulso-veryfit-blife.md", "pesquisa 04"),
        ("docs/referencias/pesquisa/05-brasil-mercado-regulacao.md", "pesquisa 05"),
        ("docs/referencias/analise/01-hims-hers-joi-blokes.md", "análise 01"),
        ("docs/referencias/analise/02-longevidade-kinsyn-hone-soul8-voy.md", "análise 02"),
        ("docs/referencias/analise/03-assincrono-ia-brello-form-doctronic.md", "análise 03"),
        ("docs/referencias/analise/04-wearables-noom-naturalcycles-impulso-veryfit-blife.md", "análise 04"),
        ("docs/referencias/analise/05-brasil-mercado-regulacao.md", "análise 05"),
        ("docs/referencias/README.md", "README"),
        ("docs/compilado-negocio.md", "compilado"),
        ("docs/briefing.md", "briefing"),
        ("layout/plano/plano-final.md", "plano final"),
        ("layout/site-conceito/index.html", "página de conceito"),
        ("docs/entregas/estudo/conteudo/01-marcas.md a 06-aproveitar.md", "texto dos capítulos"),
        ("docs/entregas/estudo/BRIEFING-CONTEUDO.md", "regras de redação"),
    ]
    la = "".join(f"<li><code>{html.escape(a)}</code><span>{html.escape(r)}</span></li>" for a, r in arqs)
    reg = [l for l in (IMG / "REGISTRO.txt").read_text(encoding="utf-8").splitlines()[1:] if l.strip()]
    linhas_img = []
    for l in reg:
        m = re.match(r"(\S+)\s+(\d+x\d+)\s+ampliada de (\d+x\d+)\s*\(([^)]*)\)\s*(.*)$", l)
        if m:
            obs = m.group(5).strip() or "sem corte"
            linhas_img.append([m.group(1), m.group(2).replace("x", "×"), m.group(3).replace("x", "×"), obs])
    timg = tabela(["Arquivo", "No estudo", "Original do Gemini", "Observação"], linhas_img, "tab-img")
    return f"""
<section class="pg-geral nova-pagina" id="fontes">
  <div class="ancora">{marca("fontes")}<div class="kicker">Bastidores</div></div>
  <h2 class="secao-titulo">Fontes e método</h2>
  <div class="duas-col" style="grid-template-columns:1fr 1.15fr">
    <div>
      <h3 class="secao-titulo menor">Como o estudo foi feito</h3>
      <ol class="metodo">
        <li><span><b>Pesquisa (28/11/2026).</b> Para cada um dos 5 grupos de referências, uma pesquisa de mercado (números, empresas, regras, com link e data de cada fonte) e uma análise de referência (sites, preços, regras de negócio, com o que foi visto separado do que é inferência).</span></li>
        <li><span><b>Compilado.</b> O compilado de negócio juntou o que as 10 fontes trazem de útil, por tema: público, regras, preço, marketing, produto, jurídico, riscos.</span></li>
        <li><span><b>Redação (29/11/2026).</b> Um redator por capítulo escreveu a partir dessas fontes, com regras fixas: só usar o que está nas fontes, citar a fonte de cada fato, marcar o que não foi verificado e dar um veredito a cada item.</span></li>
        <li><span><b>Montagem.</b> Um script lê os capítulos em Markdown e monta este documento. O PDF sai do Chrome sem interface, em A4.</span></li>
      </ol>
      <h3 class="secao-titulo menor" style="margin-top:7mm">Imagens</h3>
      <p style="font-size:8.8pt;line-height:1.45">Todas geradas pelo Gemini 4 Neon (high) em 29/11/2026 e <b>ampliadas</b> para 4K (Pillow LANCZOS e UnsharpMask). Não são 4K nativas. Nenhuma mostra produto, marca ou pessoa real.</p>
      {timg}
    </div>
    <div>
      <h3 class="secao-titulo menor">Arquivos usados</h3>
      <ul class="arquivos">{la}</ul>
    </div>
  </div>
</section>"""


def contracapa():
    return f"""
<section class="contracapa pg-abertura">
  <div class="cc-topo ancora">{marca("contracapa")}<span>Documento interno · confidencial</span><span>29/11/2026</span></div>
  <div class="cc-centro">
    <div class="marca-texto">RedePill<i></i></div>
    <p>Estudo de referências. O que as melhores empresas de saúde por assinatura ensinam ao RedePill.</p>
    <p>Nome da marca provisório. Imagens ilustrativas geradas por IA (Gemini 4 Neon). Este documento não é parecer jurídico nem médico.</p>
  </div>
</section>"""


# ---------------------------------------------------------------- montagem
def css_cabecalhos():
    regras = ["@page geral { @top-left { content: \"Estudo de referências\"; font: 600 7.5pt/1 'Archivo'; color: #5B606B; vertical-align: bottom; padding-bottom: 7mm; letter-spacing: .02em; } }"]
    for c in CAPS:
        t = f'{c["num"]} · {c["titulo"]}'.replace('"', '\\"')
        regras.append(f"@page cap{c['num']} {{ @top-left {{ content: \"{t}\"; font: 600 7.5pt/1 'Archivo'; color: #5B606B; vertical-align: bottom; padding-bottom: 7mm; letter-spacing: .02em; }} }}")
        regras.append(f".pg-cap{c['num']} {{ page: cap{c['num']}; }}")
    regras.append("@page escuro { @top-left { content: \"6 · As decisões que só os sócios tomam\"; font: 600 7.5pt/1 'Archivo'; color: #8A8F99; vertical-align: bottom; padding-bottom: 7mm; } }")
    return "\n".join(regras)


def main():
    partes = [capa(), como_ler(), sumario(), painel()]
    for c in CAPS:
        partes.append(capitulo(c) if c["num"] <= 5 else capitulo6(c))
    partes += [nao_fecha(), fontes_metodo(), contracapa()]
    doc = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Estudo de referências · RedePill</title>
<meta name="author" content="RedePill">
<meta name="description" content="O que as melhores empresas de saúde por assinatura ensinam ao RedePill. Documento interno, 29/11/2026.">
<link rel="stylesheet" href="estudo.css">
<style>
{css_cabecalhos()}
</style>
</head>
<body>
{"".join(partes)}
</body>
</html>
"""
    if "—" in doc:
        print("AVISO: travessão longo no HTML")
    SAIDA.write_text(doc, encoding="utf-8")
    print(f"ok: {SAIDA} ({len(doc) // 1024} KB) · itens: {N_ITENS} · vereditos: {dict(TOTAL)} · marcas: {MARCAS} · páginas: {len(PAGINAS)}")


if __name__ == "__main__":
    main()
