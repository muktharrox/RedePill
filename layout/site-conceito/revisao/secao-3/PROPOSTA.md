# Seção 3 · Como funciona: proposta de melhoria

Rodaram: Fable, Astra (3 rodadas), Gemini Carbon e Gemini Neon. Nenhuma falha de execução.
Ninguém abriu a página no navegador. Toque, rolagem e teclado foram lidos no código e nas capturas.

## Resumo

1. A cápsula passa a andar **em pé**, num **trilho aberto**. Deitada no tubo ela parece comprimido.
2. Os passos seguem o **plano**: Você responde · A IA organiza · Consulta online com médico · Receita, se houver indicação médica.
3. **Sai o controle deslizante.** No computador a cápsula segue a rolagem. No celular ela fica grande e parada no topo, e só a luz desce pelo trilho.
4. Nos mundos, o fundo é a **cor clara do mundo**, com texto e linhas em tinta. Sem enfeites no trilho.
5. Ele e Ela deu **empate**: Fable e Astra votam na letra dos títulos (B). Carbon e Neon votam em tinta e papel da linha (D). O Helio decide.

## 1. O que funciona hoje e fica

1. As quatro estações em fila, ligadas por vidro. A ordem se entende antes de ler.
2. O aviso "A assinatura não garante receita. Quem decide é o médico." (`index.html` 203).
3. A lista numerada e a coluna vertical no celular (`palco-3-390-ele.png`).
4. Os objetos sem remédio: celular, estetoscópio, documento.
5. O fundo de cor cheia do quadro. O vidro precisa de cor para aparecer.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | Cápsula deitada no tubo parece comprimido. No celular vira faixa branca | Quadro; `pagina.css` 468 (126 x 55 px) e 778 (`rotate(90deg)`) | Cápsula sempre em pé, trilho aberto, faixa própria para a viagem |
| 2 | Os passos não seguem o plano. A IA sumiu. "Analisa" parece leitura de formulário. O momento do pagamento não aparece | `index.html` 208 a 211; `plano-final.md` 71 e funil (linhas 29 a 43) | Sequência do plano. Pagamento entra depois da resposta do Helio (pergunta 2) |
| 3 | Rolagem e controle disputam a posição da cápsula | `pagina.js` 351, 359 e 626 | Tirar o controle |
| 4 | "Pausar movimento" não para a cápsula | `pagina.js` 338 a 361 não consulta `semMov()` | Em pausa ou movimento reduzido: deslocamento de 0 px |
| 5 | Passos a 62% parecem desligados. Em Ela a legenda dá 3,79:1 (mínimo 4,5:1). Sem JavaScript, os quatro ficam apagados | `pagina.css` 464 e 465; `pagina.js` 348; `palco-3-1440-ela.png` | Texto sempre a 100% em `#101114`. Estação alcançada ganha contorno de 3 px |
| 6 | A cápsula some atrás das redomas e o tubo cruza os ícones | `pagina.css` 438, 444 e 467; `palco-3-1440-ele.png` | Trilho na altura das bases. A cápsula para em frente da redoma |
| 7 | Palco plano (ícone de linha) contra quadro 3D de estúdio | `palco-3-1440-ele.png` contra o quadro | Quatro objetos 3D. Vidro da redoma em CSS |
| 8 | O viajante mostra um nascer do sol: é o mundo de Energia, "Em breve" | Prompt, linha 9; `pagina.css` 141 a 143 | A cápsula mostra o mundo escolhido |
| 9 | Falta "Começar avaliação" no palco | Quadro; `index.html` 215 a 218 | Botão com altura mínima de 52 px, visível desde a entrada |
| 10 | "Responda em 3 minutos" e "Retorno todo mês" sem confirmação. Título do celular não pode quebrar | `index.html` 208 e 211; `pagina.css` 772 (`nowrap`) | Tirar os dois prazos. Tirar o `nowrap` |

## 3. A seção nos mundos

**Passos (iguais em todos os mundos e nas duas linhas)**

| # | Título | Legenda | Objeto |
|---|---|---|---|
| 1 | Você responde | muda por mundo (tabela abaixo) | Celular com lista marcada, sem palavras |
| 2 | A IA organiza | "Organiza suas respostas para o médico. Não decide nada. Você pode recusar." | Cartões arrumados. Redoma menor: 120 px |
| 3 | Consulta online com médico | "Um médico com CRM avalia o seu caso." | Estetoscópio e crachá em branco. Redoma maior: 156 px |
| 4 | Receita, se houver indicação médica | "O médico também pode pedir exames ou consulta presencial." | Folha com a marca "Exemplo", sem QR |

- Trecho entre 3 e 4: **tracejado** em tinta (3 px, traço de 8, vão de 6), com a etiqueta "Se houver indicação".
- Texto sempre em `#101114`. Trilho, contorno e tracejado também em tinta. A cor cheia do mundo fica só na luz.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Lima `#C8F031` se o Helio escolher B. Papel da linha (névoa ou creme) se escolher D | Cápsula neutra do site, em pé | Redoma sobe 4 px e ganha contorno | "Como funciona" · "Você conta o que quer conversar com o médico." |
| Cabelo | Fundo `#9BE8B4` (texto 13,12:1). Luz `#2DBE60` | Cápsula do capim | A cápsula inclina 3 graus na chegada, uma vez | Rótulo "CABELO" com ícone · "Você conta o que mudou no seu cabelo." |
| Vida sexual | Fundo `#FFB3C0` (11,20:1). Luz `#FF4D6D` | Cápsula do coração de vidro | A cápsula pulsa uma vez (escala 1,04) | Rótulo "VIDA SEXUAL" · "Você conta o que quer conversar sobre a sua vida sexual, no seu ritmo." |
| Sono e mente | Fundo `#C4B5FF` (10,25:1). Luz `#7A5CFF` | Cápsula da lua | A cápsula sobe 4 px e assenta, uma vez | Rótulo "SONO E MENTE" · "Você conta como andam o seu sono e a sua cabeça." |
| Energia e hormônios | Não tematiza a seção enquanto for "Em breve". Fica o mundo atual ou o neutro | Só prévia no cartão da seção 2 | Nenhum | Nenhum texto de passo |
| Peso | Igual a Energia. Quando abrir: estrada só dentro da cápsula, trilho contínuo, sem número | Só prévia no cartão da seção 2 | Nenhum | Nenhum texto de passo |

- O título "Como funciona" e o aviso da receita não mudam.
- Os fundos claros foram calculados, não testados em tela.

## 4. Ele e Ela: a diferença única

**Escolha desta seção: B, a letra dos títulos, sem a palavra em serifa.** Placar: 2 a 2.

| Linha | Nesta seção |
|---|---|
| Ele | "COMO FUNCIONA": Archivo estreita (largura 75), peso 800, caixa alta. Vale para o título, os números e os títulos dos passos |
| Ela | "Como funciona": Archivo larga (largura 100), peso 700, caixa baixa. Mesmos lugares |

- Uma fonte só, com duas larguras. Nenhum arquivo a mais.
- Cápsula, trilho, cores e textos são iguais nas duas linhas.
- O seletor do cabeçalho mostra "Ele" e "Ela" por extenso.

**A alternativa com 2 votos (D, do Carbon e do Neon):** a linha manda na tinta e no papel. Ele: tinta `#101114` e névoa `#F2F4F7`. Ela: ameixa `#4B1D6B` e creme `#FFF4E8`. Nesta seção mudariam a cor do título e a cor do botão.

| | B, letra | D, tinta e papel |
|---|---|---|
| A favor | É forma, serve para daltônico. Não mistura cor com os mundos | Aparece na página toda, não só em título. Mantém ameixa e creme da Ela |
| Contra | Risco de clichê de gênero. Menos presente em tabela e cartão | Preto contra ameixa escuro é diferença pequena em botão. Ameixa é cor e encosta no violeta de Sono |

## 5. Interação e movimento

1. **Entrada:** lista completa, texto a 100%, botão "Começar avaliação" já visível.
2. **Computador (768 px ou mais):** cápsula de 84 x 112 px, em pé, numa faixa de 112 px abaixo das redomas. Ela anda da estação 1 à 4 em cerca de 650 px de rolagem. A seção não prende a tela.
3. **Chegada:** a redoma sobe 4 px e ganha contorno de 3 px em tinta. A cápsula faz o gesto do mundo uma vez. Igual nas quatro estações. Sem comemoração na receita.
4. **Celular (abaixo de 768 px):** sem cápsula andando. Coluna única de 72 px com as redomas e 262 px para o texto. A cápsula do mundo aparece uma vez no topo, com 88 x 112 px. A luz do mundo desce pelo trilho com a rolagem.
5. **Como construir:** animação presa à rolagem por CSS (`animation-timeline: view()`), sem evento de rolagem em JavaScript. Navegador sem suporte mostra a versão parada. Não verifiquei o suporte do Firefox.

| Situação | Comportamento |
|---|---|
| Teclado | Nada para operar no trilho. O Tab vai para "Começar avaliação". Foco de 3 px em tinta |
| Leitor de tela | Lista ordenada de 4 itens. A condição está no título do passo 4, não só no tracejado. Arte com `aria-hidden` |
| Pausa, movimento reduzido ou sem JavaScript | Cápsula parada na estação 1. Quatro passos acesos |
| Texto ampliado a 200% em 390 px | Títulos quebram em linhas. Nada cobre o texto |

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 4 objetos sobre pedestal | Celular, cartões, estetoscópio com crachá, folha "Exemplo". Sem cúpula de vidro e sem texto essencial | WebP com transparência, 256 px, até 30 KB cada |
| Cúpula de vidro | Uma só, desenhada em código, para pegar a cor de qualquer fundo | CSS ou SVG, até 2 KB |
| 4 cápsulas em pé | Neutra, cabelo, vida sexual, sono. Recorte pela silhueta, interior opaco. Nome de arquivo neutro (`m0` a `m3`) | WebP com transparência, 176 x 224 px, até 35 KB cada |
| Protótipo em 390 px | Antes da arte final: a seção montada com as medidas novas | Código |
| 1 quadro de conceito novo | Mundo Cabelo, cápsula em pé, trecho tracejado. Serve de guia para o 3D | Imagem 16:9 |

Sem vídeo. Peso por mundo: cerca de 155 KB.

## 7. Riscos e travas

| Tipo | Risco | Como evitar |
|---|---|---|
| Regulação | Cápsula lida como remédio (RDC 96/2008) | Sempre em pé. Nunca em tubo fechado. No celular, grande e parada |
| Regulação | A receita parecer garantida (Res. CFM 2.336) | Tracejado, condição no título, outras saídas na legenda, sem QR, sem comemoração. Teste do Astra: mostrar a seção parada e perguntar "quando há receita e quem decide?" |
| Regulação | Texto novo por mundo | Só a legenda do passo 1 muda: 3 textos para o diretor técnico |
| Regulação | Destaque da IA e dado de saúde (LGPD; Anvisa RDC 657/2022, citada pelo Neon) | Não verifiquei. Levar à advogada junto com o texto do passo 2 |
| Privacidade | O segmento vazar por URL, pixel, nome de arquivo ou gravação de sessão | Ver "Sugestões para o sistema de temas", item 6 |
| Privacidade | Tela compartilhada com a página pintada de "Vida sexual" | Botão "Ver todos" de 44 x 44 px junto ao rótulo do mundo |
| Desempenho | Peso abaixo da dobra; tremor quando a barra do navegador recolhe | Carregar só o mundo ativo, perto da tela. Rolagem por CSS, não por conta em JavaScript |
| Acessibilidade | Linha de cor sobre cor: `#2DBE60` sobre `#9BE8B4` dá 1,69:1 | Linhas em tinta. Conferi os números do Neon: batem |

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | B | B (largou o selo) | D, tinta e papel | D, tinta e papel | B sem serifa. Empate: vai para o Helio |
| Fundo nos mundos | Cor clara média | Igual | Quase branco (`#ECFBF1`) | Pálido (`#D8F5E3`) | Cor clara média com linhas em tinta. Quase branco apaga o vidro e a cerâmica |
| Fundo no neutro | Lima | Névoa | Papel da linha | `#E3E8F0` | Depende do voto Ele e Ela. Fable ficou sozinho no lima |
| Cápsula andando no computador | Sim | Sim | Sim, maior e por CSS | Não, só destaque por passo | Sim, por CSS. É o gesto do roteiro |
| Cápsula andando no celular | Sim (no início) | Sim, a validar | Não | Não | Não. A 48 px a paisagem vira mancha de duas cores |
| Enfeites e texturas no trilho | 1 por mundo | 1 por mundo | Cortar | Cortar | Cortar. Faixa de estrada se confunde com o tracejado da receita |
| Gesto por mundo | Sim | Sim | Cortar | Aceita um destaque | Sim, na cápsula inteira. Dentro da miniatura não se vê |
| Passo 4 | Receita, se houver indicação | Igual | Incluir exames e presencial | "Plano de cuidado", sem QR | Título do plano, outras saídas na legenda, sem QR |
| Tamanho das redomas | 120 e 156 px | 120 e 156 px | Iguais (136 x 164) | Não opinou | 120 e 156 no computador. Iguais no celular |
| Acompanhamento | Frase depois da estação 4 | Só em "O que o plano inclui" | Faixa explicando a assinatura | Não opinou | Fora da seção até a resposta da pergunta 2 |
| Onde guardar o mundo | `sessionStorage` | Memória da aba | Nome neutro de arquivo | Código opaco no anúncio | Memória da aba. `sessionStorage` só se o funil for outra página |
| Quadros novos | 2 | Não opinou | Não opinou | Nenhum | 1, depois do protótipo |

**Do Gemini, aceitei:**
1. Linhas em tinta, por causa do contraste de 1,69:1 (os dois).
2. Celular sem cápsula andando e sem faixa extra (os dois).
3. Objeto 3D sem cúpula e vidro em código (os dois).
4. Cortar enfeites, texturas e a palavra em serifa (os dois).
5. Rolagem por CSS, nome neutro de arquivo, "Ver todos", folha sem QR e legendas mais abertas ("o que mudou no seu cabelo").

**Do Gemini, recusei:**
1. Fundo quase branco. Os dois reclamam de "pastel lavado" e propõem um fundo ainda mais claro.
2. "Plano de cuidado" no lugar de "Receita" (Neon). Esconde a palavra que a pessoa procura. Fica como pergunta 3.
3. Faixa dizendo que "a assinatura só entra com acompanhamento contínuo" e preço no botão (Carbon). Não achei essa regra no plano.
4. Tirar a cápsula andando também do computador (Neon) e cortar o gesto por mundo (Carbon). Sem os dois, a seção perde o que o Helio pediu: o mundo com movimento próprio.
5. O voto D não foi recusado. Está no empate da seção 4.

## 9. Perguntas para o Helio

1. **Ele e Ela:** a diferença única é a **letra** dos títulos (B) ou a **tinta e o papel** (D: Ele preto e cinza claro, Ela ameixa e creme)? Sugestão: ver esta seção montada das duas formas, em 390 px, antes de escolher.
2. **Pagamento e assinatura:** em que momento a pessoa paga, e o quê (a avaliação de R$ 79 ou a assinatura)? E o que a assinatura inclui depois da receita? Sem isso a seção não mostra o pagamento nem fala de acompanhamento.
3. **Passo 4:** fica "Receita, se houver indicação médica" (texto do plano) ou vira "Plano de cuidado" (sugestão do Neon, para não parecer venda de receita)?

## Sugestões para o sistema de temas

1. **Cada mundo tem três papéis de cor:** cheia (só luz e áreas grandes), clara de leitura (fundo) e tinta para texto e linha. Texto nunca é branco sobre cor de mundo. Cor cheia nunca vira linha fina sobre a clara.
2. **Três tipos de seção, não dois:** desejo (cor cheia), explicação (cor clara: seção 3) e confiança (branco).
3. **Regra da cápsula:** sempre em pé, nunca em tubo fechado. Com menos de 88 px de altura ela não leva paisagem. No celular aparece grande e parada.
4. **Tracejado quer dizer condição.** Nenhum enfeite usa tracejado ou pontilhado.
5. **Explorar não é escolher.** Só escolha explícita muda o mundo. "Em breve" é prévia no cartão e não tematiza o site. Toda seção tematizada tem "Ver todos".
6. **Privacidade técnica:** mundo na memória da aba; arquivos com nome neutro; anúncio com código opaco, apagado da URL antes de qualquer rastreador; pixel nunca roda como script solto em página tematizada, porque ele consegue ler o `data-mundo` do HTML.
7. **Conteúdo clínico fixo entre temas.** O segmento muda só o exemplo do relato. Uma fonte única de texto para página, botões e leitor de tela.
8. **Movimento do mundo:** um gesto curto na peça inteira, uma vez, preso à rolagem por CSS. Zero em pausa.
