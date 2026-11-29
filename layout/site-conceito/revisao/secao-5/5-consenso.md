# Seção 5 · Ele e Ela: consenso Fable e Astra

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md` e `4-astra-r2.md`. O que não fechou está na tabela do fim.

## Resumo

1. **Voto comum: B.** A única diferença de desenho entre Ele e Ela é a **letra do título**. Ele fala em manchete. Ela fala em conversa.
2. O Astra começou em C (só foto e texto) e passou para B na rodada 2. O Fable começou em B e tirou B dos botões e dos rótulos.
3. A seção muda de papel: vira **a porta `/`**, com as duas entradas visíveis ao mesmo tempo. Sai do meio de `/ele` e `/ela`.
4. A cor é sempre do mundo. Sem mundo, vale **uma base neutra só** para as duas linhas.
5. Um erro do Fable foi corrigido: o foco do teclado em Ele **não** é invisível (`pagina.css` 339).

## a. Crítica da seção atual

**Fica:** os retratos vestidos e comuns; os nomes curtos "Ele" e "Ela"; os alvos de toque de 52 a 60 px (`pagina.css` 524 e 830); o respeito a movimento reduzido (`pagina.js` 266); a composição do quadro, com as duas metades lado a lado.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A tese "o alternador troca tudo" contradiz o pedido novo | `pagina.js` 33 e 36 | Nova tese: "Um mundo, duas vozes" |
| 2 | O palco esconde uma das linhas. A pessoa escolhe duas vezes (alternador e botão "Ver linha") | `pagina.css` 527 e 528; `index.html` 263, 272 e 284; `pagina.js` 531 | As duas entradas visíveis. Cada uma é um link só |
| 3 | A seção não existe nas páginas reais | `plano-final.md` 10 e 65 a 69 | Vira a porta `/`. Nas páginas, só "Trocar para Ela" |
| 4 | Trocar de linha apaga o mundo. O mundo só mexe no disco do Topo | `pagina.js` 257 e 296 | Linha e mundo independentes. Trocar um preserva o outro |
| 5 | A cápsula ao vivo parece comprimido e encosta na cabeça no celular | `pagina.css` 137 a 144 e 544; `palco-5-390-ela.png` | Terrário em pé, com mundo visível e 16 px livres em volta do rosto |
| 6 | A raiz já chega com Ele escolhido, e o Topo com Energia (que está "Em breve") | `pagina.js` 59 e 61; `index.html` 110 e 123 | Estado inicial sem linha e sem mundo |
| 7 | A letra decidida no plano não está no palco | `plano-final.md` 53; `pagina.css` 81 e 535; `index.html` 10 | Aplicar: é a diferença única |
| 8 | Título de Ele digitado em maiúsculas; títulos são parágrafos, não cabeçalhos | `index.html` 270 e 282 | Digitar em caixa normal. Na porta, a pergunta comum é o `h1` |
| 9 | Retratos com fundo colado e rosto pequeno | `r-retrato-ela.jpg`; `palco-5-1440-ele.png` | Recorte com fundo transparente, do peito para cima |
| 10 | Cortina de tela inteira por 740 ms | `pagina.js` 264 a 276 | Tirar |

**Corrigido no debate:** o Fable apontou foco invisível em Ele. Está errado. O palco troca o foco para lima, contraste 4,91 (`pagina.css` 339). O cuidado vale para o futuro: cada mundo precisa declarar a sua cor de foco.

## b. A seção nos mundos

Regras comuns:
1. Na primeira visita a porta é sempre neutra. Ela só veste um mundo se a pessoa já escolheu um nesta visita.
2. O fundo é **igual nas duas metades**. Mudam o título, a frase e a foto.
3. O terrário é o mesmo para Ele e Ela. Movimento **uma vez**, ao entrar na tela ou ao explorar. Nada em laço.
4. O mundo aparece por nome e forma (pente, coração, lua, sol, fita), nunca só por cor.

| Estado | Cor e fundo | Peça 3D | Movimento (uma vez) | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Névoa `#F2F4F7`, texto tinta `#101114`, botões azuis `#2340FF` | Imagem parada com os 5 terrários, cada um com o nome | Nenhum | Pergunta comum: "Qual linha você quer conhecer?" · Ele: "CABELO, SONO, VIDA SEXUAL." · Ela: "Sono, desejo, cabelo: a sua *história* inteira." |
| Cabelo | Verde `#2DBE60`, texto tinta (7,77) | Capim e pente (pôster da seção 2) | Uma onda de vento atravessa o capim | Ele: "CABELO CAINDO? FALE COM UM MÉDICO." · Ela: "Seu cabelo mudou. Vale *conversar*." · "Consulta online com médico." |
| Vida sexual | Coral `#FF4D6D`, texto tinta (5,87) | Coração de vidro | A luz pulsa uma vez, devagar | Ele: "A LIBIDO CAIU? DÁ PARA FALAR DISSO." · Ela: "O desejo mudou? Dá para *falar* disso." · "Em sigilo, com médico." |
| Sono e mente | Violeta de fundo `#7052F5`, texto branco (4,98). O terrário mantém `#7A5CFF` | Lua e nuvens | Uma nuvem passa pela lua e para | Ele: "DORME MAL E ACORDA CANSADO?" · Ela: "Noite picada, cabeça *cheia*?" · "Conte como você dorme." |
| Energia e hormônios | Só prévia: Topo e cartão em âmbar `#FFB703`, texto tinta (10,81). A porta fica neutra | Sol entre morros | O sol sobe até o horizonte | "Energia e hormônios · Em breve" · "Ver cuidados disponíveis" |
| Peso | Só prévia: Topo e cartão em turquesa `#12B5A6`, texto tinta (7,36). A porta fica neutra | Estrada e fita, sem números nem balança | A luz percorre uma curva | "Cuidado com o peso · Em breve" · "Ver cuidados disponíveis" |

Os títulos são rascunho e passam pela advogada.

## c. Ele e Ela: candidata B, só nos títulos

| | Ele (manchete) | Ela (conversa) |
|---|---|---|
| Letra do título | Archivo, largura 75, peso 800, caixa alta | Archivo, largura 100, peso 700, caixa normal, uma palavra em itálico serifado |
| Rótulos, botões, texto | Iguais nas duas linhas | Iguais nas duas linhas |
| Texto base | 18 px | 18 px |
| Cor | Do mundo (ou a base neutra) | Do mundo (ou a base neutra) |

1. **Por que B:** letra não tem cor, então serve nos 5 mundos. Custa zero em 3D. Já está no plano (linha 53). E funciona em seção sem foto: "Preço claro, sem surpresa" fica reconhecível como Ele ou Ela só pela letra.
2. **Por que não A:** tangerina sobre os mundos dá 1,04 a 1,86; lima passa de 3 só no Sono. O botão se dissolve no fundo. A norma só reprova isso quando a forma é necessária para achar o botão, mas o efeito visual é ruim. E A pede cerâmica em duas cores por mundo: de 5 para 10 vídeos na seção 2.
3. **Por que não C:** responde "única", mas não "marcante". Sem foto, sobra só o nome no cabeçalho.
4. **Foto, texto e ordem das seções** mudam por linha porque são conteúdo (dois produtos). Não contam como diferença de desenho.
5. **Texto base de 18 px para as duas** (proposta do Astra). Tira uma diferença escondida e melhora a leitura de todos. Muda o plano, que previa 16 px em Ele.
6. **Nome da linha sempre escrito** no cabeçalho ("Linha Ele", "Linha Ela"). No protótipo, "Linha Ela" com o descritor "Consulta online com médico", sem colar "RedePill" em "Ela" até a decisão do nome.

## d. Interação

1. **Chegada em `/`.** Pergunta comum no alto (`h1`). Duas entradas, 50/50, com o mesmo peso. Nenhuma pré-selecionada.
2. **Cada entrada** é um link inteiro: rótulo, título na voz da linha, uma frase, retrato e botão "Entrar na linha Ele" ou "Entrar na linha Ela".
3. **Cursor ou foco.** O retrato cresce 3% e o botão ganha realce. As metades **não mudam de largura** (o texto não quebra de novo e o alvo não sai do lugar).
4. **Clique ou Enter.** Abre `/ele` ou `/ela`. Anúncio cai direto na linha.
5. **Troca dentro da página.** "Trocar para Ela" no cabeçalho e no rodapé. Preserva o mundo e leva ao bloco equivalente. O terrário fica parado. O título e a foto trocam com fusão de 200 ms.
6. **Celular.** Margem de 16 px. Duas entradas empilhadas, retrato de 120 px ao lado do texto, botão de 48 px. Em tela baixa, em 320 px ou com letra a 200%, as entradas crescem e a página rola.
7. **Teclado e leitor de tela.** Tab anda nos dois links, Enter abre. Rota atual com `aria-current="page"`. Ao trocar de mundo, anunciar uma vez "Cabelo selecionado".
8. **Movimento reduzido ou pausado.** Tudo parado, troca imediata.

Na página de aprovação, o palco vira um **provador**: 6 botões (Neutro e os 5 mundos) acima das duas entradas. O Helio troca o mundo e compara as duas vozes.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Retrato Ele | Recorte do peito para cima, fundo transparente | WebP com transparência, 320 e 640 px de largura |
| Retrato Ela | Igual. Conferir os fios grisalhos nos 5 fundos. Blusa em cor que não suma no âmbar (ponto ainda em debate) | Igual |
| Composição neutra | Os 5 terrários numa imagem só, com nomes. Parte dos quadros da seção 2. Legível com terrário de 96 px | Imagem parada, um arquivo |
| Itálico serifado reduzido | Só as letras das palavras em destaque | WOFF2, até 12 KB |
| Textos | 1 pergunta, 12 títulos, 6 frases de apoio, revisados pela advogada | Arquivo de texto |
| Prancha de teste | Porta em 390 e 320 px, com foco visível, versão parada e um "Em breve" | Capturas |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título insinuar causa hormonal ou resultado | Advogada revisa. "Consulta online com médico". Sem "testosterona baixa" ou "menopausa" até o parecer |
| Regulação | Retrato feito por IA em divulgação médica (Res. CFM 2.454/2026, art. 7º, §3º) | Levar à advogada. No site final, foto real com autorização |
| Privacidade | Mundo em endereço, UTM, pixel, gravação de tela ou nome de arquivo (`cap-vida`) | Só `/ele` e `/ela` no endereço. Mundo guardado só durante a visita. Miniaturas numa imagem comum |
| Privacidade | Curiosidade tratada como intenção | Só a escolha explícita de um mundo aberto preenche "O que você quer resolver primeiro?" |
| Desempenho | Dois retratos na primeira tela, hoje com carga adiada (`index.html` 275 e 287) | Reservar dimensões, medir em 4G qual imagem define a abertura. Porta sem vídeo |
| Acessibilidade | Caixa alta em título longo; itálico fino em 390 px | Caixa alta só em título de até 8 palavras. Testar B em 390 px com títulos iguais e sem foto |
| Marca | "RedePill" ao lado de "Ela" | Nome trocável. Teste da Malu com mulheres de 40 a 55 anos |
| Produto | Os dois títulos de hoje falam de pique e de corpo mudando, assunto de "Energia e hormônios", que está "Em breve" | Ver pergunta 3 |

## g. Sugestões para o sistema de temas

1. **Uma cor manda por vez, e nunca é da linha.** Sem mundo: base neutra. Com mundo: cor do mundo.
2. **Três estados separados:** rota define a linha; escolha explícita define o mundo; um campo próprio diz "disponível" ou "em breve". Na raiz, sem linha.
3. **Quatro cores por mundo:** cor cheia, superfície clara, texto sobre a cor e foco. Cor cheia nas seções de desejo; superfície clara em texto longo; branco em preço, médico e sigilo.
4. **Curiosidade não é intenção.** Abrir cápsula ou chegar por anúncio só mostra o tema. Sem contexto confiável, abrir no neutro.
5. **Todo estado tem saída.** "Ver todos os temas" limpa o mundo e a resposta sugerida do funil. "Em breve" pinta só Topo e cartão e nunca leva a cobrança.

## h. Perguntas para o Helio

1. **Você aceita aposentar as duas paletas de linha** (azul com lima, ameixa com tangerina e creme) e usar uma base neutra só para Ele e Ela? Elas foram aprovadas antes do site temático.
2. **A seção 5 pode virar a porta `/`** e sair do meio de `/ele` e `/ela`?
3. **"Energia e hormônios" está "Em breve", mas os dois títulos principais falam disso** ("Sem pique", "É o seu corpo mudando"). O que abre primeiro: mudam os títulos ou muda a data do segmento?

## Divergências que sobraram

| Tema | Fable | Astra | Estado |
|---|---|---|---|
| Segmento "Em breve" | "Ver cuidados disponíveis" agora. Mas propõe um "Avise-me" **genérico** ("novos cuidados"), sem gravar o segmento, porque Peso é a dor que mais atrai (`compilado-negocio.md` 2.3) | Só "Ver cuidados disponíveis". Lista de espera exige data, responsável, consentimento e saída | Aberta |
| Frase de cada metade na porta | Pelos assuntos abertos ("Cabelo, sono, vida sexual") | Pelo percurso ("Veja os cuidados e quanto custam" / "Veja como o médico escuta a sua história") | Aberta. Risco da versão do Astra, dito por ele: parecer que só Ele mostra preço |
| Blusa mostarda de Ela | Trocar: some no âmbar (1,22 no pior ponto) | Risco parcial: há luz e sombra (2,72 em outro ponto) | Aberta, baixo impacto. Energia nem tematiza o site por enquanto |
| Candidata A e a trava "preto com dourado" | Tinta com âmbar encosta na trava | Não basta para caracterizar luxo | Sem efeito prático: A foi recusada pelos dois |
| Paleta só na porta | Uma base neutra | Uma base neutra, mas aceita duas paletas como exceção da porta se o Helio pedir | Depende da pergunta 1 |
| Provador na página de aprovação | Propõe | Não comentou | A confirmar na rodada 3 |
