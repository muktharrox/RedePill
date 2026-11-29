# Seção 3 · Como funciona: revisão independente do Fable

Li: `index.html` 198 a 220, `pagina.css` 129 a 156, 431 a 471, 733 a 778, `pagina.js` 324 a 361 e 619 a 633, `testar-pagina.mjs` 114 a 128, o prompt, o quadro e as 5 capturas, o plano final e o compilado (2.3, 4.5, 5.2, 5.3, 7.2 a 7.6).
Não abri a página no navegador. O que digo sobre toque e rolagem vem da leitura do código.

## a. Crítica da seção atual

**O que funciona e fica**

1. O aviso "A assinatura não garante receita. Quem decide é o médico." no alto. É a frase mais honesta da página.
2. As quatro redomas com objeto (celular, estetoscópio, receita com QR, calendário) do quadro. Nenhuma mostra remédio.
3. A ideia de um viajante que acende cada passo quando chega.
4. No celular, a lista vira coluna e os quatro textos cabem em 390 px (`palco-3-390-ele.png`).
5. O `aria-valuetext` do controle ("Estação 2, Médico") e os ícones com `aria-hidden`.

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A cápsula deitada dentro do tubo é a imagem clássica de um comprimido. No palco é pior: 126 x 55 px, branca e vidro, sem mundo legível | Quadro; `pagina.css` 468 (`--pw: 126px`); 778 (`rotate(90deg)` no celular) | Cápsula sempre em pé (cerâmica embaixo, vidro em cima), como nas seções 1 e 2. Trilho aberto, sem tubo fechado. Altura mínima de 88 px no desktop e 56 px no celular |
| 2 | O viajante mostra um nascer do sol com morro. Esse é o mundo de Energia, que está "Em breve" | Prompt ("tiny sunrise world"); `pagina.css` 141 a 143 | A cápsula mostra o mundo escolhido. No neutro, uma cápsula neutra definida para o site todo |
| 3 | Rolagem e controle brigam pelo mesmo estado. Toda rolagem regrava a posição e o valor do controle | `pagina.js` 351 (`range.value = ...`), 359 e 626 (sem trava de "usuário mexeu") | No site real, tirar o controle. O viajante segue a rolagem. Na página de conceito, ao tocar no controle a rolagem para de mandar até a seção sair da tela |
| 4 | Palco plano contra quadro 3D. O palco usa ícone de linha em círculo fosco. O Helio pediu o nível da seção 2 | `palco-3-1440-ele.png` contra `03-como-funciona.jpg` | Trocar os 4 ícones por 4 objetos 3D em redoma (imagem com fundo transparente). Trilho e luz continuam em CSS |
| 5 | A cápsula passa por trás das redomas e some. O tubo cruza o meio dos ícones | `pagina.css` 438 (tubo no centro do domo), 444 e 467 (z-index 2 e 1); `palco-3-1440-ele.png` (metade da cápsula sob a redoma 3) | Trilho na linha da base das redomas. A cápsula para numa doca em frente de cada redoma e nunca cobre o objeto |
| 6 | Passo apagado com 62% de opacidade. Em Ela (tangerina) a legenda de 17 px fica em 3,79:1, abaixo do AA (4,5:1) | `pagina.css` 465; cálculo meu: lima 4,81, tangerina 3,79 | Apagado com 75% no mínimo, ou cor fixa. Medir em cada fundo |
| 7 | Sem JavaScript, os quatro passos ficam apagados para sempre | `pagina.css` 465 (`:not(.acesa)`); a classe só entra por `pagina.js` 348 | Estado padrão: tudo aceso. O apagado só vale depois que o script marca o trilho como vivo |
| 8 | Movimento reduzido não para o viajante. Ele segue a rolagem mesmo com "Pausar movimento" | `pagina.js` 338 a 361 não consulta `semMov()` | Com movimento reduzido: cápsula parada na estação 1, quatro passos acesos |
| 9 | Os quatro passos da página não batem com o plano. A IA sumiu. O plano termina na receita, a página no acompanhamento | `index.html` 208 a 211; `plano-final.md` 71 | Ver a sequência proposta em b |
| 10 | No celular o caminho é vertical e o controle é horizontal, 500 px abaixo da estação 1. No teclado são 34 setas por estação | `palco-3-390-ele.png`; `index.html` 217 (`step="1"`, 0 a 100); teste usa 40 setas para chegar na estação 2 (`testar-pagina.mjs` 123) | Sai junto com o item 3 |
| 11 | Falta o botão "Começar avaliação" que está no quadro | Quadro; `index.html` 215 a 218 só tem o controle | Botão tinta com texto branco, 56 px de altura, abaixo do trilho |
| 12 | "Responda em 3 minutos" e "Retorno todo mês" são promessas de prazo que não encontrei no plano | `index.html` 208 e 211; não verifiquei na operação | Trocar por texto sem número até a operação confirmar |

## b. A seção nos mundos

**Sequência dos passos (vale em todos os mundos e nas duas linhas)**

| Estação | Título | Legenda fixa |
|---|---|---|
| 1 | Você responde | muda por mundo (tabela abaixo) |
| marco no trecho 1 a 2 | A IA organiza | "Não decide nada." |
| 2 | O médico avalia | muda por mundo |
| 3 | Receita, se houver indicação | "Digital, no seu celular." |
| 4 | Acompanhamento | "Retorno com o médico." |

- O trecho entre as estações 2 e 3 é **tracejado**, com o rótulo "se houver indicação". O desenho mostra que a receita não é garantida.
- A IA é um anel pequeno no trilho, não uma estação. Assim o médico continua maior que a IA.

**Regra do trilho:** uma geometria só (reta, 4 estações). Cada mundo troca a "pele": mundo dentro da cápsula, textura da luz no trilho, curva do movimento e duas legendas. Não muda o desenho do trilho por mundo.

| Mundo | Cor e fundo (texto sempre em tinta `#101114`) | Peça 3D | Movimento | Legenda 1 · Legenda 2 |
|---|---|---|---|---|
| Neutro | Lima `#C8F031` (14,35:1) | Cápsula neutra em pé. Trilho de vidro liso | Curva padrão, 600 ms. Redoma acende em 560 ms | "Perguntas sobre a sua saúde, no seu tempo." · "Em consulta online, com médico com CRM." |
| Cabelo | Verde claro `#9BE8B4` (13,12:1). Luz do trilho em `#2DBE60` | Cápsula do capim. Luz do trilho em fios de capim | A cápsula inclina 3 graus no sentido do percurso. Os fios dobram em onda, 80 ms entre um e outro | "Perguntas sobre a queda e o histórico da família." · "O médico avalia o seu caso." |
| Vida sexual | Rosa claro `#FFB3C0` (11,20:1). Luz em `#FF4D6D` | Cápsula do coração de vidro. Luz do trilho em pontos | Na chegada, um pulso duplo na redoma (escala 1 a 1,04, 700 ms). Nada pulsa em laço | "Perguntas diretas. Você responde sozinho, em sigilo." · "O médico avalia em consulta online." |
| Sono e mente | Lilás claro `#C4B5FF` (10,25:1). Luz em `#7A5CFF` | Cápsula da lua. Estrelas pequenas ao longo do trilho | Percurso lento, 900 ms. A cápsula sobe e desce 3 px a cada 6 s | "Perguntas sobre sono, rotina e humor." · "O médico avalia se o seu caso pode ser cuidado online." |
| Energia e hormônios (em breve) | Âmbar claro `#FFD75E` (13,61:1). Luz em `#FFB703` | Cápsula do nascer do sol. Luz do trilho em raios | Cada redoma acende mais forte que a anterior. A cápsula sobe 6 px na chegada | "Perguntas sobre cansaço e disposição." · "O médico pode pedir exames antes de decidir." |
| Peso (em breve) | Turquesa claro `#8FE0D8` (12,43:1). Luz em `#12B5A6` | Cápsula da estrada. Luz do trilho em faixas de estrada, sem número | Velocidade constante (linear, 700 ms) | "Perguntas sobre saúde, rotina e histórico." · "O médico avalia a sua saúde inteira." |

- **Título:** "Como funciona" em todos os mundos. Acima dele, um rótulo com ícone e nome do mundo ("CABELO · 4 PASSOS"), para o mundo não depender só de cor.
- **Texto de apoio:** o aviso da receita, igual em todos.
- **Por que fundo claro e não a cor cheia:** tinta sobre violeta `#7A5CFF` dá 4,32:1 e branco dá 4,37:1. Nenhum passa no AA para texto pequeno. Branco falha nas cinco cores (1,75 a 4,37).
- **Em Sono e mente**, a legenda da estação 3 perde "no seu celular". Receita de controlado tem regra própria (compilado 7.6).
- Os hexadecimais claros são proposta. Não testei em tela.

## c. Ele e Ela

**Voto: B, a tipografia dos títulos.**

| Motivo | Detalhe |
|---|---|
| Não disputa cor com o mundo | O mundo fica dono de 100% da cor. Some a pergunta "quem manda na cor" |
| Custo zero de 3D | A candidata A dobra cada cápsula (5 mundos x 2 metades). B não pede nenhum render novo |
| Funciona para daltônico | É forma, não cor |
| Já está no plano aprovado | `plano-final.md`, seção 4, linha "Título" |
| A colide | Tangerina fica colada no coral e no âmbar. Lima fica colada no verde |

**Nesta seção:**
- Ele: "COMO FUNCIONA", Archivo estreita (largura 75), peso 800, caixa alta. Cabe em uma linha no celular (hoje quebra em duas).
- Ela: "Como *funciona*", Archivo larga (largura 100), peso 700, "funciona" em itálico serifado.
- Trilho, cápsula, cores, passos e legendas são iguais nas duas linhas. O plano já diz: "Como funciona (igual nas duas)".
- Consequência que o Helio precisa aceitar: a paleta ameixa, tangerina e creme deixa de ser a cara da Ela.

## d. Interação

1. **Antes de entrar na tela:** os quatro passos acesos e legíveis. Cápsula em pé na estação 1.
2. **Entrou na tela (40% do trilho visível):** a cápsula segue a rolagem. Desktop: de 0 a 100% enquanto o centro do trilho sobe de 85% para 40% da altura da janela. A seção não fica presa na tela.
3. **Chegou numa estação:** a redoma sobe 4 px, acende em 560 ms e roda o efeito do mundo uma vez. Os passos seguintes ficam com 75% da cor, nunca menos.
4. **Passou pelo anel da IA:** o anel pisca uma vez e mostra "A IA organiza. Não decide nada."
5. **Fim:** o botão "Começar avaliação" recebe um realce de 300 ms quando a cápsula chega na estação 4.

| Situação | Comportamento |
|---|---|
| Celular 390 px | Trilho vertical à esquerda (coluna de 48 px). Cápsula em pé, 42 x 56 px, sem girar. Ela fica presa numa linha a 55% da altura da tela enquanto a página rola por baixo. Sem controle deslizante |
| Teclado | Nada para operar no trilho. O botão "Rever o caminho" (44 px) refaz o percurso em 2,4 s. Foco visível em tinta, 3 px |
| Leitor de tela | Lista ordenada com 4 itens e o marco da IA como texto do item 2. Cápsula e trilho com `aria-hidden`. Título vira `h2` |
| Movimento reduzido ou "Pausar movimento" | Cápsula parada na estação 1. Tudo aceso. Sem "Rever o caminho" |
| Sem JavaScript | Igual ao movimento reduzido |

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cápsula em pé com fundo transparente | Uma por mundo aberto (cabelo, vida, sono) e a neutra. Energia e peso só quando abrirem | WebP com transparência, 320 x 428 px, até 35 KB cada |
| 4 objetos em redoma | Celular com lista marcada, estetoscópio com crachá em branco, folha com QR e sem palavras, calendário com visto. Vidro neutro para servir em qualquer fundo | WebP com transparência, 312 px, até 40 KB cada |
| 5 peles de trilho | Capim, pontos de pulso, estrelas, raios, faixas de estrada | SVG em código, até 2 KB cada |
| Quadro de conceito novo | Cápsula em pé sobre trilho aberto, trecho tracejado antes da receita. Um no neutro e um em Cabelo | 2 imagens 16:9 |
| Cápsula neutra | Decidir junto com a seção 1 (ver g) | 1 imagem |

Não pede vídeo.

## f. Riscos

| Tipo | Risco | Como evitar |
|---|---|---|
| Regulação | Cápsula deitada lida como remédio (RDC 96/2008) | Regra "cápsula sempre em pé" |
| Regulação | O caminho termina em "Receita" e parece garantia (Res. CFM 2.336, art. 11) | Trecho tracejado, "se houver indicação" e o aviso do alto |
| Regulação | Legendas por mundo viram 12 textos novos. Cada peça passa pelo diretor técnico | Só as legendas 1 e 2 mudam. Títulos fixos |
| Regulação | Em Peso, trilho com números ou barra que enche lembra meta de emagrecimento | Faixas de estrada sem número |
| Privacidade | O mundo vazar para o pixel pela URL ou por evento | Guardar o mundo no navegador (sessionStorage). A seção não dispara evento com o nome do mundo. O botão não põe o mundo na URL |
| Desempenho | Vídeo ou 3D ao vivo abaixo da dobra | Só imagem e CSS. Teto de 250 KB para a seção. Carregar só o mundo ativo, quando a seção estiver a 1 tela de distância |
| Acessibilidade | Texto apagado abaixo do AA; violeta sem cor de texto que passe | Tabela de contraste por mundo antes de publicar |

## g. Sugestões para o sistema de temas

1. **Cada mundo tem três cores, não uma:** cor cheia, cor clara de leitura (tinta com 7:1 ou mais) e a regra "texto nunca é branco sobre cor de mundo".
2. **Três tipos de seção, não dois:** desejo (cor cheia), explicação (cor clara: seção 3) e confiança (branco).
3. **Regra da cápsula:** sempre em pé, nunca dentro de tubo fechado, nunca menor que 48 px de altura.
4. **Movimento como ficha do mundo:** curva, duração e efeito de chegada definidos uma vez e reusados. Um efeito por seção, nunca em laço sobre texto.
5. **Mundo "Em breve" não tematiza o site.** Tocar nele abre "Quero ser avisado" e o site fica no mundo atual. No lançamento a seção 3 só precisa de neutro mais 3 peles.

Mais dois pontos para a regra geral: o botão principal é sempre tinta com texto branco, em qualquer mundo; e a cápsula neutra precisa de uma definição única (sugestão: cinco morrinhos, um de cada cor).

## h. Perguntas para o Helio

1. Com a tipografia como diferença única, a paleta ameixa e tangerina da Ela sai. Você aceita, ou quer manter a paleta da linha só no estado neutro?
2. Os passos: fecha em "Você responde · O médico avalia · Receita, se houver indicação · Acompanhamento", com a IA como marco pequeno no caminho? Ou a IA vira passo cheio, como no plano?
3. "Responda em 3 minutos" e "Retorno todo mês" são verdade na operação? Se não houver confirmação, os dois números saem.
