# Seção 3 · Como funciona: consenso Fable e Astra (depois de 2 rodadas)

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`.
Ninguém abriu a página no navegador. O que se diz sobre toque, rolagem e teclado vem do código e das capturas.

## Resumo em 5 linhas

1. A cápsula passa a andar **em pé**, sobre um **trilho aberto**. Sai o tubo fechado, que fazia a cápsula parecer comprimido.
2. Os passos seguem o **plano**: Você responde · A IA organiza · Consulta online com médico · Receita, se houver indicação médica.
3. **Sai o controle deslizante.** A cápsula segue só a rolagem. A lista fica legível mesmo com tudo parado.
4. Nos mundos, o fundo é a **cor clara do mundo** com texto em tinta. Um trilho só, com um enfeite 3D por mundo.
5. Ele e Ela: voto dos dois na **candidata B** (tipografia dos títulos).

## a. Crítica da seção atual

**Fica:** as quatro estações ligadas por vidro; o aviso "A assinatura não garante receita. Quem decide é o médico."; a lista numerada; a coluna vertical no celular.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | Cápsula deitada no tubo parece comprimido. No celular vira uma faixa branca | Quadro; `pagina.css` 468 (126 x 55 px) e 778 (`rotate(90deg)`); `palco-3-390-ele.png` | Cápsula sempre em pé, com base de cerâmica, aro, paisagem e sombra. Trilho aberto. Faixa própria para a viagem |
| 2 | Os passos não seguem o plano. A IA sumiu e "analisa" parece leitura de formulário | `index.html` 208 a 211; `plano-final.md` 71 | Sequência do plano (ver b) |
| 3 | Rolagem e controle disputam a posição. Com o trilho visível, cada rolagem regrava o valor | `pagina.js` 351, 359 e 626 | Tirar o controle. Só a rolagem move a peça |
| 4 | "Pausar movimento" não para a cápsula | `pagina.js` 338 a 361 não consulta `semMov()`; `pagina.css` 734 a 739 só encurta transições | Em pausa ou movimento reduzido: deslocamento de 0 px |
| 5 | Passos apagados a 62% parecem desligados. Em Ela a legenda fica em 3,79:1 (AA pede 4,5:1). Sem JavaScript, os quatro ficam apagados | `pagina.css` 464 e 465; `pagina.js` 348; `palco-3-1440-ela.png` | Texto sempre a 100% em `#101114`. A estação alcançada ganha contorno de 3 px e luz |
| 6 | A cápsula some atrás das redomas e o tubo cruza os ícones | `pagina.css` 438, 444 e 467; `palco-3-1440-ele.png` | Trilho na altura da base. A cápsula para em frente de cada redoma, sem cobrir o objeto |
| 7 | Palco plano (ícone de linha) contra quadro 3D | `palco-3-1440-ele.png` contra o quadro | Quatro objetos 3D de estúdio em redoma, como imagem transparente |
| 8 | O viajante mostra um nascer do sol, que é o mundo de Energia ("Em breve") | Prompt, linha 9; `pagina.css` 141 a 143 | A cápsula mostra o mundo escolhido. No neutro, a cápsula neutra do site |
| 9 | Falta "Começar avaliação" no palco | Quadro; `index.html` 215 a 218 | Botão com altura mínima de 52 px, visível desde a entrada |
| 10 | "Responda em 3 minutos" e "Retorno todo mês" não têm confirmação | `index.html` 208 e 211; `plano-final.md` 89 | Saem até a operação confirmar |

Correções de fato feitas no debate: o teclado gasta 32, 34 e 33 setas por estação (não "34 em todas"); a faixa de rolagem atual vai de 90% a 35% da altura da janela; preto puro `#000000` passa sobre o violeta (4,80:1), a tinta `#101114` não (4,32:1).

## b. A seção nos mundos

**Passos (iguais em todos os mundos e nas duas linhas)**

| # | Título | Legenda | Objeto na redoma |
|---|---|---|---|
| 1 | Você responde | muda por mundo (tabela abaixo) | Celular com lista marcada, sem palavras |
| 2 | A IA organiza | "Só organiza suas respostas para o médico. Não decide nada." | Cartões arrumados. Redoma menor: 120 px |
| 3 | Consulta online com médico | "Um médico com CRM avalia o seu caso." | Estetoscópio e crachá em branco. Redoma maior: 156 px |
| 4 | Receita, se houver indicação médica | "Quem decide é o médico." | Documento com a marca "Exemplo". QR sem destino |

- O trecho do trilho entre 3 e 4 é **tracejado**.
- "Digital, no seu celular" volta para a legenda 4 quando a operação confirmar o canal, inclusive para controlados (compilado 7.6).
- Acompanhamento sai desta seção. Vai para "O que o plano inclui" quando o benefício for confirmado.

| Mundo | Cor e fundo (texto em `#101114`) | Peça 3D | Movimento na chegada (uma vez, sem laço) | Legenda do passo 1 |
|---|---|---|---|---|
| Neutro | Em aberto: lima `#C8F031` (Fable) ou névoa `#F2F4F7` (Astra) | Cápsula neutra do site. Trilho liso | Redoma sobe 4 px e acende em 560 ms | "Você conta o que quer conversar com o médico." |
| Cabelo | `#9BE8B4` (13,12:1). Luz do trilho `#2DBE60` | Cápsula do capim. Enfeite: pente como ponte sobre o trilho | O capim inclina uma vez, 280 ms | "Você conta quando começou a perceber a queda de cabelo." |
| Vida sexual | `#FFB3C0` (11,20:1). Luz `#FF4D6D` | Cápsula do coração de vidro. Enfeite: arco de vidro sobre o trilho | Um pulso de luz, 360 ms | "Você responde sozinho, em sigilo." |
| Sono e mente | `#C4B5FF` (10,25:1). Luz `#7A5CFF` | Cápsula da lua. Enfeite: lua em relevo no trilho | A nuvem desliza 4 px, 480 ms | "Você descreve como costuma dormir." |
| Energia e hormônios | Não tematiza a seção enquanto for "Em breve" | Só prévia no cartão da seção 2 | Nenhum | Nenhuma |
| Peso | Não tematiza a seção enquanto for "Em breve" | Só prévia no cartão da seção 2 | Nenhum | Nenhuma |

- Título "Como funciona" em todos. Acima dele, ícone e nome do mundo (o mundo não depende só de cor).
- Quando Energia e Peso abrirem: fundos `#FFD75E` e `#8FE0D8`; em Peso, faixas de estrada sem número.
- Os hexadecimais claros foram calculados, não testados em tela.

## c. Ele e Ela

**Voto dos dois: B.** O Astra abandonou o selo (D) na rodada 2. Ele acrescenta: a decisão de identidade é do Helio.

| Linha | Título desta seção |
|---|---|
| Ele | "COMO FUNCIONA", Archivo largura 75, peso 800, caixa alta |
| Ela | "Como *funciona*", Archivo largura 100, peso 700, uma palavra em itálico serifado |

- O nome da linha aparece por extenso no seletor do cabeçalho, com o mesmo estilo nas duas opções.
- Trilho, cápsula, cores, passos e legendas são iguais nas duas linhas.
- Motivos: não disputa cor com o mundo; não pede render novo (a candidata A dobraria as cápsulas); serve para daltônico; já está no plano.
- Não verificado: se o título estreito cabe em uma linha a 390 px. A quebra continua permitida.

## d. Interação

1. **Entrada:** lista completa, texto a 100%, cápsula em pé na estação 1, botão "Começar avaliação" já disponível.
2. **Rolagem:** com o trilho visível, a cápsula avança conforme a página rola. A seção não fica presa na tela.
3. **Chegada:** a redoma sobe 4 px, ganha contorno de 3 px e roda o efeito do mundo uma vez. Igual nas quatro. Sem comemoração na receita.
4. **Troca de linha:** preserva mundo e posição da página.

| Situação | Comportamento |
|---|---|
| Celular 390 px | Trilho vertical. Faixa da cápsula de 64 px à esquerda, cápsula de 48 x 64 px em pé, sem girar. Sem controle. Medidas a validar na tela |
| Teclado | Nada para operar no trilho. O Tab vai direto para "Começar avaliação" |
| Leitor de tela | Lista ordenada com 4 itens. Arte com `aria-hidden`. Na landing final o título é `h2` |
| Pausa, movimento reduzido ou sem JavaScript | Cápsula parada na estação 1. Quatro passos acesos |
| Texto ampliado a 200% | Títulos podem quebrar (tirar o `nowrap` de `pagina.css` 772) |

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 4 objetos de estúdio em redoma | Celular, cartões, estetoscópio com crachá, documento "Exemplo". Sem texto essencial na imagem | WebP transparente, até 40 KB cada |
| 4 cápsulas em pé | Neutra, cabelo, vida sexual, sono. Paisagem legível a 64 px | WebP transparente, até 35 KB cada |
| 3 enfeites de trilho | Pente-ponte, arco, lua | WebP transparente, até 25 KB cada |
| 3 texturas de luz | Fios de capim, pontos, estrelas | SVG em código, até 2 KB cada |
| 2 quadros de conceito novos | Neutro e Cabelo, já com cápsula em pé e trecho tracejado | Imagem 16:9 |

Sem vídeo. Peso por mundo: até 222 KB pelos tetos. Alvo no celular: 150 KB.

## f. Riscos

| Tipo | Risco | Como evitar |
|---|---|---|
| Regulação | Cápsula lida como remédio | Sempre em pé, nunca em tubo fechado |
| Regulação | O caminho termina na receita e parece garantia | Trecho tracejado, "se houver indicação médica" escrito, aviso no alto, sem comemoração |
| Regulação | Texto por mundo precisa do diretor técnico | Só a legenda do passo 1 muda: 3 textos novos |
| Privacidade | Segmento vaza por URL, pixel, evento de clique ou gravação de sessão | Escolha fica só na aba. Chegada por anúncio usa `/ele` ou `/ela` |
| Desempenho | Peso abaixo da dobra | Texto primeiro. Carregar só o mundo ativo, perto da tela. Medir em Android no 4G |

Acessibilidade: contraste medido por fundo, alvos de 44 x 44 px, teste com ampliação de 200%.

## g. Sugestões para o sistema de temas

1. Cada mundo tem **três cores**: cheia, clara de leitura (tinta com 7:1 ou mais) e a regra "texto nunca é branco sobre cor de mundo".
2. **Três tipos de seção:** desejo (cor cheia), explicação (cor clara: seção 3) e confiança (branco).
3. **Regra da cápsula:** sempre em pé, nunca em tubo fechado, nunca menor que 48 px de altura.
4. **Explorar não é escolher.** Só escolha explícita muda o mundo e segue para o funil. "Em breve" é prévia no cartão e não tematiza o site.
5. **O conteúdo clínico é fixo entre temas.** O segmento muda só o exemplo do relato. Uma fonte única de texto para página, botões e leitor de tela.

Mais dois: movimento do mundo é efeito curto de chegada, nunca laço; a cápsula neutra é uma só para o site, com os cinco motivos reconhecíveis pela forma.

## h. Perguntas para o Helio

1. Com a tipografia como diferença única, a paleta ameixa e tangerina da Ela deixa de pintar o site. Você aceita?
2. O que a assinatura inclui depois da receita (retorno, e de quanto em quanto tempo)? Sem isso a seção não fala de acompanhamento.
3. No estado neutro, o fundo desta seção é lima (cor da marca) ou névoa (cinza claro)?

## Divergências que sobraram

| Tema | Fable | Astra | Situação |
|---|---|---|---|
| Fundo no neutro | Lima `#C8F031`. Vidro precisa de cor para aparecer | Névoa `#F2F4F7`. O lima identifica Ele na paleta de origem | Aberta. Depende da pergunta 1 |
| Acompanhamento | Quando confirmado, uma frase depois da estação 4, nesta seção | Só em "O que o plano inclui" | Aberta para depois. Hoje os dois deixam fora |
| Onde guardar o mundo | `sessionStorage`, para a escolha chegar ao funil se ele for outra página | Memória da aba. `sessionStorage` só se precisar sobreviver à recarga | Aberta. Depende de como o funil é montado |
| "Quero ser avisado" em mundo fechado | A favor | Só se existir um serviço de aviso com escolha separada de contato | Fable aceitou a condição. Ninguém verificou se o serviço existe |
| Cápsula presa a 55% da tela no celular | Proposta do Fable | Não comentou | Não debatido |
| Peso dos arquivos | Teto de 250 KB | Alvo de 150 KB no celular | Convivem: alvo e teto |

**Posições que o Fable abandonou:** IA como marco pequeno fora das estações; acompanhamento como estação 4; botão "Rever o caminho"; subida e descida contínua em Sono; piscar do anel da IA; realce do botão na chegada; legenda da consulta diferente por mundo; passos apagados a 75%.
**Posições que o Astra abandonou:** selo D; fundo branco como regra; quatro botões de estação; seis trilhos desenhados; legendas clínicas para Energia e Peso; 320 ms por viagem; botão de 48 px.
