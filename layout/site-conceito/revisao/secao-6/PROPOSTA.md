# Seção 6 · Preços: proposta de melhoria

Rodadas feitas: Fable (revisão e réplica), Astra 6.2 (3 rodadas), Gemini Carbon e Gemini Neon (1 avaliação cada). Nenhuma falhou.
**(pendente)** = depende dos sócios ou da advogada. Nada foi testado com usuários, em 4G real ou com leitor de tela.

## Resumo

1. A seção vira **duas etapas**: "Primeira avaliação · R$ 79" e "Depois, acompanhamento · R$ 150 por mês". Um botão só.
2. O **Anual sai do destaque**. No lançamento não aparece. Se entrar em teste, vem com o total (R$ 1.440) e a regra de saída.
3. As três garantias de hoje **não foram aprovadas por ninguém**. Viram "condições", e só aparecem as aprovadas.
4. Os degraus saem. A **cápsula do mundo fica grande e parada**, sobre uma base de acrílico, ao lado dos preços.
5. O preço **não muda com o mundo nem com a linha**. Ele e Ela diferem só na tipografia do título (candidata B, 3 votos de 4).

## 1. O que funciona hoje e fica

1. O título "Preço claro, sem surpresa" e a frase "A mensalidade paga o médico. O remédio é à parte." (`index.html:298-299`).
2. Fundo branco e cifra grande em tinta `#101114`, com algarismos de mesma largura (`pagina.css:574`).
3. "Receita digital, se indicada": o "se indicada" evita promessa de resultado.
4. O terrário ao lado da oferta, como no quadro `06-precos.jpg`.
5. Preços visíveis sem clique e sem cadastro.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | Três "planos" lado a lado, mas é um caminho: avaliação primeiro, assinatura depois. Três botões iguais levam ao mesmo lugar. | `index.html:312, 326, 341`; `pagina.js:531` | Duas etapas numeradas e um botão: "Começar minha avaliação". |
| 2 | As garantias aparecem como promessa firmada. Faltam meio, valor e momento. "1 clique" contradiz "2 toques". | `index.html:347-351`; `plano-final.md:24, 41, 90` | Condições vêm de um arquivo de configuração. Só as aprovadas aparecem. "Devolução se o médico não indicar" sai até haver parecer. |
| 3 | O Anual é o destaque e o foco inicial. O compilado pede mensal na primeira versão, sem fidelidade. | `index.html:331`; `pagina.js:425`; compilado, linhas 424 e 441 | Lançar com avaliação e mensal. Anual só como teste. |
| 4 | "12x R$ 120 por mês" sem total e sem regra de saída, com "Cancele em 1 clique" logo abaixo. | `index.html:334-335, 350` | No teste: "R$ 1.440 por ano em 12 parcelas de R$ 120", com renovação e saída escritas no cartão. |
| 5 | Não diz quando cada valor é cobrado nem o que inicia a mensalidade. | `index.html:299, 306`; `plano-final.md:23` (anamnese antes de pagar) | Uma caixa com a regra de cobrança **(pendente)**. Ver seção 5, passo 2. |
| 6 | Inclusos repetidos 3 vezes (9 linhas) e errados na avaliação. Falta a tabela "rótulo" do plano. | `index.html:307-340`; `plano-final.md:58, 89` | Avaliação com descrição própria. Uma tabela só: "Inclui" e "Fica fora". |
| 7 | Cápsula de 28 × 64 px: o mundo não aparece e ela lembra comprimido. No celular cai sobre os cartões. | `pagina.css:585`; `palco-6-390-ele.png` | Cápsula real de 168 × 280 px no desktop. Recorte do domo de 88 × 88 px no celular. Sem salto. |
| 8 | Degraus de 56, 124 e 196 px parecem gráfico em que o Anual custa mais. | `pagina.css:559-561`; `palco-6-1440-ele.png` | Degraus saem. Sobra uma base de acrílico sob a cápsula. |
| 9 | O cartão inclina com o cursor, até com "Pausar movimento" ligado. | `pagina.js:451-457` | Tirar a inclinação. |
| 10 | Título em `<p>`, botões com o mesmo nome, "12x" sem texto falado. Larguras fixas cortam texto em 360 px. | `index.html:298, 312, 334` | Título de nível correto, texto oculto com o total, cartões de largura fluida (mínimo 280 px). |

## 3. A seção nos mundos

Regra: **preço, cobertura, título e condições são iguais nos seis estados.** Fundo `#FFFFFF`, texto e cifras em `#101114`. Vistos sempre em verde `#0A7F55`. A cor do mundo aparece só na cápsula, na base de acrílico (18% da cor) e no ícone ao lado do nome. Nenhum texto sobre cor de mundo.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Branco. Base em névoa `#F2F4F7`. Detalhe em tinta | Cápsula de vidro com luz suave e um chão mínimo, sem elemento de mundo | Parada | "Preço claro, sem surpresa" · "Veja quanto custa a primeira avaliação e quanto custa continuar." |
| Cabelo | Branco. Base em verde `#2DBE60` a 18%. Traço do ícone em `#16793B` | Capim e pente | Parada. Ao trocar de mundo, a imagem troca em 200 ms | Mesmo título · "Você escolheu: Cabelo · Trocar" · "O preço é o mesmo em todos os cuidados abertos." **(pendente)** |
| Vida sexual | Branco. Base em coral `#FF4D6D` a 18% | Coração de vidro | Igual | Mesmo título · mesma frase, com "Vida sexual" |
| Sono e mente | Branco. Base em violeta `#7A5CFF` a 18% | Lua e nuvens | Igual | Mesmo título · mesma frase, com "Sono e mente" |
| Energia e hormônios | Branco. Base em âmbar `#FFB703` a 18%. Traço em `#9A6300` | Sol entre morros, cápsula fechada | Igual | Aviso: "Energia e hormônios abre em breve. Estes preços valem hoje para:" e três botões: Cabelo, Vida sexual, Sono e mente |
| Peso | Branco. Base em turquesa `#12B5A6` a 18%. Traço em `#0B7A70` | Fita-estrada, sem números legíveis | Igual | Mesmo aviso, com "Peso" |

O aviso de "Em breve" usa névoa `#F2F4F7` com borda de 1 px em tinta. Tocar num dos três botões troca o mundo e libera o botão principal.

## 4. Ele e Ela: a diferença única

**Escolha da seção: B, tipografia dos títulos.** Votos: Fable B, Astra B (trocou de D para B no debate), Neon B, Carbon D.

| Item nesta seção | Ele | Ela |
|---|---|---|
| Título | "PREÇO CLARO, SEM SURPRESA": Archivo estreita, caixa alta, peso 800 | "Preço claro, sem *surpresa*": Archivo larga, peso 700, uma palavra em itálico serifado |
| Cifras, condições, botão | Mesmo desenho | Mesmo desenho |
| Texto base | 17 px | 17 px |
| Cor, cápsula, estrutura | Iguais | Iguais |

- Foto e texto mudam por serem conteúdo. O nome da linha segue escrito no seletor.
- A fonte serifada só carrega em `/ela`.
- **Reserva, se o Helio achar B discreta demais:** a D do Carbon. A metade opaca da cápsula e as superfícies de apoio mudam de temperatura (Ele: tinta `#101114` e névoa fria. Ela: creme `#FFF4E8`). Não briga com os mundos, mas pede duas versões de cada cápsula.

## 5. Interação e movimento

1. **Chegada.** Título, as duas etapas e as cifras aparecem prontos. Nenhuma cifra anima.
2. **Regra de cobrança, numa caixa em névoa `#F2F4F7`:** "Você paga R$ 79 depois de responder o questionário. A mensalidade só começa se o médico indicar e você confirmar." **(pendente: é a regra que o Astra e o Neon pedem; os sócios precisam confirmar)**
3. **Rótulo.** Uma tabela: "A mensalidade inclui" (4 itens, **pendente**) e "Fica fora" (remédio: você compra na farmácia que escolher).
4. **Botão único.** "Começar minha avaliação", em tinta, 52 px de altura. Abre o funil com o mundo já escolhido e editável.
5. **Condições.** De zero a três frases aprovadas, cada uma com valor, meio e momento.
6. **Teste com Anual.** Um segundo cartão, só de comparação, sem marcar nada. A escolha entre Mensal e Anual acontece no pagamento.
7. **Mundo "Em breve".** O botão principal fica desligado até a pessoa tocar num cuidado aberto.

- **Desktop 1440 px:** duas colunas. À esquerda (300 px), a cápsula de 168 × 280 px sobre a base de acrílico de 220 × 28 px. À direita, as duas etapas lado a lado, com uma seta entre elas.
- **Celular 390 px (e 360 px):** uma coluna, margens de 16 px. Recorte do domo de 88 × 88 px ao lado do título. Etapas empilhadas. Cartões crescem com o texto.
- **Teclado:** Tab passa por "Trocar", pelos botões de cuidado (se houver) e pelo botão principal. Foco com contorno de 3 px em tinta.
- **Leitor de tela:** título como título de seção. O Anual é lido como "12 parcelas de 120 reais, total de 1.440 reais".
- **Movimento reduzido:** nada muda, porque a seção já é parada. A troca de imagem deixa de ter transição.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 cápsulas em estúdio branco | Novo render com fundo transparente. Recortar das atuais deixa contorno colorido no vidro (as atuais têm fundo de cor, como `r-cabelo.jpg`) | WebP 336 × 560 px, até 40 KB cada |
| 1 cápsula neutra | Vidro, luz suave, chão mínimo. Testar se não parece remédio | Mesmo formato |
| 6 recortes do domo | Só a parte de vidro, com o anel de metal na borda de baixo, para o celular | WebP 176 × 176 px |
| 5 ícones de mundo | Capim, coração, lua, sol, estrada. Servem ao site todo | SVG 24 px |
| Tabela de conteúdo aprovada | Preços, inclusos, fica fora, condições. Uma fonte só para a página e o pagamento | Arquivo de configuração |
| Quadro novo da seção | Duas etapas e cápsula grande, desktop e celular, para o Helio aprovar | 2 imagens |

Nenhum vídeo. Os arquivos de imagem usam nomes neutros (`m1.webp` a `m5.webp`), sem o nome do cuidado.

## 7. Riscos e travas

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | "Devolução se o médico não indicar" lida como serviço gratuito (compilado 7.12, pergunta 17) | Fora da página até o parecer |
| Ética médica | "Cobrança só depois da aprovação" pode parecer honorário preso à receita (alerta do Carbon; não verifiquei os artigos que ele cita) | Levar à advogada. Trocar "aprovação" por "consulta" no texto |
| Regulação e consumidor | O abatimento dos R$ 79 pode ser lido como promoção de ato médico ou venda casada (alerta dos dois Gemini; não verifiquei) | Levar à advogada junto com a garantia |
| Consumidor | Anual sem regra de saída e sem regra dos 7 dias depois da consulta (pergunta 20) | Anual só entra com as duas regras escritas |
| Privacidade | O mundo vaza por endereço, pixel, gravação de sessão, nome de arquivo e descrição da cobrança no cartão | Mundo só no navegador. Cobrança e fatura sem o nome do cuidado |
| Regulação | Alguns remédios pedem receita de controle especial. "Receita digital" sozinha pode frustrar | Frase aprovada pelo diretor técnico em "Fica fora" |
| Acessibilidade | Verde, turquesa e âmbar reprovam como cor de ícone sobre branco (2,43, 2,57 e 1,75 para 1) | Vistos em `#0A7F55`. Traço de ícone em tom escuro |
| Travas do briefing | Cápsula pequena parece comprimido (RDC 96/2008) | Tamanhos mínimos da seção 5. No celular, só o domo |

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Degraus de acrílico | Manter 2 degraus | Tirar | Tirar | Tirar | **Tirar.** 3 contra 1. Cedi: em CSS não reproduzem o vidro e ocupam altura. |
| Lugar da cápsula no desktop | No degrau | Cabeçalho, 96 × 162 px | Coluna própria, 168 × 280 px, sobre base | Cabeçalho, 96 × 162 px | **Coluna própria (Carbon).** Vale para a oferta toda, como o Astra pede, e mantém o 3D grande que o Helio elogiou. |
| Cápsula no celular | 56 × 96 px | 56 × 96 px | Recorte do domo 88 × 88 px | 64 × 110 px | **Recorte do domo.** Mostra o mundo e não tem forma de comprimido. Testar. |
| Anual na página | Cartões de marcar | Cartões de marcar | De marcar, com bolinha visível | Só comparação | **Só comparação (Neon).** A escolha é do pagamento. Evita medo de assumir R$ 1.440 no primeiro clique. |
| Movimento do mundo | Um gesto de 600 ms | Um gesto de 400 ms | Nenhum | Nenhum | **Nenhum.** Imagem parada não ondula. Confiança pede quietude. |
| Ele e Ela | B | B | D (temperatura) | B | **B.** D do Carbon fica de reserva. |
| Cor no neutro | Paleta da linha | Igual nas duas linhas | Filete azul ou ameixa | Igual nas duas linhas | **Igual nas duas linhas, nesta seção.** No site todo, segue aberto. |
| Cápsula neutra | Vidro com luz | Paisagem sem segmento | 5 esferas coloridas | Vidro com luz | **Vidro com luz e chão mínimo.** Esferas lembram grânulos de remédio (`estilo.txt`). |
| Tamanho do texto | 16 e 18 px | Não tratou | 16 e 18 px | Um só, 17 px | **17 px nas duas.** O plano previa 18 px em Ela (`plano-final.md:54`): pergunta de sistema. |
| "Provisório" | Rodapé | Junto da cifra | Rodapé | Não tratou | **Rodapé.** Vale só para o conceito. |

**Do Gemini, aceitei:** vistos em `#0A7F55` e tons escuros para traço (os dois); cortar os gestos de movimento (os dois); nomear os cuidados abertos no "Em breve" (os dois); a coluna da cápsula com base de acrílico, o recorte do domo, os cartões fluidos e o render em estúdio branco (Carbon); o Anual só como comparação, os nomes neutros de arquivo e a fonte de Ela carregada só em `/ela` (Neon).

**Do Gemini, recusei:**
1. As contas do Carbon para o Anual ("R$ 1.361 em 12x de R$ 113,42"). É regra de negócio inventada. Fica a pergunta: como o abatimento entra no Anual.
2. As cinco esferas na cápsula neutra (Carbon). Motivo na tabela.
3. O aviso de "Em breve" em âmbar (os dois). No mundo Energia, ele se confunde com a cor do mundo.
4. "Cobrança discreta na fatura" só em Vida sexual (Carbon). Se for verdade, vale para todos e entra nas condições **(pendente)**.
5. O preço no botão (Neon). O botão abre o questionário, não o pagamento.

## 9. Perguntas para o Helio

1. **Lançamos só com avaliação (R$ 79) e mensal (R$ 150), e deixamos o Anual para teste?** Os quatro modelos apontam para isso.
2. **O que a mensalidade cobre, em quatro linhas?** Ela vale para todos os cuidados abertos? E a mensalidade começa sozinha depois da consulta, ou a pessoa confirma?
3. **Qual política os sócios e a advogada aprovam?** Destino dos R$ 79 se o médico não indicar, abatimento, reserva no cartão ou Pix, e cancelamento em 1 clique ou 2 toques.

## Sugestões para o sistema de temas

1. **Três eixos: mundo, linha e oferta.** Preço, condições, texto legal e CRM vêm de uma fonte só e nunca mudam com o tema.
2. **Duas cores por mundo:** a de preenchimento (a atual) e uma escura para traço e ícone, com contraste de 4,5 para 1 sobre branco. Nenhum texto sobre a cor de preenchimento. Foco e seleção sempre em tinta.
3. **Seção de confiança é parada:** fundo branco, um objeto, um detalhe de cor, nenhum movimento do mundo.
4. **Curiosidade não é escolha.** Abrir uma cápsula não troca o tema. "Trocar" e "Ver todos" ficam sempre à vista. Em mundo "Em breve", a oferta é sempre a dos cuidados abertos.
5. **Privacidade além do endereço:** o mundo fica fora de pixel, gravação de sessão, nome de arquivo e descrição de cobrança.
6. **Ele e Ela:** tipografia só nos títulos, mesmo tamanho de texto nas duas linhas. Decidir o que o neutro faz com a cor de Ela.
