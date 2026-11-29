# Seção 2 · Tratamentos: proposta de melhoria

Revisão feita por Fable e Astra (3 rodadas) e avaliada por Gemini Carbon e Gemini Neon. Todas as rodadas rodaram sem falha.
Nada foi testado em navegador nem em celular real. Os pesos são dos arquivos em disco.

## Resumo

1. Hoje o clique num painel só mostra uma frase. Ele precisa **escolher o mundo** para a página inteira.
2. A cápsula continua **branca nas duas linhas**. Ele e Ela mudam os controles: rótulo, seta e botão.
3. Depois da escolha, os 5 painéis ficam na mesma fileira. O escolhido alarga e ganha um quadro branco com pergunta e botão.
4. Vídeo só nos 3 cuidados disponíveis e só no computador. No celular, troca entre duas imagens.
5. "Em breve" fica fechado, sem seta, com aviso. Não muda o site.

## 1. O que funciona hoje e fica

- A abertura da cápsula em vídeo. É o nível do quadro de conceito.
- Abrir e fechar de qualquer ponto quando o cursor entra e sai (`capsulas-3d.js` 234–262).
- A imagem parada para quem pausa o movimento (`capsulas-3d.css` 66–74).
- O nome do cuidado sobre um rótulo sólido. Passa no contraste em qualquer cor.
- O título "O que você quer resolver primeiro?", que é a pergunta do funil.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O clique não escolhe nada. O atalho do Topo é outra escolha, desligada desta | `pagina.js` 296 e 317–322 | Uma ação só: escolher o mundo na página inteira, sem rolar |
| 2 | "Em breve" tem a mesma seta e o mesmo destaque. Na captura, o painel aberto é Energia | `index.html` 170–191, `palco-2-1440-ele.png` | Sem seta, cápsula fechada, toque abre um aviso |
| 3 | A página pede 3,66 MB de vídeo na carga, antes de a seção aparecer | `capsulas-3d.js` 42–48 e 62 | Só imagens na carga. Vídeo depois, e só 3 |
| 4 | No celular aparece um nome inteiro e um pedaço do segundo | `pagina.css` 764–766, `palco-2-390-ele.png` | Grade de 2 colunas, sem arraste lateral (item 5.8) |
| 5 | Ele e Ela são quase iguais aqui: só muda o tom do fundo | `palco-2-1440-ele.png` e `-ela.png` | Rótulo, seta e botão na cor da linha (seção 4) |
| 6 | Três valores de cor por mundo. O coral virou salmão. Energia flutua sobre a sombra | Briefing `#FF4D6D`, `pagina.css` 70, `capsulas-3d.css` 7, `cap-energia-fechado.jpg` | Um valor oficial por mundo, medido no vídeo final. Imagem nova de Energia fechada |
| 7 | Falta a frase de apoio do quadro. O título é parágrafo. O rodapé presume tratamento | Prompt, linha 3. `index.html` 134 e 194 | `h2` de até 52 px, "Cada cuidado começa com uma avaliação." ao lado. Rodapé: "O médico avalia o seu caso e diz se há tratamento indicado." |
| 8 | Depois de fechar com o mouse, a cápsula pode ficar aberta com o painel abaixado (lido no código) | `capsulas-3d.js` 107–108, 148–156. `pagina.css` 406 | Mesma regra de foco visível nos dois arquivos |
| 9 | Leitor de tela lê a descrição antes do nome. Altura fixa de 500 px corta texto ampliado | `index.html` 143–144 e 171. `pagina.css` 385 | Nome, depois situação. Altura mínima em vez de fixa |
| 10 | Arrastar inclina 15° um vídeo plano e pode cancelar o clique | `capsulas-3d.js` 176–211 | Tirar o arraste. Manter a inclinação leve do cursor |

Fora da seção, mas pesa: as imagens `r-*.jpg` (2,07 MB) seguem no HTML daqui, só invisíveis (`capsulas-3d.css` 19–22).

**A técnica de vídeo vai para as outras seções?** No lançamento, não. Cada clipe guarda 41 quadros completos para poder voltar (0,73 MB). Vídeo em 8 seções × 5 mundos seriam 40 clipes, perto de 29 MB. E os clipes vieram de gerador de vídeo por IA: não há cena 3D para editar, então cada ajuste gera outra cápsula. As outras seções usam imagens paradas dos mesmos mundos.

## 3. A seção nos mundos

Depois da escolha, no computador, a fileira de 5 continua. O painel escolhido fica com cerca de 40% da largura: a cápsula aberta e, ao lado, um **quadro branco** com rótulo, pergunta, apoio, botão e preço. Os outros quatro ficam com cerca de 15% cada, fechados, com nome. As medidas pedem um esboço.

| Estado | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Papel da linha (névoa ou creme). 5 painéis nas cores próprias | 5 cápsulas fechadas | Painéis sobem em sequência, 60 ms entre eles. Espiar abre a cápsula | "O que você quer resolver primeiro?" · "Cada cuidado começa com uma avaliação." |
| Cabelo | Painel verde. Fundo da seção com 10% de verde | Aberta: capim, pente, riacho | O vídeo de abertura. O quadro branco entra de lado | CABELO · Ele: "Notou entradas ou falhas no cabelo?" · Ela: "Fios mais finos ou mais queda que o normal?" · "Na consulta online com médico, você conta quando percebeu." |
| Vida sexual | Painel coral. Fundo com 10% de coral | Aberta: coração de vidro | O vídeo de abertura. O botão pulsa uma vez | VIDA SEXUAL · "O que mudou na sua vida sexual?" · Ele: "Conversa reservada com médico sobre desejo ou desempenho." · Ela: "Conversa reservada com médico sobre desejo ou desconforto." |
| Sono e mente | Painel violeta. Fundo com 10% de violeta | Aberta: lua, nuvens, estrelas | O vídeo de abertura. O quadro branco entra devagar (600 ms) | SONO E MENTE · "Como têm sido suas noites e seus dias?" · "Conte ao médico como estão seu sono e sua cabeça." |
| Energia e hormônios | O site não entra neste mundo. Âmbar só no painel | Fechada, imagem parada | Nenhum | "Energia e hormônios · Em breve" · "Este cuidado ainda não está disponível para avaliação." |
| Peso | O site não entra neste mundo. Turquesa só no painel | Fechada, imagem parada | Nenhum | "Peso · Em breve" · "O acompanhamento de peso ainda não está disponível." |

Regras: nenhum título promete resultado. Todo texto fica sobre branco ou sobre o rótulo sólido, nunca direto na cor do mundo. Os textos são exemplos: a versão final passa pelo médico responsável e pela advogada.

## 4. Ele e Ela: a diferença única

**Escolha: a linha pinta os controles. O mundo pinta o vidro e o fundo. A cápsula é branca nas duas linhas.**
É a candidata A sem a parte da cápsula. O Carbon chama isso de D.

| Peça nesta seção | Ele | Ela |
|---|---|---|
| Rótulo em pílula (5 vezes) | Fundo tinta, nome branco | Fundo creme, nome ameixa, contorno tangerina de 2 px |
| Bolinha da seta | Lima com seta tinta (14,3:1) | Ameixa com seta creme (11,5:1) |
| Botão "Começar avaliação" | Tinta, texto branco | Ameixa, texto creme |
| Fundo da seção e título | Névoa, título tinta | Creme, título ameixa-escuro |
| Cápsula e cor do painel | Iguais | Iguais |

- Lima e tangerina nunca encostam na cor do mundo. Medido: lima dá de 1,3 a 3,5:1 e tangerina de 1,0 a 2,0:1.
- Tangerina não é cor de texto nem de botão sobre creme (2,2:1). Entra só como contorno.
- A letra é a mesma nas duas linhas, com apoio em 18 px. Assim a diferença é uma só.
- O texto muda por linha (seção 3). Isso é conteúdo, não visual.

Voltei atrás na cápsula escura de Ele. Motivos: dobra a produção 3D do site inteiro, e tinta sobre âmbar encosta na trava de "preto com dourado".

## 5. Interação e movimento

**Carga**
1. Na carga, 8 imagens: fechada e aberta de Cabelo, Vida sexual e Sono; fechada de Energia e Peso.
2. No computador, com rede boa e movimento ligado, os 3 vídeos baixam juntos quando a seção chega perto da tela.

**Computador**
3. Espiar (cursor ou foco visível): o painel sobe 14 px e a cápsula abre em 1,1 s. Ao sair, fecha em 0,8 s.
4. Escolher (clique, Enter ou Espaço): a cápsula termina de abrir. A cor da página muda em 250 ms. O painel alarga em 300 ms e o quadro branco aparece. A página não rola.
5. No quadro branco: "Começar avaliação" e, embaixo, "Avaliação: R$ 79" (valor provisório). O botão de avançar fica **ao lado** do botão do painel, nunca dentro dele.
6. O cabeçalho ganha o símbolo do mundo e "Trocar cuidado". O nome não fica preso no topo, para não expor quem está em público.
7. Trocar: clique em outro painel. "Ver todos os cuidados" volta ao neutro e limpa a escolha.

**Celular (até 900 px, ou tela ampliada a 200%)**
8. Neutro: grade de 2 colunas. Cabelo e Vida sexual em cima. Sono e mente embaixo, ao lado de um bloco "Em breve" com Energia e Peso em duas linhas pequenas, sem seta. Cartões de cerca de 173 × 210 px.
9. Toque: o cartão passa a ocupar a largura toda (cerca de 340 px de altura). A imagem fechada dá lugar à aberta em 280 ms. O quadro branco aparece embaixo.

**Em breve**
10. Tocar abre o aviso e "Ver cuidados disponíveis". Fechar ou Esc devolve o foco ao painel. O mundo anterior continua.

**Teclado e leitor de tela**
11. Cada painel disponível é um botão com `aria-pressed`. O aviso de "Em breve" usa `aria-expanded`.
12. Ao escolher, um anúncio único: "Cabelo escolhido. A página agora fala de cabelo." O foco fica no botão.

**Movimento reduzido ou pausado**
13. Nenhum vídeo é baixado. A imagem troca direto. A cor muda de uma vez.

**Depois**
14. A escolha fica guardada só naquela aba (`sessionStorage`) e chega ao cadastro já respondida e editável. Não entra no endereço.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 3 clipes mais leves | Cabelo, Vida sexual e Sono. Mesmos clipes, quadro a quadro, testando 24 quadros por segundo e 432 × 768. Meta perto de 320 kB (estimativa do Carbon, não verificada) | MP4 H.264 |
| 8 imagens paradas | As do item 5.1, em duas larguras (540 e 270 px) | AVIF com JPG de reserva |
| Energia fechada, nova | Cápsula apoiada no chão, como as outras | Imagem |
| 5 símbolos de mundo | Pente, coração, lua, sol, estrada. Legíveis a 24 px | SVG |
| Acerto de cor | Aproximar o fundo dos 3 clipes da cor do briefing, medir e adotar o valor medido | Pós-produção |
| Textos por linha | Rótulo, pergunta e apoio de 3 mundos, em Ele e em Ela | Texto revisado |
| Esboço de 390 px | Grade de 2 colunas contra faixas empilhadas, para escolher | Protótipo estático |

## 7. Riscos e travas

| Tipo | Risco | Cuidado |
|---|---|---|
| Privacidade | Scripts de anúncio (Meta, TikTok) leem sozinhos o texto dos botões e dos rótulos. Se rodarem na página, o mundo vaza mesmo fora do endereço | Decidir antes de construir (pergunta 2). É o risco que pode derrubar a ideia do site temático |
| Privacidade | O evento `redepill:capsula-toggle` leva o nome do segmento | Não ligar esse evento a ferramenta de medição |
| Regulação | Botão sem preço perto pode soar como consulta grátis | "Avaliação: R$ 79" junto do botão |
| Regulação | "Sono e mente" aparece como disponível, mas parte dos remédios dessa área é controlada (compilado, 7.7) | O médico responsável define o que o cuidado cobre antes de o texto ir ao ar |
| Regulação | A fita métrica de Peso pode sugerir medida do corpo | Levar à advogada antes de Peso abrir |
| Desempenho | O vídeo anda por saltos de posição. Pode engasgar. Vários vídeos juntos podem dar tela preta em celular | Vídeo só no computador. Testar em Safari |
| Produção | Cada navegador mostra a cor do MP4 de um jeito. Pode aparecer uma auréola oval | Cor oficial medida no vídeo final. Conferir em Chrome e Safari |
| Acessibilidade | Branco e tinta reprovam no violeta (4,37 e 4,32:1). Tab abre as cápsulas em sequência | Texto sobre sólido. Movimento reduzido já cobre o Tab |

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | A corrigida, com cápsula escura. Depois cedeu | B. Depois A corrigida, com prova | D: só os controles | D: fundo e cor de ação (azul, ameixa), cantos diferentes | **Controles na cor da linha, cápsula branca.** Aparece 5 vezes na tela e custa só CSS |
| Depois da escolha | Painel grande (8 colunas) e fila (4) | Cápsula grande e 4 botões | Mesma fileira, escolhido com 34% | 8 e 4, com quadro branco e nomes na fila | **Mesma fileira (Carbon), com cerca de 40%.** Não cria um segundo topo e as outras cápsulas não somem |
| Celular no neutro | 5 faixas de 96 px | 5 faixas | 3 faixas de 88 px e grupo "Em breve" | Grade de 2 colunas | **Grade (Neon), com faixas de reserva.** Miniatura de 64 px apaga o mundo. Decidir no esboço |
| Vídeo | Clipe "abre e fecha", 5 juntos, vídeo no celular | Um por vez. Teme salto | 3 clipes, só computador | Igual ao Carbon | **Carbon e Neon.** O clipe "abre e fecha" daria salto ao sair no meio |
| Em breve | Fresta de 40% e "Avise-me" | Fresta, só aviso | Fechado, sem "Avise-me" | Fechado e parado | **Fechado, só aviso.** Não chamar atenção para o que não se pode contratar |
| Enfeites e onda de cor | Folhas, pulso, círculo de 600 ms | Uma vez só | Cortar. Cor em 250 ms | Cortar. Folha voando lembra queda | **Cortados.** A abertura da cápsula já é o espetáculo |
| Demonstração no neutro | Uma cápsula abre 35% e fecha | Sono abre uma vez | Uma sempre entreaberta | Nenhuma | **Nenhuma.** Cápsula aberta parece escolhida |
| Guardar a escolha | `sessionStorage` | Só memória. Recarregar limpa | Não opinou | Memória se perde ao ir ao cadastro | **`sessionStorage`.** Sem isso, a equipe acaba pondo o cuidado no endereço |
| Chegada por anúncio | Já no mundo, por código que não diz o nome | Sempre em neutro | Não opinou | Não opinou | **Aberta.** Pergunta 1 |

**Do Gemini, aceitei:** cápsula sempre branca; fileira única; quadro branco para o texto; botão de avançar fora do botão do painel; preço junto do botão; texto por linha; cabeçalho discreto; fim dos enfeites, da onda de cor e da fresta; bolinha ameixa em Ela; altura mínima; novo texto do rodapé.

**Do Gemini, recusei:**

| Sugestão | De quem | Motivo |
|---|---|---|
| Cantos de 16 px em Ele e 24 px em Ela, letra estreita em Ele | Neon e Carbon | Seria uma segunda e uma terceira diferença. O Helio pediu uma |
| Seta azul em Ele e ameixa em Ela sobre pílula branca | Neon | Pouco contraste entre as duas linhas. Tinta contra creme se vê de longe |
| Apoio em 18 px só em Ela | Carbon | 18 px serve às duas linhas |
| "Sem receita de tarja preta pela internet" em Sono | Carbon | É regra clínica. Quem escreve é o médico responsável |
| Dizer que Energia "entra na próxima fase por exigir exames" | Carbon | Descreve serviço que ainda não existe |
| Trocar a fita métrica de Peso por bússola | Carbon | O conceito foi aprovado e Peso está fechado. Vira risco para a advogada |
| Só imagem no celular para sempre | Carbon e Neon | Aceito no lançamento. Depois vale testar um vídeo só de ida, tocado no toque |

Ressalvas do Astra na ratificação: ele mantém "chegar em neutro", "não guardar a escolha" e "sem coleta de contato". A terceira foi atendida.

## 9. Perguntas para o Helio

1. **Quem clica num anúncio de cabelo chega já no mundo Cabelo ou na página neutra?** Chegar no mundo cumpre a promessa do anúncio. Chegar no neutro é mais seguro para a privacidade. Pede a advogada.
2. **Você aceita tirar os scripts de anúncio das páginas que mudam de mundo e medir a conversão só pelo servidor?** Sem isso, o tema escolhido pode vazar para o anunciante.
3. **Os textos de cada mundo podem citar o sintoma de forma direta ("calorão", "ereção") ou ficam em tom reservado?** O Carbon propôs o tom direto. Esta proposta usa o reservado.

## Sugestões para o sistema de temas

1. **Uma ação de escolha** para Topo, painéis e funil, com `data-mundo` e `data-linha` na raiz. Trocar de linha preserva o mundo. "Ver todos os cuidados" limpa.
2. **Uma ficha por mundo:** nome, nome curto, símbolo, cor medida, textos de Ele e de Ela e situação. Hoje há "Sono", "Sono e mente" e "Sono e cabeça", e três valores de cor.
3. **Só mundo disponível tematiza o site.** "Em breve" aparece fechado e não muda nada.
4. **Papéis de cor fixos:** mundo = fundo e vidro. Linha = controles. Texto sempre sobre branco ou sobre o sólido da linha. Cada mundo ganha cor cheia, versão escura para texto e névoa de 10%.
5. **3D com orçamento:** uma cápsula branca por mundo, igual nas duas linhas. Vídeo só na porta de escolha. Nas outras seções, imagem parada. A assinatura de movimento vai para a entrada dos textos e botões, nunca colada sobre o render.

Também: o cabeçalho não mostra o nome do mundo. Página própria por segmento (para o Google) fica fora desta proposta.
