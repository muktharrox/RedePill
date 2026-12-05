"""Monta as páginas do conceito RedePill. Python 3, sem dependências.

Uso (de qualquer pasta):
    python montar.py          gera index.html (página de aprovação), site.html e porta.html
    python montar.py --so N   gera teste-sN.html com a moldura e só a seção N
    python montar.py --site   gera só site.html e porta.html
    python montar.py --base   gera teste-base.html: a seção 5 e cascas das outras, para testar só a fundação

index.html: a página de aprovação (pranchas, imagens A e B, notas, aprovar, resumo).
site.html: a versão corrida, como o site de verdade. Só os palcos, de borda a borda, na ordem
    de uma landing: 1, 2, 3, 4, 6, 7, 8. A seção 5 não entra: no site real ela é outra página.
porta.html: a seção 5 sozinha (a porta Ele e Ela, que no site real é "/"). Cada entrada leva a site.html.

Ordem de carga: fonte, pagina.css, secoes/sN.css, capsulas-3d.css;
depois pagina.js (cria window.RP), secoes/sN.js, capsulas-3d.js.
"""
import argparse
import pathlib
import re
import sys

PASTA = pathlib.Path(__file__).resolve().parent
BASE = PASTA / "base" / "index.base.html"
BASE_SITE = PASTA / "base" / "site.base.html"
SECOES = PASTA / "secoes"
AVISO = "<!-- GERADO por montar.py a partir de base/ e secoes/. Não edite à mão. -->\n"
ORDEM_SITE = [1, 2, 3, 4, 6, 7, 8]


def ler(caminho: pathlib.Path) -> str:
    return caminho.read_text(encoding="utf-8")


def gravar(nome: str, html: str) -> pathlib.Path:
    html = re.sub(r"\n{3,}", "\n\n", html)
    html = html.replace("<!doctype html>\n", "<!doctype html>\n" + AVISO, 1)
    saida = PASTA / nome
    saida.write_text(html, encoding="utf-8", newline="\n")
    return saida


def trocar(html: str, marcador: str, conteudo: str, origem: str) -> str:
    if marcador not in html:
        sys.exit(f"ERRO: falta o marcador {marcador} em {origem}")
    return html.replace(marcador, conteudo)


def secao_html(n: int) -> str:
    arq = SECOES / f"s{n}.html"
    if not arq.exists():
        sys.exit(f"ERRO: falta {arq.relative_to(PASTA)}")
    return ler(arq).rstrip("\n")


def secao_casca(n: int) -> str:
    """Seção de mentira para a página da base: título .tit e um botão principal data-cta.
    Assim os testes da fundação não dependem das seções que estão sendo editadas."""
    if n % 2:
        botao = (f'<button type="button" class="btn btn-mundo" data-cta="avaliar" data-exemplo id="cta-casca-{n}">'
                 f'Começar avaliação <svg class="ic" aria-hidden="true"><use href="#i-seta"/></svg></button>')
    else:
        botao = (f'<a class="btn btn-mundo" href="#s5" data-cta="avaliar" data-exemplo id="cta-casca-{n}">'
                 f'<svg class="ic" aria-hidden="true"><use href="#i-check"/></svg><span data-cta-texto>Quero começar</span></a>')
    return (f'<section class="prancha" id="s{n}" data-secao="{n}" data-funcao="Casca da seção {n} (teste da base).">\n'
            f'  <div class="palco papel-desejo" style="padding:48px 24px">\n'
            f'    <h3 class="tit tit-caixa">Casca da seção {n}</h3>\n    {botao}\n  </div>\n</section>')


def montar(so: int | None, casca: bool = False) -> pathlib.Path:
    """casca=True: teste-base.html, com a seção 5 de verdade e cascas no lugar das outras."""
    html = ler(BASE)
    numeros = [so] if so else list(range(1, 9))

    for n in range(1, 9):
        conteudo = secao_html(n) if n in numeros else (secao_casca(n) if casca else "")
        html = trocar(html, f"<!-- SECAO:{n} -->", conteudo, BASE.name)

    estilos = "\n".join(f'<link rel="stylesheet" href="secoes/s{n}.css">' for n in numeros)
    scripts = "\n".join(f'<script src="secoes/s{n}.js"></script>' for n in numeros)
    html = trocar(html, "<!-- ESTILOS-SECOES -->", estilos, BASE.name)
    html = trocar(html, "<!-- SCRIPTS-SECOES -->", scripts, BASE.name)
    return gravar("teste-base.html" if casca else "index.html" if not so else f"teste-s{so}.html", html)


def so_palco(n: int) -> str:
    """Tira da seção a casca de prancha e as notas: fica <section id="sN"> com o palco ao vivo."""
    bruto = secao_html(n)
    i = bruto.find('<div class="palco')
    fim = bruto.rfind("</section>")
    if i < 0 or fim < 0:
        sys.exit(f"ERRO: não achei o palco em secoes/s{n}.html")
    palco = bruto[i:fim].rstrip()
    return f'<section class="site-secao" id="s{n}" data-secao="{n}">\n  {palco}\n</section>'


def simbolos() -> str:
    """Os símbolos SVG são os mesmos da página de aprovação."""
    base = ler(BASE)
    a = base.find('<svg width="0" height="0"')
    b = base.find("</svg>", a) + len("</svg>")
    return base[a:b]


CAB_SITE = """<header class="cabecalho site-cab">
  <a class="site-marca" href="#conteudo"><span class="pilula pilula-marca" aria-hidden="true"></span><span>RedePill</span></a>
  <button type="button" class="pilula-mundo site-mundo"><span class="pm-nome"><span class="pm-longo">Todos os cuidados</span></span></button>
  <div class="alternador site-linha" role="group" aria-label="Linha do site">
    <button type="button" data-linha-btn="ele" aria-pressed="true">Ele</button>
    <button type="button" data-linha-btn="ela" aria-pressed="false">Ela</button>
  </div>
  <button type="button" class="btn btn-linha site-comecar" data-cta="avaliar" data-exemplo>Começar avaliação</button>
</header>"""

CAB_PORTA = """<header class="cabecalho site-cab site-cab-porta">
  <span class="site-marca"><span class="pilula pilula-marca" aria-hidden="true"></span><span>RedePill</span></span>
</header>"""

# Na porta, cada entrada guarda a linha na aba e abre a versão corrida. O mundo não vai junto.
SCRIPT_PORTA = """<script>
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-s5-linha]");
    if (!b) return;
    try { sessionStorage.setItem("rp-linha", b.dataset.s5Linha); } catch (x) {}
    setTimeout(function () { location.href = "site.html"; }, 350);
  });
</script>"""


def montar_site() -> list[pathlib.Path]:
    base = ler(BASE_SITE)
    saidas = []
    for nome, numeros, cab, links, extra, titulo in (
        ("site.html", ORDEM_SITE, CAB_SITE,
         '<a class="conceito-btn" href="porta.html">Ver a porta Ele e Ela</a>\n    <a class="conceito-btn" href="index.html">Voltar à página de aprovação</a>',
         '<script defer src="capsulas-3d.js"></script>', None),
        ("porta.html", [5], CAB_PORTA,
         '<a class="conceito-btn" href="site.html">Ver o site</a>\n    <a class="conceito-btn" href="index.html">Voltar à página de aprovação</a>', SCRIPT_PORTA, None),
    ):
        html = base
        html = trocar(html, "<!-- SIMBOLOS -->", simbolos(), BASE_SITE.name)
        html = trocar(html, "<!-- CABECALHO -->", cab, BASE_SITE.name)
        html = trocar(html, "<!-- SECOES -->", "\n\n".join(so_palco(n) for n in numeros), BASE_SITE.name)
        html = trocar(html, "<!-- CONCEITO-LINKS -->", links, BASE_SITE.name)
        estilos = "\n".join(f'<link rel="stylesheet" href="secoes/s{n}.css">' for n in numeros)
        scripts = "\n".join(f'<script src="secoes/s{n}.js"></script>' for n in numeros)
        html = trocar(html, "<!-- ESTILOS-SECOES -->", estilos, BASE_SITE.name)
        html = trocar(html, "<!-- SCRIPTS-SECOES -->", scripts, BASE_SITE.name)
        html = trocar(html, "<!-- SCRIPT-EXTRA -->", extra, BASE_SITE.name)
        if nome == "porta.html":
            html = html.replace('class="vista-site"', 'class="vista-site vista-porta"', 1)
        saidas.append(gravar(nome, html))
    return saidas


def main() -> None:
    p = argparse.ArgumentParser(description="Monta as páginas do conceito RedePill.")
    p.add_argument("--so", type=int, choices=range(1, 9), metavar="N", help="gera teste-sN.html só com a seção N")
    p.add_argument("--site", action="store_true", help="gera só site.html e porta.html")
    p.add_argument("--base", action="store_true", help="gera teste-base.html: seção 5 e cascas das outras (testes da fundação)")
    a = p.parse_args()
    if a.base:
        saidas = [montar(5, casca=True)]
    elif a.so:
        saidas = [montar(a.so)]
    elif a.site:
        saidas = montar_site()
    else:
        saidas = [montar(None), *montar_site()]
    print("ok: " + ", ".join(s.name for s in saidas))


if __name__ == "__main__":
    main()
