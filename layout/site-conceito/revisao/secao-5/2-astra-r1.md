## a. Crítica da seção atual

**Eu moveria a seção 5 para a porta `/` e escolheria a candidata C para o site inteiro.** A melhor ideia do quadro é mostrar duas pessoas, com o mesmo destaque, oferecendo dois caminhos compreensíveis. Nas páginas `/ele` e `/ela`, bastam o nome da linha no cabeçalho e o acesso à outra. Quem chega por anúncio já está na linha escolhida. [Quadro de conceito](C:/Projetos/RedePill/layout/site-conceito/escolhidas/05-ele-ela.jpg) · [Plano final, linha 10](C:/Projetos/RedePill/layout/plano/plano-final.md:10)

**O que fica.** Os retratos vestidos, o olhar para a câmera e os nomes curtos “Ele” e “Ela”. No celular, as opções lado a lado continuam fáceis de localizar. Os botões atuais têm pelo menos 52 px de altura nessa largura. [Captura de 390 px](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-5-390-ele.png) · [CSS, linha 830](C:/Projetos/RedePill/layout/site-conceito/pagina.css:830)

| Impacto | Evidência | Correção específica |
|---|---|---|
| 1. A pessoa escolhe a linha duas vezes e o destino fica ambíguo. | O quadro oferece as duas entradas. O palco esconde uma delas, pede a troca no alto e repete “Ver linha” abaixo. Esse botão só exibe um aviso que fala em **avaliação**. [HTML, linha 263](C:/Projetos/RedePill/layout/site-conceito/index.html:263) · [CSS, linha 527](C:/Projetos/RedePill/layout/site-conceito/pagina.css:527) · [JS, linha 531](C:/Projetos/RedePill/layout/site-conceito/pagina.js:531) | Em `/`, mostrar dois links reais, “Entrar na linha Ele” e “Entrar na linha Ela”. Um toque abre a página indicada. Retirar o palco repetido do meio das duas páginas. |
| 2. Trocar de linha apaga a referência visual do segmento. | `aplicarTema()` muda `html[data-tema]`. Mudam até o fundo da prancha e o número 5. Já `escolherMundo()` atua no disco do topo. [JS, linha 257](C:/Projetos/RedePill/layout/site-conceito/pagina.js:257) · [JS, linha 296](C:/Projetos/RedePill/layout/site-conceito/pagina.js:296) · [Prancha Ele](C:/Projetos/RedePill/layout/site-conceito/logs/ver/prancha-5-1440-ele.png) · [Prancha Ela](C:/Projetos/RedePill/layout/site-conceito/logs/ver/prancha-5-1440-ela.png) | Dar fundo, cor e paisagem ao mundo. Ao passar de Cabelo · Ele para Cabelo · Ela, manter o pente, o capim e o verde na mesma posição. |
| 3. O texto antecipa uma interpretação clínica e repete o topo. | Ele reúne energia, sono e libido numa chamada. Ela afirma “É o seu corpo mudando”. São também as chamadas de abertura previstas nas duas páginas. [HTML, linha 269](C:/Projetos/RedePill/layout/site-conceito/index.html:269) · [HTML, linha 281](C:/Projetos/RedePill/layout/site-conceito/index.html:281) · [Plano, linha 65](C:/Projetos/RedePill/layout/plano/plano-final.md:65) | Na porta, fazer uma pergunta de navegação. Na página temática, falar de uma preocupação por vez. Para Ela, preservar o acolhimento com “O que você percebeu merece ser ouvido”. |
| 4. O movimento encobre a escolha e a cápsula perde a paisagem. | No código de `#s5`, verifiquei uma cortina de tela inteira de **300 + 440 ms** e uma `.pilula-flutua` em ciclo de 8 s. A abertura em duas metades está documentada para `#s2`. No palco de 390 px, a peça invade o contorno da cabeça. [JS, linha 264](C:/Projetos/RedePill/layout/site-conceito/pagina.js:264) · [CSS, linha 544](C:/Projetos/RedePill/layout/site-conceito/pagina.css:544) · [Coordenação 3D](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md) · [Captura móvel](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-5-390-ele.png) | Tirar a cortina. Reservar um espaço próprio para o terrário, com 16 px livres ao redor do rosto. Associar a abertura à exploração de um mundo. A troca de linha precisa apenas carregar o outro retrato e seu texto. |

## b. A seção nos mundos

A primeira linha da tabela é a porta `/`. As demais descrevem como a escolha reaparece no topo de `/ele` e `/ela` depois que a pessoa escolhe um mundo. Cada mundo usa a mesma peça nas duas linhas. Os movimentos propostos acontecem uma vez, ao explorar o mundo.

| Mundo | Cor / fundo | Peça 3D e movimento | Título | Texto de apoio |
|---|---|---|---|---|
| Neutro | Azul `#2340FF` nos links, névoa `#F2F4F7` no fundo | Uma composição estática com cinco miniaturas identificadas pelo nome | Qual linha você quer conhecer? | Escolha Ele ou Ela. Você pode trocar depois. |
| Cabelo | Verde `#2DBE60` / `#EDF9F0` | Pente como ponte sobre o capim. Uma onda atravessa o campo. | Seu cabelo mudou? | Conte o que você percebeu na consulta online com médico. |
| Vida sexual | Coral `#FF4D6D` / `#FFF0F3` | Coração de vidro. A luz pulsa uma vez, devagar. | Quer conversar sobre sua vida sexual? | Você escolhe por onde começar a conversa com o médico. |
| Sono e mente | Violeta `#7A5CFF` / `#F3F0FF` | Lua crescente. Uma nuvem passa pela lua e para. | Como têm sido suas noites? | Conte como você dorme e como se sente durante o dia. |
| Energia e hormônios | Âmbar `#FFB703` / `#FFF7DF` | Sol entre dois morros. Sobe até a linha do horizonte. | Energia e hormônios · Em breve | Esta avaliação ainda não abriu. Veja os cuidados disponíveis. |
| Peso | Turquesa `#12B5A6` / `#E9F9F7` | Fita métrica como estrada. A luz percorre uma curva, sem números ou balança. | Cuidado com o peso · Em breve | Esta linha de cuidado está em preparação. Conheça os temas disponíveis. |

## c. Ele e Ela

**C — só foto e texto.** A diferença marcante é **quem acolhe a pessoa e como a conversa começa**. Na porta, os dois retratos têm a mesma escala, altura dos olhos e luz. O nome por escrito identifica cada entrada mesmo com as imagens desligadas. Nas páginas, a linha continua reconhecível pelo nome e pela voz do texto.

1. **Exemplo em Cabelo.** Ele pode abrir com “Percebeu mais cabelo no pente?”. Ela, com “O que mudou no seu cabelo e chamou sua atenção?”. As duas perguntas cabem sobre o mesmo campo verde. Ambas deixam a pessoa descrever o que sentiu.
2. **Por que C para os cinco mundos.** A candidata A introduz outra cor justamente na emenda que identifica o terrário. B concentra a diferença nos títulos e perde força em botões pequenos. C funciona inclusive em Vida sexual e Peso, onde associar um símbolo corporal a uma linha poderia sugerir quem pode procurar atendimento.
3. **O que preservar do plano.** Manter Archivo, texto base de **16 px em Ele e 18 px em Ela**, e a ordem editorial própria. Em Ele, pilares e preço aparecem cedo. Em Ela, vêm primeiro o reconhecimento dos sintomas, a escuta e quem cuida. Essas decisões atendem à leitura e ao percurso de cada público. [Plano, linha 54](C:/Projetos/RedePill/layout/plano/plano-final.md:54) · [Ordem das páginas, linha 63](C:/Projetos/RedePill/layout/plano/plano-final.md:63)
4. **Nome na porta.** “RedePill Ela” pode fazer a visitante pensar em “red pill” ou em venda de remédio antes de conhecer o serviço. Usaria “Linha Ela” e o descritor “Consulta online com médico” no protótipo. Deixaria o nome substituível e levaria a decisão à Malu antes de gravá-lo nas imagens. [Pendência de marca, linha 91](C:/Projetos/RedePill/layout/plano/plano-final.md:91)

## d. Interação

1. **Chegada.** Em `/`, os dois links têm o mesmo peso e nenhuma linha vem pré-selecionada. Anúncios abrem `/ele` ou `/ela` diretamente. A página informa a linha atual logo no topo.
2. **Escolha e troca.** Um toque em “Explorar Cabelo” aplica o mundo. “Trocar para linha Ela” abre `/ela`, preserva Cabelo e leva ao bloco equivalente quando existir. Na troca de linha, o terrário fica quieto. “Alterar tema” oferece os cinco nomes e “Ver todos os temas”, que volta ao neutro.
3. **Celular de 390 px.** Usar margens de 16 px e duas entradas compactas, com retrato e nome juntos. Manter os dois links visíveis antes da ilustração maior. Alvos de pelo menos 48 px de altura. Nenhuma escolha depende de passar o cursor ou arrastar.
4. **Teclado e leitor de tela.** Na porta, `Tab` percorre os dois links e `Enter` navega. No cabeçalho, marcar a rota atual com `aria-current="page"`. No seletor de mundos, usar botões nativos com `aria-pressed`, acionáveis por `Enter` e espaço. Após mudança local, manter o foco no botão e anunciar uma vez “Cabelo selecionado”. Após navegação, identificar o título da página de destino.
5. **Movimento reduzido.** Com `prefers-reduced-motion: reduce` ou “Pausar movimento”, mostrar imediatamente o quadro estático do mundo. Sem cortina, giro ou deslocamento. O código atual já consulta as duas preferências. [JS, linha 69](C:/Projetos/RedePill/layout/site-conceito/pagina.js:69) · [CSS, linha 734](C:/Projetos/RedePill/layout/site-conceito/pagina.css:734)

## e. Recursos novos a produzir

1. **Dois retratos recortados**, com fundo transparente e versões de 320 e 640 px. Os originais trazem azul e creme incorporados à foto. Conferir as bordas do cabelo, especialmente os fios grisalhos, sobre os cinco fundos. [Retrato Ele](C:/Projetos/RedePill/layout/site-conceito/escolhidas/r-retrato-ele.jpg) · [Retrato Ela](C:/Projetos/RedePill/layout/site-conceito/escolhidas/r-retrato-ela.jpg)
2. **Uma composição neutra dos cinco terrários** e cinco imagens leves para os estados selecionados. Partir dos quadros abertos e fechados de `#s2`. Aprovar primeiro a leitura do pente, coração, lua, sol e fita em **96 px**. Os mesmos arquivos atendem às duas linhas. [Recursos 3D existentes](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md)
3. **Uma prancha de validação em 390 px** com as duas entradas, Ela com base de 18 px, o título mais longo e um mundo “Em breve”. Incluir a versão estática e a visão com foco de teclado.

## f. Riscos

| Risco | Decisão para esta seção |
|---|---|
| Regulação | Aplicar as travas do briefing aos retratos, terrários e chamadas. Usar “consulta online com médico”. Evitar atribuir causa hormonal, prometer resultado, sugerir desempenho ou mostrar medicamento, antes e depois ou depoimento inventado. Energia e Peso oferecem apenas “Ver cuidados disponíveis”. Submeter texto e identificação do responsável técnico à revisão prevista. [Briefing, §5](C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) · [Compilado, §5.3](C:/Projetos/RedePill/docs/compilado-negocio.md:658) |
| Privacidade | Manter só `/ele` e `/ela` no endereço. Guardar o mundo na memória do navegador durante a navegação. Excluir pilar e sintoma de URL, UTM, eventos de anúncio e ferramentas que gravam a tela. Até o arquivo `cap-vida` pode revelar uma escolha nos registros de mídia. Na porta, servir as cinco miniaturas em uma imagem comum, pelo próprio domínio. Enviar a escolha ao funil só após cadastro e consentimento explícito. [Plano, linhas 15 e 35](C:/Projetos/RedePill/layout/plano/plano-final.md:35) |
| Desempenho | Os clipes de `#s2` têm cerca de **700 KB cada**. Na porta, usar imagem estática com dimensões reservadas. Só carregar um clipe se houver interação que o justifique. Medir em 4G o tempo até aparecer o maior conteúdo visível, com meta de **até 2,5 s**, e manter o JavaScript abaixo de **80 KB**, conforme o plano. [Coordenação 3D](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md) · [Plano, linha 83](C:/Projetos/RedePill/layout/plano/plano-final.md:83) |
| Acessibilidade | Nos tons sólidos propostos, `#101114` sobre verde, coral, âmbar e turquesa dá, respectivamente, **7,77**, **5,87**, **10,81** e **7,36** para 1. Sobre violeta, tinta dá **4,32** e branco **4,37** para 1, ambos abaixo de 4,5 para texto comum. Em Sono, colocar o texto em tinta sobre `#F3F0FF`. Usar nome e forma em todos os mundos e foco visível de 3 px. |

**Limite da revisão.** Conferi código, quadro, pranchas e retratos. Não verifiquei a linha Ela em 390 px, a navegação com leitor de tela, o comportamento em aparelho real nem o tempo de carregamento em 4G.

## g. Sugestões para o sistema de temas

1. **Separar rota, mundo e disponibilidade.** A rota determina `data-linha`. Uma escolha explícita determina `data-mundo`. Um campo próprio indica `disponivel` ou `em-breve`. Na raiz, deixar a linha sem seleção. Hoje a leitura do estado assume Ele como padrão. [JS, linha 56](C:/Projetos/RedePill/layout/site-conceito/pagina.js:56)
2. **Definir pares de cores por função.** Cada mundo fornece `--mundo-cor`, `--mundo-superficie` e `--mundo-texto`. Em preço, médico e sigilo, usar branco e reservar a cor para um detalhe identificado. A linha fornece retrato, texto, tamanho base e ordem das seções.
3. **Separar curiosidade de intenção.** Abrir uma cápsula, passar o cursor ou chegar por anúncio permite conhecer um tema. Só a escolha explícita de um mundo disponível preenche “O que você quer resolver primeiro?”. Ao iniciar a avaliação, mostrar “Cabelo · Alterar”. Conservar preço visível antes do cadastro e anamnese antes do pagamento. [Funil, linha 29](C:/Projetos/RedePill/layout/plano/plano-final.md:29)
4. **Dar saída a todo estado.** “Ver todos os temas” limpa a preferência e a resposta sugerida do funil. Trocar de linha conserva o mundo durante a visita. Sem contexto confiável na chegada por anúncio, abrir a linha no neutro. Energia e Peso podem ser explorados e nunca avançam para cobrança ou avaliação daquele segmento.

## h. Perguntas para o Helio

1. Você aprova concentrar a apresentação dos dois retratos na porta `/` e deixar nas páginas apenas o acesso à outra linha?
2. A Malu pode testar o nome com mulheres de 40 a 55 anos antes de fechar a marca, perguntando primeiro **“O que você acha que este serviço oferece?”**? A resposta ajuda a distinguir reconhecimento de cuidado, associação com “red pill” e expectativa de comprar remédio.