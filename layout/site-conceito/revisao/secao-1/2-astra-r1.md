## a. Crítica da seção atual

**Fica** a pergunta “O que você quer melhorar?”. Ela dá à pessoa uma decisão concreta. O quadro também acerta ao mostrar uma paisagem dentro do vidro. O palco já tem uma boa base para os atalhos: botões com nome, grupo identificado, estado selecionado e altura mínima de 44 px. Evidências: `01-topo.jpg`, `index.html:117–125` e `pagina.css:367–375`.

| Prioridade | Evidência | Correção |
|---|---|---|
| 1. A primeira tela sugere que Energia já pode ser contratada | Energia aparece selecionada no quadro e nas três capturas. O código também a seleciona ao iniciar. Energia e Peso têm a mesma aparência de oferta dos demais. `index.html:110–124`, `pagina.js:649`, `BRIEFING.md:31–32`. | Abrir em **Todos os mundos**, sem objetivo escolhido. Escrever **Em breve** nos dois atalhos antes do toque. Só os três disponíveis podem levar à avaliação. |
| 2. Escolher um mundo muda pouco. Trocar Ele/Ela muda a tela inteira | O atalho altera o disco, a imagem e o botão pressionado. Já Ele/Ela troca as cores da página e aciona uma cortina de 300 + 440 ms. Compare as duas capturas de 1440 px. `pagina.js:257–277, 296–301`. | Aplicar o mundo às oito seções. Reservar à linha um único sinal no cabeçalho, descrito em **c**. |
| 3. A oferta perde precisão entre o quadro e o palco | Ambos dizem “receita digital válida e retorno marcado”. O quadro acrescenta “Cancele em 1 clique”, enquanto o plano prevê dois toques. “Ver preços” aparece só no quadro. O botão do palco exibe um aviso de demonstração. `01-topo.jpg`, `index.html:103–108`, `pagina.js:531`, `plano-final.md:41,71`. | Na landing, recuperar **Ver preços** ao lado de **Começar avaliação**. Usar “Receita digital quando indicada pelo médico”. Só anunciar a frequência de retorno e a facilidade de cancelamento que a operação confirmar. |
| 4. A ilustração toma o lugar da escolha, sobretudo no celular | Em `palco-1-390-ele.png`, a pergunta começa a cerca de 640 px do topo **do palco**, depois do texto, do botão e de quase toda a ilustração. No desktop, o disco de até 440 px domina a cápsula vertical. O quadro mostra vidro inclinado, luz e sombra integrados ao fundo. `pagina.css:352–365,825–828`, `01-topo.txt:5`. | No celular, ordenar título → apoio → seletor → ações → ilustração de até 160 px. No desktop, dar à cápsula cerca de 400 px de altura e 18° de inclinação. Trocar o disco opaco por luz localizada atrás do vidro. |
| 5. A pausa ainda permite inclinação. As imagens inativas só ficam transparentes | Com movimento reduzido, o ponteiro ainda escreve uma rotação de até 9°. As cinco imagens têm descrição, mas as quatro inativas são ocultadas por opacidade. `pagina.js:302–307`, `pagina.css:358–360`, `index.html:111–115`. | Zerar a rotação ao pausar e ignorar o ponteiro nesse modo. Expor ao leitor de tela apenas o estado escolhido. Na landing, usar o título como `h1`; no palco de aprovação, respeitar a hierarquia da prancha. |

## b. A seção nos mundos

Manter **“Consulta online com médico”** como identificação do serviço. Nos dois mundos futuros, pôr **“Em breve”** junto ao nome. Os movimentos abaixo acontecem uma vez, por até 600 ms.

| Mundo | Fundo e texto | Peça 3D e movimento | Título | Texto de apoio |
|---|---|---|---|---|
| Neutro | Azul `#2340FF`, branco `#FFFFFF` | Cinco cápsulas em leque, com igual destaque. Cena parada. | Sobre o que você quer conversar com um médico? | Escolha um tema para conhecer o atendimento e ver os preços. |
| Cabelo | Verde `#2DBE60`, tinta `#101114` | Campo de capim com um pente formando a ponte. Uma onda atravessa o capim. | A queda de cabelo preocupa você? | Conte quando percebeu a mudança e o que tem observado desde então. |
| Vida sexual | Coral `#FF4D6D`, tinta `#101114` | Coração de vidro. Um pulso suave de luz, sem piscar. | Quer conversar sobre sua vida sexual? | Você pode falar com o médico sobre mudanças no desejo e o que elas significam para você. |
| Sono e mente | Violeta escuro `#49329A`, branco `#FFFFFF`. Lua com detalhe `#7A5CFF`. | Lua crescente entre nuvens. Uma nuvem desliza 6 px. | Como têm sido suas noites? | Conte como você dorme e como se sente ao longo do dia. |
| Energia e hormônios · Em breve | Âmbar `#FFB703`, tinta `#101114` | Sol entre morros. A luz sobe 6 px e para. | Energia e hormônios | Este atendimento está previsto. Por enquanto, você pode conhecer os temas disponíveis. |
| Peso · Em breve | Turquesa `#12B5A6`, tinta `#101114` | Fita métrica vira estrada entre colinas. A luz percorre uma curva, sem números ou metas. | Conversar sobre peso | Este atendimento ainda não abriu. Veja os temas que já têm avaliação. |

## c. Ele e Ela

**Recomendo D para o site todo. A única diferença visual marcante é a identificação da linha no cabeçalho.** No alternador, **Ele** ativo usa tinta `#101114` com letras lima `#C8F031`. **Ela** ativa usa ameixa `#4B1D6B` com letras creme `#FFF4E8`. O nome por extenso e a marca de seleção tornam a linha reconhecível também sem cor.

No Topo, quem passa de **Ele · Cabelo** para **Ela · Cabelo** continua diante do mesmo campo verde, com o mesmo título e o mesmo atalho selecionado. Isso também permite produzir uma única versão de cada cápsula. As perguntas clínicas específicas de cada linha entram no funil conforme o plano. `plano-final.md:35–38`.

## d. Interação

1. **Entrada.** Abrir `/ele` ou `/ela` em **Todos os mundos**, inclusive na chegada por anúncio. Os cinco atalhos ficam visíveis. **Começar avaliação** sem escolha leva à pergunta de objetivo. **Ver preços** leva à seção de preços, antes de qualquer cadastro.
2. **Escolha disponível.** Um toque em Cabelo, Vida sexual ou Sono e mente atualiza imediatamente o nome, a seleção e o conteúdo da página inteira. Topo, Tratamentos e Fechamento recebem o fundo e a peça do mundo. Passos e dúvidas recebem os exemplos pertinentes. Médico, preços, sigilo e rodapé conservam fundo branco e ganham um detalhe do mundo. **Começar avaliação** aproveita a escolha e vai ao cadastro e consentimento, sem repetir a pergunta.
3. **Transição.** Trocar textos, botões e estado no mesmo instante. Dissolver apenas a imagem na nova cena em **180 ms** e executar uma vez o gesto da tabela. Manter posição de rolagem, foco e espaço da peça. Em toques rápidos, prevalece o último. No celular, um toque basta. Com **Tab**, percorrer os botões; com **Enter** ou **Espaço**, escolher. Foco ou passagem do cursor apenas destacam o controle.
4. **Troca, volta e pausa.** Manter **Todos os mundos** junto ao seletor e acessível no cabeçalho após a rolagem. Ele limpa o objetivo da página e do início do funil, preservando a linha. Trocar Ele/Ela preserva o mundo. Com a pausa do site ou movimento reduzido do sistema, usar imagem fixa e troca em **0 ms**. O leitor de tela recebe um único aviso curto, como “Cabelo selecionado”.
5. **Em breve.** Tocar em Energia ou Peso abre a prévia temática na página inteira. O aviso aparece ao lado do seletor e a ação passa a **Ver temas disponíveis**, inclusive no fechamento. Essa ação volta ao neutro e foca o primeiro tema disponível. A prévia não inicia cadastro, cobrança ou lista de espera. Ela também limpa qualquer objetivo anterior que pudesse seguir por engano ao funil.

## e. Recursos novos a produzir

1. **Uma composição neutra**, com as cinco cápsulas fechadas, para desktop e celular. No recorte menor, manter reconhecíveis pente, coração, lua, sol e estrada.
2. **Cinco imagens de destaque**, a partir dos mesmos mundos da seção 2. Manter vidro, cerâmica, anel e iluminação de estúdio. Preparar recortes de 480 e 960 px de largura, com sombra separada e espaço livre para o cartão.
3. **Cinco pequenas camadas de movimento**, uma para cada gesto da tabela. Reaproveitar os quadros fechados da seção 2 como referência. A abertura completa da cápsula já tem função em Tratamentos; para o Topo bastam as imagens e o gesto interno. `COORDENACAO-3D.md:10–14`.

## f. Riscos

| Risco | Critério para publicar |
|---|---|
| Regulação | Submeter os textos ao diretor técnico. Identificar estabelecimento e responsável com CRM verificável na página principal. Condicionar receita à indicação clínica. Manter as travas do briefing para medicamentos, corpos, antes/depois, gratuidade e resultados. Confirmar o que o plano cobre antes de prometer retorno mensal. `compilado-negocio.md:664–668,909,921–924`, `plano-final.md:86–90`. |
| Privacidade | Guardar a escolha só na memória da aba até o consentimento explícito. Usar caminhos genéricos de linha. Excluir mundo e sintoma de endereços, parâmetros de campanha, eventos de anúncio, gravações de sessão e registros de acesso a mídia. Antes do consentimento, servir os recortes por um recurso próprio comum aos mundos. `plano-final.md:15,33–36`. |
| Desempenho | Priorizar apenas a imagem neutra do primeiro quadro. Carregar o recurso dos recortes sob demanda. Os cinco vídeos da seção 2 somariam cerca de 3,5 MB. Meta em 4G: conteúdo principal visível em até **2,5 s** e JavaScript abaixo de **80 KB**. `COORDENACAO-3D.md:10`, `plano-final.md:83`. |
| Acessibilidade | Usar nome, marca de seleção e texto “Em breve”. Alvos de pelo menos **44 × 44 px**, foco visível de **3 px** e ordem de teclado igual à de leitura. Para texto comum, exigir contraste de **4,5:1**. Tinta sobre o violeta original dá **4,32:1**; branco sobre o violeta escuro proposto dá **9,52:1**. |

**Limite da revisão.** Conferi as quatro imagens fornecidas e o código. Em aparelho real, não verifiquei o tempo em 4G, a navegação por teclado nem os anúncios do leitor de tela.

## g. Sugestões para o sistema de temas

1. **Separar mundo exibido de objetivo da avaliação.** Todo segmento pode ter uma prévia. Apenas um segmento disponível pode preencher o objetivo. Topo, Tratamentos e Fechamento devem consultar a mesma regra.
2. **Definir cores por uso.** Cada mundo precisa de fundo, texto sobre o fundo, detalhe sobre branco e contorno de foco. Reservar a cor mais viva para a ilustração quando ela dificultar a leitura, como no violeta.
3. **Distinguir explorar de escolher.** Abrir a cápsula ao passar o cursor em Tratamentos é exploração. Só uma ativação explícita deve trocar o mundo do site. A navegação preserva a seleção dentro da aba; uma nova visita começa no neutro.
4. **Manter o preço e os fatos clínicos em uma fonte comum.** O mundo pode trocar o exemplo ou a pergunta frequente. Valores, condições de cancelamento e identificação médica devem vir do mesmo cadastro em todas as linhas e mundos.

## h. Até 3 perguntas para o Helio

1. A avaliação avulsa já inclui retorno marcado ou o acompanhamento mensal só começa com a assinatura? Isso decide qual frase pode voltar ao Topo.
2. Para publicar **Ver preços**, quais valores e itens incluídos estão aprovados? A referência provisória é avaliação de **R$ 79**, mensal de **R$ 150** e anual de **12 × R$ 120**.