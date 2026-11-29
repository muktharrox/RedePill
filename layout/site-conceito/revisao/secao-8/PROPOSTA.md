# Seção 8 · Fechamento: proposta de melhoria

Revisão de 29/11/2026. Quatro modelos opinaram: Fable, Astra (3 rodadas), Gemini Carbon e Gemini Neon. Todos rodaram, nenhum falhou.
Os números de contraste foram medidos pela fórmula da WCAG (regra de acessibilidade). AA pede 4,5 para texto comum e 3,0 para texto grande e borda de botão.

## Resumo

1. A faixa final inteira assume a cor do mundo escolhido. Dúvidas e rodapé ficam sempre brancos.
2. As 5 cápsulas aparecem juntas só no neutro, inteiras e em leque, como no quadro. Com mundo escolhido fica uma só, grande.
3. Ele e Ela viram uma etiqueta escrita antes do botão: "RedePill · Ele" em tinta, "RedePill · Ela" em creme. Botão e cápsula não mudam com a linha.
4. O rodapé legal está incompleto e é o que mais trava a publicação. A lista fixa está na parte 7.
5. Três textos dependem do Helio: o que os "3 minutos" medem, o que acontece com os R$ 79 sem receita e a regra de cancelamento do anual.

## 1. O que funciona hoje e fica

1. A ordem dúvidas, chamada, rodapé (`plano-final.md`, linha 66).
2. A primeira dúvida aberta, que responde "Não" antes do botão (`index.html` 404 e 405).
3. A pergunta inteira como botão, com 68 px de altura (`pagina.css` 651 a 653).
4. O rodapé branco, fora da faixa (`pagina.css` 679). É melhor que o do quadro, que põe texto legal sobre azul.
5. O título "Comece pela avaliação." e o botão "Começar avaliação".

## 2. Problemas, em ordem de impacto

| Problema | Evidência | Correção |
|---|---|---|
| Rodapé legal incompleto: só marca, "Diretor técnico: nome e CRM" e "Remédio não incluído" | `index.html` 435 a 439. Compilado, linhas 804 e 909 | Lista fixa da parte 7 |
| A 1ª dúvida não diz o que acontece com os R$ 79 se o médico não receitar | `index.html` 405. Garantia pendente em `plano-final.md`, linha 24 | Segunda frase na resposta, depois da decisão dos sócios e da advogada |
| "Leva 3 minutos" sem medição e sem dizer o que mede | `index.html` 424. Funil em `plano-final.md`, linhas 35 a 38 | Até medir: "Você começa por um questionário, antes da consulta online com médico." |
| Cápsulas viraram discos de 108 px, sem nome. "Em breve" tem o mesmo destaque | `pagina.css` 672 a 678. `palco-8-1440-ele.png` contra `08-fechamento.jpg` | Recortes de cápsula inteira, 130 a 220 px, em leque. Selo "Em breve" escrito |
| No celular os discos se amontoam e gastam 260 px | `palco-8-390-ele.png`. `pagina.css` 802 | Leque parado, 3 atrás e 2 na frente |
| 2,06 MB de imagem para discos de 108 px | `escolhidas/r-*.jpg`, 333 a 453 KB cada | 5 recortes de 480 px, cerca de 35 KB cada |
| Ícone de comprimido ao lado de "Remédio não incluído" | `index.html` 436. `pagina.css` 149 a 156 | No rodapé, só o nome escrito. O símbolo da marca vai para revisão |
| Resposta do cancelamento promete "1 clique". O plano diz 2 toques | `index.html` 417. `plano-final.md`, linha 41 | "Sim. Você cancela pela sua conta." Mais os 7 dias de arrependimento e a regra do anual |
| Painel fechado da sanfona ainda é lido por leitor de tela. "+" vira "×". Títulos sem nível | `pagina.css` 656 a 661. `index.html` 401, 404, 423 | `hidden` junto com `aria-expanded`. "−" quando aberta. `h2` nos títulos, `h3` nas perguntas |
| Chamada final sem preço | `index.html` 423 a 425. `plano-final.md`, linha 23 | Linha de 16 px abaixo do botão: "Questionário e consulta online com médico · Avaliação R$ 79" |
| "Dúvidas" com 40 px e coluna esquerda vazia | `pagina.css` 335 e 648 | Título com 56 px |

## 3. A seção nos mundos

A faixa tem, de cima para baixo: etiqueta da linha e pílula do mundo, título, texto de apoio, botão de 56 px, linha do preço. A arte fica à direita (no celular, abaixo do botão).

| Estado | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Azul `#2340FF` nas duas linhas, letra branca (6,5). Botão lima, letra tinta | 5 recortes em leque, como no quadro. Energia e Peso atrás, com selo "Em breve" | Entrada única: sobem 12 px em 400 ms, um depois do outro. No desktop, acompanham o cursor em até 6 px. Sem órbita | "Comece pela avaliação." · "Você começa por um questionário, antes da consulta online com médico." |
| Cabelo | Verde `#2DBE60`, letra tinta (7,8). Botão tinta, letra branca. Brilho claro atrás da cápsula | Cápsula do capim com pente. 300 px no desktop, 160 px no celular | Balança 3° e volta, 1 vez, em 1,6 s. O capim nunca cresce | "Cabelo: comece pela avaliação." · "Conte no questionário há quanto tempo você notou a mudança." |
| Vida sexual | Coral `#FF4D6D`, letra tinta (5,9). Botão tinta | Cápsula do coração de vidro | 1 pulso no brilho atrás do vidro, em 1,8 s | "Comece pela avaliação, com sigilo." · "Responda no seu tempo, antes da consulta online com médico." O nome do mundo fica só na pílula pequena |
| Sono e mente | Violeta escuro `#5035C6`, letra branca (7,9). Botão branco, letra tinta. Brilho em `#7A5CFF` | Cápsula da lua | Sobe 6 px e pousa, 1 vez, em 2,4 s | "Sono e mente: comece pela avaliação." · "Conte como estão suas noites e seus dias." |
| Energia e hormônios | Âmbar claro `#FFF3CC`, borda de 2 px `#FFB703`, letra tinta (17,0) | Cápsula do sol, com selo "Em breve" | Parada | "Energia e hormônios chega em breve." · "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente." Botão: "Ver cuidados disponíveis" |
| Peso | Água clara `#E0F7F5`, borda de 2 px `#12B5A6`, letra tinta (16,9) | Cápsula da estrada, sem números na fita, com selo "Em breve" | Parada | "Peso chega em breve." · mesmo apoio e mesmo botão |

**Dúvidas.** As 4 atuais são fixas, na mesma posição, nos 6 estados: receita (aberta), remédio, consulta, cancelar. Uma 5ª, do mundo, só entra quando existir uma pergunta real de paciente, aprovada pelo diretor técnico. Não entra pergunta de molde só para preencher.

**As outras 4 cápsulas.** Somem como objeto 3D. Continuam alcançáveis pela pílula "Cabelo · Trocar", que abre a lista dos 5 cuidados e "Ver todos".

## 4. Ele e Ela: a diferença única

**Escolha: candidata D, etiqueta da linha.** Uma etiqueta em forma de pílula, de 36 px de altura, letra de 16 px e peso 700, acima do título da chamada.

| | Ele | Ela |
|---|---|---|
| Texto | "RedePill · Ele" | "RedePill · Ela" |
| Etiqueta | Fundo tinta `#101114`, letra branca (18,9). Borda branca de 1 px sobre azul e violeta | Fundo creme `#FFF4E8`, letra tinta (17,4). Borda tinta de 2 px |
| Faixa, botão, cápsula | Iguais nas duas linhas | Iguais nas duas linhas |
| Foto e texto | Mudam com a linha, como no plano | Mudam com a linha, como no plano |

- Por que D: 3 dos 4 modelos chegaram a ela. Não depende de cor. Não dobra os vídeos 3D. Não briga com as 5 cores de mundo.
- Limite honesto: é discreta. Se o Helio achar pouco, o passo seguinte é a tipografia (candidata B, voto do Neon), que já está em `plano-final.md`, linha 53.
- Recusado: cor da linha nos botões (ideia do Fable). Carbon, Neon e Astra foram contra: ameixa com tangerina sobre verde ou coral junta 3 cores vivas.

## 5. Interação e movimento

1. **Entrada.** Com 30% da faixa na tela, a arte entra uma vez (parte 3) e para. Nada gira sozinho, então não precisa de botão de pausa na seção.
2. **Trocar de mundo.** A pílula "Cabelo · Trocar" (48 px de alvo) abre a lista: 3 cuidados disponíveis, 2 com "Em breve" e "Ver todos". No neutro a pílula diz "Escolher cuidado".
3. **Ao escolher.** A página não pula. O foco fica na pílula. Em 180 ms as outras cápsulas somem e a escolhida ocupa o centro. A faixa troca de cor. O leitor de tela ouve uma vez: "Cabelo selecionado."
4. **Botão final.** Disponível: "Começar avaliação". Em breve: "Ver cuidados disponíveis", que volta ao neutro e rola até a seção 2. Nenhum vídeo abre na seção 8.
5. **Sanfona.** Abre em 380 ms. Várias podem ficar abertas. O foco fica na pergunta.

- **Celular (390 px):** dúvidas → etiqueta e pílula → título e apoio → botão com largura total → preço → arte parada (160 px) → rodapé. Nenhum movimento de mundo.
- **Teclado:** Tab passa por perguntas, pílula do mundo e botão final. Enter ou Espaço abre e escolhe. Esc fecha a lista. Foco visível de 3 px.
- **Movimento reduzido ou pausa:** arte já no lugar, troca sem transição, sanfona sem animação. Tudo continua funcionando.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 recortes de cápsula | Dos quadros fechados da seção 2. Mantêm anel, vidro e sombra. Peso sem números na fita | WebP com transparência, 480 px de largura, cerca de 35 KB cada |
| Leque do neutro | Os 5 recortes montados como no quadro, em versão desktop e celular | CSS. Se ficar ruim, uma imagem única de 780×440 |
| Selo "Em breve" e etiqueta da linha | Duas etiquetas em pílula | CSS, sem imagem |
| Brilho atrás da cápsula | Mancha clara (28% de branco) ou escura (14% de tinta, no âmbar) | CSS, sem imagem |

Nenhum vídeo novo e nenhum ícone novo. A miniatura da própria cápsula serve de ícone.

## 7. Riscos e travas

**Rodapé fixo** (branco, 16 px, igual nos 6 estados e nas 2 linhas). Confirmar cada item com a advogada:
1. Empresa: nome registrado, CNPJ, endereço e CRM-UF da empresa.
2. "Diretor técnico · Médico": nome completo e CRM-UF. Especialidade e RQE (registro de especialista), se houver.
3. Avisos: "Remédio não incluído. A receita depende da avaliação do médico." · "Para maiores de 18 anos." · "Emergência: ligue 192." · "Apoio emocional · CVV 188".
4. Atendimento e contato do encarregado de dados (LGPD).
5. Links: Termos de uso, Privacidade, Preferências de cookies.

**Outros riscos:**
1. **Promessa.** Nada de capim crescendo, fita apertando ou número caindo. "3 minutos" só com medição. "Cancelar quando quiser" tem de bater com o anual em 12 vezes.
2. **Privacidade.** O mundo não entra em endereço, título da aba, pixel nem gravação de sessão. Script de anúncio não roda em página que pode assumir um mundo. Os 5 recortes carregam juntos, para o pedido do arquivo não revelar a escolha. Anúncio cai no neutro na V1.
3. **Tela em público.** "Vida sexual" em letra grande sobre coral constrange. Por isso o título desse mundo não cita o assunto.
4. **Porta falsa.** Quem escolhe Energia ou Peso e só descobre no fim que não abriu perde tempo. O tom claro, o selo e o botão de saída avisam cedo.
5. **Acessibilidade.** Letra branca reprova nas 5 cores de mundo para texto comum (de 1,75 a 4,37). Sanfona e troca de mundo precisam de teste com leitor de tela em aparelho real. Isso não foi feito.

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | A ajustada, depois D com cor nos botões | D: assinatura escrita | D: etiqueta tinta ou creme | B: tipografia | **D, etiqueta.** Maioria. A cor nos botões perdeu por 3 a 1 |
| Órbita no neutro | Manter no desktop | Manter, com pausa | Cortar | Cortar | **Cortar.** O leque do quadro é o que foi aprovado e dispensa botão de pausa |
| Movimento do mundo | Cápsula inteira, por mundo | Inclinação de 2° igual para todos | Curto e próprio de cada mundo | Idem | **Próprio de cada mundo, 1 vez, só desktop** |
| Vídeo de abertura da seção 2 | Queria 1 vez na entrada | Não. No máximo um botão à parte | Cortar | Cortar | **Cortar.** Distrai do botão final |
| Onde fica o seletor | Fila abaixo da faixa | Abaixo da faixa | Pílulas no topo da faixa | Uma pílula "Trocar" | **Uma pílula acima do título.** A troca acontece à vista |
| 5ª dúvida do mundo | Sim (queria até 2) | Sim, 1 | Cortar | Não opinou | **Só com pergunta real.** A de molde dizia o óbvio |
| Faixa neutra em Ela | Perguntou | Azul | Azul | Não opinou | **Azul nas duas.** Vai como pergunta ao Helio |
| Faixa dos "Em breve" | Cor cheia | Cor cheia | Tom claro com borda | Cor cheia | **Tom claro.** Mostra o estado sem depender só do selo |
| Chegada por anúncio | Neutro na V1, testar depois | Neutro. Se for temática, código tratado em sistema próprio | Não opinou | Não opinou | **Neutro na V1** |
| CVV 188 no rodapé | Sempre | Prefere só na triagem | Não opinou | Não opinou | **Linha própria no rodapé.** O Astra aceita esse formato |

**Do Gemini, aceitei:** seletor dentro da faixa, corte da órbita e do vídeo, movimento próprio por mundo, brilho atrás da cápsula, ícone de comprimido fora do rodapé, a frase sobre os R$ 79 sem receita, título discreto em Vida sexual, tom claro nos "Em breve", fita sem números, itens extras do rodapé e corte dos ícones novos.
**Do Gemini, recusei:** a tipografia como diferença única (Neon), porque caixa alta "grita" em tema sensível e pede fonte a mais. Letra de 14 px no preço (os dois), porque o público de Ela tem de 40 a 55 anos: fica 16 px. A lista completa de planos abaixo do botão (Carbon), porque a seção 6 já faz isso.

**Sem solução:** se a etiqueta é "marcante" o bastante. Só o Helio decide.

## 9. Perguntas para o Helio

1. **Ele e Ela:** a etiqueta "RedePill · Ele" e "RedePill · Ela" basta como diferença única? E no neutro, a faixa fica azul nas duas linhas, sem a ameixa?
2. **Dinheiro e prazo:** o que acontece com os R$ 79 se o médico não receitar? O que os "3 minutos" medem? Qual é a regra de cancelamento do anual?
3. **Anúncio:** aceita que o anúncio de cabelo abra a página no neutro na V1, por privacidade?

## Sugestões para o sistema de temas

1. **Quem manda na cor:** o mundo. Sem mundo, a marca (azul e lima), igual nas duas linhas. A linha nunca pinta faixa nem botão: ela assina numa etiqueta.
2. **Cada mundo tem cores de leitura medidas:** fundo de faixa, letra e botão. Sono usa `#5035C6`. "Em breve" usa tom claro, sem movimento e sem botão de avaliação.
3. **Seções de confiança não mudam com o mundo:** rodapé, preço, médico e sigilo. Isso reduz muito as 96 combinações de teste (6 estados × 2 linhas × 8 seções).
4. **Privacidade como regra de carga:** sem script de anúncio onde o mundo pode mudar. Mundo fora de endereço e título. Os arquivos dos mundos carregam juntos.
5. **Movimento:** toca uma vez e para, próprio de cada mundo, só no desktop. Nada cresce nem encolhe. Vídeo só nas seções 1 e 2.
6. **Um controle de troca igual em todas as seções:** a pílula "Mundo · Trocar". Passar o cursor não troca nada. Assunto sensível não vai no título grande.
