# KINSYN: acervo visual de layout

Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

Capturado em 28/11/2026. Site em campanha de Black Friday (preços promocionais).

## Arquivos

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://kinsyn.com/ | 28/11/2026 | Home em desktop (1440 px). Faixa de promoção, hero, barra de confiança, grade de ofertas, seções de médicos, creatina com caixa de assinatura e depoimentos. |
| 02-home-mobile.png | https://kinsyn.com/ | 28/11/2026 | Home em celular (390 px). Cabeçalho, faixa de promoção e hero. Várias imagens lazy-load aparecem em branco no meio da página. |
| 03-como-funciona-desktop.png | https://kinsyn.com/how-it-works | 28/11/2026 | Página "como funciona" em desktop. |
| 04-tratamento-desktop.png | https://kinsyn.com/weight-management/product/tirzepatide-injectable | 28/11/2026 | Página de produto (tratamento de emagrecimento). Bloco de quatro garantias, bloco de segurança com seis cartões e disclaimers. |
| 05-quiz-primeira-tela-desktop.png | https://kinsyn.com/quiz/introduction | 28/11/2026 | Primeira pergunta do quiz ("Which statement best describes you?"), com seis opções em cartão. Nada foi respondido. |
| img-hero.jpg | https://kinsyn.com/jrnys/images/home/20260726_KINSYN_03_0553.jpg | 28/11/2026 | Foto de capa da home (Chris Hemsworth com caixas de produto). |
| img-logo.svg | https://kinsyn.com/favicons/favicon.svg | 28/11/2026 | Ícone do site (favicon), usado como logo. Não é o logo completo do wordmark. |

## Ordem das seções da home (de cima para baixo)

1. Faixa de promoção verde-limão ("Black Friday Sale: $49 Rx | $99 Labs")
2. Cabeçalho azul-aço, com menu à esquerda, "Get Started" em botão branco à direita e ícones de conta e carrinho
3. Hero: título "LIVE BETTER. LONGER." à esquerda, foto do Hemsworth em estúdio à direita, CTAs "Get Started" e "Shop Longevity"
4. Barra de confiança com cinco ícones em linha
5. Faixa "EXPLORE BLACK FRIDAY OFFERS" em fundo areia, com quatro cards de produto (painel de biomarcadores, tirzepatida, sermorelina, NAD+)
6. "THIS ROLE IS PERSONAL": foto do Hemsworth à esquerda, texto e botão à direita
7. Bloco "EXPLORE SUPPLEMENTS" com foto de potes em fundo cinza
8. "LED BY EXPERT PHYSICIANS": cards escuros de médicos em carrossel
9. Destaque da creatina: foto do produto à esquerda, caixa de compra à direita (KINSYN+ incluído ou compra única)
10. "EXPLORE SUPPLEMENTS FOR EVERYDAY HEALTH": grade de quatro cards
11. "HEAR FROM PEOPLE WHO KNOW KINSYN": cards de depoimento com "Verified purchase"
12. Disclaimers e rodapé (não capturado por inteiro, ver a seção "Não capturado")

## Paleta e fontes (copiadas da análise)

Fonte: C:\Projetos\RedePill\docs\referencias\analise\02-longevidade-kinsyn-hone-soul8-voy.md (tokens CSS do site).

- Fundos: `#fbfaf9` (site-bg), `#edece8` (bone), `#f1f0ee` (bone-secondary)
- Texto: `#222` (coal), `#5c554c` (mudstone), `#6c6a66` (secondary-text)
- Navegação e CTA primário: `#2d4457` (steele-grey), `#1b3143` (steele-grey-dark)
- Destaque: `#e6ffab` (sea-mint, faixa de promoção)
- Neutros quentes: `#a5906f` (beige), `#c1b7a2` (sand), `#c0c8d0` (rain-cloud), `#c3bab1` (cta)
- Fonte principal: "Helvetica Neue LT Pro" / "Neue Haas Grotesk Text"
- Fonte de títulos em caixa alta: "Helvetica Neue LT Pro Ex" (estendida)

## Componentes que valem copiar

- **Barra de confiança com cinco ícones** logo abaixo do hero: 01-home-desktop.png
- **Card de produto** com etiqueta de categoria, selo "U.S. State Licensed Pharmacy", preço riscado e botão de seta: 01-home-desktop.png (grade Black Friday e grade de suplementos)
- **Bloco de garantias** (quatro itens com ícone): 04-tratamento-desktop.png
- **Caixa de assinatura** com duas opções (assinatura incluída ou compra única), selo "Recommended", lista de benefícios e "No membership fees": 01-home-desktop.png (bloco da creatina)
- **Cards de depoimento** com "Verified purchase" e estrelas: 01-home-desktop.png (fim da home)
- **Quiz de escolha única** com cartões largos, seta à direita e barra de título em caixa alta: 05-quiz-primeira-tela-desktop.png
- **Cards de médico** em fundo escuro com foto grande e botão "Meet Our Experts": 01-home-desktop.png

## Observações

- A home usa 100 vh no hero, mas a altura da captura é de 10000 px. Por isso o hero ocupa a parte visível e o restante foi capturado. O desktop confere; confira o rodapé no arquivo.
- Na versão de celular, as imagens lazy-load (produtos e carrossel) ficaram em branco em partes da página. A estrutura e os textos aparecem.
- Não há página de preços dedicada. O membership "KINSYN+" aparece na caixa da creatina dentro da home (01-home-desktop.png) e nos blocos de produto.

## Não foi possível capturar

- **Página de preços dedicada:** o site não tem uma. O preço e o KINSYN+ estão nos blocos de produto (ver componentes acima).
- **Rodapé completo e disclaimers da home:** a captura de 10000 px não garante o fim da página.
- **Fotos de produto em alta resolução:** o HTML é uma aplicação JavaScript, e as imagens de produto não aparecem no HTML estático. Só achei a capa.
- **Segunda e demais perguntas do quiz:** não foram respondidas, conforme a regra de não preencher nada.
- **Página "Hemsworth's Picks", "Shop Longevity" e páginas de exames:** não capturadas nesta rodada.
