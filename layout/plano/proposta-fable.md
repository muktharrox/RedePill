# Proposta Fable 5.2: site do MVP RedePill

Planejador: Claude Fable 5.2. Data: 27/11/2026. Rodada de planejamento, sem código.

## Resumo em 8 linhas

1. **Arquitetura:** um domínio, duas landings em subpasta (`/ele` e `/ela`), uma porta curta em `/` e um funil único em `/comecar`. Os anúncios nunca caem na porta.
2. **Funil:** a anamnese vem **antes** do pagamento. Nenhum dado de saúde sai do navegador antes do consentimento LGPD.
3. **Direção visual recomendada:** "Feed". Blocos de cor chapada, título grande, pessoa recortada sobre cor e etiquetas em forma de cápsula. Ele em azul elétrico e lima. Ela em ameixa, tangerina e creme.
4. **Uma fonte, duas vozes:** Archivo variável. Ele usa a versão condensada e pesada. Ela usa a largura normal, com uma palavra em Fraunces itálico.
5. **Sem foto de remédio e sem nome de remédio.** A regra da Anvisa para propaganda de medicamento de prescrição tira do site o recurso visual principal da Hims (a embalagem). O site usa gente, texto e telas do produto.
6. **Prova sem depoimento:** médico real com CRM verificável, exemplo de receita digital, base legal citada e a seção "O que a gente não faz".
7. **Stack:** Next.js na Vercel (região São Paulo), Supabase em `sa-east-1` para o dado de saúde, Asaas para assinatura com cartão e Pix, Memed para a receita.
8. **Marca trocável:** nome, logo, preço, CRM e cores ficam em um arquivo de configuração e um arquivo de tokens. As fotos são recortes sem fundo, então a troca de cor não exige gerar imagem de novo.

## Como li as referências

| Site | Resultado | O que usei |
|---|---|---|
| omens.com.br | Abriu | Estrutura da home, preço "a partir de R$ 79", bloco de médicos com CRM e RQE, aviso de urgência, FAQ que cita a Lei 14.510/2022 e a Res. CFM 2.314/2022 |
| gsuplementos.com.br | Abriu | Faixa de benefícios, selos (ISO, Trustvox 4,8/5), tom promocional direto |
| oya.care | Abriu | Tom para a linha Ela: acolhedor, médicas com CRM e RQE, aviso contra golpes no rodapé |
| hims.com e forhers.com | **Não abriram** (HTTP 403) | Usei o que eu já conhecia: home por objetivo ("verbo + resultado"), cada cartão abre um questionário, preço por mês em destaque. Pode estar desatualizado |
| manual.com.br | **Não abriu** (HTTP 429) | Usei a busca: questionário de cerca de 5 minutos, médico analisa de forma assíncrona, cobrança só depois da avaliação médica (contrato da Manual) |

Três padrões que se repetem e que a proposta adota:

1. A home é organizada **pelo problema do visitante**, e não pela especialidade médica.
2. O preço aparece cedo, em um número só ("a partir de R$ 79", "por mês").
3. O médico tem nome, foto e registro. Na Omens e na Oya isso ocupa uma seção inteira.

## Limites que eu somo aos do briefing

O briefing já lista CFM 2.333/2023, IA, publicidade médica e LGPD. Estes quatro pontos mudam o layout e precisam do parecer da advogada:

| Ponto | Efeito no site |
|---|---|
| **Propaganda de medicamento de prescrição** ao público leigo é vedada (RDC Anvisa 96/2008) | O site não cita nome de remédio nem princípio ativo, e não mostra caneta, comprimido, ampola ou embalagem. Fala de sintoma, de consulta e de "tratamento prescrito pelo médico, se houver indicação" |
| **Não desqualificar outros médicos** (Código de Ética Médica) | A dor "o médico do plano disse que está normal" vira "aqui o médico lê a sua história inteira". O site não ataca o médico do plano |
| **Resolução CFM 2.336/2023** (publicidade médica) | Permite divulgar preço de consulta. Exige nome e CRM do diretor técnico. Confirmar o texto final com a advogada |
| **Pixels de anúncio não podem receber dado de saúde** | As telas do funil têm endereço neutro (`/comecar/3`), e os eventos de Meta e TikTok não levam objetivo, sintoma nem resposta |

---

## A. Arquitetura

### A1. Mapa de páginas

**Decisão:** um domínio com duas subpastas, `/ele` e `/ela`. Cada uma é uma landing completa. A raiz `/` é uma porta de uma tela.

| Opção | Prós | Contras | Veredito |
|---|---|---|---|
| Dois domínios (modelo Hims/Hers) | Marcas separadas de verdade | Dois nomes para criar, dois pixels, duas políticas, autoridade de busca dividida, dobro de manutenção | Não no MVP. O nome ainda nem existe |
| **Um domínio, `/ele` e `/ela`** | Um deploy, um checkout, um rodapé legal. O anúncio leva direto para a linha certa | A marca-mãe precisa servir aos dois públicos | **Recomendado** |
| Alternador na mesma página | Menos páginas | O anúncio de uma linha mostra conteúdo da outra. Texto e foto trocam por JavaScript, o que pesa no 4G | Não |
| Uma landing só | Mais rápido de fazer | Fala com o "bombado" e com a mulher de 47 anos ao mesmo tempo, e não convence nenhum | Não |

Se a Malu criar duas marcas, cada domínio novo aponta para a sua subpasta por uma regra de reescrita. O código não muda.

| Rota | Tipo | Prioridade | Conteúdo |
|---|---|---|---|
| `/` | Página (porta) | P0 | Escolha Ele ou Ela, três fatos e rodapé. Lembra a escolha |
| `/ele` | Página (landing) | P0 | 11 seções (ver A3) |
| `/ela` | Página (landing) | P0 | Os mesmos componentes, em outra ordem e com outro texto |
| `/comecar/[passo]` | Funil | P0 | Objetivo, cadastro e consentimento, segurança, anamnese, resumo, pagamento, confirmação |
| `/entrar` | Página | P0 | Entrada por código enviado ao e-mail |
| `/conta` | Área do paciente | P0 | Status do caso, mensagens do médico, receitas, plano e cancelamento |
| `/painel` | Painel do médico | P0 | Fila de casos, resumo do copiloto, respostas completas, conduta. Não é público |
| `/privacidade`, `/termos`, `/consentimento`, `/cancelamento` | Páginas legais | P0 | Texto da advogada |
| `/ajuda` | Página | P1 | FAQ completo e contato por WhatsApp |
| `/ele/[pilar]`, `/ela/[pilar]` | Página por pilar | P1 | Um modelo só, com o conteúdo em arquivo. Entra na segunda semana, para os dois pilares com mais verba de anúncio |

O que é **seção**, e não página, no MVP: como funciona, preço, quem cuida, FAQ resumido, sigilo, "o que a gente não faz".

Os pilares são cartões dentro da landing. Cada cartão abre o funil com o objetivo já marcado. A página por pilar fica em P1 porque cada uma pede revisão jurídica do texto, e a lista de pilares da V1 ainda está em aberto.

### A2. O funil, passo a passo

| # | Passo | O que acontece | Dado |
|---|---|---|---|
| 0 | Anúncio | Reels, TikTok ou influenciador, com criativo por linha e por pilar | UTM |
| 1 | Landing `/ele` ou `/ela` | O visitante lê e toca em "Começar minha avaliação" | Nenhum dado pessoal |
| 2 | Objetivo | "O que você quer resolver primeiro?" Marca um ou mais | Fica **só no navegador** |
| 3 | Cadastro + **consentimento LGPD** | Nome, e-mail, WhatsApp, data de nascimento, UF. Caixa de consentimento para dado de saúde, desmarcada por padrão. Aceite do termo de telemedicina. Caixa separada e opcional para receber mensagens de marketing | Primeiro envio ao servidor |
| 4 | Segurança | Três perguntas: maior de 18 anos, sinais de urgência, gravidez ou amamentação (Ela). Sinal de urgência mostra 192 e CVV 188 e encerra o fluxo | Dado de saúde, já com consentimento |
| 5 | Anamnese | Uma pergunta por tela, barra de progresso, salvamento automático, link para continuar depois | Dado de saúde |
| 6 | Resumo | "Pronto. Seu caso está organizado." Mostra o que acontece depois e o preço | Sem dado novo |
| 7 | **Pagamento** | Cartão recorrente ou Pix. Descrição neutra na fatura | Só dado de cobrança vai ao gateway |
| 8 | Confirmação | "Recebemos o seu caso." Explica como o médico responde | Sem dado novo |
| 9 | Área do paciente | Linha de status: respostas enviadas, caso organizado, médico analisando, consulta e conduta | Dado de saúde |
| 10 | Recuperação | Quem parou entre os passos 3 e 7 recebe um lembrete, se marcou a caixa de mensagens | Contato |

Três regras do funil:

1. **Consentimento antes de qualquer dado de saúde.** Antes do passo 3, nada sai do aparelho.
2. **Anamnese antes do pagamento.** Quem já respondeu tem mais motivo para pagar, e o time de ligações ganha um contato para retomar. A frase "Responder é grátis" é verdadeira e vai embaixo do botão.
3. **Anamnese sem pagamento é apagada em 30 dias.** O prazo aparece no texto do consentimento.

### A3. Seções por página

O preço aparece como `{preço}` e o nome como `{marca}`. Os dois vêm do arquivo de configuração.

#### Porta `/`

| # | Seção | Objetivo | Headline |
|---|---|---|---|
| 1 | Divisão Ele / Ela | Mandar cada pessoa para a linha certa em um toque | "Saúde com médico, pelo celular." Botões: "Para ele" e "Para ela" |
| 2 | Faixa de fatos | Dar confiança antes da escolha | "Médico com CRM · Receita digital válida · Sem fidelidade" |
| 3 | Rodapé legal | Cumprir a publicidade médica | Diretor técnico, CRM, CNPJ, aviso de urgência |

#### Landing Ele `/ele`

| # | Seção | Objetivo | Headline |
|---|---|---|---|
| 1 | Hero | Nomear a dor e mostrar o caminho | "Sem pique, sem sono, sem libido? Fale com um médico." |
| 2 | Faixa de fatos | Quatro garantias em etiquetas | "Médico com CRM · Receita digital válida · Sem fidelidade · R$ {preço}/mês" |
| 3 | Pilares | Deixar o visitante escolher o problema e já entrar no funil | "O que você quer resolver primeiro?" |
| 4 | Preço | Responder "quanto custa" cedo. É o público da oferta da Growth | "Um plano. Um preço. Sem pegadinha." |
| 5 | Como funciona | Tirar o medo do desconhecido | "Como funciona, em 4 passos." |
| 6 | Quem cuida | Mostrar o médico e explicar a IA | "Quem decide é o médico. Sempre." |
| 7 | O que a gente não faz | Ganhar confiança pelo limite e cumprir o CFM | "O que você não vai encontrar aqui." |
| 8 | Sigilo | Responder à vergonha e à LGPD | "O que você conta fica entre você e o médico." |
| 9 | Fundador | Dar um rosto à marca (Renato) | "Por que a gente criou isso." |
| 10 | FAQ | Fechar as dúvidas que sobraram | "Perguntas diretas, respostas diretas." |
| 11 | Chamada final + rodapé | Última chance de começar | "Responder é grátis. Comece agora." |

Cartões da seção 3: Energia e hormônios · Peso · Sono e cabeça · Vida sexual · Cabelo.

#### Landing Ela `/ela`

| # | Seção | Objetivo | Headline |
|---|---|---|---|
| 1 | Hero | Validar o que ela sente | "Não é frescura. É o seu corpo mudando." |
| 2 | Lista de sintomas | Fazer ela se reconhecer. Cada item é tocável e abre o funil | "Algum destes parece com você?" |
| 3 | Escuta | Responder a "ninguém me escuta" | "Aqui o médico lê a sua história inteira." |
| 4 | Como funciona | Tirar o medo do desconhecido | "Como funciona, em 4 passos." |
| 5 | Quem cuida | Mostrar o médico com nome e registro | "Quem cuida de você tem nome e CRM." |
| 6 | Pilares | Escolher por onde começar | "Por onde você quer começar?" |
| 7 | Preço | Mostrar o valor depois da confiança | "Um plano. Um preço. Sem letra miúda." |
| 8 | O que a gente não promete | Ganhar confiança pelo limite | "O que a gente não promete." |
| 9 | Sigilo | Privacidade | "Sua conversa é só sua." |
| 10 | FAQ | Fechar dúvidas | "Dúvidas que quase ninguém responde direito." |
| 11 | Chamada final + rodapé | Última chance | "Conte o que você está sentindo." |

Itens da seção 2: Calorão e suor à noite · Sono picado · Libido baixa · Peso que mudou · Cansaço e névoa mental · Humor oscilando.

Botão principal: em Ele é "Começar minha avaliação". Em Ela é "Contar o que estou sentindo". O destino é o mesmo.

No celular, depois do hero, uma barra fixa no pé da tela repete o botão e o preço.

#### Os 4 passos de "Como funciona" (iguais nas duas linhas)

1. **Você responde.** Perguntas sobre a sua saúde, no celular.
2. **A IA organiza.** Um assistente de IA resume as suas respostas para o médico. Ele não decide nada.
3. **O médico avalia.** Um médico com CRM analisa o seu caso em consulta online.
4. **A conduta chega para você.** Se houver indicação, a receita digital vai para o seu celular.

#### Funil `/comecar`

| Passo | Headline da tela |
|---|---|
| Objetivo | "O que você quer resolver primeiro?" |
| Cadastro e consentimento | "Antes de falar de saúde, o combinado." |
| Segurança | "Três perguntas rápidas de segurança." |
| Anamnese | Blocos: "Seu corpo", "O que você sente", "Seu histórico", "Seu dia a dia" |
| Resumo | "Pronto. Seu caso está organizado." |
| Pagamento | "Falta só ativar o seu plano." |
| Confirmação | "Recebemos o seu caso." |

#### Seção de preço (aceita R$ 90, R$ 120 ou R$ 150)

- O número é um componente só. O layout é testado com dois e três dígitos e com centavos ("R$ 149,90").
- Quatro linhas de "incluso" e uma linha de "à parte". O texto de cada linha vem da configuração, porque o conteúdo do plano básico está em aberto.
- Texto fixo da linha "à parte": "Remédios e exames não estão inclusos. Você compra na farmácia que quiser."
- A comparação com a consulta particular (R$ 600 a R$ 1.500) só vai ao ar com fonte pública. A frase "1/4 do preço" só vale com R$ 150 contra R$ 600. Por isso o texto é "uma fração do preço de uma consulta particular".

#### Rodapé legal (em todas as páginas)

Nome e CRM do diretor técnico · razão social e CNPJ · "Não é serviço de urgência. Emergência: ligue 192" · contato do encarregado de dados · links das páginas legais · "Imagens ilustrativas geradas por IA".

### A4. Palavras do texto

| Evitar | Usar |
|---|---|
| shape, definição, massa, hipertrofia, bomba, ciclo | energia, disposição, pique, sono, libido |
| performance, desempenho, rendimento no treino | saúde, bem-estar, qualidade de vida |
| nome de remédio ou princípio ativo | "tratamento prescrito pelo médico, se houver indicação" |
| garantido, resultado em X dias, antes e depois | "o médico avalia o seu caso" |
| "fale com o médico agora", "em vídeo", "por chat" | "consulta online com médico" |
| "receita garantida", "receita na hora" | "receita digital, quando o médico indicar" |
| poderosa, mulherão, diva (linha Ela) | escutar, entender, cuidar |

---

## B. Direção visual

Três restrições moldam as direções:

1. A marca vai mudar. O layout não pode depender de logo nem de símbolo.
2. Não há foto de produto (regra da Anvisa). O visual depende de gente, texto e interface.
3. O site abre em 4G. Quanto menos foto grande, melhor.

### B1. As três direções

#### Direção 1: "Feed"

A página parece a continuação do anúncio que a pessoa acabou de ver no Instagram.

| Item | Linha Ele | Linha Ela |
|---|---|---|
| Cor principal | Azul elétrico `#2340FF` | Ameixa `#4B1D6B` |
| Cor de destaque | Lima `#C8F031` | Tangerina `#FF8A3D` |
| Fundo de bloco | Azul `#2340FF` e Tinta `#101114` | Creme `#FFF4E8` |
| Fundo suave | Azul-gelo `#E6EBFF` | Lilás-claro `#EFE3F7` |
| Comum às duas | Tinta `#101114` · Papel `#FFFFFF` · Névoa `#F2F4F7` · Grafite `#4A5160` · Verde de confirmação `#0A7F55` | |

- **Tipografia:** Archivo variável (Google Fonts) para tudo. Ele usa largura 75 e peso 800 nos títulos. Ela usa largura 100 e peso 700, com uma palavra do título em Fraunces itálico. É um arquivo de fonte para as duas linhas, mais um pequeno para Ela.
- **Fotografia:** pessoa comum recortada, do peito para cima, olhando para a câmera, sobre cor chapada. Roupa do dia a dia. Corpo, pele e idade do Brasil real. Sem academia espelhada, sem torso nu, sem músculo flexionado.
- **Elemento próprio:** a **etiqueta-cápsula**. É um rótulo arredondado, com contorno fino e leve rotação, como um adesivo de story. Carrega os fatos curtos ("Médico com CRM", "Sem fidelidade").
- **Regra de cor:** cor forte nas seções de desejo (hero, pilares, chamada final). Branco nas seções de confiança (médico, preço, sigilo, legal).
- **Ele x Ela:** Ele tem fundo escuro ou azul, título condensado em caixa alta e frases curtas. Ela tem fundo creme, título em caixa normal, texto base 2 px maior (o público de 40 a 55 anos lê pior no celular) e mais espaço entre os blocos.

Contraste que calculei à mão (conferir com ferramenta antes de fechar): branco sobre Azul 6,5:1 · Tinta sobre Lima 14:1 · branco sobre Ameixa 12:1 · Tinta sobre Tangerina 8:1. A Tangerina **não** serve para texto sobre o Creme (2,2:1). Ela entra só como fundo ou forma.

#### Direção 2: "Balcão"

A confiança vem da farmácia de bairro e do laboratório de exame. São os lugares de saúde que a classe popular já conhece.

| Item | Valor |
|---|---|
| Paleta comum | Branco `#FFFFFF` · Verde-farmácia `#0A7F55` · Tinta `#17201B` · Papel de cupom `#FAF7F0` |
| Destaque Ele | Amarelo marca-texto `#FFE14D` |
| Destaque Ela | Goiaba `#F2687A` |
| Tipografia | Bricolage Grotesque (títulos) · Public Sans (texto) · IBM Plex Mono (CRM, datas, valores) |
| Fotografia | Retrato documental em luz natural, em lugar real: cozinha, calçada, academia de bairro |
| Elemento próprio | O **cartão-receita**: borda serrilhada de cupom, QR code e carimbo "médico responsável" |
| Ele x Ela | Muda a cor do marca-texto e a foto. O verde é o mesmo |

Ponto forte: é a direção que mais passa "isto é saúde de verdade". Ponto fraco: Ele e Ela ficam parecidos demais, e o verde com branco lembra plano de saúde, que é o que o público quer evitar.

#### Direção 3: "Placar"

O visual é o de um aplicativo de treino, com réguas e barras.

| Item | Linha Ele | Linha Ela |
|---|---|---|
| Fundo | Carvão `#0E1116` | Areia `#F6EFE6` |
| Cor principal | Laranja `#FF6A00` | Verde-petróleo `#0F5C5C` |
| Destaque | Branco `#FFFFFF` | Laranja suave `#FF9B54` |

- **Tipografia:** Barlow Condensed (títulos) e Barlow (texto).
- **Imagem:** quase sem foto. Telas do produto, anéis e barras.
- **Elemento próprio:** a **régua de 0 a 10**. O hero pergunta "Como está a sua energia hoje?" e a pessoa arrasta a régua. Esse gesto já é a primeira resposta da anamnese.
- **Ele x Ela:** Ele em modo escuro, Ela em modo claro.

Ponto forte: é a mais leve no 4G e a que menos depende de imagem gerada. Ponto fraco: nota e barra sugerem resultado medido, o que encosta na promessa de resultado. O modo escuro com laranja também puxa para "pré-treino", perto demais do que o CFM veda.

### B2. Recomendação

**Direção 1, "Feed", com o cartão-receita da Direção 2 como peça de confiança** nas seções "Como funciona" e "Quem cuida".

| Critério | Feed | Balcão | Placar |
|---|---|---|---|
| Continuidade com o anúncio de Instagram e TikTok | Alta | Média | Média |
| Colorido, popular, sem luxo | Sim | Em parte | Em parte |
| Diferença clara entre Ele e Ela | Alta | Baixa | Média |
| Passa "é médico de verdade" | Média (sobe com o cartão-receita) | Alta | Baixa |
| Risco com o CFM | Baixo | Baixo | Médio |
| Peso no 4G | Baixo | Médio | Muito baixo |
| Aceita a troca de marca | Alta | Média | Alta |

Motivos, em ordem de peso:

1. **O tráfego vem do feed.** A pessoa toca no anúncio e cai em uma página com a mesma cara. Menos estranhamento, menos saída.
2. **A diferença entre as linhas sai barata.** Mudam a cor, a largura da fonte, a foto e a ordem das seções. Os componentes são os mesmos.
3. **A troca de marca é mecânica.** A Malu troca seis cores e uma fonte no arquivo de tokens. A foto recortada fica sobre uma cor do CSS, então não precisa gerar imagem de novo.
4. **O ponto fraco tem conserto.** O "Feed" sozinho pode parecer loja. O cartão-receita, o bloco do médico e as seções brancas devolvem a seriedade.

### B3. Regras para as imagens geradas

1. **Nunca gerar o rosto do médico nem o do fundador.** Essas fotos são reais. Médico inventado em site de saúde é engano.
2. Gerar pessoas sobre fundo cinza liso, remover o fundo e aplicar sobre a cor do CSS.
3. Nenhuma imagem leva o nome ou o logo da marca.
4. Sem remédio, seringa, caneta, jaleco de banco de imagem, torso nu ou comparação de corpo.
5. Tamanho: 1024 × 1536 px para o hero do celular já basta. Entregar em AVIF, abaixo de 80 KB. Não precisa ampliar para 4K.
6. Conferir mãos, dentes e letras de cada imagem antes de publicar.

---

## C. Conteúdo e conversão

### C1. As cinco objeções

| # | Objeção | Onde o site responde | Como |
|---|---|---|---|
| 1 | "Isso é sério? É golpe?" | Faixa de fatos, "Quem cuida", rodapé | Médico com nome, foto real e CRM, com link para a busca do CFM. CNPJ e diretor técnico. Base legal citada (Lei 14.510/2022 e Res. CFM 2.314/2022). Exemplo de receita digital, marcado como exemplo |
| 2 | "Vou falar com médico ou com robô?" | "Como funciona", "Quem cuida" | "A IA organiza o seu caso. O médico decide." O passo 2 diz o que a IA faz e o que ela não faz |
| 3 | "E se o médico não receitar o que eu quero?" | "O que a gente não faz", FAQ | Resposta honesta: você paga pelo cuidado médico, e não por uma receita. O médico pode pedir exame ou indicar outro caminho. Sugestão para os sócios: devolver o primeiro mês quando o médico concluir que o caso não cabe no atendimento online |
| 4 | "Quanto vou gastar no total? Tem fidelidade?" | Preço, barra fixa, FAQ | Um plano e um preço. "Remédios e exames à parte." "Cancele quando quiser, em dois toques, na sua conta." Sete dias para desistir da compra online (CDC, art. 49) |
| 5 | "Alguém vai saber? E os meus dados?" | Sigilo, tela de consentimento | Texto curto e claro sobre quem vê as respostas. Nome neutro na fatura do cartão. E-mails e mensagens sem conteúdo de saúde. Contato do encarregado de dados |

Dúvidas que vão para o FAQ: "Preciso fazer exame?", "A receita vale em qualquer farmácia?", "Atende no meu estado?", "Como cancelo?", "É para menor de idade?" (não).

### C2. Prova e confiança no dia do lançamento

| Prova | Onde aparece | Observação |
|---|---|---|
| Médico real: foto, nome, CRM, RQE se houver, link para conferir no portal do CFM | "Quem cuida", rodapé | É a prova mais forte. Sem ela o site não vai ao ar |
| Fundador com rosto e uma carta curta ("Por que a gente criou isso") | Seção 9 de Ele, opcional em Ela | O Renato não é médico. O texto fala de acesso e preço, e não de tratamento |
| Exemplo de receita digital com QR code, marcado "exemplo" | "Como funciona", passo 4 | Mostra o resultado concreto sem citar remédio |
| Telas reais da anamnese e da área do paciente | "Como funciona" | Mostrar o produto substitui o depoimento |
| Base legal: Lei 14.510/2022 e Res. CFM 2.314/2022 | FAQ, rodapé | A Omens faz o mesmo |
| Seção "O que a gente não faz" | Seção 7 ou 8 | Quatro itens: não vendemos remédio · não prometemos resultado · não receitamos hormônio para estética · não atendemos urgência |
| Preço e regras de cancelamento sem asterisco | Preço | A transparência é a prova |
| Dados públicos com fonte | Hero de Ela ou seção de sintomas | Só com fonte citada e link |
| Números verdadeiros do primeiro dia | Faixa de fatos | Tempo medido da anamnese, prazo de resposta do médico (se houver compromisso) |
| Canal humano visível | Rodapé, `/ajuda` | WhatsApp de atendimento, perfil no Reclame Aqui aberto desde o lançamento |

O que **não** usar: depoimento inventado, contador de clientes, selo sem lastro, "aprovado pela Anvisa", foto gerada apresentada como paciente, nota de avaliação.

Depois de 30 dias de operação entram a nota de satisfação real e os depoimentos com autorização escrita. A advogada confirma o que o CFM aceita.

---

## D. Tecnologia

### D1. Stack recomendada

Se o Hélio já tem uma base pronta de outro projeto (o Evo, por exemplo), reaproveitar vale mais do que qualquer item desta tabela.

| Camada | Escolha | Por quê |
|---|---|---|
| Site e aplicação | **Next.js (App Router) + TypeScript**, um repositório só | Landings estáticas e funil dinâmico no mesmo projeto. Os agentes de IA conhecem bem |
| Estilo | **Tailwind CSS v4** com tokens em variáveis CSS, trocados por `data-linha="ele"` ou `"ela"` | A troca de marca e de linha é troca de variável |
| Hospedagem | **Vercel**, funções na região `gru1` (São Paulo) | Deploy por commit, CDN, prévia por branch para a advogada revisar o texto |
| Banco, login e arquivos | **Supabase** na região `sa-east-1` (São Paulo): Postgres, Auth, RLS | **O dado de saúde fica aqui**, em São Paulo. Uma política de acesso por paciente e por médico. Respostas da anamnese cifradas em coluna |
| Login do paciente | Código de 6 dígitos por e-mail (Supabase Auth). SMS como plano B | Sem senha. A API do WhatsApp exige verificação do CNPJ na Meta, que não cabe no prazo |
| Pagamento | **Asaas**: assinatura com cartão recorrente e Pix, webhooks, ambiente de teste | É brasileiro, aceita CNPJ novo e cobra em reais. No primeiro dia, usar o checkout hospedado do Asaas com logo e cores. Pix dentro do site é a primeira melhoria |
| Receita digital | **Memed** (ou a plataforma de prescrição do CFM), usada pelo médico fora do nosso sistema | Assinatura digital e QR code já resolvidos. Não construir receita no MVP |
| Copiloto (resumo para o médico) | Chamada a um modelo de linguagem pelo servidor, com as respostas **sem nome, CPF ou contato** | O resumo vai para o painel do médico. O provedor entra na política de privacidade, com contrato de retenção zero |
| E-mail transacional | Resend ou Amazon SES | Código de acesso e avisos sem conteúdo de saúde ("há uma atualização no seu caso") |
| Medição | Plausible ou PostHog para o funil. Pixel da Meta e do TikTok só nas páginas públicas, depois do aceite de cookies | Eventos "cadastro" e "pagamento" sem nenhum dado de saúde |
| Conteúdo | Arquivos no repositório: `marca.config.ts`, `conteudo/ele.ts`, `conteudo/ela.ts`, `anamnese.json` | Trocar nome, preço, CRM, texto ou pergunta não exige mexer em componente |

Onde cada dado fica:

| Dado | Lugar | Regra |
|---|---|---|
| Respostas da anamnese, conduta, mensagens | Supabase, São Paulo | Cifrado em coluna. Acesso só do paciente e do médico. Registro de quem abriu |
| Cadastro (nome, e-mail, WhatsApp) | Supabase, São Paulo | Separado das respostas por tabela |
| Cartão | Asaas | O número do cartão nunca passa pelo nosso servidor |
| Receita | Memed | O paciente recebe o link. A área do paciente mostra só o status |
| Registros do servidor, e-mails, pixels, analytics | Vercel e terceiros | **Proibido** conter dado de saúde |

Metas de desempenho no 4G, em Android intermediário:

- Maior elemento visível em até 2,5 s.
- JavaScript da landing abaixo de 80 KB comprimido.
- Primeira carga abaixo de 400 KB no total.
- Um arquivo de fonte variável, com subconjunto latino.
- Sem vídeo no hero, sem biblioteca de carrossel e sem widget de chat na primeira carga.

Riscos de prazo que não são de código:

1. **Conta no gateway.** A análise de cadastro de um CNPJ novo leva dias. Abrir a conta no primeiro dia.
2. **Pix recorrente.** No Pix comum, cada mês gera uma cobrança nova que o cliente precisa pagar, e muita gente esquece. O cartão fica como padrão. Confirmar se a conta do Asaas já libera o Pix Automático.
3. **Perguntas da anamnese.** Dependem do médico de referência. O formulário lê as perguntas de um arquivo, e o Hélio constrói o motor com perguntas provisórias.
4. **Parecer da advogada.** O formato da consulta muda o passo 9 do funil (área do paciente) e o painel do médico. O site público não muda.

Ordem de entrega em 10 dias úteis:

| Dia | Entrega |
|---|---|
| 1 | Conta no gateway, repositório, tokens, configuração da marca, rodapé legal |
| 2 e 3 | Porta, landing Ele, landing Ela, com texto em arquivo |
| 4 e 5 | Funil: objetivo, cadastro, consentimento, segurança, anamnese com salvamento |
| 6 | Pagamento, webhooks, confirmação |
| 7 | Área do paciente, login por código, e-mails |
| 8 | Painel do médico e resumo do copiloto |
| 9 | Imagens finais, desempenho, cookies, pixels |
| 10 | Revisão jurídica do texto, teste em Android real, lançamento para um grupo pequeno |

### D2. Fora do MVP

| Fica fora | Motivo |
|---|---|
| Aplicativo nativo | O site responsivo cobre o lançamento. O app vem depois |
| Vídeo ou chat em tempo real dentro da plataforma | Depende do parecer. Se o vídeo for obrigatório, o médico manda um link externo |
| Receita construída por nós | A Memed resolve |
| Marketplace, farmácia, entrega | Fase 2, com risco jurídico próprio |
| Planos superiores, personal, nutricionista | Fase 2 |
| Wearables | Fase 3 |
| Indicação e afiliados | Entram depois dos primeiros assinantes |
| Blog e SEO de conteúdo | O tráfego do lançamento é pago |
| Notificação pela API do WhatsApp | Exige verificação na Meta. No MVP o WhatsApp é só atendimento humano, por link |
| Envio de foto ou exame pelo paciente | Mais dado sensível e mais armazenamento. O médico pede por mensagem se precisar |
| Imagem de IA de "como você vai ficar" | É promessa de resultado. Vedado |
| Plano trimestral ou anual, cupom | Um plano e um preço, para decidir rápido |
| Teste A/B automático | No lançamento basta trocar o título no arquivo e comparar por semana |
| Segundo idioma | Não há demanda |

---

## E. Telas para imagem conceitual

Sete telas na direção "Feed". Nos prompts, `R$ 120` e `CRM-SC 00000` são valores provisórios. Os títulos estão encurtados em relação à seção A3, para o gerador acertar as letras.

Bloco para colar no fim de cada prompt:

> Style: bold, colourful, friendly Brazilian fitness-feed look, clearly not luxury. Crisp flat vector UI, straight-on view, no perspective, no hands holding the device. Render all Portuguese text exactly as written, with correct accents. No other text, no lorem ipsum, no invented logos. No pills, syringes, injection pens or medicine packaging. No shirtless bodies, no flexed muscles, no before-and-after comparison.

### Tela 1: Home Ele, celular

```
High-fidelity UI mockup of a mobile landing page inside a modern smartphone with a thin black bezel, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 9:16, portrait.

Top bar on white (#FFFFFF): at left the wordmark "RedePill" in heavy near-black (#101114) grotesque sans-serif; at right a small pill-shaped two-option toggle, "Ele" selected (filled #2340FF, white text) and "Ela" unselected (white, grey text).

Hero block fills about 60% of the screen in solid electric blue (#2340FF). Very large white headline, left-aligned, extra-bold condensed grotesque sans-serif in uppercase (Archivo ExtraCondensed style), on three lines: "Sem pique?" then "Sem libido?" then "Fale com um médico." Below it one small white line of regular sans-serif: "Consulta online por R$ 120/mês".

A cut-out photo of an ordinary Brazilian man, about 35, brown skin, short beard, plain grey t-shirt, relaxed half-smile, looking at the camera, chest up, average build, overlapping the lower right of the blue block.

Full-width rounded button in lime (#C8F031) with bold near-black (#101114) text: "Começar minha avaliação". Under the button, tiny white text: "Responder é grátis".

Below the hero, on white, a row of three pill-shaped sticker tags with a thin black outline, each slightly rotated: "Médico com CRM", "Receita digital", "Sem fidelidade".

At the bottom edge, the start of the next section with a bold near-black title: "O que você quer resolver?"
```

### Tela 2: Home Ela, celular

```
High-fidelity UI mockup of a mobile landing page inside a modern smartphone with a thin black bezel, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 9:16, portrait.

Top bar on warm cream (#FFF4E8): at left the wordmark "RedePill" in bold deep plum (#4B1D6B) grotesque sans-serif; at right a small pill-shaped two-option toggle, "Ela" selected (filled #4B1D6B, white text) and "Ele" unselected.

Hero on warm cream (#FFF4E8) with generous spacing. Large headline in deep plum (#4B1D6B), bold grotesque sans-serif in sentence case, regular width (Archivo Bold style), on two lines: "Não é frescura." then "É o seu corpo mudando." The single word "mudando" is set in a soft serif italic (Fraunces Italic style), same plum colour. Below, one line of dark grey (#4A5160) body text, slightly large for easy reading: "Um médico escuta o seu caso".

A cut-out photo of a Brazilian woman, about 48, wavy dark hair with a few grey strands, warm natural smile, looking at the camera, plain mustard blouse, chest up, placed on a large rounded blob shape in tangerine (#FF8A3D).

Full-width rounded button in deep plum (#4B1D6B) with bold white text: "Contar o que sinto". Under the button, tiny dark grey text: "Responder é grátis".

Below, a row of three pill-shaped sticker tags with a thin plum outline on white, each slightly rotated: "Médico com CRM", "Dados protegidos", "Sem fidelidade".

At the bottom edge, the start of the next section with a bold plum title: "Algum destes parece com você?"
```

### Tela 3: Porta Ele / Ela, desktop

```
High-fidelity UI mockup of a desktop website landing page in a minimal browser window, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 16:9, landscape.

A slim white (#FFFFFF) top bar spanning the full width: centred wordmark "RedePill" in heavy near-black (#101114) grotesque sans-serif, and at far right a small text link "Entrar". Under it, centred, one short line in near-black bold sans-serif: "Saúde com médico, pelo celular."

The rest of the page is split into two equal vertical halves.

Left half: solid electric blue (#2340FF). Huge white uppercase label in extra-bold condensed grotesque sans-serif: "Para ele". Below it a small white line: "Energia, sono, libido, cabelo". A cut-out photo of an ordinary Brazilian man, about 35, brown skin, short beard, plain grey t-shirt, relaxed half-smile, chest up. A rounded lime (#C8F031) button with bold near-black text: "Ver linha Ele".

Right half: warm cream (#FFF4E8). Huge deep plum (#4B1D6B) label in bold regular-width grotesque sans-serif, sentence case: "Para ela". Below it a small dark grey (#4A5160) line: "Menopausa, sono, libido, peso". A cut-out photo of a Brazilian woman, about 48, wavy dark hair with a few grey strands, warm smile, plain mustard blouse, chest up, on a rounded tangerine (#FF8A3D) blob shape. A rounded deep plum (#4B1D6B) button with bold white text: "Ver linha Ela".

A narrow near-black (#101114) strip across the bottom with three white pill-shaped tags: "Médico com CRM", "Receita digital válida", "Sem fidelidade".
```

### Tela 4: Home Ela, desktop

```
High-fidelity UI mockup of a desktop website home page in a minimal browser window, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 16:10, landscape.

Navigation bar on warm cream (#FFF4E8): at left the wordmark "RedePill" in bold deep plum (#4B1D6B); in the centre three plain links "Como funciona", "Preço", "Dúvidas"; at right a small pill toggle with "Ela" selected (filled #4B1D6B, white text) and "Ele" unselected, a text link "Entrar", and a small rounded deep plum button with white text "Começar".

Hero in two columns on warm cream (#FFF4E8).
Left column: very large headline in deep plum (#4B1D6B), bold regular-width grotesque sans-serif, sentence case, on two lines: "Não é frescura." then "É o seu corpo mudando." The word "mudando" in soft serif italic. Below, one line of dark grey (#4A5160) body text: "Um médico escuta o seu caso". Then a large rounded deep plum (#4B1D6B) button with bold white text: "Contar o que sinto", and beside it small dark grey text: "Responder é grátis".
Right column: a cut-out photo of a Brazilian woman, about 48, wavy dark hair with a few grey strands, warm natural smile, plain mustard blouse, waist up, on a large rounded tangerine (#FF8A3D) blob shape. Overlapping the photo, a small white card with a serrated receipt-style bottom edge, a tiny QR code icon and the text: "Receita digital", and a second line in small monospace: "CRM-SC 00000".

Below the hero, a full-width strip in deep plum (#4B1D6B) with four white pill-shaped outlined tags evenly spaced: "Médico com CRM", "Receita digital válida", "Sem fidelidade", "R$ 120 por mês".
```

### Tela 5: Passo da anamnese, celular (linha Ela)

```
High-fidelity UI mockup of a mobile health questionnaire screen inside a modern smartphone with a thin black bezel, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 9:16, portrait.

White (#FFFFFF) screen. At the top: a back arrow at left, small dark grey (#4A5160) text centred "Passo 3 de 8", and under it a thin progress bar, 40% filled in deep plum (#4B1D6B) on a light lilac (#EFE3F7) track.

Large question in deep plum (#4B1D6B), bold grotesque sans-serif, sentence case: "O que você tem sentido?" Under it, small dark grey helper text: "Marque tudo que combina".

A vertical list of five large rounded option cards, each with a square checkbox at left and generous height for easy tapping:
"Calorão e suor à noite", "Sono picado", "Libido baixa", "Peso que mudou", "Cansaço e névoa mental".
The first and the third cards are selected: light lilac (#EFE3F7) fill, deep plum (#4B1D6B) border, and a tangerine (#FF8A3D) checkbox with a white check mark. The other cards are white with a thin light grey border.

Above the bottom button, a small line with a padlock icon in dark grey: "Suas respostas são confidenciais".

A full-width rounded button fixed at the bottom in deep plum (#4B1D6B) with bold white text: "Continuar".
```

### Tela 6: Preço, celular (linha Ele)

```
High-fidelity UI mockup of the pricing section of a mobile landing page inside a modern smartphone with a thin black bezel, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 9:16, portrait.

Section background in near-black (#101114). At the top, a large white uppercase headline in extra-bold condensed grotesque sans-serif on two lines: "Um plano." then "Um preço."

Below, one large white (#FFFFFF) rounded card. On its top-left corner, a slightly rotated lime (#C8F031) pill-shaped sticker tag with bold near-black text: "Plano único".
Inside the card: a huge price in near-black extra-bold condensed sans-serif: "R$ 120", with small grey text right beside it: "por mês".
Under the price, a list of four rows, each with a green (#0A7F55) check icon and near-black regular text:
"Consulta online com médico", "Receita digital, se indicada", "Acompanhamento do seu caso", "Cancele quando quiser".
Then a thin divider and one muted grey (#4A5160) row with a small minus icon: "Remédios e exames à parte".
At the bottom of the card, a full-width rounded button in electric blue (#2340FF) with bold white text: "Começar minha avaliação".

Under the card, on the dark background, small white centred text: "Responder é grátis".
```

### Tela 7: Área do paciente, celular (linha Ele)

```
High-fidelity UI mockup of a patient account screen in a mobile web app inside a modern smartphone with a thin black bezel, on a plain light grey (#F2F4F7) backdrop. Aspect ratio 9:16, portrait.

Light grey (#F2F4F7) app background. Top bar in white: the wordmark "RedePill" in heavy near-black (#101114) at left and a round grey avatar icon at right.

Greeting in small dark grey (#4A5160) text: "Olá, Rafael". Below, a large near-black uppercase title in extra-bold condensed grotesque sans-serif: "Seu atendimento".

A white rounded card with a vertical timeline of four steps, connected by a line:
Step 1, green (#0A7F55) filled circle with check: "Respostas enviadas".
Step 2, green (#0A7F55) filled circle with check: "Caso organizado pela IA".
Step 3, electric blue (#2340FF) pulsing circle, text in bold blue: "Médico analisando".
Step 4, empty grey circle, grey text: "Consulta e conduta".

Below, a second card in electric blue (#2340FF) with a small white shield icon and two short white lines in bold sans-serif: "A IA organiza." then "O médico decide." At the bottom of this card, a lime (#C8F031) pill-shaped tag with near-black text: "Médico responsável", followed by small white monospace text: "CRM-SC 00000".

Bottom navigation bar in white with four icons and labels, the first one active in electric blue: "Início", "Mensagens", "Receitas", "Plano".
```

---

## O que eu faria diferente dos outros planejadores

1. **Anamnese antes do pagamento, consentimento antes de qualquer envio.** A saída mais comum é cobrar primeiro. Eu inverto: responder é grátis, o dado só sai do aparelho depois do consentimento, e a anamnese sem pagamento é apagada em 30 dias. Isso converte mais e protege a empresa na LGPD.
2. **Nada de remédio na tela.** Copiar a Hims leva a mostrar caneta e comprimido. No Brasil isso é propaganda de medicamento de prescrição. Por isso a direção visual é feita de gente, texto e telas do produto, e os prompts proíbem embalagem.
3. **A troca de marca entra no desenho técnico.** Foto recortada sobre cor do CSS, uma fonte variável com duas larguras, nome e preço em um arquivo. A Malu troca a marca em uma tarde, sem gerar imagem de novo.
4. **A seção "O que a gente não faz" como prova.** Sem cliente e sem depoimento, o limite declarado é o que mais dá confiança. De quebra, cumpre o CFM de forma visível.
5. **Dois alertas fora do layout.** Primeiro: o nome de trabalho "RedePill" lembra "red pill", termo ligado a grupos masculinistas, o que queima a linha Ela. "Pill" também sugere venda de remédio. Vale avisar a Malu. Segundo: pixel de anúncio sem dado de saúde e conta do gateway aberta no primeiro dia. São os dois itens que derrubam um lançamento sem ter nada a ver com design.

## Pendências que mudam o site

| Pendência | Quem decide | O que muda |
|---|---|---|
| Preço | Sócios | Um número na configuração |
| O que entra no plano | Sócios | As quatro linhas de "incluso" |
| Formato da consulta | Advogada | Tela de status e painel do médico. A landing não muda |
| Pilares da V1 | Sócios e advogada | Quantos cartões aparecem em cada linha |
| Texto do consentimento e base legal | Advogada | Passo 3 do funil e a página `/consentimento` |
| Devolução do primeiro mês quando o caso não cabe no online | Sócios e advogada | Resposta da objeção 3 |
| Comparação com a consulta particular | Sócios (achar a fonte) | A frase da seção de preço |
| Citar "testosterona baixa" ou "menopausa" como condição | Advogada | Texto dos pilares |
| Médico responsável e diretor técnico | Sócios | Seção "Quem cuida" e rodapé. Sem isso o site não publica |
| Nome, logo e cores | Malu | Arquivo de tokens e de configuração |

## Fontes consultadas em 27/11/2026

- [Omens](https://www.omens.com.br): home aberta e lida.
- [Growth Supplements](https://www.gsuplementos.com.br): home aberta e lida.
- [Oya Care](https://oya.care): home aberta e lida.
- [Promobit: a Manual é confiável?](https://www.promobit.com.br/blog/manual-e-confiavel/): fluxo do questionário da Manual.
- [Contrato de serviço da Manual (PDF)](https://cdn.manual.co/WEB_BR/legal/contrato-de-servico-manual.pdf): cobrança depois da avaliação médica.
- [Hers lança especialidade de menopausa e perimenopausa (Business Wire, 15/10/2025)](https://www.businesswire.com/news/home/20251015848037/en/Hers-Launches-Menopause-and-Perimenopause-Specialty-Taking-the-Next-Step-Toward-$1B-of-Hers-Revenue-in-2026): contexto da linha Ela.
- hims.com, forhers.com e manual.com.br bloquearam o acesso automático. O que digo sobre a estrutura deles vem do que eu já conhecia.

As resoluções e leis citadas (CFM 2.314/2022, 2.333/2023 e 2.336/2023, Lei 14.510/2022, RDC Anvisa 96/2008, CDC art. 49) são do meu conhecimento prévio. Não abri os textos nesta rodada. A advogada confirma cada uma.
