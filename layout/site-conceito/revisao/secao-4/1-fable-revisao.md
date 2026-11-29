# Seção 4 · IA e médico: revisão independente do Fable

Escrita antes de ler a revisão do Astra. Evidências: `index.html` 222 a 258, `pagina.css` 474 a 517 e 780 a 782, `pagina.js` 363 a 416, capturas `palco-4-*` e o quadro `04-ia-medico.jpg`.

## a. Crítica da seção atual

**O que funciona e fica**

1. A frase "A IA organiza. O médico decide." É a decisão do plano (`plano-final.md`, linha 13) e repete a norma (Res. CFM 2.454/2026, arts. 4º e 15).
2. Os 3 direitos em lista curta, com 18 px e bom contraste.
3. O fundo escuro. Ele marca o "bastidor" do serviço e separa esta seção das de desejo.
4. Cartões em HTML, leves, animados só com `transform` (js 403 a 408). Sem vídeo, sem biblioteca.
5. Crachá com silhueta cinza, dentro da trava do rosto.

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A cápsula-túnel virou uma pílula cinza chapada. Sem luz, sem anel de metal, sem vidro. É a peça mais fraca da seção e a mais distante do quadro | css 485 a 492; `palco-4-1440-ele.png` contra `04-ia-medico.jpg` | Trocar por render de estúdio da cápsula de vidro vazia, em 2 camadas (interior atrás, reflexos na frente). Os cartões HTML passam entre as duas. Largura de 230 px para 420 px no desktop |
| 2 | A metade "O médico decide" não tem movimento. A pilha para no meio da zona "Resumo" e nunca chega ao crachá. A nota da própria página promete "seguem para o crachá do médico" | js 379 a 381 (`posPilha` usa o centro de `resumo`); js linha 31 | Último tempo da animação: a pilha desliza até encostar no crachá e um selo acende nele. O selo diz "Decisão do médico", nunca "Aprovado" |
| 3 | No fim da animação a zona "Suas respostas" fica vazia: uma caixa de 320 px sem nada. Com movimento reduzido ela fica vazia sempre | `palco-4-1440-ele.png`; js 395 (`semMov()` vai direto para a pilha) | Os cartões originais ficam no lugar, com 40% de opacidade. Quem voa são cópias. Isso também mostra a regra 6.7 do compilado: o médico vê as respostas originais ao lado do resumo |
| 4 | No celular a cena tem 730 px de altura (190 + 140 + 150 + 250). A animação dispara com 50% da cena visível e termina fora da tela. O botão Repetir fica no fim, longe do início do movimento | css 781; js 411 a 415; `palco-4-390-ele.png` (palco com 1.191 px) | Cena compacta de até 380 px: respostas 120 px, cápsula em pé 120 px, pilha e crachá deitado lado a lado 110 px. Controles acima da cena |
| 5 | A seção diz o que o paciente pode fazer, mas não diz o que a IA é proibida de fazer. É o medo principal ("um robô vai me receitar?") | index 231 a 233; compilado 6.2 e 7.2 (art. 5º, §2º) | Uma linha sob a cena: "A IA não dá diagnóstico, não receita e não fala no lugar do médico." |
| 6 | Leitor de tela não recebe a sequência. Os cartões são `aria-hidden`, a cena não é lista, e o botão "Repetir" repete algo invisível | index 236 a 256 | A cena vira `<ol>` de 3 passos, cada um com frase. Botão com nome "Repetir animação" |
| 7 | O título quebra em "A IA organiza. O / médico decide.", com o "O" órfão. O prompt pedia duas linhas exatas | `palco-4-1440-ele.png` e `palco-4-390-ele.png`; css 334 (`text-wrap: balance`) | Dois `<span>` em bloco, um por frase. No celular, 32 px para "O médico decide." caber em 1 linha |
| 8 | A cápsula não tem legenda. São 4 zonas e 3 legendas, e a etapa da IA é justamente a sem nome | index 237 a 248 | 3 estações numeradas, com as palavras do título: "1 Suas respostas", "2 A IA organiza", "3 O médico decide". Pilha e crachá ficam juntos na estação 3 |
| 9 | "Seus dados nunca vão para anúncios" é absoluto e largo demais. E-mail usado em lista de anúncio também é "dado" | index 233; compilado 6.6 | "Suas respostas de saúde nunca vão para anúncios." Validar com a advogada |
| 10 | O crachá daqui não tem a etiqueta "Exemplo". O da seção 7 tem | index 241 a 246 contra 366 | Mesma etiqueta "Exemplo" aqui. Na versão final: nome real, a palavra MÉDICO e CRM (Res. 2.336, arts. 4º a 6º) |
| 11 | O botão Repetir encosta na borda da zona "Suas respostas" (1 px de folga) | `palco-4-1440-ele.png`, botão em y 601, zona até y 600 | Levar o botão para a linha de controles, acima da cena |

## b. A seção nos mundos

Regra que proponho: **a seção fica escura (tinta `#101114`) em todos os mundos e nas duas linhas.** O mundo entra só como luz dentro da cápsula, faixa do primeiro cartão, ícone e selo. O título não muda nunca.

Motivo medido: sobre tinta, 4 das 5 cores de mundo passam em AA como texto. Sobre branco, nenhuma passa.

| Cor | Sobre tinta | Sobre branco |
|---|---|---|
| Verde `#2DBE60` | 7,8:1 | 2,4:1 |
| Coral `#FF4D6D` | 5,9:1 | 3,2:1 |
| Violeta `#7A5CFF` | 4,3:1 (falha por pouco) | 4,4:1 |
| Âmbar `#FFB703` | 10,8:1 | 1,8:1 |
| Turquesa `#12B5A6` | 7,4:1 | 2,6:1 |

Para texto em Sono e mente sobre tinta: violeta claro `#9B85FF` (6,5:1).

| Estado | Cor e fundo | Peça 3D | Movimento da luz | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Tinta. Luz branca. Detalhes em lima `#C8F031` | Cápsula de vidro vazia | Respira em 7 s (o `respira` atual) | Título fixo. Apoio: "Você responde. A IA arruma. O médico lê tudo e decide." |
| Cabelo | Tinta. Luz verde `#2DBE60`. Ícone de pente | Mesma cápsula, luz verde | Brilho varre da esquerda para a direita em 6 s, como vento | "Você conta como está o seu cabelo. A IA arruma as respostas. O médico lê tudo e decide." |
| Vida sexual | Tinta. Luz coral `#FF4D6D`. Ícone de coração | Mesma cápsula, luz coral | Duas batidas suaves a cada 2,4 s | "Você responde em privado, no seu celular. A IA arruma. O médico lê tudo e decide." |
| Sono e mente | Tinta. Luz violeta `#7A5CFF`, texto em `#9B85FF`. Ícone de lua | Mesma cápsula, luz violeta | Respira em 7 s | "Você conta como tem dormido. A IA arruma. O médico lê tudo e decide." |
| Energia e hormônios | Tinta. Luz âmbar `#FFB703`. Ícone de sol. Etiqueta "Em breve" | Mesma cápsula, luz âmbar | Luz sobe de baixo para cima em 5 s | "Você conta como anda a sua disposição. A IA arruma. O médico lê tudo e decide." |
| Peso | Tinta. Luz turquesa `#12B5A6`. Ícone de estrada. Etiqueta "Em breve" | Mesma cápsula, luz turquesa | Luz atravessa em velocidade constante, 4 s | "Você conta a sua história com o peso. A IA arruma. O médico lê tudo e decide." |

**Cartões com exemplo do segmento: sim, com 3 limites.**

1. O cartão mostra o **nome da pergunta**, nunca a resposta. As respostas continuam como barras cinza.
2. Só o primeiro cartão muda por mundo: ícone do mundo e "Objetivo: cabelo" (ou o nome do mundo). Os outros são iguais em todos: "Há quanto tempo", "Remédios que usa", "Alergias", "Exames recentes".
3. Nada de critério clínico à vista. Fora: nomes de questionário, IMC, nitrato, testosterona, qualquer palavra de doença.

O resumo que sai da cápsula mostra só "Resumo para o médico" e barras. A hipótese da IA fica na tela do médico (compilado 6.2).

## c. Ele e Ela: candidata B (tipografia)

| Motivo | Detalhe |
|---|---|
| Funciona sobre qualquer cor | Não disputa com as 5 cores de mundo. A candidata A cria 10 combinações de cor para afinar (lima sobre verde, tangerina sobre coral e âmbar) |
| Não depende de cor | Daltônico percebe. Aparece até nesta seção escura |
| Custo zero de 3D | A candidata A pede cada cápsula em 2 versões (metade tinta e metade creme): 10 vídeos em vez de 5 |
| Já está no plano | `plano-final.md`, linha 53 |

Condição: a diferença vive só em títulos e rótulos. O texto corrido é igual. A palavra em itálico usa um recorte da Fraunces de até 15 KB.

**Nesta seção**

- Ele: "A IA ORGANIZA. / O MÉDICO DECIDE." Archivo estreita (largura 75), peso 800, caixa alta.
- Ela: "A IA organiza. / O médico *decide*." Archivo normal, peso 700, com "decide" em itálico serifado.
- Todo o resto é igual: fundo, luz do mundo, cartões, crachá. Os vistos e o clipe do crachá deixam de seguir a linha (lima ou tangerina) e passam a seguir o mundo.

Consequência para o Helio saber: com B, ameixa, tangerina e creme saem da interface.

## d. Interação

**Sequência (desktop, 2,8 s no total)**

1. Parado: 8 cartões espalhados na estação 1. A cápsula respira.
2. Com 50% da cena na tela, a estação 1 acende (200 ms).
3. Cópias dos cartões voam para a cápsula, uma a cada 130 ms. A luz da cápsula sobe de 45% para 90%. A estação 2 acende.
4. As cópias saem alinhadas e formam a pilha na estação 3, encostada no crachá.
5. O selo "Decisão do médico" acende no crachá (300 ms). Os originais continuam na estação 1, a 40%.

**Controle novo: "Com IA" e "Sem IA"** (dois botões lado a lado, 44 px de altura)

1. "Com IA" é o padrão e roda a sequência acima.
2. "Sem IA": a cápsula apaga para 20%. Os cartões passam por baixo dela e chegam ao crachá em leque, sem pilha. Mesma duração.
3. Uma frase muda embaixo, com `aria-live="polite"`: "Com IA: o médico recebe suas respostas e um resumo." ou "Sem IA: o médico recebe só as suas respostas."
4. Isso torna visível o direito nº 2. Só vai ao ar se o fluxo sem IA existir de verdade (pergunta 1).

**Celular (390 px)**

1. Cena em pé com até 380 px: estação 1 (120 px), cápsula em pé (120 px), estação 3 com pilha e crachá deitado (110 px).
2. Controles ("Com IA", "Sem IA", "Repetir") acima da cena, para o toque ficar perto do início do movimento.
3. A seção inteira cabe em 720 px, menos que uma tela de 844 px.

**Teclado e leitor de tela**

1. Ordem do Tab: "Com IA", "Sem IA", "Repetir animação".
2. A cena é uma lista ordenada de 3 itens, lida mesmo sem animação.
3. Foco visível na cor de destaque (já existe: css 339).

**Movimento reduzido ou pausado**

1. Nada voa. Aparece o estado final: originais na estação 1, pilha e selo na estação 3.
2. Duas setas fixas ligam as estações, para a ordem ficar clara sem movimento.
3. A luz da cápsula fica parada em 70%.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cápsula-túnel, deitada | Vidro vazio, duas pontas redondas, anel de metal no meio, fundo `#101114`. Luz interna branca (o CSS tinge) | 2 camadas AVIF, 1600×900: interior e reflexos |
| Cápsula-túnel, em pé | A mesma, para celular | 2 camadas AVIF, 720×900 |
| 5 ícones de mundo | Pente, coração, lua, sol, estrada. Traço de 2 px | SVG, 24 px. Servem ao site todo |
| Selo do crachá | Círculo com visto | SVG |
| Opcional: clipe 3D | Cartões atravessando a cápsula, 2,5 s, no padrão da seção 2. Fundo tinta, então não precisa de transparência | MP4 de até 900 KB, com pôster |
| Foto real do médico | Só na versão final (pendência 1 do plano) | Foto |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | "Pode recusar" e "é avisado" viram promessa pública. Precisam existir no produto | Confirmar o fluxo sem IA antes de publicar |
| Regulação | Selo no crachá pode ser lido como "aprovado" ou "receita garantida" | Texto "Decisão do médico". Manter perto a nota "A assinatura não garante receita" |
| Regulação | "CRM-SC 00000" e silhueta irem para o ar | Etiqueta "Exemplo" agora. Dado real antes de publicar |
| Regulação | A norma pede informar o nível de risco da IA ao usuário (arts. 12 e 13). A seção não diz. Não verifiquei se isso cabe na página ou só no termo | Pergunta para a advogada |
| Privacidade | Cartão com nome do segmento fica visível para quem olha a tela | Só o nome do mundo, que a pessoa já escolheu. Nada de resposta |
| Privacidade | Arquivo com nome de segmento (`luz-cabelo`) revela o mundo no pedido de rede | A cor vem do CSS. Nenhum arquivo por mundo nesta seção |
| Desempenho | Render de estúdio pesado | 2 imagens AVIF de até 90 KB cada, com `loading="lazy"`. Sem vídeo na versão base |
| Acessibilidade | Violeta `#7A5CFF` sobre tinta dá 4,3:1 | Texto em `#9B85FF`. O violeta original fica só na luz |
| Acessibilidade | Pulso de Vida sexual pode incomodar | Duas batidas suaves, variação de opacidade de no máximo 30%, nunca piscar |

## g. Sugestões para o sistema de temas

1. **Criar um terceiro tipo de seção: "bastidor".** Fundo tinta em todos os mundos. O mundo entra como luz e detalhe. Vale para esta seção e para o cartão do sigilo na seção 7 (`.conf-escuro`), que também é escuro.
2. **Dois tokens de cor por mundo.** `--mundo` para preenchimento e luz. `--mundo-texto` para texto, com valor próprio sobre branco e sobre tinta. Nenhuma das 5 cores serve de texto sobre branco.
3. **A assinatura de movimento do mundo é só ambiente.** Ela mexe em luz e fundo. Nunca muda a coreografia que explica processo, preço ou regra.
4. **Título fixo nas seções de confiança.** O mundo troca só a linha de apoio e o exemplo. A advogada aprova 1 título, não 6.
5. **Mundos "Em breve" tematizam cor e cápsula, mas não ganham exemplo clínico.** Em Energia e hormônios, nada de "testosterona" até o parecer (pendência 3 do plano).

## h. Perguntas para o Helio

1. O caminho "sem IA" vai existir no lançamento, com o mesmo preço e prazo? Sem ele, a linha "Pode recusar" e o botão "Sem IA" não podem ir ao ar.
2. Cápsula-túnel: imagem de estúdio parada com cartões em HTML (leve, texto muda por mundo) ou clipe 3D como na seção 2 (mais vistoso, texto fixo)?
3. O primeiro cartão pode mostrar o nome do segmento ("Objetivo: cabelo") ou você prefere cartões sempre genéricos?
