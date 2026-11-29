# Layouts de referência: Hers (forhers.com)

Data da captura: 28/11/2026. Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

## Capturas

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop-parte1.png | https://www.forhers.com/ | 28/11/2026 | Faixa de anúncio, herói "The care you've always deserved" e 4 cards (cabelo, menopausa, exames, "Start here") |
| 01-home-desktop-parte2.png | https://www.forhers.com/ | 28/11/2026 | Bloco de GLP-1 "Lose up to 25% body weight with Wegovy" |
| 01-home-desktop-parte3.png | https://www.forhers.com/ | 28/11/2026 | Carrossel de produtos GLP-1 com preço "From $X/mo" e o "All-new app" |
| 01-home-desktop-parte4.png | https://www.forhers.com/ | 28/11/2026 | Bloco Peptides+ ("Get glowing with Peptides+") com foto em tela cheia |
| 02-tratamento-menopausa-desktop-parte1.png | https://www.forhers.com/menopause | 28/11/2026 | Herói "The symptoms are real, so is the solution", com botões Get started e "Is treatment right for me?" |
| 02-tratamento-menopausa-desktop-parte2.png | https://www.forhers.com/menopause | 28/11/2026 | "It's not just hot flashes" com sintomas em etiquetas sobre foto ("Brain fog", "Hot flashes", "Mood changes") |
| 03-tratamento-cabelo-desktop.png | https://www.forhers.com/hair-loss | 28/11/2026 | Carrossel de produtos "Explore more hair loss treatments", com selos (Rx, Most popular) e preço "Starting at $35/mo" |
| 04-quiz-primeira-tela-desktop.png | https://www.forhers.com/g/i/wm (vira /g/i/mm-wm/your-goal) | 28/11/2026 | Primeira tela do quiz: "Welcome, let's get started. What's your weight loss goal?". Nada foi preenchido. A imagem do logo aparece quebrada (texto alternativo "Hers Provider Image") |

## Ordem das seções da home (de cima para baixo)

1. Faixa de anúncio ("Peptides+ is here. Check it out")
2. Menu: logo, "Log in" e menu hambúrguer
3. Título grande ("The care you've always deserved") com 2 cards grandes (emagrecimento e Peptides+)
4. Linha de 4 cards pequenos (Grow fuller hair, Treat menopause, Get a health check, Unsure where to begin? Start here)
5. Bloco de emagrecimento com foto de produto em tela cheia e "Your weight loss breakthrough is here"
6. Carrossel de produtos GLP-1 com preço e nota de rodapé
7. Bloco "All-new app" com foto de celular e botão Meet the app
8. Bloco Peptides+ com foto de mulher em tela cheia e botões Get started e Learn more
9. Mais seções (médicos, depoimentos, cabelo, captura de e-mail, rodapé): não capturadas. Ver a análise escrita

Observação: a home da Hers segue a mesma ordem da Hims, com cabelo no lugar de sexo e testosterona.

## Paleta e fontes (copiadas de docs/referencias/analise/01-hims-hers-joi-blokes.md)

- Fundo neutro: `#F2F9F3` e `#F5FAF6` (verde quase branco)
- Texto: azul-petróleo `#0C3041`
- Escuros e botões: `#0C3041`
- Acentos: lima `#C5ED82` (faixas e botões), verde-sálvia `#B4CDC4`
- Faixa de anúncio no topo: verde-lima
- Fonte: CareSans (proprietária, sem serifa humanista), com Roboto Mono em detalhes pequenos. Títulos grandes, peso regular, com duas cores na mesma frase.

## Componentes que valem copiar

- **Grade de entrada (2 cards grandes + 4 pequenos):** 01-home-desktop-parte1.png
- **Carrossel de produto com selo ("Most popular", "Rx") e preço "Starting at $X/mo":** 03-tratamento-cabelo-desktop.png
- **Título em duas cores na mesma frase:** 01-home-desktop-parte1.png e 02-tratamento-menopausa-desktop-parte1.png
- **Sintomas em etiquetas sobre foto (tom de acolhimento):** 02-tratamento-menopausa-desktop-parte2.png
- **Primeira tela de quiz (uma pergunta, cards grandes de opção):** 04-quiz-primeira-tela-desktop.png
- **Par de botões primário + secundário de contorno:** 02-tratamento-menopausa-desktop-parte1.png

## O que não foi possível capturar, e por quê

- **Mobile (home e menopausa):** o Chrome automatizado não trocou o tamanho da janela (a tentativa com resize_window não mudou o viewport) e o modo headless é bloqueado pela Cloudflare em forhers.com. Não há captura de celular.
- **Tratamento masculino:** forhers.com é a linha feminina. O masculino está em hims.com (pasta hims).
- **Como funciona:** a análise escrita cita 4 passos na página de menopausa, mas essa parte da página não foi capturada.
- **Preços em página própria:** não capturados como página separada. Os preços aparecem nas capturas 01 e 03.
- **Home completa:** a captura parou no bloco Peptides+. Médicos, depoimentos, captura de e-mail e rodapé não foram fotografados.
- **Imagens soltas (logo, og:image, fotos de produto):** não baixadas nesta rodada.

## Nota de armazenamento

As capturas por rolagem vieram do Chrome em JPEG e foram convertidas para PNG. Algumas partes se sobrepõem um pouco. Os arquivos em PNG têm resolução de 1568 px de largura.
