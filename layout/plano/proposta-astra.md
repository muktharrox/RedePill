# Proposta Astra 6.2: site do MVP RedePill

Quem chega por um anúncio da linha **Ele** sobre cansaço deve encontrar essa conversa logo na primeira tela. Quem chega pela linha **Ela** precisa reconhecer uma experiência que costuma ser pouco ouvida, como acordar várias vezes à noite na perimenopausa. As duas entradas levam à mesma assinatura e à mesma consulta online com médico.

Minha recomendação é **um domínio, duas páginas de entrada e uma única área do paciente**. O visitante vê o preço antes de criar conta, entende quem vai ler suas respostas antes de autorizar o uso dos dados e só começa a anamnese depois da confirmação do pagamento. Assim, quem desiste ao ver a mensalidade pode sair sem entregar seu histórico de saúde.

## A. Arquitetura

### Páginas, seções e chamadas principais

| Página | Título principal | Seções em ordem e objetivo |
|---|---|---|
| `/` · Entrada geral | **Por onde você quer começar?** | 1. Apresentação em uma frase para explicar a consulta por assinatura. 2. Duas entradas com foto e descrição para escolher Ele ou Ela. 3. Como funciona para mostrar o percurso até o médico. 4. Mensalidade para informar o custo. 5. Equipe e rodapé para identificar o serviço. |
| `/ele` · Landing Ele | **Cansado mesmo depois de dormir?** | 1. Chamada, foto e botão **Ver assinatura** para dar continuidade ao anúncio. 2. **O que anda pegando?** para apresentar sono, energia, cabelo, libido e peso conforme a cobertura aprovada. 3. **Como funciona** para explicar questionário, médico e consulta. 4. **Quem atende** para mostrar as credenciais. 5. **Assinatura mensal** para decidir com o preço à vista. 6. Dúvidas e rodapé para resolver a última objeção. |
| `/ela` · Landing Ela | **O que mudou na sua rotina?** | 1. Chamada, retrato e botão **Ver assinatura**. 2. **Sono, desejo e menopausa** para nomear experiências da peri e da menopausa, inclusive mudanças de peso. 3. **O que você quer contar ao médico?** para mostrar que a pessoa poderá indicar sua prioridade. 4. Como funciona e quem atende para apresentar o cuidado. 5. Assinatura mensal para explicar valor e condições. 6. Dúvidas e rodapé. |
| `/conta` · Cadastro e retorno | **Acesse sua conta** | 1. E-mail para identificar a conta. 2. Código de acesso para confirmar a identidade. 3. Continuar de onde parou para recuperar uma assinatura ou um cadastro iniciado. |
| `/consentimento` · Etapa privada | **Quem pode ler suas respostas?** | 1. Finalidade e acesso para explicar o uso dos dados e o papel da IA. 2. Termos completos e canal de privacidade para consulta. 3. Aceites explícitos e separados para registrar a escolha. 4. **Continuar para pagamento** ou **Sair**. |
| `/assinatura` · Revisão e pagamento | **Revise sua assinatura** | 1. Valor mensal, primeira cobrança e próxima data para conferir o compromisso. 2. Cobertura, limites e cancelamento para revisar o contrato. 3. Cartão ou Pix para pagar. 4. Estado da cobrança para orientar quem pagou, quem aguarda e quem precisa tentar novamente. |
| `/anamnese` · Entrada privada do questionário | **O que você quer conversar com o médico?** | 1. Prioridade para começar pelo motivo da consulta. 2. Histórico e rotina para dar contexto. 3. Medicamentos e alergias para completar a ficha padrão. 4. Revisão e envio para corrigir respostas antes da leitura médica. |
| `/minha-conta` · Área do paciente | **Seu atendimento** | 1. Próxima ação para retomar o questionário ou acessar a consulta. 2. Andamento para distinguir respostas recebidas de consulta concluída. 3. Orientações e documentos liberados pelo médico. 4. Assinatura, cancelamento e suporte. |

**Um domínio e duas subpastas.** Instagram, TikTok, influenciadores e anúncios apontam diretamente para `/ele` ou `/ela`. A página `/` atende à busca pela marca e aos links genéricos do Renato. Um alternador textual **Ele | Ela** permite trocar de linha em um toque. A escolha muda a comunicação. Dados clínicos relevantes são perguntados diretamente na anamnese, quando necessários.

**Seções compartilhadas.** Como funciona, equipe, preço e perguntas frequentes são blocos reutilizáveis. **Ver assinatura** rola até o preço na própria página. Só o botão **Começar cadastro**, dentro desse bloco, abre o funil. Termos e privacidade têm URLs próprias, acessíveis também no pagamento. O rodapé de todas as páginas públicas identifica o estabelecimento e o diretor técnico, com os registros reais.

### Funil do anúncio à consulta

1. **Anúncio → landing.** A primeira dobra retoma o assunto do anúncio e identifica o serviço como “consulta online com médico”.
2. **Landing → oferta.** A pessoa vê a mensalidade, o que está incluído, a frequência de cobrança e como cancelar.
3. **Oferta → cadastro.** Informa o e-mail e confirma o acesso, ainda sem responder perguntas de saúde.
4. **Cadastro → consentimento.** Lê quem usará os dados e para quê. Autoriza expressamente o tratamento dos dados de saúde e, em aceite distinto, o atendimento por telemedicina. Pode sair antes de pagar.
5. **Consentimento → pagamento.** Revisa valor e condições, escolhe cartão ou Pix e confirma a primeira mensalidade.
6. **Pagamento confirmado → anamnese.** O botão **Responder questionário** abre a ficha padrão. Pix pendente mostra **Aguardando pagamento** e permite retomar a mesma cobrança.
7. **Anamnese enviada → revisão médica.** O assistente de IA organiza as respostas em um rascunho. O médico confere o resumo junto à ficha original.
8. **Revisão → consulta online com médico.** A área do paciente informa o próximo passo pelo formato aprovado. Após a consulta, apresenta orientações e eventual receita digital assinada, com QR de validação, quando houver indicação e a modalidade for permitida.

### O que aproveitar das referências

| Referência | Aplicação na RedePill |
|---|---|
| Hims e Hers | A Hims permite entrar por uma preocupação específica. A página de menopausa da Hers começa reconhecendo os sintomas. Para a RedePill, isso vira uma entrada direta para Ele e espaço de escuta para Ela, com o mesmo percurso até o atendimento. [Hims](https://www.hims.com/hair-loss) · [Hers](https://www.forhers.com/menopause) |
| Manual e Omens | A Manual torna visível a sequência entre questionário e avaliação. A Omens dá nomes compreensíveis a queixas íntimas e apresenta médicos com CRM e RQE. São duas maneiras de tornar concreto um serviço que o visitante ainda não conhece. [Manual](https://www.manual.com.br/) · [Omens](https://omens.com.br/) |
| Growth | Categorias fáceis de percorrer, preço visível e destaque para a ação de compra funcionam para quem chega do feed. A adaptação para saúde é uma oferta mensal legível, com espaço para ler as condições antes de avançar. [Growth Supplements](https://www.gsuplementos.com.br/) |

## B. Direção visual

| Direção | Paleta e fontes do Google Fonts | Fotografia e elemento gráfico | Ele e Ela |
|---|---|---|---|
| **Quadra de bairro** | Papel `#FFF8EC`, tinta `#182622`, verde-quadra `#14604F`, lima `#D6F45B`, goiaba `#FF997F`. **Barlow Condensed** semibold nos títulos e **DM Sans** no corpo. | Fotografia documental em luz natural. Praça, pista de caminhada, saída da academia e mesa de cozinha. Uma linha pintada de quadra faz uma curva no limite da foto e reaparece como indicador de progresso. | **Ele** usa verde e lima, enquadramento em movimento e frases diretas. **Ela** usa papel e goiaba, retratos na altura dos olhos e mais espaço para a fala. Ambos usam o mesmo botão verde com texto branco. |
| **Cartaz de feira** | Creme `#FFF1D6`, carvão `#26221F`, azul `#244BA8`, manga `#FFBD42`, tomate `#D85B47`. **Archivo Black** nos títulos e **Atkinson Hyperlegible Next** no corpo. | Retratos recortados sobre campos de cor chapada. Uma faixa horizontal com borda de papel rasgado acomoda uma pergunta ou o preço por mês. | **Ele** combina azul e manga em composições compactas. **Ela** combina creme e tomate com retratos maiores. Nas telas privadas, a faixa sai e o formulário ganha fundo claro. |

**Recomendo Quadra de bairro.** A linha pintada cria uma ligação reconhecível entre o anúncio, a landing e o questionário. A direção funciona com uma foto por página, cabe no orçamento de dados do celular e permite representar tanto um homem saindo da academia quanto uma mulher de 50 anos tomando café depois de uma noite interrompida. A atividade física aparece como parte da vida cotidiana.

**Regras de produção.** Gerar fotos e ilustrações estáticas com até 1536 px por lado e recortes próprios para celular. Manter textos em HTML. Usar corpo de pelo menos 16 px, botões com área de toque de 48 px e rótulos escritos em todos os estados. Lima e goiaba recebem texto escuro. Nome, logo, fontes e cores ficam em uma configuração comum às duas linhas, pronta para a identidade da Malu. Vídeo gerado por IA fica fora do orçamento de lançamento e exigiria autorização específica.

## C. Conteúdo e conversão

### As cinco objeções mais prováveis

| O que o visitante pensa | Onde e como responder |
|---|---|
| **“Vou pagar quanto? E no mês seguinte?”** | No bloco de assinatura, colocar **R$ [valor] por mês** em uma linha. Logo abaixo, explicar o que a mensalidade cobre, eventuais despesas à parte e como cancelar. No checkout, mostrar a próxima data de cobrança. R$ 90, R$ 120 e R$ 150 são opções internas. O público vê apenas o preço aprovado. |
| **“Quem vai me ouvir? É um robô?”** | Ao lado de **Quem atende**, usar “O assistente de IA organiza seu caso. O médico responsável lê suas respostas e decide os próximos passos.” Mostrar a identidade do responsável e como conferir o CRM. |
| **“Será que vão levar isso a sério?”** | Em Ele, dizer “Você pode falar de cansaço, sono ou libido com o médico”. Em Ela, dizer “Se seu sono, seu desejo ou seu peso mudaram, conte o que mais incomoda você”. A primeira pergunta da anamnese retoma essa escolha. |
| **“Se eu assinar, vou receber uma receita?”** | Responder antes do pagamento. “A assinatura dá acesso à avaliação médica. Na consulta, o médico pode orientar, pedir exames, indicar atendimento presencial ou prescrever, conforme o seu caso.” Publicar apenas os temas que a equipe estiver preparada para atender. |
| **“Quem vê meu histórico? Posso parar?”** | Antes da cobrança, explicar quem acessa as respostas e para qual finalidade. Na área privada, oferecer **Gerenciar assinatura** e **Falar sobre meus dados**. Explicar em linguagem comum a diferença entre cancelar cobranças, revogar um consentimento e solicitar acesso aos registros. |

### Prova que existe desde o primeiro dia

- **Identidade verificável.** Publicar nome e registro do estabelecimento, nome do diretor técnico e CRM/UF no rodapé. Na apresentação de quem atende, exibir RQE quando a especialidade for anunciada e registrada. O cartão do profissional pode ser tipográfico até a equipe fornecer material autorizado. [CFM, publicidade médica](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2336_2023.pdf)
- **Uma amostra do serviço.** Mostrar uma pergunta ilustrativa e um trecho de resumo identificado como **Exemplo fictício**. A pessoa consegue ver o que escreveria e o que o médico receberia. Retratos gerados ilustram o cotidiano e ficam fora dos cartões de profissionais e de qualquer relato de paciente.
- **Responsáveis com papéis claros.** Renato pode assinar um texto curto sobre a origem do projeto. O diretor técnico identificado responde pelo conteúdo clínico. O posicionamento público fala de sono, saúde sexual, cabelo, metabolismo e avaliação hormonal com indicação clínica. [CFM, terapias hormonais](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf)
- **Condições conferíveis.** Antes de pagar, o visitante consegue consultar o preço integral, a cobertura, o cancelamento, o canal de suporte e os termos. Isso sustenta a oferta desde o primeiro cliente, sem depender de avaliações, números de pacientes ou comparações de economia ainda sem comprovação.

## D. Tecnologia e entrega

### Stack para um desenvolvedor

| Peça | Escolha para o MVP |
|---|---|
| **Site e hospedagem** | Next.js e TypeScript em um único projeto na Vercel. Pré-renderizar `/`, `/ele` e `/ela`. O mesmo modelo recebe texto, foto e cor da linha. Entregar imagem principal em WebP ou AVIF no tamanho do aparelho, carregar as demais sob demanda e hospedar as fontes junto do site. Meta de aceite em 4G simulado, em Android intermediário, de até 2,5 segundos para o maior elemento da primeira dobra aparecer. |
| **Conta e assinatura** | Supabase Auth e PostgreSQL na região de São Paulo para identidade, versão da oferta contratada, referência do pagamento, registro dos aceites e estado administrativo. Políticas de acesso limitam cada paciente à própria conta. O valor publicado, o valor enviado ao gateway e o valor confirmado na tela vêm da mesma oferta versionada. [Regiões do Supabase](https://supabase.com/docs/guides/platform/regions) |
| **Cobrança brasileira** | Asaas com fatura hospedada. Cartão com recorrência mensal e Pix com cobrança a cada ciclo. Na opção Pix, escrever **Você paga o Pix a cada mês**. Débito por Pix Automático pode entrar quando a conta estiver habilitada e a autorização bancária estiver implementada. O servidor valida a notificação do Asaas, confere assinatura, valor e situação, e processa cada evento uma vez. Reabrir a página ou receber duas notificações deve levar à mesma assinatura. [Assinaturas Asaas](https://docs.asaas.com/docs/assinaturas) · [FAQ de recorrência](https://docs.asaas.com/docs/faq-assinaturas) |
| **Anamnese, consulta e prontuário** | Usar um sistema de registro eletrônico de saúde já operado pela clínica. Minha primeira opção para homologação é a Amplimed, que documenta questionários e envio de documentos clínicos. Configurar uma ficha padrão, aprovada pelo médico de referência. Respostas, histórico, resumo revisado, consentimento assistencial e documentos assinados ficam no prontuário. O portal abre a etapa clínica por acesso individual e guarda apenas o identificador e o andamento necessários. Confirmar com o fornecedor região de armazenamento, suboperadores, controles de acesso, exportação e recuperação de backup. [Amplimed, questionários e documentos](https://conhecimento.amplimed.com.br/mensagens) · [CFM, telemedicina e prontuário](https://sistemas.cfm.org.br/normas/visualizar/resolucoes/BR/2022/2314) |
| **Copiloto e receita** | Homologar o resumo assistido com uma ficha fictícia no primeiro dia. O médico vê lado a lado respostas originais e rascunho, corrige e aprova. Uma falha do assistente deixa a ficha original disponível para a consulta. A emissão e a assinatura da eventual receita ocorrem no sistema clínico. Testar a abertura pelo paciente e a validação do QR antes de ativar a oferta. |
| **Privacidade e mensuração** | Aceites desmarcados por padrão, com texto, finalidade, versão, data e titular registrados. Autorização de marketing é independente. Usar autenticação reforçada para a equipe, trilha de acesso e conexões cifradas. Acompanhar em agregado quantas pessoas viram a oferta, pagaram e concluíram a ficha. Manter queixas, respostas e documentos fora do gateway, das URLs, dos logs de aplicação e das plataformas de anúncio. [LGPD, texto compilado](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) |
| **Área mínima do paciente** | Uma tela autenticada com próxima ação, acesso ao atendimento, documentos disponibilizados, mensalidade, próxima cobrança, cancelamento e suporte. O cancelamento informa a data de término e interrompe a renovação no gateway. O acesso aos registros clínicos segue o fluxo próprio do prontuário. |

**Dependência crítica do prazo.** Questionário, resumo da primeira anamnese e receita com QR precisam funcionar juntos na configuração contratada. A documentação pública da Amplimed sustenta a escolha para homologação. Ela não confirma esse percurso completo na conta da RedePill. Hélio e o diretor técnico devem percorrê-lo com um paciente fictício no primeiro dia. Se a API de integração atrasar, a equipe pode liberar um acesso individual ao ambiente clínico e atualizar o andamento manualmente no piloto. A coleta continua no prontuário.

### Janela de lançamento

| Período | Entrega e critério de aceite |
|---|---|
| **Dias úteis 1–2** | Ederson e Renato fecham preço, cobertura e cancelamento. O diretor técnico aprova pilares e ficha padrão. Fernanda valida formato de consulta, textos e consentimentos. Hélio testa o percurso clínico e o gateway com dados fictícios. |
| **Dias 3–5** | Publicar em homologação as duas landings e concluir cadastro, consentimento, pagamento e entrada na anamnese. Trocar marca e testar os três preços internos para verificar que oferta e cobrança permanecem coerentes. |
| **Dias 6–8** | Concluir área do paciente, cancelamento e retorno ao fluxo após interrupção. Testar cartão recusado, Pix pendente, confirmação duplicada, falha do resumo e acesso aos documentos pelo paciente correto. |
| **Dias 9–10** | Fazer um ensaio de ponta a ponta com a equipe médica e um teste em celular no 4G. Abrir as campanhas na **segunda quinzena de dezembro de 2026**, com o preço, o atendimento e os responsáveis efetivamente definidos. |

**Fora do MVP.** Apps nativos, construtor de formulários por médico, chat ou vídeo desenvolvidos pela RedePill, marketplace e entrega de medicamentos, personal e nutri, afiliados e indicação, wearables e integrações com academias. O navegador do celular cobre o primeiro lançamento. A equipe usa o formato de consulta aprovado no sistema clínico contratado.

## E. Telas para imagem conceitual

Seis telas da direção **Quadra de bairro**. Os prompts descrevem recortes de interface. Os **R$ 120** da quarta tela servem apenas para testar a composição com um dos valores discutidos.

### 1. Entrada geral · celular

> Create a flat, front-facing mobile website screenshot, 720 × 1440 px, 1:2 portrait, edge to edge. Use warm paper #FFF8EC, dark ink #182622, court green #14604F, lime #D6F45B and guava #FF997F. Use Barlow Condensed Semibold headings and DM Sans controls. Place a small text wordmark and account link above a large question. Stack two wide editorial cards. The first shows a Brazilian man in his thirties leaving a neighborhood gym. The second shows a Brazilian woman around fifty pausing on a morning walk. Give both portraits equal visual weight. Use one painted court line around the photo edges. Set only this visible Portuguese copy, exactly as quoted: “RedePill”, “Entrar”, “Por onde você quer começar?”, “Consulta online com médico”, “Ele”, “Conhecer a linha Ele”, “Ela”, “Conhecer a linha Ela”.

### 2. Landing Ele · celular vindo do anúncio

> Design a mobile landing page screenshot, 720 × 1280 px, 9:16 portrait. Warm paper #FFF8EC background, ink #182622 headline, green #14604F full-width button with white text, lime #D6F45B photo accent. Use Barlow Condensed Semibold and DM Sans. Start with a compact wordmark and a small two-option line switcher showing Ele selected. Put the headline and button above a documentary photograph of a Brazilian man around 35 sitting outside a modest gym after work, gym bag beside him, natural late-afternoon light. Frame the photo with one curved painted court line. Show the beginning of the next section. Visible Portuguese text only: “RedePill”, “Ele”, “Ela”, “Cansado mesmo depois de dormir?”, “Consulta online com médico”, “Ver assinatura”, “O que anda pegando?”, “Sono”, “Libido”, “Cabelo”.

### 3. Landing Ela · desktop

> Create a flat desktop website screenshot, 1440 × 900 px, 16:10 landscape. Use warm paper #FFF8EC, ink #182622, court green #14604F and a broad guava #FF997F photo edge. Barlow Condensed Semibold headings, DM Sans body. Build a compact horizontal header with Ela selected. Place a spacious left-aligned question and a dark green button in the left column. On the right, show a documentary portrait of a Brazilian woman around 49, with natural skin texture and a few gray curls, holding a coffee mug by an ordinary kitchen window. Her expression is attentive and self-possessed. Below, show three simple topic links. Visible Portuguese text only: “RedePill”, “Ele”, “Ela”, “Entrar”, “O que mudou na sua rotina?”, “Perimenopausa e menopausa”, “Consulta online com médico”, “Ver assinatura”, “Sono”, “Desejo”, “Mudanças de peso”.

### 4. Seção de preço · celular

> Design a cropped mobile subscription pricing section, 720 × 1280 px, 9:16 portrait, flat screenshot. Use warm paper #FFF8EC around one white offer card with dark ink #182622 and green #14604F. Use Barlow Condensed Semibold for the price and DM Sans for terms. Make the monthly price the largest item. Place the service description directly below it. Show two clearly tappable disclosure rows, then a single green button with white lettering. Use one small lime #D6F45B painted line near the top. Keep the screen free of photography, discount badges and countdowns. Visible Portuguese text only: “Assinatura mensal”, “R$ 120 por mês”, “Consulta online com médico”, “O que está incluído”, “Como cancelar”, “Começar cadastro”.

### 5. Consentimento · celular

> Create an accessible mobile consent screen, 720 × 1440 px, 1:2 portrait. Use warm paper #FFF8EC, dark ink #182622, white panels and court green #14604F links. Set the heading in Barlow Condensed Semibold and labels in DM Sans. Use a narrow single column with generous spacing. Show a question, two short explanatory lines, and a details link. Place two large unchecked square checkboxes on separate rows. Show a visibly inactive payment button and a separate exit link. Use typography and simple borders, with no photograph. Render only this Portuguese copy: “Quem pode ler suas respostas?”, “A IA organiza suas respostas”, “O médico avalia seu caso”, “Ler termos completos”, “Autorizo o uso descrito”, “Concordo com a telemedicina”, “Continuar para pagamento”, “Sair”.

### 6. Anamnese padrão · celular

> Create a flat mobile medical questionnaire screenshot, 720 × 1280 px, 9:16 portrait. Use warm paper #FFF8EC, ink #182622, court green #14604F and lime #D6F45B for a short progress line. Use Barlow Condensed Semibold for one prominent question and DM Sans for controls. Place a back link and progress label at the top. Stack five large radio options. Show the sleep option selected with a filled radio dot and a dark border, then a green primary button with white lettering. Keep photography out of the form. Render only this Portuguese copy: “Voltar”, “Etapa 1 de 4”, “Qual é sua prioridade hoje?”, “Sono e disposição”, “Saúde sexual”, “Mudanças de peso”, “Queda de cabelo”, “Outro assunto”, “Continuar”.

## O que eu faria diferente nesta rodada

1. **Daria à linha Ela uma pergunta própria.** “O que mudou na sua rotina?” permite falar de menopausa sem presumir qual sintoma mais incomoda aquela mulher.
2. **Colocaria o preço antes do cadastro e o consentimento antes da cobrança.** A pessoa pode desistir pelo custo ou pelo uso dos dados sem pagar nem entregar seu histórico.
3. **Usaria o primeiro dia para testar a primeira consulta inteira.** Um paciente fictício percorrendo ficha, resumo, revisão médica e documento revela cedo se a operação cabe nas duas semanas.
4. **Mostraria uma amostra do trabalho médico.** Uma pergunta e um resumo fictício explicam melhor o papel da IA do que um selo genérico de confiança.
5. **Faria a tela de retorno com o mesmo cuidado da landing.** Quem fecha o navegador para pagar o Pix precisa voltar, reconhecer o pagamento e encontrar **Responder questionário** sem refazer o caminho.