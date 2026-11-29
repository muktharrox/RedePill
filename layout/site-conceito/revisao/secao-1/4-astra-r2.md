# Astra · Rodada 2 · Seção 1 — Topo

**Mudo meu voto para B, tipografia.** É a diferença entre Ele e Ela que a pessoa consegue perceber enquanto lê qualquer seção. O mundo escolhido passa a comandar a cor. Energia e Peso ficam disponíveis para uma espiada na cápsula, com “Em breve” visível antes do toque.

## Parte 1 · Os 12 problemas e correções do Fable

| Nº | Parecer | Motivo e correção |
|---|---|---|
| 1 | **Concordo.** | Energia já vem marcada no HTML e o JavaScript a seleciona de novo. Abrir no neutro. A ordem dos cinco atalhos já está certa. Faltam as duas etiquetas “Em breve”. `index.html:110–124`, `pagina.js:649` |
| 2 | **Concordo com a correção.** | “Só a imagem” é impreciso. Mudam também o estado do disco e o botão marcado. A escolha de um tema disponível deve chegar às oito seções. `pagina.js:296–301` |
| 3 | **Concordo.** | No desktop, a cápsula tem cerca de 315 px dentro de um disco de 440 px. Usaria recorte transparente, luz atrás do vidro e altura visível de 480 px, com inclinação de 12°. `palco-1-1440-ele.png`, `pagina.css:352–360` |
| 4 | **Concordo com a ordem. Discordo da faixa horizontal.** | O cartão começa em y≈617 **do palco**. A captura mostra a cerâmica coberta e Peso isolado na última linha. Ela não prova que todos os atalhos ficaram fora da tela. Exibiria os cinco com quebra de linha, antes das ações. `palco-1-390-ele.png` |
| 5 | **Concordo em parte.** | “Ver preços” e a faixa de fatos aparecem no quadro e somem no palco. Recuperaria o link e os fatos confirmados. Repor os três dizeres literais traria de volta a promessa de cancelamento em um clique. `01-topo.jpg`, `index.html:103–108`, `plano-final.md:23,34,41` |
| 6 | **Concordo em retirar “1 clique”.** | O plano prevê dois toques. “Sem fidelidade” descreve uma condição comercial diferente. Usaria essa frase para o anual somente após confirmar as condições. `prompts/01-topo.txt:7`, `plano-final.md:41,66,89` |
| 7 | **Concordo em parte.** | “Receita digital quando o médico indicar” resolve a ambiguidade. A correção do Fable ainda promete “retorno marcado” sem esclarecer se a avaliação avulsa o inclui. `index.html:105–106`, `plano-final.md:71,89` |
| 8 | **Discordo do diagnóstico.** | Os cinco botões têm nome por extenso ou abreviado. Quatro pontos ficam abaixo de 3:1 sobre branco, mas a escolha já é legível pelo texto. Ícones de 20 px ajudam a reconhecer os mundos. `index.html:119–124`, `pagina.css:375–377` |
| 9 | **Concordo.** | Com movimento reduzido, o ponteiro ainda aplica até ±9°. Ao pausar, zerar a rotação imediatamente, inclusive se o ponteiro permanecer sobre a peça. `pagina.js:283–289,302–313`, `pagina.css:360` |
| 10 | **Concordo para a landing.** | Os cinco JPEG somam 2,07 MB em disco. As cinco imagens do palco têm carga adiada, mas a abertura já referencia os mesmos arquivos. Isso não mede o tráfego. Na landing, priorizar a imagem neutra, mirar 70 KB e carregar a escolhida sob demanda. `index.html:77–82,111–115` |
| 11 | **Concordo com “Sono e mente”. Discordo do veto a “hormônios”.** | O plano pede parecer sobre citar “testosterona baixa” e “menopausa”. O próprio plano usa “Energia e hormônios”. Adotaria o nome completo no Topo e em Tratamentos, com “Em breve”. `index.html:122–123,166,178`, `plano-final.md:66,90` |
| 12 | **Concordo com o aviso.** | O botão já informa se está pressionado. Falta comunicar o efeito no restante do site. Reutilizar a região de aviso existente para dizer uma vez “Página atualizada para Cabelo”, mantendo o foco. `pagina.js:296–301`, `index.html:476` |

## Parte 2 · Onde mantenho ou mudo meu voto

| Nº | Discordância | Voto depois da réplica |
|---|---|---|
| 1 | Ele e Ela | **Abandono D.** O cabeçalho prevê botões de pelo menos 44 px, e não os 36 px citados. Fable também comparou as letras do meu alternador com o fundo do mundo, embora eu tivesse proposto um fundo próprio. O que me convenceu foi o alcance de B. A largura dos títulos distingue as linhas até na seção branca de preços. A Archivo já inclui esse eixo. `pagina.css:197–204`, `index.html:10` |
| 2 | Em breve | **Abandono a prévia na página inteira.** Se alguém está em Cabelo e espia Peso, repintar até o fechamento torna ambíguo qual avaliação o botão inicia. A espiada local preserva a escolha anterior. |
| 3 | Neutro | **Abandono o leque de cinco peças iguais e o título em forma de pergunta.** A seção seguinte já oferece os cinco mundos, e o cartão do Topo já faz a pergunta. Preservo uma peça principal parada e retiro o carrossel da proposta. `index.html:117–124,132–191` |
| 4 | Transição | **Defendo os 180 ms.** O gesto que Fable quer valorizar é a troca do site inteiro. A nova cor em toda a área visível já comunica isso, inclusive para quem escolheu em Tratamentos e está longe da cápsula do Topo. |
| 5 | Ilustração no celular | **Abandono o teto de 160 px.** A 240 px há espaço para ler a paisagem dentro do vidro. Os 350 px de sobra estimados pelo Fable dependem das quebras do texto. Deixaria a peça continuar abaixo da dobra. |
| 6 | Violeta de Sono | **Defendo `#49329A`.** Os 4,69:1 do Fable valem para branco opaco sobre `#7758F3`. Com o branco a 90% do apoio atual, a combinação proposta cairia para cerca de 4,12:1. Usaria branco opaco sobre violeta escuro, com 9,52:1, e cápsula recortada. `pagina.css:71,350` |
| 7 | Chegada por anúncio | **Defendo a entrada neutra em `/ele` ou `/ela`.** Um código opaco ainda identifica o segmento para quem tem a tabela de correspondência. Apagá-lo depois da chegada não desfaz o primeiro pedido ao servidor. A continuidade com o anúncio pode vir do primeiro toque no atalho. `plano-final.md:15,33–36` |

## Parte 3 · Decisões finais para as seis questões abertas

| Nº | Questão | Decisão para o conceito |
|---|---|---|
| 1 | Diferença entre linhas | **B no site inteiro.** Nos títulos, Archivo com largura 75 e peso 800 em Ele, largura 110 e peso 700 em Ela. Caixa normal nas duas. Corpo de 18 px. O alternador conserva os nomes e a marca de seleção. Trocar a linha preserva o mundo. |
| 2 | Energia e Peso | **Espiada só na cápsula.** Mostrar “Peso · Em breve” antes e depois do toque. Oferecer “Fechar prévia”. Se Cabelo estava escolhido, manter “Começar avaliação de cabelo”. Se a entrada era neutra, o botão continua levando à escolha de um tema disponível. |
| 3 | Composição neutra | **Quarta saída.** Uma cápsula imóvel com três elementos dos mundos disponíveis dentro do mesmo vidro, por exemplo capim na base, coração de vidro e lua ao fundo. Nenhum atalho marcado. Fundo azul `#2340FF` nas duas linhas. Título “Converse com um médico online”. |
| 4 | Troca de mundo | Aplicar cor, texto e seleção no toque. Dissolver só a imagem em **180 ms**. Um novo toque interrompe a troca anterior. Com pausa ou movimento reduzido, **0 ms**. “Todos os mundos” restaura o neutro e limpa o objetivo. |
| 5 | Celular | **240 px de altura para a ilustração** em 390 px de largura. Ordem de leitura e teclado igual à visual. Título, apoio, cinco atalhos com pelo menos **44 px** de altura, ações e cápsula inteira. |
| 6 | Texto dos mundos | **Um padrão por mundo, comum às duas linhas.** Exemplo em Sono e mente: “Como têm sido suas noites?” Apoio: “Conte ao médico como você dorme e como se sente durante o dia.” Manter “Consulta online com médico” no rótulo. O plano permite adaptar exemplos por linha sem presumir sintomas. `plano-final.md:65–71` |

## Parte 4 · Quatro pontos que faltaram nas duas revisões

1. **Dar ao paciente que volta uma entrada própria.** O quadro inclui “Entrar”. O cabeçalho da página de aprovação tem controles de revisão, e o palco oferece “Começar avaliação”. Na landing, restaurar “Entrar” em ambas as linhas, de qualquer mundo, com destino à área do paciente. `01-topo.jpg`, `index.html:47–65,103–107`, `plano-final.md:41`
2. **Separar abrir a cápsula de aplicar o mundo.** Em Tratamentos, o clique já abre ou recolhe a descrição. Atribuir a troca global ao mesmo clique faria até o gesto de fechar alterar o site. Manter o primeiro toque para ler e oferecer “Ver mundo Cabelo” no painel aberto. `pagina.js:18–21,317–321`, `index.html:137–145`
3. **Fazer a escolha sobreviver a uma falha de imagem.** Em 4G, o toque em Sono pode funcionar e a imagem da lua falhar. Aplicar nome, cor e ação imediatamente. Se o arquivo falhar, usar a peça neutra ou o ícone de lua. Deixar a cápsula anterior visível faria o Topo mostrar dois objetivos.
4. **Manter uma entrada funcional sem JavaScript.** O botão atual de avaliação é uma demonstração acionada por script. Na landing, “Começar avaliação” deve ser um link para a primeira etapa, e “Ver preços”, um link para a seção de valores. Assim, uma falha na troca de mundo ainda permite consultar o preço e iniciar a avaliação. `index.html:107`, `pagina.js:531`, `plano-final.md:33–36`

**Limite da conferência.** Usei as quatro imagens fornecidas, o código e os tamanhos dos arquivos. Em aparelho real, não verifiquei a primeira dobra, o tempo de carga em 4G nem os anúncios do leitor de tela.