# Seção 2 · Tratamentos: revisão independente do Fable

Li: `index.html` 132–196, `pagina.css` 68–73, 159–168, 380–429, 733–766, `pagina.js` 292–322, `capsulas-3d.js` e `.css` inteiros, `COORDENACAO-3D.md`, o prompt, o plano e o compilado (2.3, 5.2, 5.3, 7.3–7.6).
Vi: o quadro, as 2 pranchas, os 3 palcos, `teste-tratamentos-aberto.png` e 6 quadros de `midia/`.
Medi os vídeos com `ffprobe` e o contraste com a fórmula WCAG. Não abri a página no navegador nem testei em celular real.

Dois termos que uso abaixo:
- **Espiar:** passar o cursor ou focar. A cápsula abre. Nada mais muda.
- **Escolher:** clicar, tocar ou dar Enter. O site inteiro entra no mundo.

## a. Crítica da seção atual

### O que funciona e fica

1. **A abertura da cápsula em vídeo.** O quadro aberto tem capim solto, faíscas, fita em espiral. É o nível do quadro de conceito.
2. **Abrir e fechar de qualquer ponto.** O cursor sai no meio e a cápsula volta suave (`capsulas-3d.js` 234–262).
3. **Imagem parada para quem pausa o movimento** (`capsulas-3d.css` 66–74).
4. **Rótulo em pílula branca com texto tinta.** Passa no contraste em qualquer cor de mundo.
5. **O título é a pergunta do funil** (plano, passo 2) e o rodapé diz que quem decide é o médico.

### Problemas, em ordem de impacto

**Grupo 1. A escolha não acontece**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O clique não leva a lugar nenhum. Mostra uma frase e a seta gira para baixo. Não há botão depois | `pagina.js` 317–322 só troca `aria-expanded`. `teste-tratamentos-aberto.png` | Clique passa a **escolher o mundo**. A frase vira parte do painel escolhido, com o botão "Começar avaliação" |
| 2 | "Em breve" se comporta igual a disponível: mesma seta, mesma abertura, mesmo destaque | `index.html` 170–191. No `palco-2-1440-ele.png` o painel em destaque é Energia, que nem está à venda | Seta vira sino ("Avise-me"). A cápsula abre só 40% ao espiar (`__rp3d.progresso(mundo, 0.4)` já existe). Clique não tematiza o site |

**Grupo 2. Peso e celular**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 3 | A seção baixa cerca de 6 MB e mostra 0,12 MB em repouso | 5 vídeos = 3,65 MB com `preload="auto"` criados na carga (`capsulas-3d.js` 42–48). 5 quadros abertos com `loading="eager"` (linha 62). As 5 imagens antigas (`r-*.jpg`, 2,07 MB) seguem no HTML, só invisíveis (`capsulas-3d.css` 19–22) | Na carga, só os 5 quadros fechados. Vídeo baixa quando a seção chega perto da tela. Tirar as imagens antigas do HTML final |
| 4 | No celular aparecem 1,3 painéis de 5. Os dois "Em breve" ficam a 4 arrastes | `pagina.css` 764–766 (`flex: 0 0 min(64vw, 260px)`, altura 440 px). `palco-2-390-ele.png` | Trocar o carrossel por **5 faixas empilhadas** de 96 px (ver item d). Os cinco cabem numa tela |
| 5 | O vídeo avança por `currentTime` a cada quadro. No iPhone e em Android simples isso costuma engasgar. Não verifiquei em aparelho | `capsulas-3d.js` 219–232 | Testar. Plano B: arquivo "abre e fecha" tocado com `play()`, ou troca suave entre os dois quadros parados |

**Grupo 3. Acabamento**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 6 | Cada mundo tem 3 valores de cor. O coral virou salmão | Briefing `#FF4D6D`, `pagina.css` 70 `#FE6365`, `capsulas-3d.css` 7 `#f86a62` | Um valor por mundo, num lugar só. Ajustar a cor do vídeo ao valor, não o contrário |
| 7 | As cápsulas não têm o mesmo tamanho nem a mesma base. A de Energia flutua sobre a sombra mesmo fechada | `teste-tratamentos-aberto.png`: 4 cápsulas apoiadas, 1 no ar | Uma escala e uma linha de base por vídeo (variáveis `--esc` e `--dy` por mundo) ou refazer Energia |
| 8 | A frase aberta cobre a base da cápsula | `teste-tratamentos-aberto.png`, painel Sono. `.painel-desc` com `bottom: 76px` | Some com o item 1 (a frase vai para o painel escolhido, ao lado da cápsula) |
| 9 | Falta a frase de apoio do quadro: "Cada cuidado começa com uma avaliação." | Prompt, linha 3. `index.html` 134 só tem o título | Recolocar à direita do título, 18 px |

**Grupo 4. Código e acesso**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 10 | Depois de um clique com mouse, a cápsula fica aberta com o painel abaixado. O JS usa `focus`, o CSS usa `:focus-visible`. Li no código, não testei | `capsulas-3d.js` 107–108 e 148–156. `pagina.css` 406 | Trocar por `painel.matches(":focus-visible")` |
| 11 | O leitor de tela lê a descrição antes do nome: "Avaliação da queda de cabelo com médico. Cabelo". Nos dois últimos, lê "Em breve" primeiro | `index.html` 143–144 e 171 | Nome primeiro, depois situação, depois descrição |
| 12 | Arrastar inclina o vídeo 15°. Como é um vídeo plano, a inclinação denuncia o truque. E um clique com 8 px de tremor é cancelado | `capsulas-3d.js` 176–181 e 202–211 | Cortar o arraste. Manter só a inclinação leve do cursor (7,5°) |

### A técnica de vídeo 3D aguenta ir para as outras seções?

Do jeito que está, não. Com uma regra de orçamento, sim.

| Cenário | Conta | Veredito |
|---|---|---|
| Hoje (seção 2) | 5 × 0,73 MB = 3,65 MB de uma vez. Em 5 Mbps são cerca de 6 s (3,65 × 8 ÷ 5) | Não passa no 4G se ficar acima da dobra |
| Vídeo em 8 seções × 5 mundos | 40 clipes ≈ 29 MB. Uma visita a um mundo = 8 clipes ≈ 5,8 MB | Inviável, e caro de produzir com consistência |
| **Um clipe por mundo, reusado** | A mesma cápsula aparece no Topo, em Tratamentos e no Fechamento (lá ela fecha: mesmo arquivo, de trás para frente). 1 clipe por visita | Viável |

Por que cada clipe pesa 0,73 MB: os 41 quadros são todos quadros completos (`-g 1`), para poder voltar. É 4,3 Mbps por 1,37 s. Um arquivo "abre e fecha" com compressão comum deve ficar perto de um terço disso. Não codifiquei para confirmar.

## b. A seção nos mundos

Desenho geral depois da escolha: o painel escolhido cresce e ocupa 8 de 12 colunas (cápsula aberta à esquerda, texto e botão à direita). Os outros quatro viram uma **fila de troca** em 4 colunas (grade 2 × 2, só imagem parada, sem vídeo). Um botão "Ver os cinco" volta ao neutro.

| Estado | Cor e fundo | Peça 3D | Movimento | Título e apoio |
|---|---|---|---|---|
| **Neutro** | Fundo: papel da linha (névoa em Ele, creme em Ela). 5 painéis, cada um na sua cor | 5 cápsulas fechadas (imagem). Vídeo só ao espiar | Painéis sobem em sequência (60 ms entre eles). A 1ª cápsula "respira" uma vez (abre 35% e fecha) para ensinar | "O que você quer resolver primeiro?" · "Cada cuidado começa com uma avaliação." |
| **Cabelo** | Painel verde. Fundo da seção: papel com 10% de verde | Cápsula aberta: capim, pente, riacho | Vento: 5 folhas cruzam da esquerda para a direita em 6 s. As etiquetas de texto ondulam em sequência | "Cabelo: entender a queda antes de tratar" · "O médico avalia o tipo de queda e o seu histórico." |
| **Vida sexual** | Painel coral. Fundo com 10% de coral | Cápsula aberta: coração de vidro aceso | Pulso: o brilho atrás da cápsula bate duas vezes e descansa 1,2 s | "Vida sexual: uma conversa reservada com médico" · "Desejo e desempenho, em sigilo." |
| **Sono e mente** | Painel violeta. Fundo com 10% de violeta. Todo texto pequeno em cartão branco (tinta sobre violeta dá 4,1:1, não passa) | Cápsula aberta: lua, nuvens, estrelas | Deriva: estrelas se deslocam 12 px em 12 s, brilho sobe e desce em 6 s | "Sono e mente: o médico olha os dois juntos" · "Sono ruim, ansiedade e cansaço mental." |
| **Energia e hormônios** (Em breve) | O site **não** entra neste mundo. O painel âmbar fica na fila | Cápsula com fresta de 40% | Subida: o brilho do sol sobe 8 px uma vez | "Energia e hormônios · em breve" · "Avaliação hormonal, com exame. Avisamos quando abrir." |
| **Peso** (Em breve) | O site **não** entra neste mundo. O painel turquesa fica na fila | Cápsula com fresta de 40% | Percurso: um tracejado avança no pé do painel | "Peso · em breve" · "Acompanhamento de peso com médico. Avisamos quando abrir." |

Quando Energia e Peso abrirem, seguem o mesmo desenho dos três primeiros.
Os títulos não usam verbo de resultado. "Recupere o cabelo" (sugestão do compilado, 5.2) bate na trava de promessa.

## c. Ele e Ela

**Voto: A, com duas correções.** Regra em uma frase: **o mundo pinta o vidro e o fundo; a linha pinta o que é sólido.**

| | Ele | Ela |
|---|---|---|
| Sólido | Tinta `#101114` | Creme `#FFF4E8` |
| Texto sobre o sólido | Branco | Ameixa `#4B1D6B` |
| Detalhe | Lima, só sobre tinta (14,3:1) | Tangerina, só como preenchimento com ícone ameixa (5,3:1) |

Correções ao texto da candidata A:
1. **Lima e tangerina nunca encostam na cor do mundo.** Medi: lima sobre os 5 mundos dá de 1,3 a 3,5:1. Tangerina dá de 1,0 a 2,0:1 (some no verde e no turquesa).
2. **Tangerina não serve de texto sobre creme** (2,2:1). O texto de Ela é ameixa.

Como aparece nesta seção:

| Peça | Ele | Ela | Custo |
|---|---|---|---|
| Rótulo em pílula | Tinta, texto branco, bolinha lima com seta tinta | Creme, texto ameixa, bolinha tangerina com seta ameixa | Só CSS |
| Fundo da seção e título | Névoa, título tinta | Creme, título ameixa-escuro | Já existe |
| Metade opaca da cápsula | Cerâmica tinta | Cerâmica creme (quase a atual) | 5 clipes novos para Ele |

Hoje a diferença entre `palco-2-1440-ele.png` e `-ela.png` é só o tom do fundo. Não é marcante.

Por que não B: letra estreita contra letra larga quase ninguém nota, e a palavra em serifa itálica pede outra fonte e encosta na trava de "serifa editorial".
Por que não C: esta seção não tem foto. Com C, Ele e Ela ficariam idênticos justo na porta de escolha.

## d. Interação

**Computador**
1. A seção entra na tela. Os painéis sobem em sequência. A 1ª cápsula respira uma vez. Só agora os vídeos começam a baixar, disponíveis primeiro.
2. **Espiar** (cursor ou foco visível): o painel sobe 14 px, a cápsula abre em 1,1 s e inclina até 7,5°. Ao sair, fecha em 0,8 s.
3. **Escolher** (clique, Enter ou Espaço num mundo disponível): a cápsula termina de abrir. A cor do mundo se espalha em círculo a partir do painel (600 ms). O painel cresce e os outros quatro deslizam para a fila de troca (450 ms). A página não rola sozinha.
4. O cabeçalho ganha a **etiqueta do mundo**: ícone, nome e "Trocar". Ela acompanha a rolagem.
5. **Trocar:** clique num mundo da fila. A cápsula atual fecha enquanto a nova abre. "Ver os cinco" volta ao neutro.

**Em breve**
6. Espiar abre só 40%. Clicar não muda o site: o pé do painel vira "Avise-me" (um campo, consentimento desmarcado, frase "sem data prometida").

**Celular (390 px)**
7. Neutro: 5 faixas empilhadas de 96 px (miniatura da cápsula de 72 px, nome, uma linha, seta). Disponíveis primeiro. Total perto de 512 px.
8. Toque: a faixa cresce para 400 px e a cápsula abre. Baixa um vídeo só (0,7 MB). Com economia de dados ligada, troca suave entre os dois quadros parados (cerca de 60 KB).
9. Sem inclinação e sem arraste no toque.

**Teclado e leitor de tela**
10. Tab percorre os painéis na ordem. Cada um é um botão com `aria-pressed` (igual aos atalhos do Topo). "Em breve" usa `aria-expanded`, porque abre um formulário.
11. Ao escolher, uma região viva anuncia: "Cabelo escolhido. A página agora fala de cabelo." O foco fica onde estava.

**Movimento reduzido ou pausado**
12. Nenhum vídeo é criado nem baixado. Troca de imagem fechada para aberta em 200 ms. A cor muda de uma vez, sem círculo. Sem respiro, sem folhas, sem estrelas.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 clipes "abre e fecha" | Recodificar os atuais para tocar com `play()`. Meta: até 300 KB | MP4 H.264, 540 × 960 |
| 3 clipes grandes | Cabelo, Vida sexual, Sono para o painel escolhido e o Topo | MP4, 1080 × 1920 |
| 5 clipes de Ele | Mesma cápsula com a metade opaca em tinta (só se a regra A for aprovada) | MP4, 540 × 960 e 1080 × 1920 |
| 15 imagens paradas | Fechada, fresta de 40% e aberta, por mundo, em dois tamanhos (540 e 144 px) | AVIF com JPG de reserva |
| 5 ícones de mundo | Capim, coração, lua, sol, estrada. Um traço, uma cor | SVG 24 px |

Também: acertar a cor de fundo dos 5 clipes com o valor oficial de cada mundo.

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título de mundo virar promessa ("recupere", "volte a") | Títulos descrevem a avaliação, não o resultado |
| Regulação | "Peso · em breve" atrair expectativa de caneta | Texto fala só de acompanhamento com médico. Sem data |
| Privacidade | Escolher um mundo é dado de interesse em saúde | Guardar só no navegador (`sessionStorage`). Não pôr no endereço. Não mandar evento com o nome do mundo para pixel |
| Privacidade | "Avise-me" junta contato com interesse em saúde | Consentimento próprio, guardado no banco do site, fora da ferramenta de anúncio. Passar pela advogada |
| Desempenho | 6 MB na carga e 5 vídeos decodificando juntos | Um vídeo por vez, sob demanda, nada antes do LCP |
| Acessibilidade | Texto branco não passa em nenhum dos 5 mundos (1,8 a 4,6:1). Tinta não passa no violeta para texto pequeno (4,1:1) | Texto pequeno sempre sobre o sólido da linha ou sobre branco |

## g. Sugestões para o sistema de temas

1. **Três estados por mundo, não dois:** disponível, em breve, e "espiado". Só mundo disponível tematiza o site. Espiar é local ao painel.
2. **Papéis de cor fixos:** mundo = fundo e vidro. Linha = sólido e detalhe. Texto pequeno nunca direto sobre a cor do mundo. Cada mundo ganha 3 valores: cor cheia, versão escura para texto (AA) e névoa de 10%.
3. **Uma ficha por mundo:** nome, nome curto, cor, ícone e situação num arquivo só. Hoje há "Sono" no Topo e "Sono e mente" aqui (`index.html` 122 e 166), "Sono e cabeça" no plano, e 3 valores de cor.
4. **Orçamento de 3D:** um clipe por mundo, reusado em Topo, Tratamentos e Fechamento. Nas outras seções, imagem parada do mundo com a assinatura de movimento em CSS. A assinatura não fica dentro do vídeo: assim dá para desligar.
5. **Persistência sem endereço:** o mundo vive no navegador e já responde o passo 2 do funil. "Ver os cinco" existe em toda tela que mostra a etiqueta do mundo.

## h. Perguntas para o Helio

1. **Tocar em Cabelo muda a página atual ou abre uma página só de cabelo?** Proponho mudar a página atual (mais privado, mais rápido). Página própria ajuda no Google, mas põe o segmento no endereço.
2. **A cápsula de Ele pode ter a metade escura (tinta)?** Isso pede 5 clipes novos. A alternativa é manter a cápsula branca nas duas linhas e marcar a diferença só no rótulo e nos botões.
3. **"Em breve" pode pedir contato ("Avise-me")?** É um bom termômetro de procura, mas junta contato com interesse em saúde e precisa do aval da advogada.
