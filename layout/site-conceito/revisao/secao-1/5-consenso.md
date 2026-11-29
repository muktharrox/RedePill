# Seção 1 · Topo: consenso Fable e Astra (depois de 2 rodadas)

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`.
O que os dois aceitam está nas partes a até h. O que sobrou de divergência está na tabela do fim. Nada foi escondido.

Quem mudou de posição no debate:
- **Astra:** largou a candidata D (só o alternador) e votou B. Largou a prévia de "Em breve" na página inteira, o leque de 5 cápsulas e o teto de 160 px no celular.
- **Fable:** largou a troca automática de mundos no neutro, a faixa de atalhos que rola de lado, o nome curto "Energia", a lista de espera e a chegada por anúncio já tematizada. Aceitou o violeta escuro de Sono.

## a. Crítica da seção atual

**Fica:** a pergunta "O que você quer melhorar?" com 5 atalhos; os atalhos com 44 px, grupo com nome e estado marcado (`index.html` 117 a 125, `pagina.css` 367 a 376); o texto dentro das travas; o movimento só com `transform` e `opacity`.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O Topo abre em Energia, que está "Em breve". | `index.html` 110 a 124, `pagina.js` 649 | Abrir em neutro, sem atalho marcado. Etiqueta "Em breve" escrita nos 2 atalhos antes do toque. |
| 2 | Escolher um mundo muda só o disco, a imagem e o botão marcado. | `pagina.js` 296 a 301 | A escolha de um mundo disponível chega às 8 seções (ver d). |
| 3 | A cápsula perdeu o papel principal: cerca de 315 px, em pé, num disco de 440 px. No quadro ela ocupa cerca de 68% da altura, inclinada. | `01-topo.jpg`, `palco-1-1440-ele.png`, `pagina.css` 352 a 360 | Sem disco. Cápsula recortada com 480 px de altura visível, inclinada 12 graus, com luz atrás do vidro. |
| 4 | No celular o cartão cobre a cerâmica da cápsula e "Peso" fica sozinho na 3ª linha. | `palco-1-390-ele.png` (cartão em y≈617 do palco de 866 px) | Ordem: rótulo, título, apoio, 5 atalhos com quebra de linha, ações, cápsula inteira com 240 px. |
| 5 | O palco perdeu "Ver preços", "Entrar" e a faixa de fatos do quadro. | `01-topo.jpg`, `index.html` 103 a 108, `plano-final.md` 23, 34 e 41 | Voltar "Ver preços" (link para a seção de valores) e "Entrar" (área do paciente). Faixa só com fatos confirmados. |
| 6 | "Cancele em 1 clique" contradiz o plano (2 toques). | `prompts/01-topo.txt`, `plano-final.md` 41 | Tirar. Só anunciar a condição de cancelamento que a operação confirmar. |
| 7 | "Receita digital válida" soa como receita garantida. "Retorno marcado" depende do que a avaliação de R$ 79 inclui. | `index.html` 106, `plano-final.md` 71 e 89 | "Receita digital quando o médico indicar." O resto depende da pergunta 2 ao Helio. |
| 8 | Com movimento reduzido, a cápsula ainda gira até 9 graus atrás do cursor. | `pagina.js` 302 a 313 | Zerar a rotação e ignorar o cursor nesse modo. |
| 9 | O leitor de tela lê as 5 descrições: as 4 imagens inativas só ficam com opacidade 0. | `pagina.css` 358 a 360, `index.html` 111 a 115 | `hidden` ou `aria-hidden` nas inativas. Na landing, o título vira `h1`. |
| 10 | 5 imagens somam 2,07 MB, todas com carga adiada. | `index.html` 111 a 115 | Na landing: só a imagem neutra com prioridade, em AVIF de até 70 KB. A escolhida carrega no toque. |
| 11 | Nomes curtos: "Sono" e "Energia". | `index.html` 122 e 123 | Nomes oficiais: "Sono e mente" e "Energia e hormônios". |
| 12 | A troca não avisa o que mudou no resto do site. | `pagina.js` 296 a 301 | Uma frase na região de aviso: "Página atualizada para Cabelo." O foco não sai do atalho. |

Menor: o ponto colorido de 10 px tem contraste abaixo de 3:1 em 4 atalhos (`pagina.css` 377). Não é falha, porque o nome está escrito. Trocar por ícone de 20 px ajuda a reconhecer o mundo.

## b. A seção nos mundos

Regra: **o mundo manda na cor. A linha manda na letra.** Cores de fundo medidas das imagens (`pagina.css` 69 a 73), para não aparecer emenda. Rótulo "CONSULTA ONLINE COM MÉDICO" em todos.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| **Neutro** | Divergência 1 (cor da linha ou azul para as duas). Texto branco. | Uma cápsula só, parada, com 3 elementos dos mundos disponíveis no mesmo vidro: capim na base, coração de vidro, lua ao fundo. | Flutua 10 px em 7 s, como hoje. Sem troca automática. | Divergência 2. Apoio: "Avaliação online e receita digital quando o médico indicar." |
| **Cabelo** | Verde `#32B162`, texto tinta `#101114` (6,83:1). Botão tinta. | Capim alto com o pente como ponte. | Uma onda de vento atravessa o capim, uma vez. | "A queda de cabelo preocupa você?" · "Conte ao médico quando percebeu a mudança e o que tem observado." |
| **Vida sexual** | Coral `#FE6365`, texto tinta (6,46:1). | Coração de vidro. | Um pulso suave de luz, sem piscar. | "Quer conversar sobre sua vida sexual?" · "Fale com o médico, com sigilo, sobre o que mudou e o que isso significa para você." |
| **Sono e mente** | Violeta escuro `#49329A`, texto branco opaco (9,52:1). Lua em `#7A5CFF`. Pede cápsula recortada. Enquanto não houver: `#7758F3` com branco opaco (4,69:1). | Lua crescente entre nuvens. | Uma nuvem desliza 6 px. | "Como têm sido suas noites?" · "Conte ao médico como você dorme e como se sente durante o dia." |
| **Energia e hormônios** (Em breve) | O site não muda de cor. Só a luz atrás do vidro fica âmbar `#FBB302`. Quando abrir: fundo âmbar, texto tinta (10,38:1). | Sol entre morros. | A luz sobe 6 px e para. | Título do estado anterior. Aviso: "Energia e hormônios · Em breve. Este atendimento ainda não abriu." Nunca "performance" nem "anti-idade". |
| **Peso** (Em breve) | Só a luz fica turquesa `#1FAAA7`. Quando abrir: fundo turquesa, texto tinta (6,62:1). | Fita métrica que vira estrada. | A luz percorre uma curva. Sem número e sem meta. | Título do estado anterior. Aviso: "Peso · Em breve. Este atendimento ainda não abriu." |

O botão principal leva o nome do mundo: "Começar avaliação de cabelo". No neutro: "Começar avaliação" (abre a pergunta de objetivo).

## c. Ele e Ela: candidata B (tipografia), por 2 a 0

| Linha | Títulos | Texto corrido |
|---|---|---|
| Ele | Archivo, largura 75, peso 800 | 18 px, igual |
| Ela | Archivo, largura 110, peso 700 | 18 px, igual |

Motivos:
1. Aparece em toda seção, até na de preços, que é branca.
2. Não depende de cor. Funciona sobre os 5 mundos e para daltônicos.
3. Custo zero: a fonte já carrega o eixo de largura (`index.html` 10). Uma só versão de cada cápsula.
4. A candidata A falha sobre os mundos: tangerina fica entre 1,18 e 2,00:1 e lima abaixo de 3:1 em 4 dos 5.
5. Sem a palavra em itálico serifado: pede segunda fonte e encosta na trava "serifa editorial".

No Topo: o mesmo título sai estreito e pesado em Ele, largo em Ela. O alternador mostra cada nome na sua letra. Trocar a linha preserva o mundo. Caixa alta em Ele: divergência 4.

## d. Interação: a troca de mundo no site inteiro

**Dois estados separados:** o **mundo exibido** (o que a tela mostra) e o **objetivo da avaliação** (o que segue para o funil). Só um mundo disponível vira objetivo.

### Escolher um mundo disponível
1. Toque, clique, Enter ou Espaço no atalho. Passar o cursor ou focar só destaca: explorar não é escolher.
2. Na hora: atalho marcado, cores do site, título, apoio, botão e `<html data-mundo="cabelo">`.
3. Topo, Tratamentos e Fechamento recebem fundo e peça do mundo. Passos e dúvidas recebem os exemplos. Médico, preços, sigilo e rodapé seguem brancos, com um detalhe.
4. A imagem da cápsula dissolve em 180 ms e o gesto do mundo toca uma vez (até 600 ms). Um novo toque interrompe a troca anterior.
5. Rolagem, foco e espaço da peça não mudam. A altura do título é reservada para 3 linhas.

### Voltar ao neutro
1. Controle "Todos os mundos" junto dos atalhos.
2. O mesmo controle no cabeçalho, depois da rolagem, ao lado do nome do mundo.
3. Tocar de novo no atalho marcado também desmarca.
Voltar limpa o objetivo e preserva a linha.

### Tocar num "Em breve"
1. Só a cápsula e a luz atrás dela mostram aquele mundo. É uma espiada.
2. O resto do site, o título e o objetivo ficam como estavam. Se Cabelo estava escolhido, o botão continua "Começar avaliação de cabelo".
3. Aparece o aviso ao lado dos atalhos e o controle "Fechar prévia".
4. Não inicia cadastro, cobrança nem lista de espera.

### Celular, teclado, movimento reduzido
1. **Celular (390 px):** um toque basta. Cápsula sem inclinação pelo dedo. Sem vídeo em rede lenta.
2. **Teclado:** Tab percorre os atalhos na ordem visual. O foco fica no atalho escolhido.
3. **Leitor de tela:** um aviso curto por troca. "Em breve" faz parte do nome do botão.
4. **Movimento reduzido ou pausa:** troca em 0 ms, imagem fixa, sem flutuar e sem inclinar.
5. **Falhas:** se a imagem do mundo não carregar, valem nome, cor e ação, com a peça neutra ou o ícone. Sem JavaScript, "Começar avaliação" e "Ver preços" são links que funcionam.

## e. Recursos novos a produzir

| # | Recurso | Descrição | Formato |
|---|---|---|---|
| 1 | Cápsula neutra | Uma cápsula com capim, coração de vidro e lua no mesmo vidro. Cena de fim de tarde, para a lua e o capim conviverem. | Recorte com transparência, AVIF e WebP, 480 e 960 px de largura, até 70 KB |
| 2 | 5 cápsulas recortadas | As atuais, sem fundo, com a sombra em arquivo separado. | Igual ao 1 |
| 3 | 5 gestos de movimento | Onda no capim, pulso do coração, nuvem, sol que sobe, luz na estrada. Até 600 ms, tocam uma vez. | Vídeo curto ou camada animada, até 150 KB cada |
| 4 | 5 ícones de mundo | Folha de capim, coração, lua, sol, estrada. | SVG, 20 px, traço de 2 px |
| 5 | Nova cápsula de Peso | Hoje ela parece a de Energia (colinas verdes com estrada). Fita em primeiro plano, sem as mesmas colinas. | Imagem como as atuais |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título por dor virar promessa. | Títulos em forma de pergunta, sem verbo de resultado. Textos passam pelo diretor técnico. |
| Regulação | A página principal precisa do nome do estabelecimento e do diretor técnico com CRM (Res. CFM 2.336). | Rodapé com esses dados antes de publicar. Não é do Topo, mas trava a publicação. |
| Privacidade | O mundo vazar por endereço, parâmetro de campanha, evento de anúncio ou nome de arquivo. | Entrada sempre neutra em `/ele` ou `/ela`. Escolha só em `sessionStorage`. Arquivos com nome que não diz o segmento. |
| Privacidade | Celular compartilhado reabrir o site em "Vida sexual". | A escolha morre ao fechar a aba. Título da aba sempre genérico. |
| Desempenho | 5 imagens ou vídeos de uma vez. | Só a peça neutra na primeira carga. Meta: conteúdo principal em 2,5 s no 4G e JavaScript abaixo de 80 KB. |
| Acessibilidade | Mundo comunicado só por cor. | Nome escrito no atalho, no botão principal e no cabeçalho, mais o ícone. |

Não verificado por nenhum dos dois: aparelho real, tempo em 4G, leitor de tela.

## g. Sugestões para o sistema de temas

1. **Mundo exibido e objetivo são coisas diferentes.** "Em breve" só espia.
2. **Cores por uso, 4 por mundo:** fundo, texto sobre o fundo, detalhe sobre branco (`#157A3C`, `#C4223F`, `#5B3FD6`, `#8A5A00`, `#0B766C`, todos acima de 4,5:1) e contorno de foco.
3. **Quem manda na cor:** o mundo. A linha manda na letra.
4. **Uma ação explícita troca o mundo.** Em Tratamentos, o toque abre a cápsula; um botão "Ver mundo Cabelo" no painel aberto aplica o mundo.
5. **Persistência só na aba.** Um script curto no `<head>` aplica o mundo antes de pintar.

Mais três cuidados:
- Preço, cancelamento e identificação médica vêm de uma fonte só, iguais em todos os mundos.
- Nomes: a página usa `data-tema` e o plano diz `data-linha`. E `data-mundo` já existe dentro do Topo (`index.html` 110 a 115): no CSS, escrever `html[data-mundo]`.
- Uma função só, `escolherMundo(mundo, origem)`, e um evento `redepill:mundo` para as seções ouvirem.

## h. Perguntas para o Helio

1. **No neutro, cada linha mantém a sua cor** (Ele azul, Ela ameixa) ou as duas ficam azuis? Isso decide se ameixa, tangerina e creme continuam na marca.
2. **A avaliação de R$ 79 já inclui retorno marcado?** O acompanhamento "todo mês" vale só para a assinatura? Isso decide o título e o apoio do neutro.
3. **Caixa alta nos títulos de Ele?** Dá mais diferença entre as linhas, mas cansa em título longo.

## Divergências que sobraram

| # | Tema | Fable | Astra | Estado |
|---|---|---|---|---|
| 1 | Cor do neutro | A linha escolhe: azul `#2340FF` em Ele, ameixa `#4B1D6B` em Ela. Preserva o que o Helio aprovou. | Azul nas duas. Só assim a tipografia é a diferença **única**. | Aberta. Pergunta 1. |
| 2 | Título do neutro | Manter o aprovado: "Um médico que acompanha você todo mês". | "Converse com um médico online", que não promete frequência. | Aberta. Depende da pergunta 2. |
| 3 | Transição | Além dos 180 ms, um gesto de cor: a cor nasce do ponto tocado e cobre a tela em 400 ms, só em aparelho capaz. | Só os 180 ms na imagem. A cor nova na tela inteira já comunica. | Aberta. Base comum: 180 ms. O gesto extra se decide vendo no palco. |
| 4 | Caixa alta em Ele | Sim, em título de até 40 letras e em rótulo. | Não. Caixa normal nas duas; a largura da letra basta. | Aberta. Pergunta 3. |
| 5 | Peça do neutro | Aceita a cápsula com 3 elementos, com ressalva: é a imagem mais difícil de gerar e muda a cada mundo novo. Reserva: a cápsula de um mundo disponível, sem atalho marcado. | Cápsula única com 3 elementos. | Quase fechada. Falta ver a imagem. |
