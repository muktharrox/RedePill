# Seção 1 · Topo: réplica do Fable à revisão do Astra

Li `2-astra-r1.md` depois de gravar `1-fable-revisao.md`. As duas revisões são independentes.

## 1. Onde concordamos (vira base da proposta)

| Tema | Ponto comum |
|---|---|
| Estado inicial | Abrir em neutro, sem atalho marcado. Energia não pode ser o padrão (`index.html` 110 a 124, `pagina.js` 649). |
| "Em breve" | A etiqueta aparece escrita no atalho antes do toque. Só os 3 disponíveis levam à avaliação. |
| Alcance da troca | Escolher um mundo muda as 8 seções, não só a imagem. |
| Texto | Voltar "Ver preços". Receita só "quando indicada pelo médico". Tirar "Cancele em 1 clique". |
| Cápsula no desktop | Sai o disco opaco. Cápsula maior, inclinada, com luz atrás do vidro. |
| Celular | Ordem: título, apoio, seletor, ações, ilustração. |
| Movimento reduzido | Zerar a inclinação pelo cursor (`pagina.js` 302 a 307). Troca em 0 ms. |
| Sono e mente | Texto branco. Tinta sobre violeta não passa em 4,5:1. |
| Privacidade | Escolha só na memória da aba. Sem mundo no endereço, em parâmetro de campanha ou em evento de anúncio. |
| Persistência | Trocar Ele e Ela preserva o mundo. Nova visita começa no neutro. |

## 2. O que o Astra viu e eu não vi (aceito)

1. **Leitor de tela lê as 5 imagens.** As 4 inativas só ficam com opacidade 0 (`pagina.css` 358 a 360). Correção: `hidden` ou `aria-hidden` nas inativas.
2. **Separar mundo exibido de objetivo da avaliação.** Qualquer segmento pode ser visto. Só um disponível preenche o objetivo do funil. É a regra certa para os "Em breve".
3. **Explorar não é escolher.** Passar o cursor numa cápsula de Tratamentos não troca o mundo do site. Só toque, clique ou Enter.
4. **O nome do arquivo vaza o mundo.** O pedido de `cap-cabelo.mp4` fica no registro do servidor. Antes do consentimento, os recursos precisam de nome que não diga o segmento.
5. **"Todo mês" e "retorno marcado" dependem do que o plano cobre.** A avaliação de R$ 79 é avulsa. A pergunta dele ao Helio trava o título e é melhor que uma das minhas.
6. **Preço e fatos clínicos numa fonte só.** O mundo troca exemplo e dúvida, nunca valor nem condição.

## 3. O que eu vi e o Astra não citou

1. **As candidatas A e D-alternador usam lima e tangerina, que somem sobre os mundos.** Tangerina fica entre 1,18 e 2,00:1 sobre as 5 cores. Lima fica abaixo de 3:1 em 4 das 5.
2. **Os hexadecimais do briefing não são os das imagens.** O Astra usou `#2DBE60`, `#FF4D6D`, `#FFB703`, `#12B5A6`. As imagens medem `#32B162`, `#FE6365`, `#FBB302`, `#1FAAA7` (`pagina.css` 69 a 73). Com o valor nominal, aparece a emenda entre imagem e fundo.
3. **O ponto colorido de 10 px não passa em 3:1** em 4 dos 5 atalhos (`pagina.css` 377).
4. **Peso das imagens:** 2,1 MB somados, todas com `loading="lazy"`, inclusive a primeira (`index.html` 111 a 115).
5. **Celular compartilhado:** `localStorage` faria o site reabrir em "Vida sexual" para outra pessoa. Por isso `sessionStorage`.
6. **Choque de nomes:** `data-mundo` já existe dentro do Topo (`index.html` 110 a 115) e a página usa `data-tema` onde o plano diz `data-linha`.
7. **Energia e Peso se parecem:** as duas cápsulas mostram colinas verdes com estrada. Só a cor separa.

## 4. Onde discordo

| # | Tema | Astra | Fable | Meu motivo |
|---|---|---|---|---|
| 1 | Ele e Ela | **D:** só o alternador do cabeçalho muda de cor. Mesmo título nas duas linhas. | **B:** tipografia. Ele estreita em caixa alta, Ela larga em caixa normal. | O Helio pediu uma diferença **marcante**. Um botão de 36 px no cabeçalho não é marcante, e no celular quase some. O plano também prevê texto diferente por linha (`plano-final.md` 65 a 69). A B custa zero e não depende de cor. A vantagem que o Astra aponta (uma só versão de cada cápsula) a B também tem. |
| 2 | "Em breve" | Prévia temática na **página inteira**, com a ação "Ver temas disponíveis". | Espiada **só na cápsula**. O site não entra no mundo. | Contradiz o problema 1 dele: o site todo âmbar sugere que Energia existe. Vira beco sem saída. E são os dois pilares mais sensíveis (Res. CFM 2.333 e canetas): menos superfície é mais seguro. A regra dele "mundo exibido ≠ objetivo" continua valendo com a espiada. |
| 3 | Neutro | Cinco cápsulas em leque, com igual destaque, paradas. Título novo: "Sobre o que você quer conversar com um médico?" | Uma cápsula grande em troca lenta entre os 3 disponíveis. Título aprovado. | Leque de 5 repete a seção 2, que vem logo abaixo, e abandona a peça única que o Helio aprovou. Em 160 px no celular, cinco cápsulas ficam com cerca de 60 px cada. O título novo repete a pergunta do cartão. **Mas aceito a crítica implícita:** troca automática pede botão de pausa e é mais frágil. Ver a síntese na questão 3. |
| 4 | Transição | Texto na hora. Só a imagem dissolve, em 180 ms. | A cor "vaza" da cápsula em 480 ms, só no Topo. | É o momento em que o pedido do Helio acontece: o site vira o mundo. Merece um gesto. É só `transform`, toca uma vez e cai para 0 ms com movimento reduzido. Concordo com ele em trocar o texto na hora, sem fusão. |
| 5 | Ilustração no celular | Até 160 px. | 300 px. | Em 390×844, título, apoio, seletor e botão ocupam cerca de 430 px. Sobram cerca de 350 px. Com 160 px, a peça 3D, que é o que o Helio mais gostou, vira miniatura. Proponho 240 px. |
| 6 | Violeta de Sono | Violeta escuro `#49329A` com texto branco (9,52:1). | Violeta medido `#7758F3` com texto branco (4,69:1). | Os dois passam. O meu funde com a imagem atual. O dele só funciona com cápsula recortada, mas dá um clima de noite e mais folga. Aceito o dele **se** o recorte for produzido. |
| 7 | Chegada por anúncio | Sempre no neutro. | Perguntar ao Helio se um código que não diz o segmento pode abrir o site já no mundo. | O dele é mais seguro e mais simples. O meu casa o anúncio com a página (anúncio de cabelo abre em cabelo). Não é decisão nossa: vai para o Helio e a advogada. Padrão até lá: neutro. |

## 5. Questões que ainda pedem decisão (para a rodada 2)

1. **Ele e Ela:** B (tipografia) ou D (só o alternador)? Se D, como ela atende a "diferença marcante" e os textos por linha do plano?
2. **"Em breve":** prévia na página inteira ou espiada só na cápsula?
3. **Neutro:** três saídas.
   - (a) Leque parado de 5, igual destaque (Astra).
   - (b) Uma cápsula em troca lenta, com botão de pausa (Fable).
   - (c) **Síntese que proponho:** leque parado com uma cápsula-líder grande à frente e as outras 4 menores atrás. Os 2 "Em breve" ficam no fundo, com etiqueta. Ao escolher, a escolhida vem para a frente e cresce. Sem movimento automático. No celular, 240 px de altura, com as 3 disponíveis inteiras.
4. **Transição:** 180 ms só na imagem, ou o gesto "a cor vaza da cápsula" em 480 ms no Topo?
5. **Celular:** altura da ilustração (160, 240 ou 300 px).
6. **Texto dos mundos:** o Astra propõe perguntas ("A queda de cabelo preocupa você?"). Eu propus "dor + Fale com um médico" ("Queda de cabelo? Fale com um médico."). Um padrão só, ou um por linha?
