## a. Crítica da seção atual

**Minha escolha é separar a avaliação da assinatura.** No lançamento, mostraria a avaliação e o mensal. Quando o anual estiver aprovado para teste, entra a chave **Mensal / Anual**, com Mensal selecionado. A avaliação continua visível nas duas posições. Assim, a pessoa entende quanto custa entrar e quanto custa continuar.

**O que fica.** O fundo branco, o título “Preço claro, sem surpresa”, os valores em algarismos grandes e a frase sobre o remédio merecem ficar. O quadro também acerta ao pôr o terrário *ao lado* da oferta. Dá para reconhecer a RedePill e ler os preços sem disputar o mesmo espaço. [Quadro de conceito](C:/Projetos/RedePill/layout/site-conceito/escolhidas/06-precos.jpg) · [Cabeçalho da seção](C:/Projetos/RedePill/layout/site-conceito/index.html:295)

| Prioridade | Problema e evidência | Correção específica |
|---|---|---|
| 1 | As três garantias aparecem como compromissos firmados. A garantia ainda depende dos sócios e da advogada. Há até divergência sobre cancelar em um clique ou em dois toques. [Seção atual](C:/Projetos/RedePill/layout/site-conceito/index.html:347) · [Decisão sobre garantia](C:/Projetos/RedePill/layout/plano/plano-final.md:24) · [Fluxo de cancelamento](C:/Projetos/RedePill/layout/plano/plano-final.md:41) | No conceito interno, marcar as condições como **em validação**. Na versão pública, publicar apenas o fluxo aprovado e testado. Explicar separadamente a reserva no cartão, o débito no Pix e o que acontece com os R$ 79 se o médico não indicar acompanhamento. |
| 2 | A Avaliação repete os benefícios e o botão dos planos. O Anual recebe o degrau mais alto, a cor mais forte e o foco inicial. Os três “Começar” dão o mesmo aviso de demonstração. [Cartões](C:/Projetos/RedePill/layout/site-conceito/index.html:303) · [Foco inicial](C:/Projetos/RedePill/layout/site-conceito/pagina.js:425) · [Botões](C:/Projetos/RedePill/layout/site-conceito/pagina.js:531) | Mostrar **“Primeira avaliação · R$ 79”** com questionário, análise dos exames apresentados e consulta online com médico. Abaixo, **“Acompanhamento · R$ 150 por mês”**, conforme a proposta provisória. Um botão “Começar minha avaliação”. Se o abatimento integral for aprovado, dar o exemplo concreto: R$ 79 na avaliação e R$ 71 de saldo na primeira mensalidade. [Estrutura proposta](C:/Projetos/RedePill/docs/compilado-negocio.md:564) |
| 3 | O Anual diz “12x R$ 120”, “por mês” e “20% de economia”. Falta o total do compromisso. O compilado recomenda mensal na primeira versão e anual como teste posterior. [Cartão anual](C:/Projetos/RedePill/layout/site-conceito/index.html:331) · [Regra de lançamento](C:/Projetos/RedePill/docs/compilado-negocio.md:418) | No teste, escrever **“R$ 1.440 por ano, em 12 parcelas de R$ 120”**. Mostrar junto “R$ 360 a menos que 12 mensalidades de R$ 150”. Explicitar renovação, cancelamento e aplicação do crédito da avaliação no anual. Enquanto os valores forem provisórios, identificá-los junto às cifras. |
| 4 | Em 390 px, a cápsula encosta na área do botão Mensal e termina sobre o Anual, em Ele e Ela. A margem superior da `.escada` começa em 80 px. A `.saltadora` usa posição absoluta mesmo quando os cartões viram uma coluna. [Celular Ele](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-390-ele.png) · [Celular Ela](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-390-ela.png) · [CSS](C:/Projetos/RedePill/layout/site-conceito/pagina.css:551) | Colocar a peça no cabeçalho, em espaço reservado. Usar 96 px no desktop e 56 px no celular. Deixar 24 px entre cabeçalho e avaliação. Retirar salto e inclinação dos cartões. |
| 5 | No desktop, trocar de Ele para Ela recolore degraus, cartão anual, selo e botão. O destaque visual identifica melhor a linha e o anual do que o mundo escolhido. [Desktop Ele](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-1440-ele.png) · [Desktop Ela](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-1440-ela.png) | Manter a lembrança do acrílico em uma base translúcida de 8 px sob o terrário. Alinhar avaliação e assinatura pela mesma margem. Reservar o preenchimento forte para a ação principal. |

## b. A seção no neutro e nos cinco mundos

**A escolha do segmento muda o contexto da leitura. O preço-base e a cobertura seguem uma única política.** O compilado propõe uma mensalidade para os pilares disponíveis. Os preços diferentes por tratamento em §3.8 são de concorrentes. Os §§3.9–3.10 tratam de cancelamento e reembolso. O §4.5 ainda deixa em aberto valores, inclusões e o custo de eventual atendimento presencial. [Cobrança](C:/Projetos/RedePill/docs/compilado-negocio.md:418) · [Cancelamento](C:/Projetos/RedePill/docs/compilado-negocio.md:441) · [Reembolso](C:/Projetos/RedePill/docs/compilado-negocio.md:455) · [Cobertura e custo presencial](C:/Projetos/RedePill/docs/compilado-negocio.md:558)

O título **“Preço claro, sem surpresa”** e o fundo `#FFFFFF` valem nas seis versões. A cor entra apenas no interior da peça e em um filete de 3 px junto ao nome do mundo. Valores e texto ficam em `#101114`. Nos mundos disponíveis, a frase comercial permanece junto ao preço: **“A mensalidade cobre o acompanhamento médico. O remédio é à parte. Se houver receita, você escolhe onde comprar.”**

| Mundo | Cor sobre branco | Peça 3D | Movimento único, ao escolher | Texto de apoio abaixo do título |
|---|---|---|---|---|
| Neutro | `#2340FF` | Terrário de vidro e cerâmica com cinco pequenos motivos | Estático | “Veja quanto custa a primeira avaliação e quanto custa continuar.” |
| Cabelo | `#2DBE60` | Capim e pente em forma de ponte | Uma ondulação do capim | “Você pode começar por Cabelo. A mensalidade também cobre os demais cuidados disponíveis.” |
| Vida sexual | `#FF4D6D` | Coração de vidro | Um pulso suave de luz | “Você pode começar por Vida sexual. O acompanhamento tem o mesmo preço.” |
| Sono e mente | `#7A5CFF` | Lua crescente e nuvens | Uma nuvem desliza 4 px | “Você pode começar por Sono e mente. O acompanhamento tem o mesmo preço.” |
| Energia e hormônios | `#FFB703` | Sol entre morros | Luz sobe uma vez no horizonte | “Energia e hormônios · Em breve. Consulte os cuidados disponíveis hoje.” |
| Peso | `#12B5A6` | Fita métrica em forma de estrada | Um reflexo percorre a curva | “Peso · Em breve. Consulte os cuidados disponíveis hoje.” |

Nos dois mundos **Em breve**, o botão passa a **“Ver cuidados disponíveis”**. Se a tabela geral de preços continuar visível, recebe o título “Preços dos cuidados disponíveis”. Isso evita atribuir um preço de lançamento ou abrir pagamento para um serviço futuro.

## c. Ele e Ela

**Escolho D para o site todo.** A diferença marcante seria a assinatura escrita da linha: **RedePill Ele** com uma tarja tinta `#101114` e letras lima `#C8F031`; **RedePill Ela** com uma tarja creme `#FFF4E8` e letras ameixa `#4B1D6B`. O nome torna a linha reconhecível mesmo em preto e branco.

Em Preços, a assinatura aparece uma vez, junto ao cabeçalho. A pessoa que troca de linha conserva a mesma posição de leitura, o mesmo mundo, a periodicidade escolhida e os mesmos valores. A estrada continua turquesa e a lua continua violeta em ambas.

## d. Interação

1. **Ao chegar**, ler título, custo da avaliação, abatimento e mensalidade antes de qualquer cadastro. Em 390 px, usar uma coluna com margens de 16 px. O aviso sobre o remédio vem antes do botão.
2. **Ao comparar**, manter a avaliação à vista. No teste do anual, usar duas opções de rádio nativas sob “Periodicidade do acompanhamento”. A troca atualiza parcela, total e regra de renovação no mesmo lugar.
3. **Ao começar**, “Começar minha avaliação” abre o funil com o mundo disponível já escolhido e editável. Depois da anamnese, reapresentar valores. Antes dos dados do cartão, mostrar o que será reservado ou cobrado e a data e o valor da próxima cobrança. [Funil](C:/Projetos/RedePill/layout/plano/plano-final.md:33) · [Cobrança](C:/Projetos/RedePill/docs/compilado-negocio.md:422)
4. **Com teclado e leitor de tela**, Tab chega ao grupo, setas alternam Mensal/Anual e Tab segue ao botão. Manter o foco no controle. Anunciar a mudança uma vez, por exemplo, “Anual, total de R$ 1.440 em 12 parcelas”. Usar alvos de pelo menos 44 × 44 px.
5. **Com movimento reduzido ou “Pausar movimento”**, exibir a imagem parada desde o início. Na proposta, o movimento dura até 400 ms e ocorre só após escolha explícita do mundo. Hoje `semMov()` corta o salto, mas o evento de mouse ainda calcula a inclinação. [Lógica atual](C:/Projetos/RedePill/layout/site-conceito/pagina.js:438)

## e. Recursos novos a produzir

1. **Cinco recortes para fundo branco**, derivados das cápsulas de estúdio já disponíveis. Preservar a emenda metálica e a sombra de contato. Exportar em 112 e 192 px para os dois tamanhos de exibição. [Acervo e imagens estáticas](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md)
2. **Uma imagem neutra**, com os cinco motivos em um único terrário. Verificar se a silhueta ainda parece um terrário a 56 px. O nome escrito identifica cada mundo.
3. **Uma tabela de conteúdo aprovada para a página e o pagamento**, com avaliação, abatimento, itens inclusos, custos externos, periodicidade e cancelamento. A mesma fonte alimenta as duas telas. Os movimentos podem usar os recortes existentes, sem novos vídeos.

## f. Riscos

1. **Regulação.** Redigir “consulta online com médico”, “pedidos de exame, quando indicados” e “receita digital, se indicada”. Distinguir pedido e realização do exame. Confirmar retornos e eventual custo presencial antes de fechar as quatro linhas de cobertura. Seguir as travas do briefing sobre gratuidade, resultado, medicamentos, imagens corporais e formato da consulta. [Pendências do plano](C:/Projetos/RedePill/layout/plano/plano-final.md:86) · [Limites do compilado](C:/Projetos/RedePill/docs/compilado-negocio.md:658)
2. **Cobrança e cancelamento.** Reserva de cartão, liberação da reserva e devolução de Pix são situações diferentes para quem abre o extrato. A política aprovada deve identificar valor, motivo, meio e prazo. Tratar em separado o arrependimento de sete dias previsto no compilado, o cancelamento ao fim do ciclo e a eventual garantia comercial. [Regras propostas](C:/Projetos/RedePill/docs/compilado-negocio.md:429)
3. **Privacidade.** Usar `/ele` ou `/ela` e guardar o mundo em memória. Evitar pilar em URL, parâmetros de campanha, nomes de evento, pixels e gravações de sessão. Servir as imagens no próprio domínio. Só transferir a escolha ao prontuário ou cadastro depois do consentimento. [Regra do plano](C:/Projetos/RedePill/layout/plano/plano-final.md:15)
4. **Desempenho.** Carregar apenas a imagem selecionada quando a seção se aproximar da tela, com espaço reservado. Os cinco vídeos da seção 2 têm cerca de 700 KB cada. A meta da página em 4G é conteúdo principal visível em até 2,5 s e JavaScript abaixo de 80 KB. Desempenho real em 4G: **não verifiquei**. [Cápsulas 3D](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md) · [Meta](C:/Projetos/RedePill/layout/plano/plano-final.md:83)
5. **Acessibilidade.** O título atual é um `<p>`. Dar a ele o nível de título correto na página final. Usar tinta sobre branco para os nomes: no violeta `#7A5CFF`, tanto branco (4,37:1) quanto tinta (4,32:1) ficam abaixo de 4,5:1 para texto comum. Teste de teclado, leitor de tela e ampliação a 200%: **não verifiquei**. [Título atual](C:/Projetos/RedePill/layout/site-conceito/index.html:297)

## g. Sugestões para o sistema de temas

1. **Separar mundo, linha e oferta.** `data-mundo` controla nome, peça e detalhe de cor. `data-linha` controla a assinatura. O catálogo comercial controla preço, cobertura, disponibilidade e habilitação do anual. Uma troca visual nunca recalcula o preço.
2. **Tratar escolha e curiosidade como ações diferentes.** Abrir uma cápsula para vê-la de perto não deve trocar o tema do site nem preencher o funil. Dar esse efeito a uma ação explícita, como “Escolher Cabelo”. [Evento de abertura disponível](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md)
3. **Oferecer “Trocar cuidado” e “Ver todos”.** A segunda ação volta ao neutro, limpa a escolha e preserva a posição de leitura. Em chegada por anúncio sem escolha privada confiável, abrir a linha no neutro.
4. **Fixar uma regra para seções de confiança.** Fundo branco, preço em tinta, um objeto e um detalhe de cor. Se houver uma futura exceção de cobertura por segmento, mostrar exatamente o item, o custo e a condição antes da avaliação. Aplicar a mesma informação no pagamento.

## h. Perguntas para o Helio

1. Podemos fechar o lançamento com **avaliação + mensal** e reservar o anual para teste? Quais valores e regras de abatimento os sócios aprovam para cada periodicidade?
2. Quais quatro itens a mensalidade efetivamente cobre nos três mundos disponíveis, e quem paga a realização dos exames e eventual consulta presencial?
3. Qual política os sócios e a advogada aprovam para avaliação sem indicação, reserva no cartão, devolução por Pix e cancelamento? Qual parte já pode ser cumprida no produto?