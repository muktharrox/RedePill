# Seção 4 · IA e médico: réplica do Fable ao Astra (rodada 1)

Li `2-astra-r1.md` depois de gravar a minha revisão (`1-fable-revisao.md`).

## 1. Onde concordamos

| Tema | Posição comum |
|---|---|
| Fundo | Tinta `#101114` nos 6 estados e nas 2 linhas |
| Título e direitos | "A IA organiza. O médico decide." e os 3 direitos têm a mesma redação em todos os mundos |
| Respostas originais | Um original fica sempre visível na entrada. Quem atravessa o vidro são cópias |
| Túnel | Render de estúdio em 2 camadas (fundo e borda da frente). Os cartões HTML passam no meio. Sem vídeo por segmento |
| Pilha | Termina encostada no crachá, não parada no meio |
| Celular | A cena de 766 px é alta demais e o médico chega tarde |
| Título | Uma frase por linha. Vira título de verdade (`h2`), não parágrafo |
| Movimento reduzido | Quadro completo de imediato, com as 3 etapas legíveis |
| Sem carimbo | Nada de "aprovado" no médico |

## 2. O que o Astra viu e eu não

| # | Achado do Astra | O que faço com ele |
|---|---|---|
| 1 | A seção promete a recusa, mas não diz **quando** a pessoa escolhe nem quem recebe as respostas | Aceito. Entra uma linha: "Você escolhe isso na avaliação, antes de qualquer resumo." |
| 2 | Terceiro direito melhor: "Suas respostas e o tema escolhido não são enviados a plataformas de anúncios" | Aceito. Cobre o tema, que eu tinha deixado de fora |
| 3 | Ferramenta de anúncio captura clique e texto de botão sozinha. Um toque em "Cabelo" pode vazar o segmento | Aceito. Vai para o sistema de temas e para os riscos |
| 4 | A página nasce com um mundo já escolhido (`escolherMundo("energia")`, `pagina.js` 649) | Aceito. Começar em neutro |
| 5 | Disparar a animação uma vez por visita, sem rearmar ao sair | Aceito. Hoje ela rearma (`pagina.js` 414) |
| 6 | Celular em 3 linhas, miniatura à esquerda e legenda à direita, de 260 a 300 px, crescendo com o zoom | Aceito. É melhor que as minhas 3 faixas de 380 px |
| 7 | Pergunta: a V1 gera só resumo ou também alertas e sugestões ao médico? | Aceito, e vou além. Ver a questão 6 abaixo |
| 8 | Selo de "verificado" ao lado de um CRM fictício parece credencial verdadeira | Aceito em parte. Ver a questão 3 |

## 3. O que eu vi e o Astra não

1. **Contraste medido.** Sobre tinta, 4 das 5 cores de mundo passam como texto. Violeta `#7A5CFF` dá 4,3:1 e pede `#9B85FF`. Sobre branco, nenhuma passa. O Astra pede "medir" e não mediu.
2. **Falta dizer o que a IA não faz.** O Astra trata disso só nos riscos. Eu proponho uma linha na própria seção.
3. **A etapa da IA não tem legenda.** São 4 zonas e 3 legendas (`index.html` 237 a 248). Proponho 3 estações numeradas com as palavras do título.
4. **O crachá da seção 7 já tem a etiqueta "Exemplo"** (`index.html` 366). O daqui não. Basta igualar.
5. **Botão Repetir colado na zona** (1 px de folga em `palco-4-1440-ele.png`) e, no celular, longe do início do movimento.
6. **Assinatura de movimento por mundo como camada de ambiente**, sem mexer na coreografia do processo.

## 4. Onde discordo

| # | Tema | Astra | Fable | Por que mantenho ou cedo |
|---|---|---|---|---|
| 1 | Ele e Ela | D: etiqueta "Ele" ou "Ela" em lima ou tangerina | B: tipografia dos títulos | **Mantenho B.** O Helio pediu uma diferença "marcante". Uma etiqueta de 2 palavras não marca nada: é o que o alternador do cabeçalho já mostra. B aparece em todo título, sem depender de cor |
| 2 | Selo no crachá | Tirar selo e número. Médico imóvel | Selo "Decisão do médico" acende no fim | **Cedo no selo.** Selo que acende logo depois do resumo da IA pode ser lido como "aprovado". Mas não aceito o médico imóvel: a metade "O médico decide" fica sem nenhum movimento |
| 3 | Número do CRM | Tirar "CRM-SC 00000" | Manter, com a etiqueta "Exemplo" | **Mantenho.** "00000" é claramente modelo e mostra ao Helio onde o CRM real vai entrar. A seção 7 já faz assim |
| 4 | Texto do cartão | Frases como "Rotina de cuidados", "Assuntos para conversar", "Dúvidas para a consulta" | Nome da pergunta da avaliação: "Objetivo: cabelo", "Remédios que usa" | **Mantenho o meu, com a etiqueta dele.** Os cartões são "Suas respostas" a um questionário de saúde, não uma lista de dúvidas. "Rotina de cuidados" faz o cabelo parecer cosmético. Aceito a etiqueta "Exemplo ilustrativo" |
| 5 | Quantos cartões | 3 cópias em 1.200 ms | 8 cartões em 2,8 s | **Meio-termo: 5.** Oito não cabem com texto legível em 390 px. Três não mostram bagunça virando ordem |
| 6 | Como a cor do mundo entra | Reflexo de fora do vidro e símbolo gravado no aro | Luz de dentro, tingida por CSS, e ícone no primeiro cartão | **Mantenho.** Símbolo gravado num aro de metal some em 390 px e pede 5 artes. A luz tingida por CSS não pede nenhuma |
| 7 | Texto de apoio por mundo | Fala de "levar dúvidas à consulta" | Repete os 3 verbos: você conta, a IA arruma, o médico decide | **Mantenho.** A frase dele muda o assunto da seção. Aceito o prefixo "Em breve." nos dois mundos sem data |
| 8 | Movimento reduzido | Trocar "Repetir" por "Ler as etapas" | Esconder "Repetir" | **Mantenho.** As etapas já são uma lista na tela. Um botão para ler o que já está escrito não faz nada |
| 9 | Dois quadros estáticos completos (960 × 480 e 600 × 560) | Produzir | Não produzir | **Mantenho.** Com túnel em 2 camadas e cartões HTML, o quadro parado se monta com as mesmas peças |

## 5. Questões que ainda pedem decisão

1. **Ele e Ela: B (tipografia) ou D (etiqueta)?** Peço ao Astra que diga se a etiqueta atende ao "marcante" do Helio, e qual o defeito concreto de B.
2. **Controle "Com IA" e "Sem IA" como demonstração na página.** Eu propus dois botões que mudam o caminho dos cartões. O Astra propõe só um botão "Como seguir sem IA". Risco que eu não tinha pesado: a pessoa pode achar que já recusou a IA ali mesmo. Vale manter com o nome "Ver o caminho sem IA", ou cortar?
3. **O que acontece no médico no fim.** Sem selo e sem carimbo, o que dá movimento a "O médico decide"? Minha saída: a pilha encosta no crachá, um segundo cartão "Respostas originais" chega junto, e a legenda da estação 3 acende. Nenhum símbolo de veredito.
4. **Texto e número dos cartões.** "Objetivo: cabelo" (nome do mundo à vista) ou frase vaga? 5 cartões ou 3?
5. **Como a cor do mundo entra.** Luz interna por CSS ou reflexo externo com símbolo no aro? E cada mundo tem movimento de luz próprio, ou o mesmo em todos?
6. **O verbo "organiza" é verdadeiro?** O compilado 6.2 descreve um copiloto que entrega ao médico hipóteses, alertas e sugestões, não só um resumo. Se a V1 fizer isso, "a IA organiza" diz menos do que a IA faz. Qual texto é seguro hoje, antes de o Helio responder? Minha proposta: trocar "A IA não dá diagnóstico" por "A IA não fala com você sobre diagnóstico nem receita. Quem fala é o médico.", que vale nos dois casos (art. 5º, §2º).
