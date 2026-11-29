# Layouts de referência: Hims (hims.com)

Data da captura: 28/11/2026. Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

## Capturas

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop-parte1.png | https://www.hims.com/ | 28/11/2026 | Faixa de anúncio, herói "Your best starts here" e 6 cards de categoria |
| 01-home-desktop-parte2.png | https://www.hims.com/ | 28/11/2026 | Bloco de GLP-1 ("Lose up to 25% body weight with Wegovy") |
| 01-home-desktop-parte3.png | https://www.hims.com/ | 28/11/2026 | Carrossel de produtos GLP-1 com preço e "All-new app" |
| 01-home-desktop-parte4.png | https://www.hims.com/ | 28/11/2026 | Saúde sexual: "Play on hard mode" com botões Get started e Is this right for me? |
| 01-home-desktop-parte5.png | https://www.hims.com/ | 28/11/2026 | Cards de produto em fundo de foto, aviso FDA e mini-quiz "How would you like to enhance your sex life?" |
| 01-home-desktop-parte6.png | https://www.hims.com/ | 28/11/2026 | Bloco de testosterona "Testosterone, built for you" |
| 02-como-funciona-desktop.png | https://www.hims.com/how-it-works (redireciona para /weight-loss) | 28/11/2026 | Página de emagrecimento usada como substituta de "como funciona". Herói "Weight loss that works" e cards com foto |
| 03-precos-desktop.png | https://www.hims.com/weight-loss | 28/11/2026 | Seção "Get complete support in one membership", com o que a assinatura inclui |
| 04-tratamento-masculino-testosterona-desktop.png | https://www.hims.com/testosterone | 28/11/2026 | Herói "Get your edge back with testosterone treatment", passos e faixa de fotos |
| 05-quiz-primeira-tela-desktop.png | https://www.hims.com/g/i/wm (vira /g/i/mm-wm/your-goal) | 28/11/2026 | Primeira tela do quiz: "What's your weight loss goal?". Nada foi preenchido |

## Ordem das seções da home (de cima para baixo)

1. Faixa de anúncio ("Peptides+ is here. Check it out")
2. Menu: logo, "Log in" e menu hambúrguer
3. Título grande em duas cores ("Your best starts here") com 2 cards grandes (emagrecimento e Peptides+)
4. Linha de 4 cards pequenos com objeto 3D e seta (Have better sex, Regrow hair, Boost testosterone, Get a health check)
5. Bloco de emagrecimento com foto de produto em tela cheia e botão Get started
6. Carrossel de produtos GLP-1 com preço "From $X/mo" e nota de rodapé
7. Bloco "All-new app" com foto de celular e botão Meet the app
8. Saúde sexual: "Play on hard mode", com foto em tela cheia e dois botões
9. Mini-quiz embutido, com depoimentos em carrossel
10. Testosterona: "Testosterone, built for you", com foto de homem e botões
11. Peptides+ com produtos e "Find a fit for every focus"
12. Exames: "Get your labs. Go for your optimal." com 130+ biomarcadores
13. Equipe médica
14. Captura de e-mail (guia gratuito)
15. Rodapé com colunas, calculadoras e selos

Observação: a ordem 11 a 15 vem da análise escrita. Não foi capturada nesta rodada.

## Paleta e fontes (copiadas de docs/referencias/analise/01-hims-hers-joi-blokes.md)

- Fundo neutro: `#F5F0E8` (bege), `#F8F4EF` (off-white), `#F0E5D2` (areia)
- Texto: preto a 88% (`rgba(0,0,0,.88)`), marrom-escuro `#43211B`
- Escuros e botões: `#1B3745`, `#0A2633`, `#334F5D`
- Acentos: amarelo `#ECD880` / `#F0DF8B`, laranja `#FFC671`, azul `#5C8CB5`, roxo nos gradientes de saúde mental
- Faixa de anúncio no topo: verde-lima/amarela
- Fonte: CareSans (proprietária, sem serifa humanista), com Roboto Mono em detalhes pequenos. Títulos grandes, peso regular, com duas cores na mesma frase.

## Componentes que valem copiar

- **Grade de entrada (2 cards grandes + 4 pequenos):** 01-home-desktop-parte1.png
- **Carrossel de produto com selo, princípio ativo e "From $X/mo":** 01-home-desktop-parte3.png e 03-precos-desktop.png
- **Título em duas cores na mesma frase:** 01-home-desktop-parte1.png e 04-tratamento-masculino-testosterona-desktop.png
- **Herói com foto em tela cheia e botão primário escuro + secundário de contorno:** 01-home-desktop-parte4.png e 04-tratamento-masculino-testosterona-desktop.png
- **Mini-quiz embutido na página:** 01-home-desktop-parte5.png
- **Aviso de conformidade denso em rodapé de card (FDA, paid testimonial):** 01-home-desktop-parte5.png
- **Lista de "o que a assinatura inclui" com ícone de check:** 03-precos-desktop.png
- **Primeira tela de quiz com uma pergunta e cards grandes de opção:** 05-quiz-primeira-tela-desktop.png

## O que não foi possível capturar, e por quê

- **Mobile (home):** o Chrome automatizado não trocou o tamanho da janela (a tentativa com resize_window não mudou o viewport) e o modo headless é bloqueado pela Cloudflare em hims.com. Não há captura de celular.
- **Tratamento feminino:** hims.com não tem linha feminina. Esse conteúdo fica em forhers.com, que está na pasta hers.
- **Página "como funciona" própria:** /how-it-works redireciona para /weight-loss. A captura 02 é a página de emagrecimento usada no lugar. As regras do funil (intake, vídeo para testosterona) estão na análise escrita.
- **Página de preços própria:** /pricing dá 404. Os preços estão nas páginas de produto (03 e 01).
- **Home completa além da parte 6:** a captura parou na testosterona. As seções de Peptides+, exames, equipe e rodapé não foram fotografadas nesta rodada.
- **Captura de página inteira:** o método 1 (headless) foi bloqueado pela Cloudflare. As imagens são recortes por rolagem do Chrome, com sobreposição mínima.
- **Imagens soltas (logo, og:image, fotos de produto):** não baixadas nesta rodada.

## Nota de armazenamento

As capturas por rolagem vieram do Chrome em JPEG e foram convertidas para PNG. Algumas partes se sobrepõem um pouco. Os arquivos em PNG têm resolução de 1568 px de largura.
