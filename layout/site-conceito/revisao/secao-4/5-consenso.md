# Seção 4 · IA e médico: consenso Fable e Astra

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md` e `4-astra-r2.md`. As divergências que sobraram estão na tabela do fim. Elas não foram resolvidas.

## Correções de fato feitas no debate

| Ponto | Correto |
|---|---|
| Altura da cena no celular | 766 px (4 faixas mais 3 intervalos de 12 px), não 730 px (`pagina.css` 781) |
| Luz do túnel | Já existe uma luz branca discreta (`pagina.css` 492). O que falta é cor, vidro e anel de metal |
| Âmbar sobre branco | 1,75:1 |
| Mundo na abertura | "Energia" nasce marcada só no disco e nos atalhos do Topo (`pagina.js` 649), não na página toda |
| Fim da animação fora da tela no celular | Provável, mas não verificado em movimento |

## a. Crítica da seção atual

**Fica:** o título, os 3 direitos, o fundo escuro, os cartões em HTML animados só com `transform`, a silhueta cinza.

| # | Problema | Evidência | Correção acordada |
|---|---|---|---|
| 1 | A recusa da IA é prometida, mas não tem caminho. Não diz quando a pessoa escolhe | `index.html` 230 a 233 e 256 | Botão "Como seguir sem IA" ao lado do direito nº 2. Abre o texto: "Na avaliação, antes de usar a IA, você pode escolher 'Seguir sem IA'. Suas respostas vão direto ao médico." |
| 2 | O túnel é uma pílula cinza de 230 × 108 px, longe do quadro | `pagina.css` 485 a 492; `palco-4-1440-ele.png` | Cápsula de vidro de estúdio em 2 camadas, com cerca de 320 × 150 px. Os cartões passam entre as camadas |
| 3 | A animação apaga a explicação: "Suas respostas" termina vazia e a pilha para longe do médico | `pagina.js` 379 a 395; capturas 1440 | Originais ficam na entrada. Cópias atravessam o vidro. O resumo encosta no crachá |
| 4 | No celular a cena tem 766 px e o médico chega tarde | `pagina.css` 781; `palco-4-390-ele.png` | 3 linhas, miniatura à esquerda e legenda à direita, de 260 a 300 px, crescendo com o zoom |
| 5 | Falta dizer o limite da IA | `index.html` 231 a 233; Res. CFM 2.454/2026, art. 5º, §2º | Linha depois dos direitos (texto na letra d) |
| 6 | A etapa da IA não tem legenda no vidro. A cena não é lista | `index.html` 236 a 248 | Lista ordenada: "1 Suas respostas", "2 A IA organiza", "3 O médico decide" |
| 7 | Título quebra em "A IA organiza. O / médico decide." | 3 capturas; `pagina.css` 334 | Uma frase por linha. Vira `h2` |
| 8 | Crachá sem marca de exemplo, com número que parece registro | `index.html` 241 a 246 contra 366 | Silhueta cinza, etiqueta "Exemplo" e "CRM/UF" no lugar de "CRM-SC 00000". Sem selo. Repetir o ajuste na seção 7 |
| 9 | "Seus dados nunca vão para anúncios" é largo demais | `index.html` 233; compilado 6.6 | "Suas respostas e o tema escolhido não são enviados a plataformas de anúncios." Publicar só depois de verificar |
| 10 | Botão Repetir colado na zona e, no celular, longe do início | `palco-4-1440-ele.png`; `palco-4-390-ele.png` | "Repetir demonstração" numa linha de controles acima da cena |

**Desktop:** como no quadro. Coluna de 40% com rótulo, título e direitos. Coluna de 60% com a cena.

## b. A seção nos mundos

Regra: **tinta `#101114` nos 6 estados e nas 2 linhas.** Título e direitos não mudam. O mundo entra em 4 pontos: luz de dentro da cápsula (tingida por CSS), ícone de 24 px, nome do mundo no primeiro cartão e cor dos vistos.

| Estado | Cor e fundo | Peça 3D | Movimento (1 gesto de luz por execução, 1.200 ms) | Texto de apoio |
|---|---|---|---|---|
| Neutro | Tinta. Luz branca. Vistos em lima `#C8F031` | Cápsula de vidro vazia, anel de metal | Luz parada | "Você responde. A IA arruma. O médico lê tudo e decide." |
| Cabelo | Luz verde `#2DBE60` (7,8:1). Ícone de pente | A mesma | Uma ondulação, da esquerda para a direita | "Você conta como está o seu cabelo. A IA arruma as respostas. O médico lê tudo e decide." |
| Vida sexual | Luz coral `#FF4D6D` (5,9:1). Ícone de coração | A mesma | Um pulso suave, sem piscar | "Você responde em privado, no seu celular. A IA arruma. O médico lê tudo e decide." |
| Sono e mente | Luz violeta `#7A5CFF`. Texto em `#9B85FF` (6,5:1). Ícone de lua | A mesma | Uma deriva lenta | "Você conta como tem dormido. A IA arruma. O médico lê tudo e decide." |
| Energia e hormônios | Luz âmbar `#FFB703` (10,8:1). Ícone de sol | A mesma | Uma subida, de baixo para cima | "Em breve. Você conta como anda a sua disposição. A IA arruma. O médico lê tudo e decide." |
| Peso | Luz turquesa `#12B5A6` (7,4:1). Ícone de estrada | A mesma | Um percurso em velocidade constante | "Em breve. Você conta a sua história com o peso. A IA arruma. O médico lê tudo e decide." |

A trajetória e o tempo dos cartões são iguais nos 6 estados. Nenhum arquivo muda por mundo.

**Cartões de exemplo (acordado)**

1. Etiqueta "Exemplo ilustrativo" sobre o grupo.
2. Cada cartão mostra o nome de uma pergunta da avaliação. As respostas são barras cinza fixas.
3. Neutro: "Objetivo da consulta", "Há quanto tempo?", "Medicamentos em uso".
4. No mundo, só o primeiro muda: "Objetivo: cabelo". Em Energia e Peso ele leva "Em breve".
5. Fora: resposta, critério clínico, nome de remédio, de doença ou de questionário.

## c. Ele e Ela

**Sem consenso.** Fable vota B (tipografia). Astra vota D (etiqueta com o nome da linha). Ver a tabela de divergências.

Acordo parcial: nas duas candidatas, vistos, clipe do crachá e faixa dos cartões deixam de seguir a linha e passam a seguir o mundo.

| Candidata | Como aparece na seção 4 |
|---|---|
| B (Fable) | Ele: "A IA ORGANIZA. / O MÉDICO DECIDE.", Archivo estreita, peso 800, caixa alta. Ela: "A IA organiza. / O médico *decide*.", Archivo normal, peso 700, "decide" em itálico serifado |
| D (Astra) | Etiqueta de 64 × 32 px, texto de 18 px, ao lado de "TECNOLOGIA COM REGRA". "Ele" em tinta sobre lima `#C8F031`. "Ela" em tinta sobre tangerina `#FF8A3D` |

## d. Interação

**Sequência**

1. Ao chegar, a cena já está completa e legível parada: 3 estações, originais na estação 1, cápsula, crachá.
2. Com 50% da cena na tela, uma vez por visita, as cópias saem em sequência e passam entre as camadas do vidro. A luz faz o gesto do mundo.
3. As cópias saem alinhadas e viram o resumo. Nos últimos 300 ms o resumo encosta no crachá.
4. Uma cópia marcada "Respostas originais" chega ao crachá por fora do vidro.
5. Fica visível a legenda "O médico confere o resumo e lê suas respostas." O crachá não se mexe e não acende.

**Textos fixos**

- Limite da IA, depois dos direitos: "A IA não receita. Diagnóstico e tratamento, só o médico define e comunica a você." (junta a redação dos dois; evita "conversa", que sugere chat)
- Aviso real, no produto, nomeia o que estiver ligado. Só resumo: "A IA prepara um resumo das suas respostas para o médico conferir." Com apoio clínico: "Além do resumo, a IA apresenta ao médico hipóteses, alertas e sugestões. O médico compara com suas respostas e decide."

**Celular, teclado e movimento reduzido**

1. Celular: mesmo percurso, de cima para baixo. Ao girar a tela ou trocar de mundo, cancela o voo e monta o quadro final.
2. Teclado: Tab chega em "Como seguir sem IA" e "Repetir demonstração". Enter ou Espaço ativa. Foco de 3 px.
3. Leitor de tela: lê a lista de 3 etapas. As cópias que voam ficam escondidas dele.
4. Movimento reduzido ou pausado: quadro final de imediato, luz parada, sem o botão "Repetir".
5. Alvos de toque de 44 × 44 px. Legendas de 16 px no mínimo.

**Cortado no debate:** o seletor "Com IA / Sem IA" que mudava o caminho dos cartões (ideia do Fable). Motivo: a pessoa pode achar que já recusou a IA ali, e a comparação visual pode empurrar a escolha de um direito.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cápsula-túnel | Vidro vazio, duas pontas redondas, anel de metal, sombra de contato, luz interna branca. Fundo `#101114` | 2 camadas (interior e borda da frente, esta com transparência), até 150 KB no total. Uma só arte: no celular vira miniatura |
| 5 ícones de mundo | Pente, coração, lua, sol, estrada | SVG de 24 px. Servem ao site todo |
| Médico real | Nome, a palavra MÉDICO, CRM/UF e foto | Só na versão final |

Não produzir: vídeo por segmento, quadros estáticos extras, símbolo gravado no aro.

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Direitos viram promessa pública sem o fluxo existir | Verificar o percurso sem IA de ponta a ponta antes de publicar |
| Regulação | "Organiza" diz menos do que a IA faz, se a V1 entregar hipóteses e sugestões ao médico | O aviso real nomeia o escopo ligado. Grau de risco informado depois da avaliação documentada (arts. 12 e 13) |
| Regulação | Movimento no médico lido como aprovação automática | Sem selo, sem carimbo, crachá parado |
| Privacidade | Ferramenta de anúncio captura clique e texto de botão. Um toque em "Cabelo" vaza o tema | Bloquear captura automática. Testar as requisições ao trocar de mundo |
| Privacidade | Nome do tema no cartão, à vista de quem olha a tela | Só o nome do mundo já escolhido. Nenhuma resposta |
| Desempenho | Arte pesada | Até 150 KB, carregada perto da seção. Medir em Android no 4G |
| Acessibilidade | Violeta `#7A5CFF` como texto sobre tinta (4,3:1) | `#9B85FF` só sobre tinta. Sobre branco ele dá 2,9:1 |

Não verificado por nenhum dos dois: teclado real, leitor de tela, 4G, tráfego de anúncios e o atendimento depois da recusa.

## g. Sugestões para o sistema de temas

**Cor e superfície**

1. Criar o tipo "bastidor": bloco em tinta nas 2 linhas e em todos os mundos, quando explica o serviço por dentro. Pode valer para um cartão só, como o do sigilo na seção 7.
2. Dois tokens por mundo: `--mundo` (luz e preenchimento) e `--mundo-texto` (muda com o fundo). Sobre branco, texto em tinta: nenhuma das 5 cores chega a 4,5:1.
3. O movimento do mundo é um gesto de ambiente. Não muda trajetória nem tempo de leitura do que explica processo, preço ou regra.

**Texto e escolha**

1. Título e direitos das seções de confiança têm redação única. O mundo troca só o exemplo e a linha de apoio.
2. Começar em neutro até a pessoa escolher. Trocar Ele e Ela preserva o mundo.
3. Guardar a escolha na memória da aba. Nada de segmento no endereço, em parâmetro ou em identificador de campanha.
4. Separar explorar de contratar: mundo "Em breve" tematiza a página, mas não inicia avaliação nem pagamento.

## h. Perguntas para o Helio

1. No lançamento, quem recebe as respostas de quem escolhe "Seguir sem IA", e em que etapa essa escolha é feita?
2. A primeira versão da IA gera só o resumo, ou também alertas e sugestões para o médico? Isso muda o aviso ao paciente.
3. Cápsula-túnel: imagem de estúdio parada com cartões em HTML (recomendado: leve e com texto por mundo) ou clipe 3D como na seção 2?

## Divergências que sobraram

| # | Tema | Fable | Astra | Estado |
|---|---|---|---|---|
| 1 | Ele e Ela | **B**, tipografia dos títulos. É "marcante" em todo título e não usa cor | **D**, etiqueta "Ele" ou "Ela" de 64 × 32 px. Reconhecível na primeira visita, sem aprender código tipográfico | Aberta. Decisão do site todo |
| 2 | Quantos cartões | 5 no desktop e 3 no celular, em cerca de 1.800 ms. Cinco mostram bagunça virando ordem | 3 sempre, em 1.200 ms. Cinco disputam espaço com as legendas em 390 px | Aberta. O consenso acima usa os 3 nomes do Astra como base |
| 3 | Luz parada no neutro | Aceita, mas preferia uma respiração lenta para a cápsula não parecer desligada | Luz branca estável | Fable cedeu. Registrar para teste visual |
| 4 | Seletor "Com IA / Sem IA" | Autor da ideia. Cedeu pelo risco de confusão | Cortar | Fechada: cortado |

## Errata depois da rodada 3 (acrescentada pelo Fable)

O Astra **não aceitou** este consenso como estava (`6-astra-r3.md`). Ele apontou duas imprecisões, corrigidas na `PROPOSTA.md`:

1. A etiqueta da candidata D tem "no mínimo 64 × 32 px", não medida fixa.
2. O crachá leva o texto completo "Crachá de exemplo", não só "Exemplo".

Ele também manteve 3 cartões em qualquer tela e o voto D.
