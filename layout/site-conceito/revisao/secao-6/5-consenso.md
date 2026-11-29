# Seção 6 · Preços: consenso Fable e Astra (depois de 2 rodadas)

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`.
O que está marcado **(pendente)** depende dos sócios ou da advogada. As divergências que sobraram estão no fim. Dois pontos da proposta (degraus e lugar da cápsula) são uma síntese nova do Fable, que o Astra ainda não ratificou.

## Correções de fato aceitas no debate

| Quem errou | Erro | Correto |
|---|---|---|
| Fable | "Inclina até 10 graus" | Até 5 graus para cada lado no eixo Y e 4 no X (`pagina.js:453-456`) |
| Fable | "Cápsula deitada" | Ela aparece em pé, com cerca de 28 × 64 px (`pagina.css:585`) |
| Fable | "O violeta não aceita texto de nenhuma cor" | Tinta `#101114` dá 4,32:1 e reprova. Preto puro `#000000` dá 4,80:1 e passa. Como o site usa tinta, a regra prática não muda |
| Fable | "Candidata A dobra a produção 3D" | É risco, não certeza. Depende de a cor da cerâmica estar gravada no vídeo |
| Fable | "Cobrança só depois e devolução se anulam" | Podem coexistir: reserva no cartão é liberada, Pix pago é devolvido. O problema é não dizer meio, valor e momento |
| Fable | "Exame de laboratório fica fora" | Não está decidido. O compilado só fala em "pedidos de exame" |
| Fable | "Três garantias de reserva prontas" | Também pedem validação (os 7 dias depois da consulta estão na pergunta 20 da advogada) |
| Fable | "A seção mede 1.558 px no celular" | Esse é o palco. A prancha inteira mede 2.956 px |
| Astra | Chave que troca o preço no lugar | Abandonada: os dois preços ficam sempre visíveis |
| Astra | Tarja escrita como diferença de Ele e Ela (D) | Abandonada: voto em B |
| Astra | Cápsula neutra com cinco motivos | Abandonada: uma paisagem só, sem segmento |

## a. Crítica da seção atual

**Fica:** título "Preço claro, sem surpresa"; frase "A mensalidade paga o médico. O remédio é à parte."; fundo branco; preço grande em tinta; "Receita digital, se indicada"; o terrário ao lado da oferta, como no quadro.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | Três "planos" lado a lado, mas é um caminho: avaliação primeiro, assinatura depois. Três botões iguais. | `index.html:312, 326, 341`; `pagina.js:531` | Duas etapas com título: "Primeira avaliação" e "Depois, acompanhamento". Um botão: "Começar minha avaliação". |
| 2 | As garantias aparecem como promessa firmada. Faltam meio, valor e momento. "1 clique" contradiz "2 toques". | `index.html:347-351`; `plano-final.md:24, 41, 90` | Condições vêm de configuração. Só aparecem as aprovadas. Cada uma diz o valor em jogo e o que a pessoa vê no extrato (cartão, Pix, os R$ 79). |
| 3 | O Anual é o destaque e o foco inicial. O compilado pede mensal na primeira versão. | `index.html:331`; `pagina.js:425`; compilado, linha 424 | Lançamento com avaliação e mensal. Anual só como teste, com Mensal marcado. |
| 4 | "12x R$ 120 por mês" sem total nem regra de saída. | `index.html:334-335` | "R$ 1.440 por ano em 12 parcelas de R$ 120" e "R$ 360 a menos que 12 mensalidades", com renovação e saída escritas. |
| 5 | Lista de inclusos repetida 3 vezes e errada na avaliação. Falta a tabela "rótulo". | `index.html:307-340`; `plano-final.md:58, 89` | Avaliação com descrição própria. Uma tabela só para a assinatura: "Inclui" e "Fica fora". |
| 6 | Cápsula de 28 × 64 px: não se vê o mundo, lembra comprimido. No celular cai sobre os cartões. | `pagina.css:585`; `palco-6-390-ele.png` | Imagem real do mundo, parada, 96 × 162 px (desktop) e 56 × 96 px (celular). Sem salto. |
| 7 | Degraus de 56, 124 e 196 px parecem gráfico em que o Anual custa mais (leitura plausível, não testada com usuários). | `pagina.css:559-561` | Nenhuma opção de assinatura ganha altura. Ver "Estrutura". |
| 8 | Inclinação do cartão, que continua com movimento reduzido. | `pagina.js:451-457` | Tirar a inclinação. |
| 9 | Leitor de tela: título em `<p>`, botões com o mesmo nome, "12x" sem texto falado. | `index.html:298, 312, 334` | Título de nível correto. Texto oculto com o total. |

## Estrutura proposta

1. **Cabeçalho.** Título, frase de apoio e uma linha com o nome do mundo.
2. **Etapa 1 · Primeira avaliação.** "R$ 79" (provisório, escrito junto da cifra). "Questionário, análise dos exames que você já tem e consulta online com médico." Se aprovado: "Valor abatido na 1ª mensalidade."
3. **Etapa 2 · Depois, acompanhamento.**
   - Lançamento: um cartão, "R$ 150 por mês", "sem fidelidade" **(pendente)**.
   - Teste com Anual: dois cartões de marcar, sempre visíveis, Mensal marcado. Desktop: 336 px cada, 16 px entre eles. Celular: 326 px, empilhados, 12 px entre eles, área inteira tocável.
4. **Rótulo, uma vez só.** "A mensalidade inclui" (4 itens, **pendente**) e "Fica fora" (remédio: você escolhe a farmácia; os outros itens são **pendentes**).
5. **A conta.** "Hoje: R$ 79 · 1ª mensalidade: R$ 71 · Depois: R$ 150 por mês" **(pendente: abatimento integral)**.
6. **Botão único** e, abaixo, as condições aprovadas.

**Degraus (síntese do Fable, a ratificar):** dois degraus para duas etapas. Degrau baixo (40 px) sob a avaliação. Degrau alto (88 px) e largo sob o acompanhamento, com Mensal e Anual na mesma altura. No celular, uma base de acrílico de 8 px sob cada etapa.

## b. A seção nos mundos

Regra comum: **preço, cobertura, título e condições não mudam com o mundo.** Fundo `#FFFFFF`, texto e cifras em `#101114`. A cor do mundo entra no interior da cápsula, no acrílico, nos ícones de visto e num filete de 3 px junto ao nome do mundo. Nenhum texto sobre cor de mundo (branco reprova em todas: âmbar 1,75, verde 2,43, turquesa 2,57, coral 3,21, violeta 4,37).

| Mundo | Cor do detalhe | Peça 3D | Movimento (uma vez, até 600 ms) | Linha de apoio abaixo do título |
|---|---|---|---|---|
| Neutro | Cor da linha (em aberto, ver divergências) | Terrário com uma paisagem sem segmento: chão e horizonte | Parado | "Veja quanto custa a primeira avaliação e quanto custa continuar." |
| Cabelo | `#2DBE60` | Capim e pente | Uma ondulação do capim | "Você pode começar por Cabelo. A mensalidade também cobre os demais cuidados disponíveis." **(pendente: cobertura)** |
| Vida sexual | `#FF4D6D` | Coração de vidro | Um pulso suave de luz | "Você pode começar por Vida sexual. O acompanhamento tem o mesmo preço." |
| Sono e mente | `#7A5CFF` | Lua e nuvens | Uma nuvem desliza 4 px | "Você pode começar por Sono e mente. O acompanhamento tem o mesmo preço." |
| Energia e hormônios | `#FFB703` | Sol entre morros | A luz sobe uma vez | "Energia e hormônios · Em breve." Tabela com o título "Preços dos cuidados disponíveis". Botão "Ver cuidados disponíveis". |
| Peso | `#12B5A6` | Fita-estrada | Um reflexo percorre a curva | "Peso · Em breve." Mesmo tratamento de Energia. |

O movimento acontece só depois de a pessoa escolher o mundo, nunca em repetição. As cifras nunca animam.

## c. Ele e Ela

**Voto dos dois: B, tipografia dos títulos, para o site todo.** Foto e texto mudam por serem conteúdo. O nome da linha segue escrito no seletor, por acessibilidade.

| Item nesta seção | Ele | Ela |
|---|---|---|
| Título | "PREÇO CLARO, SEM SURPRESA": Archivo estreita, caixa alta, peso 800 | "Preço claro, sem *surpresa*": Archivo larga, peso 700, uma palavra em itálico serifado |
| Texto base | 16 px | 18 px (`plano-final.md:54`) |
| Cifras e condições | Mesmo desenho nas duas linhas, para comparar | Mesmo desenho |
| Cor, cápsula, estrutura | Iguais | Iguais |

## d. Interação

1. **Chegada.** Título, avaliação, abatimento e mensalidade legíveis de imediato, antes de qualquer cadastro. O aviso do remédio vem antes do botão.
2. **Escolha (só no teste com Anual).** Tocar em Mensal ou Anual marca o cartão: contorno de 3 px e nada mais. Total e regra de renovação aparecem no próprio cartão.
3. **A conta.** A linha "Hoje, 1ª mensalidade, depois" muda com a escolha e é anunciada uma vez ao leitor de tela.
4. **Começar.** O botão abre o funil com o mundo já escolhido e editável. Antes do cartão, o funil repete valor, data e próxima cobrança.

- **Celular 390 px:** uma coluna, margens de 16 px, cápsula de 56 × 96 px ao lado do título, botão de largura total.
- **Teclado:** Tab chega ao grupo, setas trocam Mensal e Anual, Tab segue ao botão. Alvos de 44 × 44 px no mínimo.
- **Movimento reduzido ou "Pausar movimento":** imagem parada desde o início. Sem inclinação, sem salto.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 recortes de cápsula | Derivados das cápsulas de estúdio, em fundo branco, com emenda metálica e sombra de contato | 112 e 192 px de largura, WebP |
| 1 cápsula neutra | Paisagem sem segmento. Testar se ainda parece terrário a 56 px | Mesmos tamanhos |
| Tabela de conteúdo aprovada | Avaliação, abatimento, inclusos, custos externos, periodicidade, cancelamento. Uma fonte só para a página e para o pagamento | Arquivo de configuração |
| 5 ícones de mundo | Para a linha com o nome do mundo. Servem ao site todo | SVG 24 px |
| Quadro novo da seção | Estrutura em duas etapas, desktop e 390 px, para aprovação | 2 imagens |

Nenhum vídeo novo nesta seção.

## f. Riscos

1. **Regulação.** "Devolução se o médico não indicar" pode ser lida como serviço gratuito (pergunta 17 da advogada). Garantia nunca ligada a resultado. Sem estimar preço de remédio.
2. **Cobrança.** É a maior queixa do setor (compilado 3.8 e 9.3). Anual sem total e sem regra de saída repete o erro dos concorrentes.
3. **Privacidade.** Mundo fora do endereço, de parâmetros de campanha, de eventos de pixel e de gravação de sessão. Imagens servidas no próprio domínio.
4. **Desempenho.** Só a imagem do mundo ativo, carregada perto da tela, com espaço reservado. Desempenho real em 4G: não verificamos.
5. **Acessibilidade.** Teclado, leitor de tela e ampliação a 200%: não verificamos.

Três lacunas que o Astra apontou na rodada 2, sem resposta ainda:
1. A aprovação do médico inicia a assinatura sozinha, ou a pessoa confirma em outro passo?
2. Como o Pix renova (Pix Automático ainda não confirmado, `plano-final.md:92`)?
3. O que acontece se o médico faltar ou atrasar?

## g. Sugestões para o sistema de temas

1. **Três eixos, não dois:** mundo, linha e oferta. Uma troca visual nunca recalcula preço. Preço, condições, texto legal e CRM vêm de uma fonte só.
2. **Curiosidade não é escolha.** Abrir uma cápsula para olhar não troca o tema. Só uma ação explícita ("Escolher Cabelo") troca.
3. **Duas saídas sempre visíveis:** "Trocar cuidado" e "Ver todos" (volta ao neutro e mantém a posição de leitura).
4. **Regra das seções de confiança:** fundo branco, preço em tinta, um objeto e um detalhe de cor. Nenhum texto sobre cor de mundo. Um gesto de movimento, sem repetição.
5. **"Em breve":** o site pode vestir o mundo, mas a oferta é sempre a dos cuidados abertos. Sem preço e sem pagamento para cuidado futuro.

## h. Perguntas para o Helio

1. **Lançamos com avaliação e mensal, e deixamos o Anual para teste?** Os dois revisores recomendam que sim.
2. **Quais são os quatro itens que a mensalidade cobre?** Ela vale para todos os cuidados abertos? Quem paga a realização dos exames e uma eventual consulta presencial?
3. **Qual política os sócios e a advogada aprovam?** O que acontece com os R$ 79 se o médico não indicar; reserva no cartão ou Pix; cancelamento; e se a aprovação do médico já inicia a mensalidade.

## Divergências que sobraram

| Tema | Fable | Astra | Estado |
|---|---|---|---|
| Degraus de acrílico | Ficam como dois degraus para duas etapas (40 e 88 px). Mensal e Anual na mesma altura. Sem eles a seção vira tabela comum e perde o 3D. | Saem. Títulos de etapa bastam. Base de acrílico de 8 px só sob o terrário. A escada não foi aprovada em separado pelo Helio (a prancha está "Sem resposta"). | Aberta. A síntese de dois degraus é nova e vai à rodada 3. |
| Cápsula no desktop | Apoiada no degrau do acompanhamento, com sombra de contato, como no quadro. No celular, no cabeçalho. | No cabeçalho nas duas larguras, à direita do título. Identifica o mundo de toda a oferta, sem se prender a um plano. | Aberta. |
| Cor do neutro em Ela | A paleta da linha continua no neutro (ameixa e tangerina) e sai quando há mundo. | Na rodada 1 usou `#2340FF` no neutro, sem tratar de Ela. | Não debatida a fundo. É decisão do sistema, não desta seção. |
| Custo da candidata A | Risco de dobrar a produção 3D. | Não demonstrado. | Sem efeito no voto: os dois escolhem B. |
