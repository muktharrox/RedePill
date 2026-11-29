# Soul8: acervo visual de layout

Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

Capturado em 28/11/2026. Site feito no Lovable (selo "Edit with Lovable" no canto inferior direito).

## Arquivos

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://soul8.com/ | 28/11/2026 | Primeira tela da home em desktop (1440x900). Cabeçalho escuro com menu e botão dourado "Aplicar", hero com foto de montanha e título "Performance e *Longevidade*" centralizado, botão "Aplicar para Membership". Só a primeira tela (ver "Não capturado"). |
| 02-home-mobile.png | https://soul8.com/ | 28/11/2026 | Primeira tela da home em celular (390x844). Hero com título e botão. O botão "Aplicar" do cabeçalho fica cortado na borda direita. |
| 03-tratamento-emagrecimento-desktop.png | https://soul8.com/emagrecimento | 28/11/2026 | Primeira tela da página de emagrecimento (1440x900). Foto em preto e branco, título "Redefine Your *Body.*" centralizado, subtítulo e botão "Conheça o Longevity Weight Program". Não mostra preço (ver "Não capturado"). |
| img-og-home.png | https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/.../id-preview-...lovable.app-1778873810074.png | 28/11/2026 | Imagem de pré-visualização (og:image) da home. |

## Ordem das seções da home (de cima para baixo)

Pela análise (https://soul8.com/, 15 blocos). Só o hero foi capturado; a ordem abaixo não está confirmada por imagem.

1. Cabeçalho escuro com logo "SOUL8", âncoras (Método, Como funciona, Espaço, Resultados, Emagrecimento, Alta Performance, Saúde & Longevidade) e botão dourado "Aplicar"
2. Hero: foto escurecida, título serifado com a palavra final em itálico dourado, botão "Aplicar para Membership", indicador "SCROLL"
3. "Como funciona" em 4 passos
4. Comparativo com academia comum e CTA "Agende um bate-papo"
5. Card do plano com preço (R$ 6.250/mês, ver análise)
6. "Algo que ninguém do Brasil executa igual"
7. Formulário de aplicação em etapas (1/7)
8. Imprensa (GQ, Forbes, Veja)
9. Nove depoimentos
10. "Muito mais que uma academia" (4 pilares)
11. "Por que Soul8"
12. Espaço físico (galeria)
13. "Resultados que se sentem"
14. Equipe (10 nomes)
15. "Cuidado mensurável" (números) e CTA final

## Paleta e fontes (copiadas da análise)

Fonte: C:\Projetos\RedePill\docs\referencias\analise\02-longevidade-kinsyn-hone-soul8-voy.md (tokens CSS do site).

- Fundo escuro: `#070708` / `#0a0705` (background), `#0c0d0f` / `#110c09` (card)
- Texto: `#fcfaf6` (foreground, creme), `#ddd6cd` (muted-foreground)
- **Dourado:** `#e8aa4e` (gold e primary), `#edc889` (gold-soft)
- Borda: `#544b41d9`
- Fonte de títulos: "Cormorant Garamond", com palavra em itálico dourado
- Fonte de texto: "Inter"; também "Roobert" nas listas

## Componentes que valem copiar

- **Título com palavra final em itálico dourado** (contraste serifa e sans): 01-home-desktop.png e 03-tratamento-emagrecimento-desktop.png
- **Botão pílula dourado** de CTA ("Aplicar para Membership →", "Conheça o Longevity Weight Program →"): 01-home-desktop.png e 03-tratamento-emagrecimento-desktop.png
- **Cabeçalho escuro com botão dourado à direita** e menu de âncoras: 01-home-desktop.png
- **Indicador "SCROLL"** no pé do hero: 01-home-desktop.png
- **Hero de página de tratamento** com foto em preto e branco e título curto: 03-tratamento-emagrecimento-desktop.png

## Observações

- A análise diz que o hero da home é "só tipografia, sem foto". A captura mostra uma foto de montanha com escurecimento e, no emagrecimento, uma foto em preto e branco. Vale considerar a captura como a versão atual.
- Hero em 100 vh: a captura de altura longa fica distorcida (o hero ocupa a página toda). Por isso as capturas foram feitas na altura real da tela.
- Em celular (02-home-mobile.png), o botão "Aplicar" do cabeçalho fica cortado na borda direita. Esse problema de layout é uma lição de revisão para o RedePill.

## Não foi possível capturar

- **Seções 2 a 15 da home (desktop):** o hero em 100 vh impede a captura de página inteira no método do Chrome em headless. Para a ordem completa, use o Claude in Chrome com rolagem (método 2), se o Helio autorizar.
- **Preço (R$ 6.250/mês) e o bloco de planos:** só aparecem abaixo do hero. Os valores estão na análise.
- **Formulário de aplicação (1/7):** está no meio da home e não tem URL própria. Não foi capturado. A primeira pergunta está descrita na análise ("Você tem fácil acesso à Vila Olímpia, SP?").
- **Seções de emagrecimento abaixo do hero** (simulador de peso, antes e depois, números): não capturadas nesta rodada.
- **Páginas /alta-performance e /saude-longevidade:** não capturadas nesta rodada.
- **Logo em arquivo:** o site não expõe o logo como arquivo estático no HTML; não há img-logo.
