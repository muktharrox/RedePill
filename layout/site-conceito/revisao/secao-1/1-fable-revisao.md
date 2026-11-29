# Seção 1 · Topo: revisão independente do Fable

Escrita antes de ler a revisão do Astra. Contrastes calculados pela fórmula WCAG (norma de acessibilidade) com as cores do `pagina.css`.

## a. Crítica da seção atual

### O que funciona e fica

1. **Texto dentro das travas.** "Consulta online com médico", sem promessa e sem "grátis" (`index.html` 104 a 107).
2. **A pergunta com 5 atalhos.** "O que você quer melhorar?" segue o que mais converte nas referências: abrir pela motivação, com 5 botões (`docs/compilado-negocio.md` 261 e 262).
3. **Atalhos acessíveis na base.** 44 px de altura, grupo com rótulo, `aria-pressed` (`index.html` 118 a 125; `pagina.css` 368 a 376).
4. **Movimento leve.** Só `transform` e `opacity`. O laço para fora da tela e com "Pausar movimento" (`pagina.js` 226 a 247).
5. **Contraste do rótulo passa.** Lima sobre azul 4,91:1. Tangerina sobre ameixa 5,31:1.

### Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O Topo abre no mundo **Energia**, que está "Em breve". A primeira coisa que o site mostra não pode ser contratada. | `index.html` 110, 114 e 123. Briefing, tabela da seção 2. | Abrir em `neutro`, sem atalho marcado. Ordem dos atalhos: os 3 disponíveis primeiro, os 2 "Em breve" depois, com etiqueta. |
| 2 | Escolher um atalho troca só a imagem da cápsula. Título, texto, fundo e botão não mudam. O pedido do Helio é o site inteiro mudar. | `pagina.js` 296 a 300. | `escolherMundo` passa a gravar `data-mundo` no `<html>`, trocar título e texto e avisar as outras seções (ver d). |
| 3 | A cápsula perdeu o papel de peça principal. No quadro ela ocupa cerca de 68% da altura, inclinada e solta sobre o azul. No palco tem cerca de 315 px, em pé, presa num disco de 440 px. | `01-topo.jpg` contra `palco-1-1440-ele.png`. `pagina.css` 353 a 360. | Tirar o disco. Cápsula com 480 px ou mais de altura visível no desktop, inclinada 12 graus. A causa é o recurso: as cinco imagens têm fundo pintado. Ver recurso 1 em e. |
| 4 | No celular o cartão cobre a metade de cerâmica da cápsula e os atalhos ficam abaixo da primeira tela. | `palco-1-390-ele.png`: palco com 866 px de altura, cartão começa em y≈617, 3 linhas de atalhos, "Peso" sozinho na última. Tela de teste: 390×844 com cabeçalho de 60 px. | Nova ordem no celular: rótulo, título, texto, **atalhos em uma faixa que rola de lado**, botão, cápsula. A cápsula aparece inteira, sem cartão por cima. |
| 5 | O palco perdeu "Ver preços" e a faixa de confiança que estão no quadro aprovado. | `01-topo.jpg` contra `index.html` 103 a 108. O plano pede preço visível antes de cadastro (`plano-final.md` 23 e 34). | Devolver o link "Ver preços" e a faixa com 3 itens. |
| 6 | "Cancele em 1 clique" (quadro) contradiz "cancelar em 2 toques" (plano). | `prompts/01-topo.txt`, último parágrafo. `plano-final.md` 41. | Trocar por "Sem fidelidade", que o plano já usa (`plano-final.md` 66). |
| 7 | "Receita digital válida" no texto de apoio pode soar como receita garantida. O plano escreve "se houver indicação". | `index.html` 106. `plano-final.md` 71. Res. CFM 2.336, art. 11 (não insinuar resultado). | "Avaliação online, retorno marcado e receita digital quando o médico indicar." |
| 8 | O mundo é identificado só por um ponto colorido de 10 px. Quatro dos cinco pontos têm contraste abaixo de 3:1 sobre o branco. | `pagina.css` 377. Cabelo 2,76 · Vida sexual 2,92 · Energia 1,82 · Peso 2,85 · Sono 4,69. | Trocar o ponto por um ícone de 20 px com a forma do mundo: folha de capim, coração, lua, sol, estrada. |
| 9 | Com movimento reduzido, a cápsula ainda gira até 9 graus atrás do cursor, e sem suavização. | `pagina.js` 305 e 307. | Com movimento reduzido, `--rot` fica em 0. |
| 10 | As 5 imagens somam cerca de 2,1 MB e todas têm `loading="lazy"`, inclusive a que aparece primeiro. | `index.html` 111 a 115. Arquivos `r-*.jpg` de 333 a 452 KB. | No site real: a primeira imagem com `fetchpriority="high"`, em AVIF de até 70 KB. As outras só depois do primeiro toque ou em tempo ocioso. |
| 11 | Nomes curtos diferentes dos oficiais: "Sono" e "Energia". | `index.html` 122 e 123. Briefing, seção 2. | Atalhos: "Cabelo", "Vida sexual", "Sono e mente", "Energia", "Peso". "Hormônios" fica fora do atalho até o parecer da advogada (`plano-final.md` 90). |
| 12 | A troca não avisa o leitor de tela sobre o que mudou na página. | `pagina.js` 296 a 300: só muda `aria-pressed`. | Região `aria-live="polite"` com uma frase curta (ver d). |

Não verifiquei: o comportamento num celular de verdade, nem o tempo de carga (LCP). As medidas vêm das capturas e do código.

## b. A seção nos mundos

Regra de cor que proponho: **o mundo manda na cor. Em `neutro`, quem manda é a cor da linha.** A linha nunca repinta um mundo.

As cores de fundo são as medidas das imagens (`pagina.css` 69 a 73), para a cápsula fundir com o fundo sem recorte.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| **Neutro** | Fundo da linha: azul `#2340FF` (Ele) ou ameixa `#4B1D6B` (Ela). Texto branco. Halo suave na cor do mundo em exibição. | Uma cápsula grande que mostra, um por vez, os 3 mundos disponíveis. | Troca lenta a cada 5 s (fusão de 600 ms). Para no primeiro toque. | "Um médico que acompanha você todo mês" · "Avaliação online, retorno marcado e receita digital quando o médico indicar." |
| **Cabelo** | Fundo inteiro verde `#32B162`. Texto tinta (6,83:1). Botão tinta com texto branco. | Cápsula do capim com o pente. | Vento: o capim ondula. A cápsula balança 2 graus, ciclo de 4 s. | "Queda de cabelo? Fale com um médico." · "Você conta o que está acontecendo. O médico avalia e acompanha todo mês." |
| **Vida sexual** | Fundo coral `#FE6365`. Texto tinta (6,46:1). | Cápsula do coração de vidro. | Pulso: a luz do coração bate 2 vezes e descansa, ciclo de 1,6 s. | "Vida sexual? Fale com um médico, com sigilo." · "Avaliação online e discreta. Suas respostas ficam em sigilo médico." |
| **Sono e mente** | Fundo violeta `#7758F3`. **Texto branco** (4,69:1; tinta daria 4,02 e não passa). Botão branco com texto tinta. | Cápsula da lua com nuvens. | Deriva: nuvens andam devagar. A cápsula sobe e desce 8 px, ciclo de 9 s. | "Noites ruins? Fale com um médico." · "Sono e cabeça andam juntos. O médico olha os dois e acompanha todo mês." |
| **Energia** (Em breve) | **Hoje:** o site não entra no mundo. Só o halo fica âmbar. **Quando abrir:** fundo âmbar `#FBB302`, texto tinta (10,38:1). | Cápsula do nascer do sol. | Subida: o sol sobe 24 px e a luz cresce, uma vez. | **Hoje:** título neutro e a linha "Energia chega em breve." **Quando abrir:** "Sem pique? Fale com um médico." Nunca "performance" nem "anti-idade" (Res. CFM 2.333). |
| **Peso** (Em breve) | **Hoje:** só o halo turquesa. **Quando abrir:** fundo turquesa `#1FAAA7`, texto tinta (6,62:1). | Cápsula da estrada com a fita. | Percurso: a estrada passa em ritmo constante. | **Hoje:** título neutro e "Peso chega em breve." **Quando abrir:** "Peso? Fale com um médico." Sem número, sem prazo, sem caneta. |

Observação: Energia e Peso têm mundos parecidos (colinas verdes com estrada). Só a cor separa os dois. Ver risco em f.

## c. Ele e Ela: voto na candidata B (tipografia), com dois ajustes

**Voto: B.** Ele: Archivo estreita (largura 75), caixa alta, peso 800. Ela: Archivo larga (largura 110), caixa normal, peso 700.

| Critério | A (cápsula e par de destaque) | B (tipografia) | C (só foto e texto) |
|---|---|---|---|
| Aparece em toda seção | Só onde há cápsula ou botão | Sim, todo título | Não: o Topo não tem foto |
| Funciona sobre as 5 cores de mundo | **Não.** Tangerina fica entre 1,18 e 2,00:1 nos 5 mundos. Lima fica abaixo de 3:1 em 4 dos 5 | Sim, não depende de cor | Sim |
| Custo de produção | Dobra toda peça 3D (cerâmica tinta e creme) | Zero: a fonte variável já carrega as duas larguras (`index.html` 10) | Zero |
| Daltonismo | Depende de cor | Não depende | Não depende |
| Risco | Cerâmica tinta com mundo âmbar lembra "preto com dourado" (trava) | Caixa alta cansa em texto longo | Diferença fraca |

Ajustes na B:
1. **Sem a palavra em itálico serifado.** Ela pede uma segunda fonte e encosta na trava "serifa editorial".
2. **Caixa alta só em título de até 40 letras e em rótulo.** Texto corrido igual nas duas linhas, com 18 px.

Nesta seção: o título em Ele sai "UM MÉDICO QUE ACOMPANHA VOCÊ TODO MÊS", estreito, em 3 linhas. Em Ela sai "Um médico que acompanha você todo mês", largo. Os dois botões do alternador usam cada um a sua letra. Em `neutro` a linha também escolhe a cor de fundo (azul ou ameixa). Dentro de um mundo, só a letra muda.

## d. Interação: a troca de mundo no site inteiro

### O que muda na hora

1. O atalho fica marcado (resposta em menos de 100 ms).
2. `<html data-mundo="cabelo">` troca as cores do site todo.
3. No Topo: cápsula, fundo, título e texto de apoio.
4. No cabeçalho aparece o crachá do mundo: ícone, nome e um "×".
5. A escolha fica em `sessionStorage` (some ao fechar a aba) e segue para o funil.

### A transição (até 600 ms, pode ser interrompida)

1. **0 ms:** atalho marcado.
2. **0 a 480 ms:** a cor "vaza" da cápsula. Um círculo na cor do mundo cresce a partir do vidro até cobrir o Topo (`transform: scale`, curva `cubic-bezier(0.16, 1, 0.3, 1)`).
3. **0 a 200 ms:** a cápsula antiga some e encolhe para 96%. **200 a 560 ms:** a nova aparece e faz o movimento do mundo uma vez.
4. **160 a 400 ms:** título e texto trocam com fusão e subida de 8 px. A altura do título é reservada para 3 linhas, para nada pular.
5. **240 ms:** as outras seções trocam de cor sem animação. O que está fora da tela não anima.

Não anima: posição dos blocos, rolagem, cabeçalho. Sem a cortina de tela cheia usada hoje no Ele e Ela (`pagina.js` 264 a 279, 740 ms): troca de mundo é repetida e a cortina cansa. Um toque novo no meio da troca cancela a anterior, sem travar.

### Voltar ao neutro

1. Tocar de novo no atalho marcado desmarca.
2. O "×" do crachá no cabeçalho, com o nome acessível "Sair do mundo Cabelo e ver todos os cuidados". Vale em qualquer seção.
3. A volta é o inverso em 300 ms: a cor recolhe para a cápsula.
O logotipo leva ao topo, mas não desfaz a escolha.

### Tocar num "Em breve"

1. A cápsula mostra aquele mundo e o halo muda de cor. É uma espiada.
2. O site **não** entra no mundo: fundo, título e `data-mundo` ficam como estavam.
3. Abaixo dos atalhos aparece: "Energia chega em breve. A avaliação já cobre cabelo, vida sexual e sono."
4. Link opcional "Quero ser avisado" abre e-mail e caixa de consentimento (depende da pergunta 2).
5. O atalho não usa `aria-pressed`. A frase é lida pela região `aria-live`.

### Celular (390 px)

1. Ordem: rótulo, título de 38 px, texto, faixa de atalhos, botão, cápsula.
2. A faixa rola de lado com encaixe. Atalhos de 44 px. Os "Em breve" ficam no fim.
3. Cápsula com 300 px de altura, sem inclinar com o dedo. Sem vídeo em rede lenta ou economia de dados.

### Teclado e leitor de tela

1. Tab entra no grupo. Cada atalho é um botão. Enter ou Espaço escolhe.
2. O foco fica no atalho escolhido. A página não rola.
3. A região `aria-live="polite"` diz: "Cabelo selecionado. O site agora mostra o cuidado com cabelo."
4. O crachá do cabeçalho é alcançável por Tab em qualquer seção.

### Movimento reduzido

1. Cor troca na hora. Cápsula troca com fusão de 150 ms. Sem círculo, sem flutuar, sem inclinar.
2. No neutro, a cápsula fica parada num mundo só (Cabelo).

## e. Recursos novos a produzir

| # | Recurso | Descrição | Formato |
|---|---|---|---|
| 1 | 5 cápsulas recortadas | As mesmas cápsulas, sem fundo e sem sombra, para inclinar e pôr sobre qualquer cor. | AVIF e WebP com transparência, 1200 px de altura, até 90 KB |
| 2 | 3 laços de movimento | Cabelo (capim ao vento), Vida sexual (coração pulsando), Sono e mente (nuvens). 3 a 4 s, sem emenda visível. | MP4 e WebM, 540×720, até 400 KB cada, com imagem inicial |
| 3 | 2 laços dos "Em breve" | Energia (sol subindo) e Peso (estrada). Só quando abrirem. | Igual ao 2 |
| 4 | 5 ícones de mundo | Folha de capim, coração, lua, sol, estrada. Traço de 2 px, 20 px. | SVG |
| 5 | Nova cápsula de Peso | Refazer para não parecer com Energia: fita métrica como estrada em primeiro plano, sem sol e sem as mesmas colinas. | Imagem como as atuais |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título por dor pode escorregar para promessa. | Padrão fixo: "dor + Fale com um médico". Nunca verbo de resultado ("recupere", "volte a"). |
| Regulação | Energia e Peso são os pilares mais sensíveis (Res. CFM 2.333 e canetas). | Não tematizar o site enquanto forem "Em breve". Menos superfície de anúncio. |
| Privacidade | Endereço com segmento vaza para o pixel. Pixels leem o endereço inteiro, inclusive o trecho depois de `#` (não verifiquei em cada pixel). | Escolha só em `sessionStorage`. Sem segmento no endereço nem no título da aba. |
| Privacidade | Celular compartilhado: o site abrir todo coral em "Vida sexual" para outra pessoa. | `sessionStorage`, não `localStorage`. A escolha morre ao fechar a aba. |
| Desempenho | Vídeo no topo atrasa a primeira pintura. | Imagem primeiro. Vídeo só do mundo ativo, depois da carga. Nunca os 5 juntos. |
| Acessibilidade | Troca automática no neutro dura mais de 5 s (WCAG 2.2.2 pede pausa). | Para no primeiro toque, pausa com foco no cartão, não roda com movimento reduzido. Botão de pausa de 44 px ao lado da cápsula. |

## g. Sugestões para o sistema de temas

1. **Mundo é um conjunto de 4 cores, não uma cor.** `--mundo` (fundo, medido da imagem), `--sobre-mundo` (tinta ou branco), `--mundo-escuro` (texto sobre branco) e `--mundo-claro` (fundo suave).

| Mundo | `--mundo` | `--sobre-mundo` | `--mundo-escuro` (sobre branco) |
|---|---|---|---|
| Cabelo | `#32B162` | tinta | `#157A3C` (5,41:1) |
| Vida sexual | `#FE6365` | tinta | `#C4223F` (5,76:1) |
| Sono e mente | `#7758F3` | branco | `#5B3FD6` (6,72:1) |
| Energia | `#FBB302` | tinta | `#8A5A00` (5,93:1) |
| Peso | `#1FAAA7` | tinta | `#0B766C` (5,49:1) |

2. **Quem manda na cor:** o mundo. No neutro, a linha. A linha manda sempre na letra.
3. **Terceira informação por mundo:** `disponivel` ou `em-breve`. "Em breve" nunca tematiza o site: só espia.
4. **Persistência:** só `sessionStorage`. Um script curto no `<head>` aplica o mundo antes de pintar (o mesmo truque de `index.html` 13 a 20). Os textos de cada mundo já vêm no HTML e a CSS mostra o certo.
5. **Uma porta só:** uma função `escolherMundo(mundo, origem)` e um evento `redepill:mundo`, no modelo do `redepill:capsula-toggle` (`COORDENACAO-3D.md`).

Dois cuidados de nome:
- A página usa `data-tema` (`index.html` 2). O plano e o briefing dizem `data-linha`. Escolher um.
- `data-mundo` já existe dentro do Topo (`index.html` 110 a 115). No CSS, escrever sempre `html[data-mundo="..."]`, ou renomear os de dentro.

Movimento: a assinatura do mundo toca uma vez na entrada. Laço contínuo, só uma peça por tela.

## h. Perguntas para o Helio

1. **No neutro, a cor continua sendo a da linha** (Ele azul, Ela ameixa)? Ou o neutro vira uma cor só para as duas? Eu manteria a da linha.
2. **Os "Em breve" aparecem no Topo?** Opções: os 5 atalhos, com etiqueta e "Quero ser avisado"; ou só os 3 disponíveis.
3. **Anúncio de um segmento pode abrir o site já no mundo?** Dá para fazer com um código que não diz o segmento e some do endereço antes do pixel carregar. Precisa do ok da advogada.
