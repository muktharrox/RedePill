# Seção 5 · Ele e Ela: revisão independente do Fable

Escrita antes de ler a revisão do Astra. Contrastes calculados pela fórmula da WCAG (regra de acessibilidade; AA pede 4,5 para texto normal e 3 para texto grande ou borda de botão).

> **Errata (acrescentada depois do debate):** o problema 5 da tabela (foco invisível em Ele) está **errado**. O Astra mostrou que `pagina.css` 339 troca o foco do palco para lima, com contraste 4,91 sobre o azul. O resto do texto está como foi escrito na revisão independente.

## Resumo em 5 linhas

1. A seção hoje vende a ideia "o alternador troca tudo". O pedido do Helio é o oposto: quase nada muda entre Ele e Ela.
2. Voto **B (tipografia)**, com um nome mais fácil: **a voz**. Ele fala em manchete. Ela fala em conversa.
3. Motivo central: a cor passa a ser do mundo. Lima e tangerina não se sustentam sobre as cinco cores de mundo (contas abaixo).
4. A seção muda de papel: vira **a porta** (`/`), com as duas metades visíveis e clicáveis. Sai do meio das páginas `/ele` e `/ela`.
5. Na página de aprovação, o palco vira um **provador**: escolhe o mundo e vê Ele e Ela lado a lado.

## a. Crítica da seção atual

**O que funciona e fica**

1. Os dois títulos. "Sem pique, sem sono, sem libido?" e "Não é frescura. É o seu corpo mudando." falam de dor, sem promessa (`index.html` 270 e 282).
2. Os retratos: gente comum, vestida, sorriso leve. Dentro das travas.
3. O alternador grande em forma de cápsula: alvo de 60 px no desktop e 52 px no celular (`pagina.css` 524 e 830).
4. A troca respeita movimento reduzido: sem cortina, aplica na hora (`pagina.js` 266).
5. A composição do quadro de conceito: duas metades lado a lado, mesma grade espelhada.

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A tese da seção contradiz o pedido novo. Ela promete "troca tudo" | `pagina.js` 33 ("O alternador troca tudo") e 36. Captura `prancha-5-1440-ele.png` | Trocar a tese para "Um mundo, duas vozes". A linha deixa de trocar a cor quando há mundo escolhido |
| 2 | O palco mostra um lado por vez. A comparação, que é a razão da seção, some | `pagina.css` 527 e 528 (`.ee-lado { display: none }`). O quadro mostra os dois lados; o palco não | Mostrar as duas metades ao mesmo tempo: 50/50 no desktop, empilhadas no celular |
| 3 | A seção não existe no site real. As listas de seções de `/ele` e `/ela` não têm "Ele e Ela" | `plano-final.md` 65 a 69. A linha 10 diz que `/` é "uma porta de uma tela" | Dar à seção o papel de porta (`/`). Dentro das páginas, sobra só um link "Trocar para Ela" |
| 4 | A cápsula ao vivo parece comprimido. Deitada, 120 px, igual nas duas linhas | `pagina.css` 137 a 144 e 544. Capturas `palco-5-1440-*.png`. No quadro ela é um terrário em pé, com mundos diferentes | Usar a cápsula em pé, com o pôster 3D da seção 2 (`midia/cap-*-fechado.jpg`), 220 px de altura no desktop |
| 5 | Foco do teclado invisível em Ele: contorno azul sobre fundo azul (contraste 1,0) | `--foco: #2340FF` (`pagina.css` 45), contorno na linha 102, fundo azul na 520. Não há regra de foco própria do palco | Anel duplo: 3 px branco por dentro e 3 px tinta por fora. Funciona sobre qualquer cor |
| 6 | O controle é descrito como "Tema do site" e existe duas vezes com o mesmo nome | `index.html` 55 e 263 | No site real são dois links de navegação (`/ele`, `/ela`), com nome "Escolha a linha" |
| 7 | O título de Ele está digitado em maiúsculas no HTML | `index.html` 270 | Digitar em caixa normal e deixar o CSS transformar (a linha 535 já faz isso). Leitor de tela lê melhor |
| 8 | Três decisões do plano não estão no palco: texto base 18 px em Ela, fonte estreita em Ele, palavra em itálico em Ela | Não há regra de tamanho para Ela (corpo 17 px nas duas, `pagina.css` 81). Ele usa largura 105% (linha 535); o plano pede 75 (`plano-final.md` 53). Só Archivo é carregada (`index.html` 10) | Aplicar as três. Elas são justamente a "diferença única" que proponho |
| 9 | O rosto fica pequeno. O retrato vai até a cintura e ocupa metade do arco | Capturas `palco-5-1440-ele.png` e `palco-5-390-ele.png`. O prompt pedia "chest up" (`prompts/05-ele-ela.txt` 4) | Recortar do peito para cima. Rosto com pelo menos 35% da largura do arco |
| 10 | Os retratos têm o fundo colado na foto (azul e creme). Não servem sobre cor de mundo | `r-retrato-ela.jpg` (fundo creme). `pagina.css` 541 e 542 | Refazer com fundo transparente |
| 11 | A cortina cobre a tela toda por 740 ms com a cor da linha | `pagina.js` 268 a 276 | Sem cor de linha, a cortina perde o sentido. Trocar por transição só do título e da foto (ver d) |

Não verifiquei: o comportamento com leitor de tela real, e se a troca de linha anuncia algo por voz (não achei região viva ligada à troca).

## b. A seção nos mundos

Regra que proponho para esta seção: **o fundo é o mesmo nas duas metades**. Só o título, o texto e a foto mudam. Em `neutro` vale a paleta de hoje (ver pergunta 1).

Cor do texto sobre cada mundo (contas feitas):

| Mundo | Cor | Texto branco | Texto tinta `#101114` | Usar |
|---|---|---|---|---|
| Cabelo | `#2DBE60` | 2,43 (reprova) | 7,77 | Tinta |
| Vida sexual | `#FF4D6D` | 3,21 (reprova) | 5,87 | Tinta |
| Sono e mente | `#7A5CFF` | 4,37 (reprova por pouco) | 4,32 (reprova por pouco) | Branco sobre violeta mais escuro `#7052F5` (4,98) |
| Energia e hormônios | `#FFB703` | 1,75 (reprova) | 10,81 | Tinta |
| Peso | `#12B5A6` | 2,57 (reprova) | 7,36 | Tinta |

| Estado | Cor e fundo | Peça 3D | Movimento | Título Ele (manchete) · Título Ela (conversa) · apoio |
|---|---|---|---|---|
| Neutro | Como o quadro aprovado: metade azul `#2340FF`, metade creme `#FFF4E8` | Cápsula em pé sobre a emenda, com os 5 mundos em rodízio lento (pôsteres da seção 2) | Troca de mundo a cada 4 s, só com fusão | "SEM PIQUE, SEM SONO, SEM LIBIDO?" · "Não é frescura. É o seu corpo *mudando*." · "Fale com um médico." / "Um médico escuta o seu caso." |
| Cabelo | Verde nas duas metades, texto tinta | Cápsula do capim e do pente | Vento: o capim ondula, a emenda balança 4 px | "CABELO CAINDO? FALE COM UM MÉDICO." · "Seu cabelo mudou. Vale *conversar*." · "Consulta online com médico." |
| Vida sexual | Coral nas duas, texto tinta | Cápsula do coração de vidro | Pulso: a luz bate duas vezes a cada 1,4 s | "A LIBIDO CAIU? DÁ PARA FALAR DISSO." · "O desejo mudou? Dá para *falar* disso." · "Em sigilo, com médico." |
| Sono e mente | Violeta `#7052F5` nas duas, texto branco | Cápsula da lua e das nuvens | Deriva: nuvens andam 12 px em 8 s | "DORME MAL E ACORDA CANSADO?" · "Noite picada, cabeça *cheia*?" · "Um médico olha o seu caso inteiro." |
| Energia e hormônios (em breve) | Âmbar nas duas, texto tinta, selo "Em breve" | Cápsula do nascer do sol | Subida: o sol sobe 10 px e para | "SEM PIQUE ATÉ PARA O QUE GOSTA?" · "Um cansaço que não *passa*?" · "Em breve. Deixe seu contato." |
| Peso (em breve) | Turquesa nas duas, texto tinta, selo "Em breve" | Cápsula da estrada e da fita | Percurso: um ponto de luz anda na estrada | "O PESO MUDOU?" · "O corpo mudou e a balança *também*?" · "Em breve. Deixe seu contato." |

Notas:
1. Os títulos novos são rascunho. Todos passam pela advogada. Nenhum cita remédio, "testosterona baixa" ou "menopausa" (pendência 3 do plano).
2. Peça 3D: reaproveita os vídeos e pôsteres da seção 2. Nenhum vídeo novo para esta seção.
3. O mundo aparece também por nome e ícone no selo acima do título (exemplo: "MUNDO · CABELO"), nunca só por cor.

## c. Ele e Ela: voto B, "a voz"

**A diferença única: o jeito de falar.** Ele fala em manchete. Ela fala em conversa.

| | Ele (manchete) | Ela (conversa) |
|---|---|---|
| Título | Archivo estreita (largura 75), peso 800, CAIXA ALTA | Archivo normal (largura 100), peso 700, caixa normal |
| Marca própria | Frases de 2 a 4 palavras, pergunta direta | Uma palavra em itálico serifado por título |
| Texto base | 16 a 17 px | 18 px |
| Botão | Texto em caixa alta: "VER LINHA ELE" | Caixa normal: "Ver linha Ela" |

Foto, texto e ordem das seções também mudam, mas isso é conteúdo (são dois produtos), não desenho. O plano já decidiu assim (`plano-final.md` 11).

**Por que não A (metade da cápsula e par de destaque)**

1. O par de destaque reprova sobre as cores de mundo. Tangerina: 1,04 sobre verde, 1,37 sobre coral, 1,86 sobre violeta, 1,34 sobre âmbar, 1,09 sobre turquesa. Lima: 1,85, 2,44, 3,32, 1,33 e 1,95. Botão precisa de 3.
2. São duas diferenças, não uma (cápsula e botões).
3. Dobra a produção 3D. Cada vídeo de cápsula precisaria de versão com cerâmica tinta e versão com cerâmica creme. A seção 2 sozinha iria de 5 para 10 vídeos.
4. Ele com Energia vira tinta com âmbar. Isso é o "preto com dourado" que a trava proíbe.

**Por que não C:** foto e texto aparecem em poucas seções. Em Preços ou Como funciona, não daria para saber em que linha se está. Não é "marcante".

**Por que B funciona nos 5 mundos:** letra não tem matiz. A forma do título é a mesma sobre verde, coral, violeta, âmbar ou turquesa. Serve para quem não distingue cores. Custa zero em 3D. Já estava decidido no plano (linha 53).

**Ponto fraco de B, dito às claras:** é menos chamativo que trocar a cor. Para ficar marcante, o título precisa ser grande (56 px ou mais no desktop, 32 px ou mais no celular) e a regra precisa valer em todos os títulos, rótulos e botões.

**Como aparece nesta seção:** as duas metades têm o mesmo fundo. À esquerda, três linhas estreitas em caixa alta. À direita, duas linhas largas com uma palavra em itálico. É a única seção em que as duas vozes ficam lado a lado.

## d. Interação

1. **Chegada.** As duas metades aparecem juntas, 50/50. A cápsula fica em pé sobre a emenda. Cada metade inteira é um link (`/ele` e `/ela`).
2. **Cursor ou foco numa metade (desktop).** Ela cresce para 60% em 380 ms. O retrato aumenta 4%. A outra metade não escurece (o texto dela continua legível).
3. **Clique ou Enter.** Vai para a linha. A linha fica salva no navegador. O mundo escolhido é mantido.
4. **Troca dentro de `/ele` ou `/ela`.** Link "Trocar para Ela" no cabeçalho e no rodapé. Na troca, o título se redesenha: a largura da letra vai de 75 para 100 em 300 ms e a foto faz fusão. Sem cortina.
5. **Celular (390 px).** Duas faixas empilhadas, cada uma com metade da altura da tela. Rótulo, título de 30 px em até 3 linhas, retrato de 120 px à direita, botão de 48 px. Sem efeito de crescer. Tudo cabe sem rolar.
6. **Teclado.** Dois links na ordem Ele, Ela. Tab anda, Enter abre. Anel de foco duplo (branco e tinta).
7. **Movimento reduzido ou "Pausar movimento".** Sem crescer, sem laço da cápsula (fica o pôster), troca na hora.
8. **Leitor de tela.** Bloco de navegação "Escolha a linha". Cada link lê: "Linha Ele. Sem pique, sem sono, sem libido? Fale com um médico."

Na página de aprovação, o palco ganha uma fileira de 6 botões (Neutro e os 5 mundos) acima das metades. O Helio troca o mundo e vê as duas vozes sobre a mesma cor.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Retrato Ele recortado | Peito para cima, fundo transparente, camiseta cinza. Luz neutra, para servir em 6 fundos | WebP com transparência, 800×1000, até 60 KB |
| Retrato Ela recortado | Igual. **Trocar a blusa mostarda**: ela some sobre o âmbar de Energia (contraste perto de 1,3). Usar cru ou jeans | Igual |
| Itálico serifado reduzido | Só as letras usadas nas palavras em destaque | Fonte WOFF2, até 12 KB |
| Textos | 12 títulos (6 estados × 2 linhas) e 6 textos de apoio, revisados pela advogada | Arquivo de texto |
| Cápsula do neutro | Reaproveitar os 5 pôsteres da seção 2 em rodízio. Nada novo | — |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título novo insinuar resultado ou citar hormônio | Advogada revisa os 12 títulos. "Energia e hormônios" sem citar testosterona ou menopausa |
| Regulação | Retrato feito por IA em peça de divulgação médica (Res. CFM 2.454/2026, citada em `compilado-negocio.md` 5.3) | Levar à advogada. No site final, foto real com autorização |
| Regulação | Cápsula deitada parece comprimido | Só cápsula em pé, com mundo visível |
| Privacidade | O mundo escolhido fica gravado e aparece na próxima visita, em computador da casa | Guardar o mundo só durante a visita. A linha pode ficar gravada |
| Privacidade | Endereço com o segmento vaza para o pixel de anúncio | Ler o parâmetro, guardar, limpar o endereço e só então carregar pixel |
| Desempenho | A porta tem duas fotos grandes | Dois retratos de até 60 KB. Sem vídeo na porta em 4G: pôster parado |
| Acessibilidade | Caixa alta cansa em texto longo | Caixa alta só em título de até 8 palavras, rótulo e botão |
| Marca | "RedePill" ao lado de "Ela" (pendência 4 do plano). A porta é onde o nome mais pesa | Decidir o nome antes de publicar a porta |
| Estereótipo | "Homem grita, mulher conversa" | Testar com 5 pessoas de cada público. Oferecer link "Não sei qual escolher" |

## g. Sugestões para o sistema de temas

1. **Uma cor manda por vez.** Sem mundo: a cor é da linha. Com mundo: a cor é do mundo. A linha nunca usa cor própria dentro de um mundo.
2. **A linha vira um conjunto de regras de letra**, não de cor: largura, caixa, peso, tamanho base. No código, `data-linha` só mexe nisso e no conteúdo. Hoje a página usa `data-tema` (`index.html` 2); renomear.
3. **Cada mundo declara a cor do texto junto com a cor de fundo.** Branco reprova sobre as cinco. Sono precisa de violeta mais escuro (`#7052F5`).
4. **Mundo "Em breve" não tematiza o site todo.** Pinta só o Topo e o cartão. O botão vira "Avise-me". Preços e Como funciona ficam neutros, para não vender o que ainda não existe.
5. **Selo do mundo fixo no cabeçalho**, com ícone, nome e um "×" para voltar ao neutro. Cuidado técnico: `data-mundo` já é usado em peças do Topo (`index.html` 110 a 115); o atributo geral deve ficar só no `<html>`.

## h. Perguntas para o Helio

1. **Sem segmento escolhido, Ele e Ela continuam com as cores de hoje** (azul com lima, ameixa com tangerina) ou viram uma paleta só? Recomendo manter: já está aprovado e some assim que a pessoa escolhe um mundo.
2. **A seção 5 pode virar a porta do site** (as duas metades clicáveis) e sair do meio das páginas `/ele` e `/ela`?
3. **Diferença pela letra é marcante o bastante para você?** Se houver dúvida, montamos um teste lado a lado: letra (B) contra metade colorida da cápsula (A), no mundo Cabelo.
