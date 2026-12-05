# Inclusão dos mundos Energia e hormônios e Peso

Pedido do Helio em 29/11/2026: os cinco segmentos tematizam o site, não só três.
Este arquivo complementa o [CONTRATO-APLICACAO.md](CONTRATO-APLICACAO.md). Onde os dois divergem sobre estes dois mundos, vale este.

## 1. A regra nova

- `data-mundo` passa a aceitar `energia` e `peso`. Os cinco mundos tematizam o site inteiro, do mesmo jeito: cor cheia, cápsula, gesto e texto.
- Os dois continuam marcados como **"Em breve"** (`RP.MUNDOS.energia.disponivel === false`, idem `peso`). O compilado de negócio recomenda lançar sem eles: hormônio pede exame e é remédio controlado; emagrecimento espera o parecer da advogada.
- "Em breve" muda **só três coisas**, e a fundação cuida das duas primeiras:
  1. O `<html>` ganha `data-disponivel="nao"` (nos outros casos, `"sim"`).
  2. Todo botão principal marcado com `data-cta="avaliar"` troca sozinho o texto para "Ver cuidados disponíveis" e, ao clicar, abre a lista de troca de mundo (`RP.abrirTroca`). Com mundo disponível ou neutro, o botão volta ao texto original.
  3. A seção mostra o `.selo-breve` perto do título e, onde fizer sentido, uma linha de aviso (textos no item 4).
- Para abrir um dos dois de verdade no futuro, basta trocar `disponivel` para `true` na ficha do mundo. Nada mais muda. Por isso, **não escreva código que trate `energia` e `peso` pelo nome**: use sempre `RP.MUNDOS[id].disponivel` ou `html[data-disponivel="nao"]`.
- A porta (seção 5) não muda: ela é sempre neutra e lista os 3 cuidados abertos mais a linha "Em breve".

## 2. Ficha dos dois mundos

| Campo | Energia e hormônios | Peso |
|---|---|---|
| `id` e código | `energia`, `m4` | `peso`, `m5` |
| Nome e nome curto | "Energia e hormônios", "Energia" | "Peso", "Peso" |
| Ícone | `#i-m4` (sol) | `#i-m5` (estrada) |
| `--mundo` | `#FFB703` | `#12B5A6` |
| `--mundo-sobre` | `#101114` | `#101114` |
| `--mundo-clara` | `#FFE7A3` | `#A8E9E2` |
| `--mundo-escura` | `#8A5A00` | `#0B766C` |
| `--mundo-luz` | `#FFB703` | `#12B5A6` |
| Botão sobre a cor cheia | tinta `#101114`, texto branco | tinta `#101114`, texto branco |
| Gesto (uma vez) | A luz sobe, como nascer do sol | Uma luz percorre a estrada em velocidade constante |
| Mundo na cápsula | Sol nascendo atrás de morros pequenos, caminho de terra | Estrada lisa e clara entre colinas verdes, **sem números e sem fita métrica** |

Texto sobre âmbar e sobre turquesa é sempre tinta. Branco reprova nos dois.

## 3. Recursos já gerados (Neon, brutos, 896×1200)

Em `layout/site-conceito/midia/`, com o pedido ao lado (`.pedido.txt`):

| Arquivo | Fundo | Para |
|---|---|---|
| `s1-m4-capsula-bruta.jpg`, `s1-m5-capsula-bruta.jpg` | Liso, na cor cheia do mundo | Seção 1 (cápsula gigante) |
| `s6-m4-capsula-bruta.jpg`, `s6-m5-capsula-bruta.jpg` | Branco puro | Seção 6 |
| `s7-m4-capsula-bruta.jpg`, `s7-m5-capsula-bruta.jpg` | Preto puro | Seção 7 (dentro da redoma) |

Cada agente trata as suas brutas do mesmo jeito que tratou as dos mundos 1 a 3 (corrigir o fundo, recortar no mesmo enquadramento, converter para WebP ou JPG leve) e apaga a bruta no fim. Confira cada uma com a ferramenta de leitura: cápsula em pé, nada de número na estrada, nada que pareça remédio. Se uma estiver ruim, gere de novo (`revisao/recurso-neon.sh`, até 2 gerações por seção).

Já existiam: `midia/cap-energia-*.jpg`, `cap-peso-*.jpg`, `cap-energia.mp4`, `cap-peso.mp4`, `s2-m4-fechada.jpg` (seção 2) e os recortes `s8-m4-cap.webp`, `s8-m5-cap.webp` (seção 8). A seção 3 recorta as suas das imagens fechadas, como fez com as outras.

## 4. Textos por seção (rascunho, vão ao médico e à advogada)

Travas próprias destes dois mundos:
- **Energia e hormônios:** não escrever "testosterona", "reposição", "TRT", "menopausa", "performance", "anti-idade", "ganho de massa", "libido" nem "disposição de jovem". Não sugerir que o cansaço tem causa hormonal.
- **Peso:** não escrever número de quilos, meta, prazo, "emagrecer", "secar", "caneta", "injeção" nem nome de remédio. Sem antes e depois, sem balança, sem fita métrica com números.

| Seção | Energia e hormônios | Peso |
|---|---|---|
| 1 Topo, título | "Sente queda de energia no dia a dia?" | "Seu peso mudou e você busca orientação médica?" |
| 1 Topo, apoio | "Conte ao médico como andam sua energia, seu sono e seu humor." | "Conte ao médico o que mudou e o que você já tentou." |
| 1 Topo, atalhos | Passam a ser 5. Os dois novos levam um ponto ou selo pequeno "Em breve". A linha solta "Em breve: ..." sai | idem |
| 2 Tratamentos, quadro branco | Rótulo "ENERGIA E HORMÔNIOS" · pergunta "Falta energia no dia a dia?" · apoio "Este cuidado abre em breve. Quando abrir, começa com avaliação e exames pedidos pelo médico." | Rótulo "PESO" · pergunta "Seu peso mudou?" · apoio "Este cuidado abre em breve. Quando abrir, o médico avalia o seu histórico antes de indicar qualquer caminho." |
| 2 Tratamentos, comportamento | O painel passa a ser escolhível como os outros (abre a cápsula, alarga, mostra o quadro). No quadro: selo "Em breve", botão com `data-cta="avaliar"` e, no lugar do preço, "Ainda sem avaliação aberta." | idem |
| 3 Como funciona, legenda do passo 1 | "Você conta como andam sua energia e seu dia a dia." | "Você conta o que mudou no seu peso e na sua rotina." |
| 4 IA e médico, apoio | "Você conta como anda a sua energia. O médico lê tudo e decide." | "Você conta o que mudou. O médico lê tudo e decide." |
| 4 IA e médico, padrão atrás do vidro | Arco | Linhas paralelas |
| 6 Preços, aviso (caixa em névoa, acima das etapas) | "Energia e hormônios abre em breve. Estes preços valem hoje para Cabelo, Vida sexual e Sono e mente." | "Peso abre em breve. Estes preços valem hoje para Cabelo, Vida sexual e Sono e mente." |
| 7 Confiança, apoio do cartão do médico | "Hormônio só com exame que comprove a falta. Nunca para estética." | "Sem meta de quilos nem prazo. O médico avalia histórico e exames antes de indicar." |
| 8 Fechamento, título | "Energia e hormônios chega em breve." | "Peso chega em breve." |
| 8 Fechamento, apoio | "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente." | o mesmo |

A frase de Peso na seção 7 cita "quilos" de propósito, como negação. É a única exceção à trava e veio da proposta da seção.

Nas seções 1, 3, 4, 6 e 8, o botão principal recebe `data-cta="avaliar"` e a fundação troca o texto. Na seção 8, a faixa usa a cor cheia do mundo como nos outros (não o tom claro que a proposta antiga sugeria).

## 5. Testes

Cada seção acrescenta aos seus testes:
1. `RP.escolherMundo("energia")` e `("peso")` são aceitos e a seção assume cor, cápsula e texto do mundo.
2. Com mundo "Em breve": o selo aparece, o botão principal diz "Ver cuidados disponíveis" e não leva à avaliação; ao voltar para um mundo disponível, o botão volta ao normal.
3. Contraste de 4,5 ou mais no texto sobre âmbar e sobre turquesa, nas duas linhas.
4. Nenhuma das palavras proibidas do item 4 aparece no HTML.
5. Os testes antigos que diziam "Em breve não muda o mundo" são trocados pelo comportamento novo.
