# Hone Health: acervo visual de layout

Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

Capturado em 28/11/2026. Site em campanha de Black Friday (preço de entrada de US$ 65 promocional).

## Arquivos

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://honehealth.com/ | 28/11/2026 | Primeira tela da home em desktop (1440x900). Cabeçalho, hero em vídeo e título "Your Labs, Docs, Meds in one place". Só a primeira tela (ver "Não capturado"). |
| 02-home-mobile.png | https://honehealth.com/ | 28/11/2026 | Primeira tela da home em celular (390x844). Cabeçalho, hero e botões Men's/Women's Health. |
| 03-como-funciona-desktop.png | https://honehealth.com/how-it-works/ | 28/11/2026 | Hero "Simple, flexible, made for you", faixa amarela de selos e o início dos 4 passos ("Baseline"). O restante fica em branco por causa da animação de rolagem. |
| 04-tratamento-desktop.png | https://honehealth.com/mens/testosterone-replacement-therapy/ | 28/11/2026 | Página completa de tratamento (testosterona). Hero, faixa amarela, grade de remédios com etiquetas, bloco de exame de US$ 65, FAQ em acordeão, "Design your health" e rodapé. |
| 05-precos-black-desktop.png | https://honehealth.com/black/ | 28/11/2026 | Página Hone Black (plano premium). Só o hero aparece (close de rosto) e o título "HONE BLACK" no fim. O preço não aparece na captura. |
| 06-quiz-primeira-tela-desktop.png | https://start.honehealth.com/metis/landing | 28/11/2026 | Primeira tela do quiz: "What is your biological sex?", com opções Female e Male. Nada foi respondido. |
| img-hero-bg.webp | https://honehealth.com/wp-content/themes/HoneHealth_new/static/home-animation/images/main-bg.webp | 28/11/2026 | Imagem de fundo do hero da home (animação). |
| img-og-home.webp | https://honehealth.com/wp-content/uploads/2026/11/hone-og-image.webp | 28/11/2026 | Imagem de compartilhamento (og:image) da home. |
| img-logo.svg | https://honehealth.com/wp-content/themes/HoneHealth_new/static/media/images/hone-logo.svg | 28/11/2026 | Logo (símbolo). |
| img-wordmark.svg | https://honehealth.com/wp-content/themes/HoneHealth_new/static/media/images/hone-wordmark.svg | 28/11/2026 | Wordmark "HONE". |
| img-produto-testosterona.webp | https://honehealth.com/wp-content/themes/HoneHealth_new/static/media/images/ambassadors/product-testosterone.webp | 28/11/2026 | Foto de produto (frasco de testosterona). |

## Ordem das seções da home (de cima para baixo)

Pela análise (https://honehealth.com/, 12 blocos). Só a primeira tela foi capturada; a ordem abaixo não está confirmada por imagem.

1. Cabeçalho branco com menu (Men, Women, Hone Black, About Hone, The Edge Blog), botão "Get Started" amarelo e "Sign In"
2. Hero em vídeo, título serifado com "Labs, Docs, Meds" em amarelo, botões Men's Health e Women's Health
3. Manifesto e quatro pilares ("75–300 health markers", "Physician-led concierge care", "Detect and treat 1000+ conditions", "Get started for $65")
4. Painel animado de dashboard (idade biológica, marcadores fora da faixa)
5. "Design your health": quatro passos (Baseline, Blueprint, Build, Become)
6. Sete depoimentos curtos
7. Médicos ("Built with the world's top doctors")
8. Compare Plans (quatro colunas, ver análise)
9. "Design the life you want": metas clicáveis
10. Números de impacto ("Results you can measure")
11. Bloco de privacidade ("Your health is personal. So is your data.")
12. Embaixadores e CTA final ("Your health, by design")

## Paleta e fontes (copiadas da análise)

Fonte: C:\Projetos\RedePill\docs\referencias\analise\02-longevidade-kinsyn-hone-soul8-voy.md (tokens CSS do site).

- Fundos: `#fff` (surface-primary), `#f2f2f2` (surface-secondary), `#000` (surface-inverse), `#03091b` (surface-deep)
- **Acento:** `#f2ff00` (amarelo neon, botão "Get Started")
- Seções amarelas: `#f3ef81` (brand), `#fff7af` (brand-subtle)
- Outros: `#ff5150` (vermelho, "fora da faixa"), `#0581e0` (azul de informação), `#95d575` (verde, na faixa), `#79b9f3` (azul, ótimo)
- Fonte de títulos: "Ashcroft" (serifa editorial)
- Fonte de texto: "Friedel Pro"; também "ABC Diatype"

## Componentes que valem copiar

- **Grade de tratamento** com cartão de produto e etiquetas de requisito ("KX Required", "Labs Required", "Members Only"): 04-tratamento-desktop.png
- **Bloco de entrada com preço único** ("Start with a deeper look at your life", com "$65 per Biomarker Test" e botão amarelo sobre foto azul): 04-tratamento-desktop.png
- **FAQ em acordeão** ("Any questions? We've got answers", quatro grupos): 04-tratamento-desktop.png
- **Quiz de tela cheia**, uma pergunta por tela, com foto de fundo, opções em caixas brancas e botão amarelo "Next Question": 06-quiz-primeira-tela-desktop.png
- **Faixa de selos em rolagem** logo abaixo do hero ("CLIA-certified partner labs", "Evidence-based treatments", "Board Certified Clinicians"): 03-como-funciona-desktop.png
- **Cabeçalho branco com botão amarelo** e menu com setas: 01-home-desktop.png e 04-tratamento-desktop.png

## Observações

- Hero da home em 100 vh: a captura de altura longa fica distorcida (o hero ocupa a página toda). Por isso a home foi capturada na altura real da tela (1440x900 e 390x844). O restante da home não está nas imagens.
- Páginas com animação de rolagem (como funciona e Hone Black) ficam em branco nas partes que só aparecem ao rolar.

## Não foi possível capturar

- **Home completa (desktop e celular):** o hero em 100 vh impede a captura de página inteira no método do Chrome em headless. Só a primeira tela está nos arquivos. Para a ordem completa, use o Claude in Chrome com rolagem (método 2), se o Helio autorizar.
- **Página de preços dedicada (Compare Plans):** a tabela de planos (Hone US$ 65, Basic US$ 25/mês, Premium US$ 155/mês, Black a partir de US$ 1.250/mês) aparece só na análise. A página /black/ ficou só com o hero.
- **Seções 4 a 12 da home e a seção "How it works" passos 2 a 4:** ficaram em branco por causa da animação de rolagem.
- **Página de oferta com quiz (buy.honehealth.com/mens-opt):** não capturada nesta rodada.
- **Quiz além da primeira tela:** não respondido, conforme a regra.
