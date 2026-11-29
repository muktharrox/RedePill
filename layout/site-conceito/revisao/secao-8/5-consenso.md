# Seção 8 · Fechamento: consenso Fable e Astra (depois de 2 rodadas)

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`.
Onde não houve acordo, está marcado como **divergência** e repetido na tabela do fim.
Contraste medido pela fórmula da WCAG (regra de acessibilidade). AA pede 4,5 para texto comum e 3,0 para texto grande e para borda de botão.

## a. Crítica da seção atual

**Fica:** a ordem dúvidas, chamada, rodapé. A primeira dúvida aberta, que diz "Não" antes do botão. O botão de linha inteira da sanfona, com 68 px. O rodapé branco, fora da faixa. A órbita lenta de 48 s no neutro.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | Rodapé legal incompleto | `index.html` 435 a 439. Compilado, linhas 804 e 909 | Ver "Rodapé fixo" abaixo |
| 2 | "Leva 3 minutos" sem medição e sem dizer o que mede | `index.html` 424. Funil em `plano-final.md`, linhas 35 a 38 | "O questionário inicial leva cerca de 3 minutos", só depois de medir. Até lá: "Você começa respondendo a um questionário." |
| 3 | As 5 cápsulas viraram discos de 108 px, sem nome, e "Em breve" tem o mesmo destaque | `pagina.css` 672 a 678. Capturas do palco | Recortes de cápsula inteira, sem aro. 5 juntas só no neutro. Selo "Em breve" escrito |
| 4 | No celular os discos se amontoam e ocupam 260 px | `palco-8-390-ele.png`. `pagina.css` 802 | Sem órbita. Composição parada, 3 atrás e 2 na frente |
| 5 | 2,06 MB de imagem para discos de 108 px | `escolhidas/r-*.jpg`, 333 a 453 KB cada | Recortes em WebP de 320 e 640 px |
| 6 | Resposta do cancelamento promete "1 clique". O plano diz 2 toques | `index.html` 417. `plano-final.md`, linha 41 | "Sim. Você cancela pela sua conta." Mais a regra de cobrança do mensal e do anual, quando aprovada |
| 7 | Sanfona: painel fechado ainda é lido, "+" vira "×", títulos sem nível | `pagina.css` 656 a 661. `index.html` 401, 404, 423 | `hidden` junto com `aria-expanded`. "−" quando aberta. `h2` nos dois títulos, `h3` nas perguntas |
| 8 | Chamada final sem preço | `index.html` 423 a 425. `plano-final.md`, linha 23 | "Avaliação R$ 79" junto ao botão, depois de confirmar o preço |
| 9 | "Dúvidas" pequena, coluna esquerda vazia | `pagina.css` 335 e 648 | Título com 56 px. Sem frase de apoio |

**Rodapé fixo** (branco, 16 px, igual nos 6 estados e nas 2 linhas):
1. Nome registrado do estabelecimento, CNPJ e CRM-UF da empresa.
2. "Diretor técnico · Médico": nome completo e CRM-UF. Especialidade e RQE (registro de especialista), se houver.
3. "Remédio não incluído. A receita depende da avaliação do médico."
4. "Não use em emergência. Ligue 192 (SAMU)." Em linha própria: "Apoio emocional · CVV 188" (**divergência leve**, ver tabela).
5. Links: Termos de uso, Privacidade e Preferências de cookies.

## b. A seção nos mundos

Acordo: **a faixa final inteira fica na cor do mundo.** O Fable abandonou a ideia das duas metades (lembrava comprimido e tirava força do mundo). Dúvidas e rodapé ficam brancos.

| Estado | Cor e fundo da faixa | Peça 3D | Movimento | Título · texto de apoio |
|---|---|---|---|---|
| Neutro | Como hoje: azul `#2340FF` em Ele, ameixa `#4B1D6B` em Ela. Letra branca | 5 cápsulas inteiras, 150 a 230 px | Órbita de 48 s, só no desktop, com botão de pausa | "Comece pela avaliação." · linha do tempo do questionário |
| Cabelo | Verde `#2DBE60`, letra tinta (7,8) | Cápsula do capim com pente, 300 px | Inclina até 2°, uma vez, em até 2 s. O capim nunca cresce | "Quer conversar sobre queda de cabelo?" · "Conte no questionário quando você percebeu a mudança." |
| Vida sexual | Coral `#FF4D6D`, letra tinta (5,9) | Cápsula do coração de vidro | Mesma inclinação única | "Vida sexual também é assunto de médico." · "Comece contando o que você quer conversar com o médico." |
| Sono e mente | Violeta escuro `#5035C6`, letra branca (7,9). Vidro em `#7A5CFF` | Cápsula da lua | Mesma inclinação única | "Como têm sido suas noites?" · "Conte como você dorme e como se sente durante o dia." |
| Energia e hormônios | Âmbar `#FFB703`, letra tinta (10,8) | Cápsula do sol, selo "Em breve" | Parada | "Energia e hormônios · Em breve" · "A avaliação deste cuidado ainda não está disponível." Botão: "Ver cuidados disponíveis" |
| Peso | Turquesa `#12B5A6`, letra tinta (7,4) | Cápsula da estrada, selo "Em breve" | Parada | "Peso · Em breve" · mesmo apoio e mesmo botão |

**Dúvidas (acordo):** 4 fixas, sempre na mesma posição: receita (aberta), remédio, consulta, cancelar. Com mundo escolhido entra uma 5ª, no fim, com o nome e o ícone do mundo.
- Cabelo: "Posso conversar sobre queda de cabelo na consulta online?" · "Sim. Na consulta online com médico, ele avalia o seu caso e orienta o próximo passo."
- Vida sexual e Sono e mente: mesmo molde, trocando o assunto.
- Energia e Peso: "Já posso começar por este cuidado?" · "Ainda não. Veja os cuidados que já têm avaliação."
- Gravidez e amamentação (Ela): fica na triagem do funil, não vira pergunta aqui.
- Todo texto passa pelo diretor técnico antes de publicar.

**As outras 4 cápsulas (acordo):** somem como objeto 3D em 180 ms. Continuam num **seletor parado**, abaixo da faixa: ícone, nome e, se for o caso, "Em breve". O seletor é o único controle que troca o mundo. As cápsulas são enfeite (fora do foco e da leitura). "Ver todos" volta ao neutro. "Em breve" pode ser visto, mas nunca segue para a avaliação.

## c. Ele e Ela

**Acordo:** a cerâmica da cápsula 3D fica branca nas duas linhas. A cor do mundo é igual nas duas linhas. A linha aparece por escrito, antes do botão: **"RedePill Ele"** ou **"RedePill Ela"**, 28 px no desktop e 24 px no celular, acima do título da chamada. Isso é a candidata **D** do Astra.

**Divergência:** o Fable acha que só a assinatura não é "marcante" e soma o **par de cor da linha nos controles** (botão principal, ícone da dúvida aberta, etiqueta da assinatura). O Astra votou D puro: botão tinta ou branco, igual nas duas linhas.

Tabela do Fable para o botão (todos os valores passam em 3,0 na borda e em 4,5 na letra):

| Fundo da faixa | Botão em Ele | Borda | Botão em Ela | Borda |
|---|---|---|---|---|
| Cabelo, Vida sexual, Energia, Peso | Fundo tinta, letra lima (14,4) | 5,9 a 10,8 | Fundo ameixa, letra tangerina (5,3) | 3,9 a 7,1 |
| Sono e mente `#5035C6` | Fundo lima, letra tinta (14,4) | 6,0 | Fundo tangerina, letra tinta (8,1) | 3,4 |
| Neutro | Lima sobre azul, como hoje | 4,9 | Tangerina sobre ameixa, como hoje | 5,3 |

Regra proposta para o site todo: **o mundo pinta o cenário. A linha assina e pinta os controles. Sem mundo escolhido, a linha pinta a faixa, como hoje.**

## d. Interação

1. **Entrada no neutro.** A composição já aparece montada. No desktop, a órbita começa quando a faixa entra na tela e para fora dela. Há um botão "Pausar animação" de 44 px junto à arte.
2. **Escolha no seletor** (clique, toque, Enter ou Espaço). A página não pula. O foco fica no seletor. Em 180 ms as outras 4 somem e a escolhida vai ao centro, com 300 px. A faixa troca de cor. O leitor de tela ouve uma vez: "Cabelo selecionado."
3. **Movimento do mundo.** A cápsula inclina até 2° uma vez, em até 2 s, e para. Nada abre ao focar o botão final (**divergência** sobre abrir uma vez na entrada, ver tabela).
4. **Botão final.** Disponível: "Começar avaliação" e, abaixo, "Avaliação R$ 79". Em breve: "Ver cuidados disponíveis", sem tempo e sem preço.
5. **Sanfona.** Abre em 380 ms. Enter e Espaço. Foco fica na pergunta. Várias podem ficar abertas.

- **Celular (390 px):** dúvidas → assinatura, título, apoio → botão com largura total → arte → seletor → rodapé. Neutro: 5 cápsulas paradas, 3 atrás e 2 na frente. Mundo escolhido: 160 px para a peça. Seletor em 2 linhas, alvos de 48 px.
- **Teclado:** Tab passa por perguntas, botão final, pausa e seletor, nessa ordem. Ordem do seletor igual à da seção 2. Foco visível de 3 px.
- **Movimento reduzido ou pausa:** tudo parado no quadro final. Troca de mundo sem transição. Tudo continua funcionando.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 recortes de cápsula | Dos quadros fechados da seção 2. Mantêm anel, contorno do vidro e sombra | WebP com transparência, 320 e 640 px |
| Composição neutra do celular | Os 5 recortes montados em 3 + 2. Tentar em CSS. Se ficar ruim, uma imagem única | CSS ou WebP 780×440 |
| 5 ícones de mundo | Capim, coração, lua, sol, estrada. Traço de 1,9 px | SVG |
| Selo "Em breve" | Etiqueta em pílula | CSS |

Nenhum vídeo novo. As 5 camadas animáveis do Astra saíram (ele abandonou).

## f. Riscos

1. **Regulação.** Rodapé e textos dependem do diretor técnico e da advogada. Nada de capim crescendo, fita apertando ou número caindo. "3 minutos" só com medição. "Cancelar quando quiser" precisa bater com a regra do anual em 12 vezes.
2. **Privacidade.** O mundo não entra em endereço, parâmetro, título da aba, pixel nem gravação de sessão. **Script de anúncio não roda em página que pode assumir um mundo**, porque qualquer script lê `data-mundo`. A escolha fica na memória do navegador até o consentimento. Consequência: a conversão de anúncio é medida no servidor, sem o pilar.
3. **Chegada por anúncio.** Para a V1: cai na linha (`/ele` ou `/ela`), no neutro, e a pessoa escolhe na página (`plano-final.md`, linhas 33 a 36). Custo: anúncio de cabelo abre página sem cabelo. O Fable cedeu para a V1 (ver tabela).
4. **Desempenho.** Recortes leves, carregados perto da tela, com espaço reservado. Nenhum vídeo na seção.
5. **Acessibilidade.** Letra branca reprova nas 5 cores de mundo para texto comum (verde 2,43, coral 3,21, violeta 4,37, âmbar 1,75, turquesa 2,57). Por isso: letra tinta em 4 mundos e violeta escurecido em Sono. Não verificamos leitor de tela nem teclado em aparelho real.

## g. Sugestões para o sistema de temas

1. **Quem manda na cor:** o mundo. Sem mundo, a linha. Com mundo, a linha só assina (e, para o Fable, pinta os controles).
2. **Cada mundo tem cores de leitura medidas:** vidro, fundo de faixa, letra sobre a faixa, foco. Sono usa fundo `#5035C6`. O nome do mundo sempre aparece escrito, com ícone.
3. **Conhecer não é escolher.** Cursor e foco só exploram. Só uma ação clara ("Escolher Cabelo") troca o mundo e preenche o objetivo do funil. Trocar Ele e Ela mantém o mundo. Voltar ao neutro limpa o objetivo.
4. **Disponibilidade é uma regra só.** O mesmo estado controla selo, 5ª dúvida e destino do botão em todas as seções. "Em breve" pode ser visto, nunca iniciado.
5. **Seções de confiança não mudam com o mundo.** Rodapé, preço, médico e sigilo são iguais nos 6 estados. Isso corta o teste de 96 combinações (6 mundos × 2 linhas × 8 seções) para poucas.

## h. Perguntas para o Helio

1. **Ele e Ela:** basta a assinatura escrita "RedePill Ele" e "RedePill Ela", ou você quer também a cor da linha nos botões?
2. **Anúncio:** aceita que o anúncio de cabelo abra a página no neutro (mais seguro para a privacidade), ou quer chegar já no mundo e levar isso à advogada?
3. **Textos que dependem de você:** o que os "3 minutos" medem, o preço junto ao botão final (R$ 79) e a regra de cancelamento do anual.

## Divergências que sobraram

| Tema | Fable | Astra | Situação |
|---|---|---|---|
| Ele e Ela | D mais o par de cor nos controles | D puro: só a assinatura escrita | **Aberta.** Vai para o Helio |
| Abrir a cápsula (vídeo da seção 2) | Uma vez, ao entrar na tela, só no desktop e com conexão boa. O Helio gostou desse efeito | Sem vídeo. No máximo um botão "Ver animação" à parte | **Aberta** |
| Chegada por anúncio | Neutro na V1. Depois, testar chegada no mundo, com aval da advogada | Neutro sempre | Resolvida para a V1 |
| CVV 188 no rodapé | Sempre, em linha própria | Prefere só na triagem. Aceita a linha própria | Resolvida com ressalva |
| Frase de apoio ao lado de "Dúvidas" | Queria uma frase | Sem frase, título com 56 px | Resolvida: sem frase |
| Faixa em duas metades | Abandonou | Faixa inteira na cor do mundo | Resolvida |
| Dúvida de gravidez em Ela | Abandonou a 6ª pergunta | Triagem | Resolvida |
