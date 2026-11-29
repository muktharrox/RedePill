# Seção 1 · Topo: proposta de melhoria

## Resumo

1. O Topo passa a abrir **neutro** e a escolha de um mundo muda **o site inteiro**: cor, peça, título e exemplos.
2. Só os **3 mundos disponíveis** são atalhos. Energia e hormônios e Peso viram uma linha "Em breve" que leva a Tratamentos.
3. **Ele e Ela: candidata B (tipografia).** 3 votos em 4. O mundo manda na cor, a linha manda na letra.
4. A cápsula volta a ser a peça principal: sem disco, 480 px no desktop, fundida ao fundo do mundo, sem recorte e sem vídeo.
5. Rodaram as 3 rodadas do Astra e as 2 avaliações do Gemini (Carbon e Neon), sem falha. Nada foi testado em aparelho real.

## 1. O que funciona hoje e fica

1. A pergunta "O que você quer melhorar?" com atalhos (`index.html` 117 a 125).
2. Atalhos com 44 px, grupo com nome e estado marcado (`pagina.css` 367 a 376).
3. Rótulo "CONSULTA ONLINE COM MÉDICO", dentro das travas (`index.html` 104).
4. Movimento só com `transform` e `opacity`, que para fora da tela (`pagina.js` 226 a 247).
5. A cápsula inclina atrás do cursor no desktop (`pagina.js` 302 a 313). Fica, mas só fora do movimento reduzido.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O Topo abre em Energia, que está "Em breve". | `index.html` 110 a 124, `pagina.js` 649 | Abrir neutro, sem atalho marcado. |
| 2 | Escolher um mundo muda só o disco, a imagem e o botão marcado. | `pagina.js` 296 a 301 | A escolha chega às 8 seções (ver 5). |
| 3 | A cápsula ficou pequena: cerca de 315 px, em pé, num disco de 440 px. No quadro ocupa cerca de 68% da altura. | `01-topo.jpg`, `palco-1-1440-ele.png`, `pagina.css` 352 a 360 | Sem disco. Fundo do Topo na cor da imagem. Cápsula com 480 px visíveis, inclinada 12 graus. |
| 4 | No celular o cartão cobre a cerâmica e "Peso" sobra sozinho na 3ª linha. | `palco-1-390-ele.png` (cartão em y≈617 de 866 px) | Peça com 176 px acima dos atalhos. Só 3 atalhos. |
| 5 | "Todo mês" e "retorno marcado" podem não valer para a avaliação de R$ 79. "Receita digital válida" soa como receita garantida. | `index.html` 105 e 106, `plano-final.md` 71 e 89 | "Receita digital quando o médico indicar." Preço ao lado do botão. Pergunta 2. |
| 6 | O palco perdeu "Ver preços" e "Entrar". O quadro promete "Cancele em 1 clique" e o plano diz 2 toques. | `01-topo.jpg`, `index.html` 103 a 108, `plano-final.md` 41 | Voltar os 2 links. Tirar a frase do cancelamento até a operação confirmar. |
| 7 | Com movimento reduzido, a cápsula ainda gira até 9 graus. | `pagina.js` 302 a 313 | Zerar a rotação e ignorar o cursor nesse modo. |
| 8 | O leitor de tela lê 5 descrições: as imagens inativas só ficam com opacidade 0. | `pagina.css` 358 a 360 | `hidden` nas inativas. Título como `h1` na landing. |
| 9 | 5 imagens somam 2,07 MB em disco. | `index.html` 111 a 115 | Topo com AVIF de até 70 KB. Pré-carga das 3 disponíveis em tempo ocioso. |
| 10 | O botão não quebra linha. | `pagina.css` 115 (`white-space: nowrap`) | Texto fixo "Começar avaliação" e quebra liberada. |

## 3. A seção nos mundos

Rótulo "CONSULTA ONLINE COM MÉDICO" em todos. Botão principal sempre "Começar avaliação". Só 2 pares de botão: branco com texto tinta nos fundos escuros; tinta com texto branco nos claros.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| **Neutro** | Azul `#2340FF` nas duas linhas. Texto branco (6,46:1). | Leque parado com as 3 cápsulas disponíveis, cada uma no seu cartão colorido. Usa os arquivos que já existem (`midia/cap-*-fechado.jpg`, 20 a 27 KB). | Entrada única de 420 ms. Depois, imóvel. | "Um médico que acompanha você todo mês", se a pergunta 2 confirmar. Reserva: "Cuidado médico online para o que mudou em você". Apoio: "Avaliação online e receita digital quando o médico indicar." |
| **Cabelo** | Verde `#32B162`, texto tinta (6,83:1). | Capim alto com o pente. | Uma onda de luz atravessa o capim, 420 ms, uma vez. | "A queda de cabelo preocupa você?" · "Conte ao médico há quanto tempo nota queda ou afinamento e o que já tentou." |
| **Vida sexual** | Coral `#FE6365`, texto tinta (6,46:1). | Coração de vidro. | Um pulso de luz (escala 1,025 em 500 ms), sem piscar. | "Notou mudanças na sua vida sexual?" · "Relate o que mudou em consulta online com médico, com sigilo." |
| **Sono e mente** | Violeta escuro `#49329A`, texto branco opaco (9,52:1). Pede 1 imagem nova. | Lua crescente entre nuvens. | O brilho da lua cresce em 500 ms. | "Como têm sido suas noites?" · "Conte ao médico como andam seu sono, seu foco e seu descanso." Mais a linha: "Em crise? Ligue 188 (CVV) ou 192." |
| **Energia e hormônios** (Em breve) | Não vira mundo no Topo. Quando abrir: âmbar `#FBB302`, texto tinta (10,38:1). | Só em Tratamentos. Quando abrir: sol entre morros. | Nenhum. Quando abrir: a luz sobe, 500 ms. | Hoje: linha "Em breve: Energia e hormônios · Peso". Quando abrir, com parecer: "Sente queda de energia no dia a dia?" Nunca "performance" nem "anti-idade". |
| **Peso** (Em breve) | Não vira mundo no Topo. Quando abrir: turquesa `#1FAAA7`, texto tinta (6,62:1). | Só em Tratamentos. Quando abrir: cápsula refeita, com trilha limpa e fita discreta. | Nenhum. Quando abrir: luz na trilha, 500 ms. | Hoje: a mesma linha. Quando abrir, com parecer: "Seu peso mudou e você busca orientação médica?" Sem número e sem meta. |

Os títulos evitam "converse" e "fale": a trava pede "consulta online com médico", sem sugerir chat.

## 4. Ele e Ela: a diferença única

**Candidata B, tipografia.** Votos: Fable B, Astra B, Neon B, Carbon D.

| | Ele | Ela |
|---|---|---|
| Títulos | Archivo largura 75, peso 800, **caixa alta** (até 40 letras) | Archivo largura 105 (100 no celular), peso 700, caixa normal |
| Rótulo e alternador | Na letra de Ele | Na letra de Ela |
| Texto corrido | 18 px | 18 px, igual |
| Cor, peça e movimento | Do mundo | Do mundo, igual |

No Topo: "UM MÉDICO QUE ACOMPANHA VOCÊ TODO MÊS", estreito e pesado, em Ele. "Um médico que acompanha você todo mês", largo, em Ela. Trocar a linha preserva o mundo e não repinta nada.

Por que B:
1. Aparece em toda seção, até na de preços, que é branca.
2. Não depende de cor. Funciona nos 5 mundos e para daltônicos.
3. Custo zero: a fonte já carrega o eixo de largura (`index.html` 10). Uma só versão de cada cápsula.
4. A candidata A falha sobre os mundos: tangerina fica entre 1,18 e 2,00:1 e lima abaixo de 3:1 em 4 dos 5.

Limite honesto: quem cai direto em `/ele` não compara as duas linhas (crítica do Carbon). A caixa alta em Ele é o que deixa a diferença visível.

## 5. Interação e movimento

1. **Chegada.** `/ele` ou `/ela` abre sempre neutro, inclusive vindo de anúncio. Nenhum atalho marcado.
2. **Explorar não é escolher.** Passar o cursor ou focar só destaca. Toque, clique, Enter ou Espaço escolhem.
3. **Na hora da escolha (0 ms):** atalho marcado, `<html data-mundo="cabelo">`, cores, título, apoio e o nome do mundo no cabeçalho.
4. **Em 180 ms:** o leque dissolve na cápsula grande do mundo. Depois, o gesto do mundo toca uma vez (até 500 ms). Um toque novo interrompe a troca anterior.
5. **Resto do site:** Topo, Tratamentos e Fechamento recebem fundo e peça. Passos e dúvidas recebem os exemplos. Médico, preços, sigilo e rodapé seguem brancos, com um detalhe.
6. **O que não muda:** rolagem, foco e tamanho dos blocos. O título reserva altura mínima de 3 linhas, sem altura fixa (aguenta zoom de 200%).
7. **Voltar ao neutro:** tocar de novo no atalho marcado, ou o controle "Todos os mundos" no cabeçalho fixo. Limpa o objetivo e preserva a linha.
8. **"Em breve":** a linha "Em breve: Energia e hormônios · Peso" é um link para Tratamentos. Não troca cor, peça nem botão.
9. **Celular (390 px):** ordem: rótulo, título de 38 px, apoio, peça de 176 px, 3 atalhos, "Começar avaliação", "Ver preços · Avaliação R$ 79". Pela minha conta cabe em 844 px de altura. Não testei em aparelho.
10. **Teclado e leitor de tela:** Tab na ordem visual. O foco fica no atalho. Um aviso curto por troca: "Página atualizada para Cabelo."
11. **Movimento reduzido ou pausa:** troca em 0 ms, imagem fixa, sem gesto e sem inclinação.
12. **Falhas:** se a imagem não carregar, valem nome, cor e ícone. Sem JavaScript, "Começar avaliação" e "Ver preços" são links comuns.

## 6. Recursos novos a produzir

| # | Recurso | Descrição | Formato |
|---|---|---|---|
| 1 | Cápsula de Sono em fundo escuro | A mesma lua com nuvens, sobre `#49329A`. | Imagem 896×1200, AVIF até 70 KB |
| 2 | Imagens do Topo mais leves | Cabelo e Vida sexual atuais, só convertidas. Não é imagem nova. | AVIF, 640 e 896 px de largura, até 70 KB |
| 3 | 3 ícones de mundo (5 depois) | Folha de capim, coração, lua. Depois sol e trilha. | SVG, 20 px, traço de 2 px |
| 4 | Fonte Archivo no próprio site | Tira o pedido ao Google antes do consentimento (`index.html` 8 a 10). | WOFF2 com as duas larguras. Peso a medir |
| 5 | Nova cápsula de Peso (quando abrir) | Hoje parece a de Energia. Trilha limpa, fita discreta. | Imagem como as atuais |

Opcional, depois: um laço em vídeo opaco, fundido ao fundo como na seção 2, só para o mundo escolhido. Não há vídeo no Topo nesta proposta.

## 7. Riscos e travas

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | A avaliação de R$ 79 parecer incluir acompanhamento mensal. | Pergunta 2. Teste: mostrar o Topo e perguntar "o que você recebe pelos R$ 79?". |
| Regulação | Título por dor virar promessa. | Sempre pergunta, sem verbo de resultado. Diretor técnico aprova os textos. |
| Regulação | Marca em forma de comprimido ao lado de "receita digital" (RDC 96). | Fora do Topo. Levar junto com a pendência do nome (`plano-final.md` 91). |
| Privacidade | O mundo vazar para terceiros. | Entrada neutra. `sessionStorage`. Botão com texto fixo. Arquivos com nome neutro, pré-carregados. Sem pixel nem gravação de tela antes do consentimento. |
| Desempenho | Trocar o mundo repinta 8 seções e pode travar celular simples. | Medir o tempo de resposta do toque no protótipo. Meta: até 200 ms. |
| Acessibilidade | Verde e coral se confundem para daltônicos. Alto contraste do Windows apaga os fundos. | Nome e ícone obrigatórios. Foco com contorno sólido de 3 px. Testar `forced-colors`. |

Não verificado por nenhum modelo: aparelho real, tempo em 4G, leitor de tela, tráfego de pixels.

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | B, caixa alta em Ele | B, caixa normal nas duas | D: cartão e botões em tinta (Ele) ou creme (Ela) | B, caixa alta, mais palavra em itálico serifado | **B com caixa alta, sem serifa.** 3 votos. A D do Carbon falha em contraste: ameixa sobre violeta dá 1,31 a 2,68:1. |
| Cor do neutro | Cor da linha | Azul nas duas | Azul nas duas | Azul nas duas | **Azul nas duas.** Cedi: 3 a 1, e é o que mantém a diferença única. Pergunta 1. |
| Peça do neutro | Leque com uma cápsula à frente | Uma cápsula com capim, coração e lua | Leque das 3 disponíveis | Vidro limpo com luz e 3 esferas | **Leque das 3.** Custo zero e não envelhece. A "3 em 1" quebra a regra de um mundo por cápsula. Vidro vazio perde o encanto na tela mais vista. |
| Título do neutro | O aprovado | "Converse com um médico online" | "Cuidado médico online para o que mudou em você" | Igual ao Astra | **O aprovado, se o Helio confirmar.** "Converse" sugere chat (trava). Reserva: o do Carbon. |
| "Em breve" no Topo | Espiada na cápsula | Espiada na cápsula | Aviso local, sem trocar peça | Linha discreta fora dos atalhos | **Linha com link.** O próprio Astra listou a espiada como erro provável. |
| Transição | Onda de cor em 400 ms | 180 ms | 180 ms | 180 ms | **180 ms.** Abandonei a onda. |
| Neutro em movimento | Flutua 10 px em 7 s | Imóvel | Imóvel após a entrada | Parado | **Imóvel.** |
| Gesto do mundo | Vídeo ou camada | Camada | Só CSS | CSS ou SVG | **Só CSS.** Vídeo com transparência pede 2 formatos. |
| Cor dos mundos | Medida da imagem | Não contestou | Tons de estúdio da seção 2 | Códigos oficiais do briefing | **Medida da imagem em uso.** Os oficiais só servem com imagens refeitas. |
| Celular | Atalhos antes, cápsula de 240 px | Igual | Peça de 176 px antes dos atalhos | Peça de 200 px antes dos atalhos | **176 px antes dos atalhos.** Com 3 atalhos tudo cabe na primeira tela (conta, não teste). |
| Texto do botão | Fixo | "…de cabelo" | Fixo | Não opinou | **Fixo.** Texto de botão pode ser coletado por pixel. |

**Do Gemini, aceitei:** tirar a espiada e o estado duplo; tirar a cápsula "3 em 1"; gestos só em CSS; imagens opacas fundidas em vez de recorte; pares fixos de botão; largura 105 em Ela e altura mínima do título; preço ao lado do botão; aviso de crise em Sono e mente; fonte no próprio site; pré-carga das 3 imagens; evitar "converse".

**Do Gemini, recusei:**
1. **Candidata D do Carbon.** Contraste falho nos violetas e mais regras por bloco.
2. **Palavra em itálico serifado (Neon).** Segunda fonte, e encosta na trava "serifa editorial".
3. **Códigos oficiais de cor agora (Neon).** Apareceria a emenda com as imagens atuais.
4. **Vidro vazio no neutro (Neon)** e **atalho desativado com `aria-disabled` (Carbon).** Um link simples resolve com menos estados.

Divergência que fica com o Astra: ele mantém caixa normal em Ele e a cápsula "3 em 1". Ele não viu a troca para o leque nem a saída da espiada: isso veio depois da ratificação.

## 9. Perguntas para o Helio

1. **No neutro, Ela também fica azul?** Isso tira ameixa, tangerina e creme das áreas grandes do site. A alternativa é cada linha manter a sua cor só no neutro.
2. **A avaliação de R$ 79 inclui retorno marcado?** O "todo mês" vale só para a assinatura? Isso decide o título do neutro.
3. **A tipografia é marcante o bastante para você?** Se não for, a opção seguinte é a do Carbon (blocos em tinta para Ele, creme para Ela). Vale ver as duas no palco antes de decidir.

## Sugestões para o sistema de temas

1. **O mundo manda na cor. A linha manda na letra.** O neutro é um mundo a mais, azul.
2. **`data-mundo` só aceita mundo disponível.** "Em breve" nunca tematiza o site: aparece só em Tratamentos.
3. **Cada mundo tem 4 cores por uso:** fundo (medido da imagem), texto sobre o fundo, detalhe sobre branco (`#157A3C`, `#C4223F`, `#5B3FD6`, `#8A5A00`, `#0B766C`) e contorno de foco.
4. **Uma ação explícita troca o mundo.** Uma função `escolherMundo(mundo, origem)` e um evento `redepill:mundo`. Em Tratamentos, o toque abre a cápsula e um botão "Ver mundo Cabelo" aplica.
5. **O mundo é dado sensível.** Só na aba, nunca no endereço, em texto de botão, em nome de arquivo ou em ferramenta de terceiros antes do consentimento.

Três ajustes de nome e fonte:
- A página usa `data-tema` e o plano diz `data-linha`. Escolher um.
- `data-mundo` já existe dentro do Topo (`index.html` 110 a 115). No CSS, escrever `html[data-mundo]`.
- Preço, cancelamento e identificação médica vêm de uma fonte só, iguais em todos os mundos.
