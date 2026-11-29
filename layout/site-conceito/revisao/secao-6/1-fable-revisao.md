# Seção 6 · Preços: revisão independente do Fable

Lido: BRIEFING, `index.html` 295 a 354, seletores da seção em `pagina.css` (548 a 588, 790 a 792, 836) e `pagina.js` (421 a 459, 531, 636), prompt e quadro `06-precos`, as 6 capturas, `plano-final.md`, `COORDENACAO-3D.md` e o compilado (2.3, 3.8, 3.9, 3.10, 4.5, 5.2, 5.3, 7.4, 7.12, 9.3).
Não verifiquei: a página rodando no navegador (só capturas e código) e leitor de tela.

## a. Crítica da seção atual

**O que funciona e fica**

1. O título "Preço claro, sem surpresa" e a frase "A mensalidade paga o médico. O remédio é à parte." (`index.html:298-299`). É a regra do compilado 3.8, dita em 10 palavras.
2. Fundo branco, número grande em tinta, preço com algarismos de mesma largura (`pagina.css:574`). Leitura imediata.
3. Três valores sempre à vista. Nada escondido atrás de aba.
4. "Receita digital, se indicada": o "se indicada" protege contra promessa de resultado.
5. Movimento reduzido já tratado: sem salto quando `semMov()` (`pagina.js:438`).

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A seção mostra três "planos" lado a lado, mas são um caminho: todo mundo paga a Avaliação e depois escolhe Mensal ou Anual. Os três botões "Começar" levam ao mesmo lugar. | `index.html:312, 326, 341`; `pagina.js:531` ("No site real, leva à avaliação"); compilado 4.5 ("avaliação de entrada... abatida") | Um botão só: "Começar pela avaliação · R$ 79". Rótulos nos degraus: "1 · Todo mundo começa aqui", "2 · Depois, mês a mês", "ou · Ano com desconto". Mensal e Anual viram escolha (dois cartões de marcar, os dois visíveis). |
| 2 | O destaque (cor cheia, degrau mais alto, cápsula, botão de acento) empurra o Anual. O compilado manda o contrário na V1: "plano mensal na V1", "sem fidelidade", anual "como opção com desconto e não como padrão". | `index.html:331-341`; `pagina.js:425` (`planoAtual = 2`); compilado 3.8 (linha 424) e 3.9 (linha 441) | Mensal marcado por padrão. O Anual mantém o selo "20% de economia", sem cor cheia, até os sócios decidirem. |
| 3 | "12x R$ 120 por mês" não diz o total nem o compromisso. E "Cancele em 1 clique" fica logo abaixo de um plano de 12 parcelas. É a surpresa que o título nega. | `index.html:334-335, 350`; compilado 7.12, pergunta 20 (anual com multa ainda sem parecer) | No cartão Anual: "Total R$ 1.440 em 12 parcelas no cartão" e a regra de saída, quando existir. |
| 4 | A lista de inclusos é idêntica nos três cartões (9 linhas para 3 informações) e está errada na Avaliação: "Médico e retornos" não é o que a entrada entrega. Faltam "todos os tratamentos no mesmo plano" e o que fica fora. O plano final pedia uma "tabela rótulo honesta" e "4 linhas de incluso". | `index.html:307-311, 321-325, 336-340`; `plano-final.md:58, 89`; compilado 4.5 (linha 561) | Uma lista só, em formato de rótulo, abaixo dos degraus: "A mensalidade paga" (4 itens) e "Fica fora" (remédio, exame de laboratório). Cada cartão fica com nome, preço e uma linha. |
| 5 | As três garantias são promessas sem dono. "Devolução se o médico não indicar" pode ser lida como serviço médico grátis. "Cobrança só depois" e "Devolução" se anulam: se só cobra depois, não há o que devolver. "1 clique" contradiz "cancelar em 2 toques". | `index.html:348-350`; `plano-final.md:24, 41, 90`; compilado 3.10 e 7.12 (pergunta 17) | Garantias saem de um arquivo de configuração, cada uma com estado (aprovada ou pendente). A seção só mostra as aprovadas e funciona com 0, 2 ou 3. Reserva que não depende de parecer: "7 dias para desistir", "Aviso 3 dias antes de cada cobrança", "Mensal sem fidelidade" (compilado 3.8 e 3.9). |
| 6 | A cápsula ao vivo tem 28 × 64 px, deitada e girada. Nesse tamanho não se vê mundo nenhum: parece um comprimido. O quadro mostra um terrário de uns 105 × 190 px. | `pagina.css:585` (`--pw: 64px`, `rotate(-90deg)`); `palco-6-1440-ele.png` contra `06-precos.jpg`; prompt, linha 9 ("never as a pill") | Cápsula como imagem do mundo, em pé, 64 × 108 px no mínimo, apoiada no degrau ao lado do cartão. |
| 7 | No celular a cápsula cai sobre a borda de baixo do cartão Mensal. A seção mede 1.558 px (quase duas telas) para três cartões quase iguais. | `palco-6-390-ele.png` e `palco-6-390-ela.png`; `pagina.js:428` (`alvoSalto`); `pagina.css:790-792` | Celular sem cápsula saltadora. Cartões curtos (nome, preço, uma linha: cerca de 120 px cada) e a lista de inclusos uma vez. Meta: até 900 px de altura. |
| 8 | Os degraus viraram colunas chapadas de 56, 124 e 196 px. Parecem gráfico de barras em que o Anual "custa mais". Sobra um vazio de uns 230 px acima da Avaliação. | `pagina.css:551, 553-561`; `palco-6-1440-ele.png` | Degraus de 36, 72 e 108 px, com topo translúcido e sombra colorida. `margin-top` da escada de `clamp(80px, 8vw, 112px)` para 48 px. |
| 9 | O cartão inclina até 10 graus com o cursor. Em preço, inclinar o número atrapalha a leitura e não informa nada. | `pagina.js:455-456` | Tirar a inclinação. Manter só a subida de 8 px. |
| 10 | Leitor de tela: três botões com o mesmo nome; "12x R$ 120" sem texto falado; o selo vem antes do nome do plano; título em `<p>`. | `index.html:298, 312, 332-334` | Texto oculto "12 parcelas de 120 reais, total de 1.440 reais". Selo depois do nome. Título como `h2`. |

## b. A seção nos mundos

Minha regra para esta seção: **o preço não muda com o mundo, e isso é a mensagem.** O compilado pede "um plano base, com preço único" (3.8) que cobre "todos os pilares" (4.5). O que muda por segmento é o que fica fora (remédio, exames, talvez consulta presencial a cada 180 dias), e esses valores ainda não existem.

O mundo entra em três lugares, e só neles:

1. **Uma linha com nome e ícone do mundo:** "O mesmo plano vale para Cabelo e para os outros tratamentos."
2. **A cápsula do mundo**, parada, no degrau.
3. **Cor em detalhe:** acrílico dos degraus, ícones de visto e contorno do cartão marcado.

Nunca texto sobre cor de mundo. Contraste que calculei: branco sobre verde 2,4:1, turquesa 2,6:1, coral 3,2:1, violeta 4,4:1 (todos abaixo de 4,5). Tinta sobre violeta dá 4,3:1, também abaixo. O violeta não aceita texto pequeno de nenhuma cor.

| Mundo | Cor e fundo | Peça 3D | Movimento (uma vez, ao entrar) | Título e apoio |
|---|---|---|---|---|
| Neutro | Branco. Degraus na cor da linha (hoje azul e lima, ou ameixa e tangerina) | Cápsula de vidro com luz, sem mundo definido | Degraus sobem 240 ms cada, em sequência | "Preço claro, sem surpresa" · "A mensalidade paga o médico. O remédio é à parte." · "Um plano só para todos os tratamentos." |
| Cabelo | Branco. Degraus em verde `#2DBE60` a 25%, 55% e 100% | Cápsula do capim com pente | O capim balança uma vez (2 graus, 600 ms) | Mesmo título · "O mesmo plano vale para Cabelo e para os outros tratamentos." |
| Vida sexual | Branco. Degraus em coral `#FF4D6D` | Cápsula do coração de vidro | A luz do coração acende e apaga uma vez (800 ms) | Mesmo título · mesma frase, com "Vida sexual" |
| Sono e mente | Branco. Degraus em violeta `#7A5CFF` | Cápsula da lua e nuvens | A nuvem desliza 6 px (1.200 ms) | Mesmo título · mesma frase, com "Sono e mente" |
| Energia e hormônios (em breve) | Branco. Degraus em âmbar `#FFB703` | Cápsula do nascer do sol | O sol sobe 8 px (900 ms) | Mesmo título · "Energia e hormônios ainda não abriu. O plano será este." Botão: "Avisar quando abrir" (sem cobrança) |
| Peso (em breve) | Branco. Degraus em turquesa `#12B5A6` | Cápsula da fita-estrada | Um brilho percorre a estrada (900 ms) | Igual a Energia, com "Peso" |

Título, preços, garantias e rodapé são **iguais em todos os mundos**. Em seção de confiança, o que não muda é o que dá confiança.

## c. Ele e Ela

**Voto: B (tipografia) para o site todo.** Foto e texto mudam de qualquer jeito, porque são conteúdo.

Motivos:
1. A cor passa a ser do mundo. O par lima e tangerina da candidata A briga com ela: lima ao lado do verde de Cabelo, tangerina ao lado do coral e do âmbar.
2. A candidata A muda a metade opaca da cápsula. Isso dobra a produção 3D: 10 vídeos na seção 2 em vez de 5, e o mesmo em toda peça nova.
3. Tipografia não depende de cor (daltonismo) e aparece em toda seção, inclusive nas brancas.
4. Custo de desempenho baixo: a Archivo é uma fonte variável só. O itálico serifado de Ela é um arquivo a mais, só com as letras usadas.

Nesta seção:

| Item | Ele | Ela |
|---|---|---|
| Título | "PREÇO CLARO, SEM SURPRESA", Archivo estreita, caixa alta, peso 800 | "Preço claro, sem *surpresa*", Archivo larga, peso 700, "surpresa" em itálico serifado |
| Preço | Algarismos estreitos, peso 800 | Algarismos largos, peso 700 |
| Texto base | 16 px | 18 px (`plano-final.md:54`) |
| Cor, cápsula, degraus | Iguais | Iguais |

No neutro, sem mundo escolhido, a paleta da linha continua (azul e lima, ameixa e tangerina): ela faz o papel de "mundo da linha". Ao escolher um mundo, a cor da linha sai e a tipografia fica.

## d. Interação

1. **Entrada.** Os três degraus sobem em sequência (240 ms cada, 80 ms de intervalo), uma vez. Os números não animam: preço que conta até o valor é o oposto de "sem surpresa".
2. **Escolha.** Mensal vem marcado. Clicar ou tocar em Mensal ou Anual marca o cartão: contorno de 3 px na cor do mundo e subida de 8 px. Sem inclinação.
3. **A conta aparece.** Uma linha abaixo dos degraus muda com a escolha: "Hoje: R$ 79 · 1ª mensalidade: R$ 71 · Depois: R$ 150 por mês". No Anual: "12 parcelas de R$ 120 · Total R$ 1.440". A regra do abatimento no Anual precisa ser confirmada.
4. **Cápsula.** No desktop, a cápsula do mundo (64 × 108 px) pula para o degrau marcado em 420 ms. Para caber, o cartão cai de 86% para 76% da largura do degrau.
5. **Um botão.** "Começar pela avaliação · R$ 79", abaixo da conta.

- **Celular (390 px):** cartões empilhados e curtos, na ordem Avaliação, Mensal, Anual. Sem cápsula saltadora: uma cápsula de 56 × 96 px ao lado do título. Botão com 52 px de altura e largura total.
- **Teclado:** Mensal e Anual formam um grupo de opções. Tab entra no grupo, setas trocam, Tab segue para o botão. Foco com contorno de 3 px.
- **Leitor de tela:** a linha da conta avisa a mudança sem roubar o foco (`aria-live="polite"`).
- **Movimento reduzido:** sem subida, sem salto, sem movimento do mundo. Só o contorno e a troca do texto.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 6 cápsulas em fundo branco | As 5 cápsulas-mundo e 1 neutra, em pé, fechadas, com sombra suave. As atuais têm fundo colorido (`r-cabelo.jpg` é verde). | WebP 480 × 800, até 35 KB cada |
| 5 ícones de mundo | Capim, coração, lua, sol, estrada. Traço de 2 px. Servem ao site todo. | SVG 24 px |
| Degraus de acrílico | Em CSS, pintados pela variável de cor do mundo. Sem imagem nova. | CSS |
| Quadro novo da seção | A estrutura nova (um botão, escolha Mensal ou Anual, rótulo), desktop e 390 px, para o Helio aprovar. | 2 imagens |
| Fonte serifada de Ela | Só o itálico, só as letras usadas. | WOFF2, até 20 KB |

Não proponho vídeo nesta seção.

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | "Devolução se o médico não indicar" lida como serviço gratuito (Res. CFM 2.336, art. 11) | Só publicar com parecer (compilado 7.12, pergunta 17) |
| Consumidor | Anual em 12x com "cancele em 1 clique" ao lado. Cobrança é a maior queixa do setor (compilado 3.8 e 9.3) | Total e regra de saída no cartão, ou tirar o Anual da V1 |
| Regulação | Estimar o custo do remédio por mundo leva a citar remédio (RDC 96/2008) | Dizer só "remédio à parte, na farmácia que você escolher" |
| Privacidade | Botão que leva o mundo no endereço (`?mundo=cabelo`) entrega o segmento ao pixel | Mundo guardado só no navegador. Endereço e evento de compra iguais em todos os mundos |
| Acessibilidade | Texto sobre violeta, verde ou turquesa reprova no contraste | Nesta seção, nenhum texto sobre cor de mundo |
| Desempenho | Seis imagens de cápsula | Carregar só a do mundo ativo, com `loading="lazy"` |

## g. Sugestões para o sistema de temas

1. **Lista de conteúdo travado.** Preço, garantias, texto legal e CRM não mudam com mundo nem com linha. Vêm de um arquivo só (`marca.config.ts`, já previsto em `plano-final.md:12`).
2. **Regra de contraste escrita.** Em seção branca, nenhum texto sobre cor de mundo. O violeta nunca recebe texto abaixo de 24 px.
3. **Orçamento de movimento por tipo de seção.** Desejo: assinatura completa do mundo. Confiança: um gesto na entrada, até 1.200 ms, sem repetição.
4. **O neutro tem duas versões** (Ele e Ela), com a paleta da linha. O mundo substitui essa paleta. A tipografia da linha fica sempre.
5. **"Em breve" nas seções de confiança:** o site pode vestir o mundo, mas todo botão de compra vira "Avisar quando abrir", sem cobrança.

## h. Perguntas para o Helio

1. **O plano Anual entra no lançamento?** O compilado (3.8 e 3.9) recomenda só o mensal na primeira versão, sem fidelidade. Sem o Anual, a seção fica com dois degraus.
2. **A Avaliação de R$ 79 é a primeira cobrança de todo mundo?** E o abatimento vale também no Anual? Disso sai a linha "Hoje R$ 79 · 1ª mensalidade R$ 71".
3. **Quais das três garantias os sócios e a advogada já aprovaram?** Enquanto não houver resposta, posso trocar pelas três que não dependem de parecer (7 dias para desistir, aviso antes de cada cobrança, mensal sem fidelidade)?
