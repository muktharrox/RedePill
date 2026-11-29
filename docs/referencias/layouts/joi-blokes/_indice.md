# Layouts de referência: Joi + Blokes (joiandblokes.com)

Data da captura: 28/11/2026. Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

## Capturas

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://joiandblokes.com/ | 28/11/2026 | Home em 1440 px de largura, com faixa neon de Black Friday, herói "You, but better." e barra de categorias. A altura do herói acompanha a altura da captura (100vh), então há muito espaço cinza abaixo do título |
| 02-tratamento-masculino-trt-desktop.png | https://joiandblokes.com/shop/men/hormone-health/testosterone-replacement-therapy/ | 28/11/2026 | Página de TRT masculina, com preços dos planos mensal, trimestral, semestral e anual |
| 03-tratamento-feminino-hrt-desktop.png | https://joiandblokes.com/shop/women/hormone-health/hrt | 28/11/2026 | Herói "Feel like yourself again.", com a barra "Testosterone therapy for women in 34 states", "Find my relief" e a seção "Better health in 4 simple steps" |

## Ordem das seções da home (de cima para baixo)

1. Faixa neon "Black Friday + Cyber Monday | Save Up to 65%"
2. Cabeçalho com logo, Women, Men, conta, busca e carrinho
3. Herói "You, but better." com Trustpilot (4,5), "95K served" e subtítulo
4. Barra de 6 categorias com miniatura de produto e seta (Hormone health, Weight loss, Lab tests, Longevity, Sexual health, Supplements)
5. "How it works" em 3 passos
6. "Joi — for her." com carrossel de produtos femininos
7. "Blokes — for him." com carrossel masculino
8. "Concierge care. Without the price tag." (passos 01 a 03)
9. "Labs — if you want them." com os painéis de exame
10. "Real people. Real results." com depoimentos
11. Logos de imprensa (Men's Health, Esquire, Vogue, Forbes, goop)
12. "One price. Everything included." (assinatura de $0)
13. Pesquisa com a BYU
14. Missão e fundadores
15. FAQ ("Questions")
16. CTA final "Find your treatment."

Observação: a ordem vem da análise escrita. Só o topo da home foi capturado. As seções 5 a 16 não aparecem nas capturas.

## Paleta e fontes (copiadas de docs/referencias/analise/01-hims-hers-joi-blokes.md)

- Texto principal: quase preto `#12100E` / `#101010`
- Fundos: branco, `#F7F7F7`, creme `#F0EEEA`
- Acento: amarelo-limão neon `#E2FF00` (faixa de promoção e selos de desconto)
- Apoio: lavanda `#E9ECFB`, azul-marinho `#252B50`
- Loja masculina: fundo preto com cards escuros e selos neon
- Fonte: sans grotesca de peso regular (400), em tamanhos grandes. A pilha cita "Schibsted Grotesk". Para detalhes, uma fonte monoespaçada ("STEP 1", "01 / 03").

## Componentes que valem copiar

- **Herói com título gigante e prova social em linha (Trustpilot + "95K served"):** 01-home-desktop.png
- **Barra de categorias com miniatura de produto e seta:** 01-home-desktop.png
- **Faixa neon no topo da página:** 01-home-desktop.png e 03-tratamento-feminino-hrt-desktop.png
- **Seletor de gênero fixo no topo (Women | Men):** 01-home-desktop.png
- **Cards de plano com preço por mês e prazo (3, 6 e 12 meses):** 02-tratamento-masculino-trt-desktop.png
- **Etapas numeradas "Better health in 4 simple steps":** 03-tratamento-feminino-hrt-desktop.png
- **Selo de prova social com nota e número de avaliações:** 03-tratamento-feminino-hrt-desktop.png

## O que não foi possível capturar, e por quê

- **Como funciona (página própria):** /how-it-works mostra a home, não uma página separada. O conteúdo de "How it works" (3 passos) está na seção 5 da home, que não foi capturada.
- **Preços em página própria:** não há página de preços separada. Os preços estão nas capturas 02 e 03.
- **Quiz (primeira tela):** falhou nas duas tentativas. Ao abrir "Find my relief" (ou o quiz de HRT direto em /quiz/joi-hrt), o site mostra o aviso "This questionnaire no longer matches your browser session. Please refresh before continuing." Não há captura útil do quiz.
- **Home completa:** a captura cobre só o topo (herói e barra de categorias). As seções 5 a 16 não foram fotografadas nesta rodada.
- **Mobile (home):** a captura em 390 px saiu cortada à direita (título e cabeçalho cortados), então foi descartada. O modo headless não reproduziu o layout de celular. Não há captura de celular válida.
- **Imagens soltas (logo, og:image, fotos de produto):** não baixadas nesta rodada.

## Nota de armazenamento

As capturas são de página inteira, em PNG, feitas pelo Chrome em modo headless (que não é bloqueado neste site). A altura de 5000 px foi escolhida para o herói. Em outro tamanho de janela, o herói teria outra proporção.
