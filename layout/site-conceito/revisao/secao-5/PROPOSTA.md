# Seção 5 · Ele e Ela: proposta de melhoria

Rodadas feitas: Fable (revisão e réplica), Astra 6.2 (3 rodadas), Gemini Carbon e Gemini Neon. Todas rodaram na primeira tentativa. Registro completo nesta pasta, arquivos 1 a 7.

## Resumo

1. A seção deixa de ser "o alternador troca tudo" e vira **a porta do site (`/`)**: Ele e Ela visíveis ao mesmo tempo, cada um com um botão. Os quatro modelos concordam.
2. **A cor nunca é da linha.** Com segmento escolhido, a cor é do mundo. Sem segmento, vale uma base neutra só.
3. **Diferença única recomendada: a letra dos títulos (candidata B).** Ele fala em manchete. Ela fala em conversa.
4. **Essa escolha não é unânime.** Fable e Astra votam B. Carbon e Neon votam D, cada um com uma ideia diferente, e os três acham B discreta demais.
5. Por isso a proposta inclui um **teste barato**: o mesmo mundo em três versões, para o Helio decidir vendo.

## 1. O que funciona hoje e fica

1. Os retratos: gente comum, vestida, sorriso leve (`r-retrato-ele.jpg`, `r-retrato-ela.jpg`).
2. Os nomes curtos "Ele" e "Ela" e os alvos de toque grandes, de 52 a 60 px (`pagina.css` 524 e 830).
3. A ideia do quadro de conceito: duas pessoas lado a lado, com o mesmo destaque.
4. O respeito a "Pausar movimento" e a movimento reduzido (`pagina.js` 266).
5. O foco do teclado visível em lima sobre o azul (`pagina.css` 339).

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A tese "troca tudo" contradiz o pedido novo | `pagina.js` 33 e 36 | Nova tese: "Um mundo, duas vozes" |
| 2 | O palco esconde uma linha e faz escolher duas vezes (alternador e botão) | `pagina.css` 527 e 528; `index.html` 263, 272, 284; `pagina.js` 531 | As duas entradas visíveis, um botão em cada |
| 3 | A seção não existe nas páginas reais | `plano-final.md` 10 e 65 a 69 | Vira a porta `/`. Em `/ele` e `/ela`, só "Trocar para Ela" |
| 4 | Trocar de linha apaga o mundo | `pagina.js` 257 e 296 | Linha e mundo independentes |
| 5 | A cápsula ao vivo parece comprimido e encosta na cabeça no celular | `pagina.css` 137 a 144 e 544; `palco-5-390-ela.png` | Sem cápsula solta. Três miniaturas de terrário abaixo das entradas |
| 6 | "Fale com um médico" e "escuta" sugerem conversa ao vivo. A trava pede "consulta online", sem prometer vídeo ou chat | `index.html` 271 e 283; `BRIEFING.md` 97 | "Um médico avalia o seu caso." |
| 7 | A raiz chega com Ele escolhido; o Topo, com Energia, que está "Em breve" | `pagina.js` 59 e 61; `index.html` 110 e 123 | Começar sem linha e sem mundo |
| 8 | A letra decidida no plano não está no palco | `plano-final.md` 53; `pagina.css` 81 e 535 | Aplicar: é a diferença única |
| 9 | Título em maiúsculas digitadas; títulos são parágrafos | `index.html` 270 e 282 | Caixa normal no texto. A pergunta da porta é o título principal |
| 10 | Retratos com fundo azul e creme colado, rosto pequeno | `r-retrato-ela.jpg`; `palco-5-1440-ele.png` | Refazer com fundo neutro claro, do peito para cima |
| 11 | Cortina de tela inteira por 740 ms | `pagina.js` 264 a 276 | Tirar |

## 3. A seção nos mundos

A porta `/` é **sempre neutra e parada**. Ela não veste mundo (evita mostrar "Vida sexual" a outra pessoa da casa). A tabela vale para o **provador** da página de aprovação e para o topo de `/ele` e `/ela`.

| Estado | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Névoa `#F2F4F7`, texto e botão tinta `#101114` | 3 miniaturas dos cuidados abertos, 72 px, nome em texto. Abaixo: "Em breve: Energia e hormônios, Peso" | Nenhum | "Qual linha você quer conhecer?" · Ele: "CABELO, SONO E VIDA SEXUAL." · Ela: "Cabelo, sono e vida *sexual*." · Apoio igual: "Consulta online com médico. Avaliação por R$ 79." |
| Cabelo | Verde `#2DBE60`, texto tinta (7,77), botão tinta | Terrário do capim e do pente, parado | Nenhum aqui. O vento fica no Topo e na seção 2 | Ele: "CABELO CAINDO?" · Ela: "Seu cabelo *mudou*?" · "Consulta online com médico." |
| Vida sexual | Coral `#FF4D6D`, texto tinta (5,87), botão tinta | Coração de vidro, parado | Nenhum aqui | Ele: "A VIDA SEXUAL MUDOU?" · Ela: "O desejo *mudou*?" · "Consulta online com médico, em sigilo." |
| Sono e mente | Violeta de fundo `#5B3EE6`, texto branco (6,41), botão branco | Lua e nuvens, parado, dentro de cartão próprio | Nenhum aqui | Ele: "DORME MAL E ACORDA CANSADO?" · Ela: "Noite picada, cabeça *cheia*?" · "Consulta online com médico." |
| Energia e hormônios | Só prévia: âmbar `#FFB703` no Topo e no cartão, texto tinta (10,81). O resto fica neutro | Sol entre morros, parado | Nenhum | "Energia e hormônios · Em breve" · botão "Ver cuidados disponíveis" |
| Peso | Só prévia: turquesa `#12B5A6` no Topo e no cartão, texto tinta (7,36). O resto fica neutro | Estrada entre colinas, parado | Nenhum | "Cuidado com o peso · Em breve" · botão "Ver cuidados disponíveis" |

Os títulos são rascunho e passam pela advogada. Branco reprova como cor de texto sobre verde, coral, âmbar e turquesa (1,75 a 3,21).

## 4. Ele e Ela: a diferença única

**Escolha da seção: B, ajustada. A letra dos títulos e dos números grandes.**

| | Ele (manchete) | Ela (conversa) |
|---|---|---|
| Títulos e preços | Archivo estreita (largura 75), peso 800 | Archivo larga (100 a 110), peso 700 |
| Caixa | Alta, só em título de até 6 palavras | Normal |
| Marca própria | Pergunta curta | Uma palavra em itálico serifado |
| Botões, rótulos, texto (18 px), cores | Iguais | Iguais |

Foto, texto e ordem das seções mudam por linha porque são conteúdo. O nome da linha fica sempre escrito no cabeçalho.

**Por que B**
1. Letra não tem cor. Funciona igual nos 5 mundos e para quem não distingue cores.
2. Não pede nenhuma imagem ou vídeo novo. Já estava no plano (`plano-final.md` 53).
3. Aparece em seção sem foto: título e preços mudam de desenho.

**Ponto fraco, apontado por Astra, Carbon e Neon:** a pessoa vê uma linha por vez. Sozinha, a letra pode passar despercebida.

**As outras candidatas**

| Candidata | Quem votou | Por que não foi a escolha |
|---|---|---|
| A · metade da cápsula e par de cores | Ninguém | Tangerina dá 1,04 a 1,86 sobre os mundos; lima só passa de 3 no Sono. O botão some no fundo. Pede cerâmica em duas cores por mundo |
| C · só foto e texto | Astra na rodada 1, depois abandonou | Sem foto, sobra só o nome no cabeçalho |
| D do Neon · intensidade: Ele cor cheia, Ela tom lavado | Neon | Os tons lavados ficam iguais entre si (contraste de 1,01 a 1,04 entre o de Cabelo, o de Peso e o de Sono). Ela perderia o mundo, que é o pedido principal. E Ela ficaria com a versão "diluída" |
| D do Carbon · forma: Ele ficha reta com contorno, Ela curva | Carbon | Tira de Ele o botão em pílula e os cantos redondos, que são a cara da marca (`estilo.txt` 4). São quatro mudanças juntas (canto, contorno, sombra, largura) |

**Teste antes de decidir (um dia de trabalho):** montar o mundo Cabelo em três versões no provador (letra, forma, intensidade) com o Topo e a seção de Preços. O Helio escolhe vendo.

## 5. Interação e movimento

1. **Chegada em `/`.** Título principal: "Qual linha você quer conhecer?". Duas entradas, 50/50, mesmo peso. Nenhuma vem escolhida. Tudo parado.
2. **Cada entrada.** Rótulo ("PARA ELE"), título na voz da linha, frase de apoio igual nas duas, retrato em arco e botão "Entrar na linha Ele" ou "Entrar na linha Ela".
3. **Clique.** O link é o botão. A área de clique cobre o cartão inteiro por estilo, sem embrulhar tudo no link (leitor de tela lê melhor).
4. **Cursor ou foco.** O botão ganha realce e o cartão ganha contorno de 2 px. Nada muda de tamanho nem de lugar.
5. **Abaixo das entradas.** 3 miniaturas dos cuidados abertos, a linha "Em breve: Energia e hormônios, Peso" e o link "Não sabe qual escolher?".
6. **Troca dentro de `/ele` ou `/ela`.** "Trocar para Ela" no cabeçalho e no rodapé. Preserva o mundo. Título e foto trocam com fusão de 200 ms.
7. **Celular (390 e 320 px).** Entradas empilhadas, margem de 16 px. Retrato de 76 × 76 px ao lado do rótulo. Título e botão de 48 px na largura toda. Com letra ampliada a 200%, a página rola.
8. **Teclado.** Tab anda pelos dois botões, Enter abre. Foco com anel duplo: 2 px branco e 2 px tinta, visível em qualquer mundo.
9. **Leitor de tela.** Rota atual marcada. Ao trocar de mundo no provador, anunciar uma vez "Cabelo selecionado".
10. **Movimento reduzido ou pausado.** A porta já é parada. A fusão da troca vira troca imediata.
11. **Provador (página de aprovação).** 6 botões acima das entradas: Neutro (já marcado) e os 5 mundos. Energia e Peso mostram "Em breve" e deixam as entradas neutras.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Retrato Ele | Do peito para cima, fundo neutro claro, para ficar dentro do arco | WebP, 320 e 640 px de largura |
| Retrato Ela | Igual. Sem recorte de cabelo solto (evita borda cinza nos fios grisalhos) | Igual |
| 3 miniaturas | Cabelo, Vida sexual, Sono e mente, a partir dos pôsteres da seção 2. Nome dos arquivos sem citar o segmento | WebP, 144 px (para exibir em 72 px) |
| Fontes no próprio site | Archivo com larguras 75 a 110 e pesos 400 a 800. Itálico serifado completo para português, um peso | WOFF2 |
| Textos | 1 pergunta, 8 títulos, 4 frases de apoio, revisados pela advogada | Arquivo de texto |
| Teste das 3 versões | Cabelo com letra, forma e intensidade: Topo e Preços | Página de teste e capturas em 1440 e 390 px |
| Imagem de compartilhamento | Prévia neutra para WhatsApp: "Consulta online com médico. Linhas Ele e Ela." | JPG 1200 × 630 |

Nenhum vídeo novo.

## 7. Riscos e travas

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Verbos de conversa ("fale", "escuta") sem vídeo ou chat | "Consulta online com médico" e "avalia" em todos os mundos abertos |
| Regulação | Título insinuar causa hormonal ou resultado | Advogada revisa. Sem "testosterona baixa" ou "menopausa" até o parecer |
| Regulação | Retrato feito por IA em divulgação médica (Res. CFM 2.454/2026) | Levar à advogada. No site final, foto real com autorização |
| Clínico | A porta não diz se Ele e Ela seguem o corpo ou a identidade. A pergunta de gravidez só existe em Ela (`plano-final.md` 37) | Link "Não sabe qual escolher?" e decisão do médico responsável |
| Privacidade | Mundo em endereço, etiqueta de campanha, pixel, gravação de tela ou nome de arquivo | Só `/ele` e `/ela` no endereço. Código de campanha sem nome de segmento. Mundo guardado só enquanto a aba está aberta |
| Privacidade | Fonte carregada do Google entrega o endereço de rede do visitante (`index.html` 8 a 10) | Fontes no próprio site |
| Desempenho | Dois retratos na primeira tela, hoje com carga adiada (`index.html` 275 e 287) | Reservar dimensões, medir em 4G, porta sem vídeo |
| Acessibilidade | Caixa alta estreita cansa em 390 px | Limite de 6 palavras. Testar leitura em 390 px |
| Acessibilidade | No alto contraste do Windows os fundos somem | Contorno real de 2 px em cada entrada |
| Marca | "RedePill" ao lado de "Ela" | "Linha Ela" no protótipo. Teste da Malu com mulheres de 40 a 55 anos |

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Diferença única | B | C, depois B (retira se o teste falhar) | D: forma | D: intensidade | **B, com teste das três.** É a única sem dano colateral medido |
| Caixa alta em Ele | Sim, título curto | Sim | Cortar | Cortar | **Mantida, até 6 palavras.** Sem ela B fica fraca demais. Vai ao teste |
| Itálico serifado em Ela | Sim | Sim | Cortar | Cortar só o arquivo reduzido | **Mantido com arquivo completo.** Aceito o risco do arquivo reduzido |
| Fundo dentro do mundo | Cor cheia | Claro, depois cor cheia | Superfície clara | Ele cheio, Ela lavado | **Cor cheia nas seções de desejo** (`plano-final.md` 59) |
| Porta veste o mundo? | Sim, se já escolhido | Aceitou no consenso | Não | Não | **Não.** Aceito do Gemini: aparelho compartilhado |
| Terrários na porta | 5 em rodízio | 5 numa imagem | Só 3 abertos | Só 3 abertos | **3 abertos, com nome em texto.** Aceito do Gemini |
| Movimento | Laço, depois uma vez | Uma vez | Parado | Parado na porta | **Parado nesta seção.** Não há vídeo de vento ou nuvem |
| Frase de cada entrada | Por assunto | Por percurso | Igual nas duas, com preço | Igual nas duas | **Igual nas duas, com "R$ 79".** Aceito do Gemini |
| "Avise-me" | Genérico | Não | Cortar | Cortar | **Cortado** |
| Retrato | Recorte transparente | Recorte transparente | 76 px no celular | Arco com fundo neutro | **Arco com fundo neutro; 76 px no celular** |
| Violeta do Sono | `#7052F5` | `#7052F5` | Superfície clara | `#5B3EE6` | **`#5B3EE6`** (6,41 com branco) |

**Recusado do Gemini, com motivo:** as duas versões de D como escolha (tabela da parte 4); cortar caixa alta e itálico; superfície clara em todo o mundo (Carbon), porque enfraquece o "site inteiro no clima do segmento"; tirar a fita métrica do mundo Peso (Carbon), porque o mundo já foi aprovado e é assunto da seção 2. Repasso como sugestão.

**Correções de registro:** o Fable errou ao apontar foco invisível em Ele (`pagina.css` 339 resolve). O Astra ressalva que A só dobra os vídeos se a cerâmica for refeita em duas cores.

## 9. Perguntas para o Helio

1. **Quer decidir a diferença vendo?** Montamos Cabelo em três versões: letra, forma e intensidade. A recomendação é a letra, mas dois modelos a acham discreta.
2. **Pode aposentar as cores de linha** (azul com lima, ameixa com tangerina e creme)? Sem segmento, o site ficaria numa base neutra só.
3. **A seção 5 pode virar a porta do site** e sair do meio de `/ele` e `/ela`?

## Sugestões para o sistema de temas

1. **A cor nunca é da linha.** Sem mundo: base neutra. Com mundo: cor do mundo.
2. **Cada mundo declara cinco cores:** cheia, superfície clara, texto sobre a cheia, botão e foco. Botão tinta em quatro mundos; botão branco no Sono.
3. **Três estados separados:** a rota define a linha; a escolha explícita define o mundo; um campo diz "disponível" ou "em breve". Na raiz, sem linha.
4. **Curiosidade não é intenção** (Astra). Abrir uma cápsula ou chegar por anúncio só mostra o tema. Só a escolha explícita de um mundo aberto preenche a primeira pergunta do funil.
5. **"Em breve" pinta só o Topo e o cartão**, sem movimento, e leva a "Ver cuidados disponíveis".

Para as outras seções: os títulos de abertura "Sem pique" e "É o seu corpo mudando" falam de um segmento que está "Em breve", e "Fale com um médico" esbarra na trava do vídeo e chat. Vale rever no Topo.
