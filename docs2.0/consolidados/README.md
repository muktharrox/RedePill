# Consolidados RedePill: Vendas, Marketing e Produto

Três PDFs irmãos, feitos em 05/12/2026 a partir dos documentos de estratégia revisados em `docs2.0/estrategia/`. São para os sócios: todo termo técnico vem explicado, com o que é e um exemplo.

| Arquivo | O que responde |
|---|---|
| [RedePill-Consolidado-Vendas.pdf](RedePill-Consolidado-Vendas.pdf) | Como vender, o que dizer, quanto cobrar, que números acompanhar e quais parceiros diretos e indiretos fomentam vendas. 8 capítulos. |
| [RedePill-Consolidado-Marketing.pdf](RedePill-Consolidado-Marketing.pdf) | Para quem falar, com qual marca e mensagem, por quais canais, em que ordem e quais parceiros diretos e indiretos ampliam marca e alcance. 9 capítulos. |
| [RedePill-Consolidado-Produto.pdf](RedePill-Consolidado-Produto.pdf) | O que construir, em que ordem, com quais regras, quais riscos e quais parceiros diretos e indiretos sustentam o produto. 9 capítulos. |

## Como cada PDF é organizado

1. Capa, "Como ler este documento" e sumário.
2. Capítulos. Cada um abre com uma página escura que traz a pergunta do capítulo, as seções e os termos novos. A primeira caixa, "Em 30 segundos", é o resumo.
3. Termos: na primeira vez que um termo aparece no capítulo, ele vem com marca-texto e a caixa "Em português claro" logo abaixo diz o que ele é. Na primeira vez no documento, a caixa traz também um exemplo.
4. Glossário em ordem alfabética.
5. "Onde as fontes ainda divergem": os pontos em que os documentos de estratégia trazem valores diferentes, o valor adotado e o que falta acertar.
6. "Fontes e método".

## De onde vem o conteúdo

- Vendas: `estrategia/03_VENDAS_PLAYBOOK.md` e os cinco arquivos de `estrategia/vendas/`.
- Marketing: `estrategia/02_MARKETING.md` e os cinco arquivos de `estrategia/marketing/`.
- Produto: `estrategia/01_PRODUTO_PO.md` e os cinco arquivos de `estrategia/produto/`.
- Comuns: `00_RESUMO_EXECUTIVO.md`, `estrategia/06_MODELO_NEGOCIO.md` (tabela de números que vale em caso de divergência) e `governanca/04_PENDENCIAS_VALIDACAO.md`.

Nada foi acrescentado às fontes: números, regras e roteiros vêm delas.

## Pasta `_fonte/` (para refazer os PDFs)

| Caminho | O que é |
|---|---|
| `conteudo/<doc>.html` | O texto de cada documento, em capítulos, com o kit de componentes. |
| `conteudo/<doc>.glossario.json` | Os termos explicados. |
| `conteudo/<doc>.divergencias.json` | As divergências entre fontes, já conferidas. |
| `conteudo/_inventario/` | Inventário de termos técnicos tirado das fontes, usado para conferir que nada ficou sem explicação. |
| `base.css`, `base.js` | O layout (A4, fonte Archivo) e a montagem de capa, sumário, aberturas, caixas de termos e glossário. |
| `img/` | As 29 imagens (3 capas e 26 aberturas). `img/REGISTRO.txt` lista as originais; `v-08`, `m-09` e `p-09` abrem os capítulos de parceiros diretos e indiretos. |
| `tools/gerar-pdf.sh <doc>` | Gera o PDF (`vendas`, `marketing` ou `produto`). |
| `tools/marcar-termos.py <doc> --conferir` | Lista termos que aparecem sem explicação. |
| `tools/gerar-imagens.sh [ids]` | Gera de novo as imagens que faltam ou as pedidas. |
| `BRIEFING-CONTEUDO.md` | As regras de redação e o kit de componentes. |

Para mudar um texto: edite `conteudo/<doc>.html` e rode `bash _fonte/tools/gerar-pdf.sh <doc>`.
