# Proposta Gemini 4 Carbon: site do MVP RedePill

> **Base de pesquisa:** proposta construída a partir de [briefing.md](file:///C:/Projetos/RedePill/layout/plano/briefing.md), [00-apanhado.md](file:///C:/Projetos/RedePill/layout/00-apanhado.md) e [briefing.md](file:///C:/Projetos/RedePill/docs/briefing.md), somada à análise via web dos sites de referência: **Hims** e **Hers** (entrada por sintoma, quiz antes do checkout e mesmo chassi para dois gêneros), **Manual / Voy Saúde** e **Omens** (questionário de ~5 min, discrição e clareza entre consulta e remédio), **Growth Supplements** (estética de rótulo direto, custo-benefício explícito e destaque para Pix), **Counsel Health** (transparência na triagem por IA com escalada para médico humano) e **Fit Feed / Oya Care** (tom solar brasileiro e validação empática da perimenopausa).

---

## A. Arquitetura

### 1. Mapa de páginas do MVP e separação Ele / Ela

**Decisão estrutural:** **um único domínio com duas landings independentes em subpastas (`/ele` e `/ela`) + uma raiz roteadora ultraleve (`/`)**, rodando sobre a mesma base de componentes React e trocando identidade via atributo `data-brand="ele|ela"`.

**Por que essa escolha vence as alternativas:**
- **Por que não dois domínios agora (estilo Hims/Hers):** nome e logo ainda não existem, o prazo é de 1 a 2 semanas e o time é de 1 dev. Dois domínios dobram aprovação de conta de anúncio, verificação de Meta/TikTok Pixel, SSL, cookies de login e retrabalho quando a Malu entregar a marca. *(Se quiserem separar domínios na Fase 2, um middleware de 10 linhas mapeia cada domínio para `/ele` e `/ela` sem refazer código).*
- **Por que não uma home única com botão alternador:** 90%+ do tráfego virá de anúncios e vídeos de influenciadores no Instagram/TikTok. O homem de 30 anos vindo de corte fitness não pode cair numa página sobre ondas de calor; a mulher de 48 anos na perimenopausa não pode se sentir "aba secundária" de um site masculino de academia. Os anúncios apontam direto para `/ele` ou `/ela`.
- **O que é página vs. o que é seção:** no MVP, os **5 pilares clínicos** (Hormônios, Emagrecimento/Metabólico, Mente & Sono, Saúde Sexual, Capilar) **são seções/abas dentro de `/ele` e `/ela`**, não subpáginas isoladas. Clicar num pilar já abre `/anamnese?linha=ele&pilar=energia`, poupando semanas de desenvolvimento e cliques no 4G.

| Rota | Tipo | Papel no MVP |
|---|---|---|
| `/` | Página (Porta de entrada) | Bifurcação rápida 50/50 (**Para Ele** vs. **Para Ela**) para tráfego direto/bio do Instagram; grava cookie e redireciona nas próximas visitas. |
| `/ele` | Página principal (Landing) | Venda da assinatura para o público masculino (25–45 anos, fitness/popular); pilares, como funciona, preço flexível e FAQ. |
| `/ela` | Página principal (Landing) | Venda da assinatura para o público feminino (40–55 anos, perimenopausa/menopausa); mesma estrutura de código, outra voz, cores e ordem de pilares. |
| `/anamnese` | Fluxo focado (Web App) | Questionário padrão passo a passo (1 pergunta por tela no celular, sem menu/rodapé para não vazar tráfego) + termo LGPD + resumo pré-consulta. |
| `/checkout` | Página de conversão | Ancoragem do valor da assinatura (`R$ 90`, `R$ 120` ou `R$ 150/mês`), pagamento via **Pix Automático** ou cartão recorrente e ativação da conta. |
| `/app` | Área mínima do paciente | Linha do tempo do caso (*Anamnese → Análise → Consulta online com médico → Receita digital com QR Code*), acesso à consulta e cancelamento em 1 clique. |
| `/legal/*` | Páginas regulatórias | Termos de Uso, Política de Privacidade, TCLE de Dados Sensíveis de Saúde (LGPD) e dados do Diretor Técnico (CRM/UF). |

---

### 2. O funil: do anúncio ao pagamento e à receita (passo a passo)

> **Regra de ouro de conversão (validada por Hims e Manual):** nunca cobrar tráfego frio de TikTok/Reels antes da triagem, e nunca abrir a triagem com muro burocrático de cadastro. As 2 primeiras perguntas são anônimas; o consentimento LGPD entra exatamente antes de identificar a pessoa e coletar história clínica; o pagamento entra após o paciente ver seu caso organizado.

1. **Anúncio / Conteúdo (Instagram, TikTok, Influenciador):** criativo segmentado por dor (*cansaço/libido* ou *menopausa/sono*) leva direto para `/ele` ou `/ela` (ou direto ao passo 1 da `/anamnese` em campanhas de fundo de funil) já com UTM e linha gravadas.
2. **Landing (`/ele` ou `/ela`):** visitante entende a proposta em 5 segundos, vê que custa cerca de 1/4 de uma consulta particular e toca no CTA principal ou num dos 5 pilares de saúde.
3. **Pré-triagem anônima (`/anamnese` — Passos 1 e 2):** escolhe objetivo principal, faixa etária e sintomas gerais com toques rápidos (dado ainda anônimo; gera microcompromisso imediato e filtra menores de 18 anos).
4. **[AQUI ENTRA O CONSENTIMENTO LGPD] Identificação + Aceite Explícito (`/anamnese` — Passo 3):** informa Nome + WhatsApp/E-mail e marca o **checkbox obrigatório e destacado de Consentimento para Tratamento de Dados Sensíveis de Saúde (Art. 11 da LGPD)** + ciência de que a assistente de IA apenas organiza os dados para o médico decidir (checkbox de avisos no WhatsApp separado, sem venda casada).
5. **Anamnese clínica padrão (`/anamnese` — Passos 4 a 8):** responde em ~3 minutos histórico médico, medicamentos em uso, peso/altura, sono e se já possui exames recentes (tudo em botões grandes mobile-first).
6. **Tela de Pré-Relatório do Caso (`/anamnese/resumo`):** exibe o cartão visual *"Seu perfil foi organizado para avaliação médica"* (mostrando os pontos que o médico vai analisar na consulta, sem dar diagnóstico nem prometer prescrição).
7. **[AQUI ENTRA O PAGAMENTO] Checkout da Assinatura (`/checkout`):** escolhe **Pix Automático** (QR Code imediato já autorizando a recorrência mensal) ou **Cartão de Crédito**, protegido pela *Garantia de 1ª Avaliação* (estorno integral caso o médico identifique contraindicação absoluta ao acompanhamento na plataforma).
8. **Confirmação + Área do Paciente (`/app`):** webhook confirma o pagamento em segundos, libera o acesso/agendamento da **consulta online com médico** (formato adaptável ao parecer jurídico) e, após a conduta médica, disponibiliza a **receita digital com QR Code** no `/app` e no WhatsApp.

---

### 3. Seções de cada página principal (em ordem)

#### Página `/` — Porta de Entrada (apenas tráfego direto sem cookie)
| # | Seção | Objetivo (1 linha) | Headline (PT-BR) |
|---|---|---|---|
| 1 | Split Hero Ele / Ela | Direcionar o visitante em 1 toque para o universo certo, com link discreto de login no topo. | **Saúde hormonal, peso, sono e disposição com acompanhamento médico de verdade.** |
| 2 | Faixa Regulatória | Dar lastro médico imediato antes mesmo do clique (CRM, LGPD, receita nacional). | **Médicos com CRM ativo · Receita digital aceita em todo o Brasil · Dados protegidos (LGPD)** |

#### Página `/ele` — Linha Masculina (25–45 anos, fitness, direto)
| # | Seção | Objetivo (1 linha) | Headline (PT-BR) |
|---|---|---|---|
| 1 | Barra Fixa + Hero | Capturar atenção imediata com dor real + âncora de preço + CTA para avaliação, sem prometer estética/anabolizante. | **Energia no chão, libido baixa, peso travado ou queda de cabelo? Fale com um médico que investiga de verdade.** |
| 2 | Grade dos 5 Pilares | Permitir que o visitante entre no funil clicando exatamente no que quer resolver hoje. | **Escolha por onde começar o seu acompanhamento.** |
| 3 | Dor vs. Solução | Contrastar a frustração do convênio ("tá dentro da referência") e o risco do mercado paralelo com medicina séria e acessível. | **Chega de ouvir que é só estresse — ou de arriscar sua saúde por conta própria.** |
| 4 | Como Funciona (IA + Médico) | Explicar em 3 passos simples o papel da IA organizadora e do médico prescritor, sem prometer vídeo nem chat específico. | **Assistente de IA organiza seu caso em 3 minutos. O médico responsável avalia e decide.** |
| 5 | O Entregável (Receita QR Code) | Tangibilizar o produto mostrando o modelo de receita digital válida em qualquer farmácia e sem venda casada. | **Receita digital com QR Code no celular para comprar na farmácia que caber no seu bolso.** |
| 6 | Preço Comparativo ("Ponta do Lápis") | Vender a mensalidade (`R$ 90` / `R$ 120` / `R$ 150`) comparando com R$ 700–1.500 de uma consulta particular avulsa. | **Acompanhamento médico mensal por cerca de 1/4 de uma única consulta particular.** |
| 7 | Confiança & Direção Médica | Exibir CRM do Diretor Técnico, protocolo clínico, sigilo LGPD e vídeo curto do fundador dando a cara. | **Ciência médica séria, sigilo total e zero letra miúda.** |
| 8 | FAQ Direto + Rodapé Legal | Destravar as últimas dúvidas (remédio incluso, exames, cancelamento) e exibir CNPJ + CRM/UF obrigatórios. | **Perguntas de quem vai direto ao ponto.** |

#### Página `/ela` — Linha Feminina (40–55 anos, perimenopausa e menopausa)
| # | Seção | Objetivo (1 linha) | Headline (PT-BR) |
|---|---|---|---|
| 1 | Barra Fixa + Hero | Validar os sintomas que costumam ser ignorados e convidar para uma avaliação acolhedora e acessível. | **Não é "coisa da idade". Menopausa, sono ruim, ganho de peso e baixa libido têm tratamento médico.** |
| 2 | Grade dos Pilares Femininos | Destacar Perimenopausa/Hormônios, Peso/Metabolismo, Sono/Ansiedade, Libido e Saúde Capilar como portas de entrada. | **O que o seu corpo está pedindo para cuidar agora?** |
| 3 | Empatia e Integração | Mostrar que sono, humor, peso e hormônios conversam entre si e não precisam de quatro médicos separados. | **Você não precisa peregrinar por três consultórios para finalmente ser escutada.** |
| 4 | Como Funciona (IA + Médico) | Tirar o medo da tecnologia explicando que a IA só poupa tempo para o médico olhar o histórico completo com calma. | **Você conta o que sente sem pressa; nossa IA organiza tudo e o médico conduz seu cuidado.** |
| 5 | O Entregável + Liberdade | Deixar claro que a receita digital é aceita nas farmácias comuns ou de manipulação, respeitando o orçamento dela. | **Sua prescrição digital chega no celular, pronta para usar na farmácia da sua confiança.** |
| 6 | Preço Comparativo | Mostrar que cuidar dos hormônios e do metabolismo cabe no orçamento mensal sem consulta particular de R$ 900. | **Cuidado médico contínuo por uma fração do preço de um consultório particular.** |
| 7 | Segurança Clínica & LGPD | Reforçar avaliação individualizada de indicações/contraindicações hormonais, CRM visível e proteção de dados sensíveis. | **Tratamento com critério médico real, privacidade absoluta e médicos registrados no CRM.** |
| 8 | FAQ Sem Tabu + Rodapé Legal | Responder dúvidas sobre reposição hormonal, exames, pagamento via Pix e cancelamento fácil, mais dados legais do CFM. | **Suas dúvidas respondidas com clareza e sem julgamento.** |

---

## B. Direção Visual

### 1. Três direções de arte para o chassi Ele / Ela

Todas as três direções evitam os dois extremos proibidos pelo negócio: **zero estética de luxo/spa bege inacessível** e **zero estética subterrânea preta/neon de "bomba"**. Todas operam sobre tokens CSS (`--bg`, `--surface`, `--ink`, `--primary`, `--cta`) prontos para receber o nome e o logo definitivos da Malu.

| Atributo | Direção 1: **Rótulo Solar** *(Recomendada)* | Direção 2: **Pista & Pulso** | Direção 3: **Feira & Cápsula** |
|---|---|---|---|
| **Referência de espírito** | Rótulo limpo da Growth + luz solar do Fit Feed + clareza da Hims. | Apps de treino urbano + academias de rede (Pratique/Smart Fit). | Blocos coloridos pop da Hims & Hers + marcas D2C descomplicadas. |
| **Paleta Base (Chassi)** | Fundo `#FAF8F4` · Card `#FFFFFF` · Texto `#14181F` · Selo clínico `#0F766E` | Fundo `#F4F6F8` · Card `#FFFFFF` · Texto `#111625` · Selo clínico `#15803D` | Fundo `#FFFDF9` · Card `#FFFFFF` · Texto `#1E1B18` · Selo clínico `#0284C7` |
| **Paleta Linha Ele** | Primária `#0057FF` (Cobalto Treino) · CTA `#FF5A1F` (Laranja Pré-Treino) · Apoio `#EBF2FF` | Primária `#111625` (Marinho) · CTA `#16A34A` (Verde Esporte) · Acento `#A3E635` | Bloco `#D8F3DC` (Menta) e `#FFE5D9` · Texto `#1B4332` · CTA `#D9480F` (Telha) |
| **Paleta Linha Ela** | Primária `#C83E6B` (Framboesa Viva) · CTA `#E85D04` (Tangerina) · Apoio `#FCEEF3` / `#FFF4EC` | Primária `#4C1D95` (Uva Intenso) · CTA `#F97316` (Coral Ativo) · Apoio `#F3E8FF` | Bloco `#FDE2E4` (Goiaba) e `#FFF1C1` (Caju) · Texto `#641220` · CTA `#C9184A` |
| **Tipografia (Google Fonts)** | Títulos: **`Archivo`** (fonte variável com eixo de largura `wdth`) · Corpo/UI: **`DM Sans`** | Títulos: **`Sora`** (Bold 700) · Corpo/UI: **`Public Sans`** (Regular 400 / Medium 500) | Títulos: **`Bricolage Grotesque`** (Bold 700) · Corpo/UI: **`Inter`** (Regular / SemiBold) |
| **Fotografia / Ilustração (IA ≤ 1536px)** | Retratos brasileiros do peito para cima em luz natural da manhã (pele real, roupa casual/treino básica) sobre fundo sólido limpo — sem aparelhos complexos onde a IA erra. | Fotos meio-corpo em movimento cotidiano (caminhada, hidratação, descanso) combinadas com ícones vetoriais geométricos de métricas corporais. | Colagens limpas estilo estúdio colorido juntando objetos cotidianos (despertador, pente, travesseiro, celular com QR Code) e retratos sorridentes. |
| **Elemento gráfico próprio** | **Ficha-Rótulo + Cápsula Bicolor:** cards com filetes nítidos inspirados em tabela nutricional honesta (comparando preço e etapas sem firula) e tags em formato de cápsula dividida. | **Medidor de Pulso (5 barras):** barras horizontais graduadas que ilustram níveis de energia/sono nos cards e viram a própria barra de progresso da anamnese. | **Card "Mito Riscado":** blocos de cor chapada que abrem com a frase que o paciente cansou de ouvir (*"É normal da idade"*) riscada à mão, seguida da resposta médica. |
| **Como Ele e Ela se diferenciam** | Mesmo layout; além da paleta, o eixo variável `wdth` da `Archivo` fica **compacto e atlético (`wdth: 90`) em Ele** e **aberto e acolhedor (`wdth: 105`) em Ela**, com cantos `12px` vs. `20px`. | Ele usa alto contraste frio/energético (Marinho + Verde) e badges angulares; Ela usa contraste quente (Uva + Coral), fundos lavanda suaves e fotos de rotina leve. | Ele usa verdes/terrosos refrescantes com foco em praticidade e bolso; Ela usa rosas/amarelos solares com foco em escuta, alívio dos sintomas e acolhimento. |

### 2. Direção recomendada e justificativa

**Recomendação: Direção 1 — Rótulo Solar.**

1. **Converte os dois públicos sem alienar nenhum:** *Pista & Pulso* arrisca parecer "jovem/academia demais" para a mulher de 52 anos exausta na menopausa; *Feira & Cápsula* arrisca parecer "suave/lifestyle demais" para o comprador de whey da Growth. *Rótulo Solar* une a autoridade direta de tabela/suplemento sério (que o público masculino respeita na hora) com luz natural e calor humano (que acolhe a linha Ela sem cara de clínica de luxo).
2. **Troca de marca em 10 minutos e performance em 4G:** usar a fonte variável **`Archivo`** permite mudar a personalidade tipográfica inteira entre `/ele` e `/ela` apenas via CSS (`font-variation-settings`), carregando um único arquivo `.woff2` leve no 4G e facilitando a entrada da identidade definitiva da Malu.
3. **À prova de defeitos de IA generativa:** retratos fechados com luz natural sobre fundos limpos + gráficos de "rótulo" feitos em HTML/CSS puro evitam mãos deformadas e máquinas de academia tortas típicas de geradores de imagem, mantendo nitidez máxima em 1536 px.

---

## C. Conteúdo e Conversão

### 1. As 5 objeções mais prováveis e como o site responde

| # | Objeção mental do visitante | Como e onde o site responde (sem violar o CFM) |
|---|---|---|
| **1** | *"Vou pagar a mensalidade e o médico vai dizer que meus exames estão 'normais' e negar tudo, igual no convênio?"* | **Na seção Dor vs. Solução + Checkout:** explica que os médicos avaliam sintomas reais junto com os exames (olhar integrativo, não só carimbar tabela genérica) e oferece **Garantia de 1ª Avaliação**: se na 1ª consulta o médico concluir que seu caso não tem indicação para acompanhamento pela plataforma, devolvemos 100% da mensalidade. Zero promessa de receita, risco financeiro zero. |
| **2** | *"Os remédios já vêm inclusos nesses R$ 90 / R$ 120 / R$ 150 por mês?"* | **Logo abaixo do Preço e no FAQ (transparência radical transformada em vantagem):** deixa explícito que a assinatura cobre triagem, acompanhamento médico e receitas digitais, **sem venda casada**. O paciente usa a receita com QR Code para comprar onde for mais barato (farmácia popular, rede com desconto de laboratório ou manipulação) e no ritmo do próprio bolso. |
| **3** | *"Vou ser atendido por um robô de IA? Essa receita passa mesmo na farmácia da minha cidade?"* | **Na seção Como Funciona + Preview da Receita:** separa visualmente os papéis (*"IA organiza seu histórico em 3 min → Médico com CRM decide e assina"*) e exibe um modelo real (com dados fictícios) de **Receita Digital padrão ICP-Brasil com QR Code**, explicando que é o documento oficial aceito nas grandes redes de farmácias do país. |
| **4** | *"Por que pagar assinatura todo mês se eu só quero uma receita?"* | **Na tabela Ponta do Lápis (Preço):** mostra que 1 consulta particular de endócrino/nutrólogo/gineco custa **R$ 700 a R$ 1.500** e muitas receitas vencem em 30 a 60 dias ou exigem ajuste de dose. A assinatura custa ~1/4 de uma única consulta, passa no Pix sem travar limite de cartão e **cancela em 1 clique, sem fidelidade nem multa**. |
| **5** | *"Tenho vergonha de falar de disfunção erétil / calvície / libido na menopausa — alguém vai ver isso?"* | **Nos microtextos da Anamnese e Segurança:** reforça atendimento 100% pelo celular sem sala de espera, cobrança discreta no extrato/Pix e proteção legal como **dado pessoal sensível (LGPD)**, acessível exclusivamente à equipe médica vinculada ao prontuário. |

### 2. Prova e confiança no lançamento (com zero clientes e zero depoimento inventado)

1. **Rosto e CRM verificável em 1 clique:** foto real, nome completo e número de **CRM + UF do Diretor Técnico** (e médicos da escala inicial) com link direto para consulta pública no portal do CFM, acompanhado de CNPJ ativo no rodapé.
2. **Vídeo vertical curto do fundador (Founder-led trust):** vídeo de 30 segundos do Renato gravado no celular (custo zero de IA, carregamento sob demanda no clique) contando de forma direta por que criou uma alternativa acessível às consultas de R$ 1.000.
3. **Amostra tangível dos 2 artefatos reais do produto:** mostrar na tela (a) um card demonstrativo identificado como *Exemplo ilustrativo* de como o resumo clínico chega organizado para o médico ler antes de te atender e (b) um modelo real de **Receita Digital ICP-Brasil com QR Code** tarjado como `PACIENTE EXEMPLO`.
4. **Números públicos com fonte médica oficial:** substituir "milhares de clientes" por dados reais que validam a dor do visitante (ex.: dados públicos da FEBRASGO/IBGE sobre milhões de mulheres brasileiras no climatério sem acompanhamento específico, e média de preço de consultas particulares nas capitais).
5. **Canal humano de suporte pré-assinatura + Selos técnicos:** botão de WhatsApp exclusivamente para dúvidas operacionais (pagamento, funcionamento, cancelamento), selo oficial do gateway regulado pelo Banco Central (Pix/PCI-DSS) e política visível de cancelamento sem telefonema.

---

## D. Tecnologia

### 1. Stack recomendada para 1 dev entregar em 1 a 2 semanas

Arquitetura **monolítica full-stack em repositório único** (máxima velocidade para o Hélio trabalhando com agentes de IA, zero orquestração de microserviços):

| Camada | Escolha técnica | Por que resolve em 1–2 semanas |
|---|---|---|
| **App Web (Site + Anamnese + `/app` + Painel Médico mínimo)** | **Next.js 15 (App Router, TypeScript)** + **Tailwind CSS v4** (tokens CSS por linha) + **shadcn/ui** + **React Hook Form / Zod** | Páginas `/ele` e `/ela` saem estáticas/SSR abrindo em `< 1,5s` no 4G; formulários validados e Server Actions eliminam criar API separada. Troca de nome/logo/preço fica num único arquivo `brand.config.ts`. |
| **Hospedagem** | **Vercel Pro** (funções serverless fixadas em **`gru1` — São Paulo**) + **Cloudflare** (DNS, CDN e WAF) | Deploy automático por push, preview instantâneo para validar com Renato/Ederson/advogada e latência mínima para celular no Brasil. |
| **Banco & Dado Sensível de Saúde (LGPD)** | **Supabase Pro (PostgreSQL dedicado na AWS `sa-east-1` — São Paulo)** com **Row Level Security (RLS)**, criptografia AES-256 em repouso e TLS 1.3 | Residência de dados 100% em território nacional. Isolamento em **dois schemas**: `public` (conta, UTMs, billing, log de aceite LGPD com IP/timestamp/versão) e `clinical` (anamnese e prontuário, visível só ao titular e médicos com MFA + tabela imutável de auditoria de acesso). |
| **Pagamento Recorrente + Pix** | **Asaas** *(1ª opção pela velocidade de homologação PJ)* ou **Pagar.me** | API brasileira simples com suporte nativo a **Cartão de Crédito recorrente** e **Pix Automático (Jornada 3: QR Code imediato na adesão já com autorização recorrente mensal)** + régua automática de cobrança Pix no WhatsApp/e-mail e webhook pronto. |
| **Copiloto Médico (IA)** | **Gemini 2.5 Flash** (ou GPT-4o-mini) via API corporativa sem retenção de treino, chamada apenas no backend | **Pseudonimização obrigatória:** o backend envia à IA apenas idade, sexo biológico, medidas, sintomas e histórico — **nunca envia Nome, CPF, E-mail ou Telefone**. Retorna JSON estruturado de 1 página para o médico decidir rápido. |
| **Receita Digital com QR Code + Consulta Flexível** | **Memed (SDK/Iframe embarcado)** + chave de configuração `CONSULTATION_MODE` (`video \| chat \| async`) | A Memed já resolve base de medicamentos, CID, assinatura ICP-Brasil em nuvem (BirdID/VIDaaS) e envio da receita com **QR Code** sem construir módulo regulatório do zero. Se a advogada exigir vídeo, liga-se embed de **Cal.com + Daily.co/Meet** em 2 horas; se aprovar chat/assíncrono, roda direto no `/app`. |
| **Mensageria & Analytics sem vazamento** | **Resend** (e-mail) + **WhatsApp Cloud API / Z-API** + **PostHog / Meta & TikTok Pixel** | Dispara link da consulta e da receita no WhatsApp. **Trava LGPD:** pixels de anúncio recebem apenas eventos genéricos (`Lead`, `Subscribe`), nunca respostas ou categorias clínicas sensíveis. |

### 2. O que fica FORA do MVP

- **Apps nativos nas lojas (App Store / Google Play):** aprovação de app médico leva semanas; o MVP roda 100% na web mobile (PWA instalável na tela inicial).
- **Marketplace de farmácias, manipulação, frete e split de pagamento de remédios:** entra apenas na Fase 2 após validação jurídica sobre rebate/ética médica.
- **Chatbot de IA conversando livremente com o paciente:** alto risco jurídico (parecer ato médico ou alucinar conduta) e lento de testar; na V1 a coleta é questionário estruturado de toque rápido e a IA resume nos bastidores para o médico.
- **Vídeo/telemedicina construídos do zero (WebRTC próprio):** usa ferramenta embarcada pronta conforme o parecer jurídico.
- **Planos superiores com Personal Trainer e Nutricionista, geração de imagem motivacional ("como você vai ficar") e integração com wearables:** todos ficam para as Fases 2 e 3.
- **Motor próprio de afiliados/indicação complexo e blog de SEO:** no lançamento, cupons rastreáveis por influenciador direto no checkout + tráfego pago resolvem 100% da aquisição.

---

## E. Telas para Imagem Conceitual

As **6 telas** abaixo cobrem toda a jornada do MVP aplicando a direção recomendada (**Rótulo Solar**: base `#FAF8F4`, tinta `#14181F`, tipografia `Archivo` + `DM Sans`, retratos naturais até 1536 px e textos curtos em português com no máximo 6 palavras por bloco).

### 1. Home Linha Ele — Celular (Hero + Pilares de Entrada)
- **Por que gerar:** principal porta de entrada do tráfego pago masculino vindo de Reels/TikTok.
- **Prompt (EN):**
```text
High-fidelity mobile web UI mockup, vertical 9:16 aspect ratio, edge-to-edge modern smartphone screen, no hands or desk background. Brazilian accessible men's telehealth landing page in the "Rótulo Solar" style: bright, energetic, fitness-friendly, middle-class accessible, zero luxury clichés. Background warm off-white #FAF8F4, crisp white cards #FFFFFF with 1px solid #CBD5E1 nutrition-label dividers, deep charcoal text #14181F, cobalt blue primary #0057FF, energetic pre-workout orange CTA button #FF5A1F, clinical trust green badge #0F766E. Typography: condensed bold Archivo for headlines and clean DM Sans for UI labels. Top sticky bar shows provisional wordmark "RedePill Ele" on the left and pill switch "Ir para Ela" on the right. Hero section features a natural morning-light chest-up photo of an everyday fit Brazilian man (32 years old, light stubble, plain royal blue athletic t-shirt, healthy rested expression, real skin texture) set inside a crisp rounded frame with a bicolor capsule badge reading "Consulta online com médico". Above and below the photo, bold left-aligned headline reads "Energia, libido, sono e cabelo", sublabel pill reads "A partir de R$ 120/mês", and a full-width #FF5A1F button reads "Começar minha avaliação". Bottom of viewport reveals the start of a 2-column category grid of bicolor capsule cards labeled "Hormônios", "Peso", "Sono", and "Libido", plus a green trust strip reading "CRM Diretor Técnico ativo". Sharp UI rendering, max 1536px aesthetic, clean Brazilian digital product craft.
```

### 2. Home Linha Ela — Desktop (Hero + Como Funciona IA + Médico)
- **Por que gerar:** mostra que o mesmo chassi técnico vira uma experiência empática e solar para mulheres de 40–55 anos, além de visualizar a versão desktop.
- **Prompt (EN):**
```text
High-fidelity desktop website UI mockup, widescreen 16:9 aspect ratio, clean browser viewport edge-to-edge. Brazilian women's perimenopause and menopause telehealth landing page, accessible and warm middle-class wellness aesthetic, colorful and clear, not luxury spa. Background warm solar paper #FAF8F4 with soft berry-tinted section band #FCEEF3, white structured cards #FFFFFF, charcoal text #14181F, vibrant raspberry primary #C83E6B, warm tangerine CTA button #E85D04, medical verification badge #0F766E. Typography: wide-set bold Archivo headlines paired with clean DM Sans body UI. Top navigation bar displays "RedePill Ela", simple anchor links, and subtle pill toggle "Ir para linha Ele". Asymmetric two-column hero: left side has raspberry capsule tag "Menopausa, sono, peso e libido", large empathetic headline "Não é coisa da idade.", subheadline card "Avaliação com médico que escuta", and prominent #E85D04 rounded button "Começar minha avaliação". Right side shows a sunlit natural portrait of a relatable 48-year-old Brazilian woman smiling calmly in a casual cotton top, authentic skin texture, warm morning window light, framed with clean nutrition-label style callout pills. Below the fold, visible top of a 3-step horizontal workflow strip with structured numbered cards showing "IA organiza seu histórico" and "Médico avalia e prescreve". Crisp UI typography, authentic digital interface, no generic stock hospital look.
```

### 3. Porta de Entrada `/` — Celular (Bifurcação Ele vs. Ela)
- **Por que gerar:** resolve visualmente o acesso direto pela bio do fundador/marca e prova a unidade das duas linhas num único ecrã sem rolagem.
- **Prompt (EN):**
```text
High-fidelity mobile web UI mockup, vertical 9:16 aspect ratio, full-screen smartphone interface without device bezel. Entry router screen for a dual-line Brazilian telehealth subscription platform. Clean warm background #FAF8F4, charcoal text #14181F, Archivo bold display font and DM Sans UI font. Compact header with provisional logo "RedePill" on the left and outline button "Já sou assinante" on the right, followed by compact headline "Saúde sem rodeio e acessível". Screen body is split into two large stacked interactive cards filling the viewport with bold color-blocking and crisp 1.5px borders: top card has light cobalt ground #EBF2FF, #0057FF accent bar, natural portrait thumbnail of a 35-year-old Brazilian man in gym wear, bold title "Para Ele", subtitle "Energia, libido, peso e cabelo", and orange #FF5A1F arrow pill; bottom card has soft raspberry ground #FCEEF3, #C83E6B accent bar, natural portrait thumbnail of a 47-year-old Brazilian woman in sunlit casual wear, bold title "Para Ela", subtitle "Menopausa, sono, peso e libido", and tangerine #E85D04 arrow pill. Compact footer bar at bottom with #0F766E shield icon reading "Receita digital em todo Brasil". Ultra-clean mobile UX, fast-loading 4G layout aesthetic.
```

### 4. Passo da Anamnese + Consentimento LGPD — Celular (Linha Ela)
- **Por que gerar:** materializa o coração do funil (zero distração, toques rápidos, transparência sobre IA e aceite explícito de dados sensíveis da LGPD).
- **Prompt (EN):**
```text
High-fidelity mobile web app UI mockup, vertical 9:16 aspect ratio, distraction-free medical intake screen on smartphone viewport. Warm off-white background #FAF8F4, white interactive selection cards #FFFFFF, raspberry active highlight #C83E6B, tangerine primary button #E85D04, charcoal text #14181F, clinical green security box #0F766E. Typography: Archivo bold headings and DM Sans form controls. Top header has back arrow, segmented progress bar at 40% in #C83E6B, and label "Passo 3 de 8". Main question in bold left-aligned text reads "O que mais incomoda hoje?". Below are four large thumb-friendly selectable pill cards with checkboxes (two selected with #FCEEF3 fill and #C83E6B border): "Sono picado e calorões", "Cansaço e falta de energia", "Ganho de peso abdominal", and "Queda na libido". Beneath the options sits a structured bordered privacy box with a #0F766E lock icon and checked explicit consent box reading "Autorizo uso clínico seguro (LGPD)", paired with helper badge "IA organiza, médico decide". Sticky bottom full-width #E85D04 CTA button reads "Continuar avaliação". Clean, trustworthy, high-contrast mobile form UI.
```

### 5. Seção "Ponta do Lápis" + Checkout Pix Automático — Celular (Linha Ele)
- **Por que gerar:** tangibiliza o argumento central de venda ("1/4 de uma consulta particular"), a ausência de venda casada de remédios e o pagamento brasileiro com Pix Automático.
- **Prompt (EN):**
```text
High-fidelity mobile checkout and pricing UI mockup, vertical 9:16 aspect ratio, edge-to-edge smartphone screen. Accessible Brazilian fitness-inspired "Rótulo Solar" design: background #FAF8F4, bold nutrition-label style comparison table #FFFFFF with sharp black/slate rules, cobalt blue #0057FF headers, energetic orange #FF5A1F primary button, trust green #0F766E Pix badge, charcoal text #14181F. Typography: condensed bold Archivo for price numbers and DM Sans for labels. Top headline badge reads "1/4 de uma consulta particular". Below it, a high-contrast visual bar comparison card contrasts a grayed-out tall bar labeled "Consulta avulsa: R$ 700+" against a bright #0057FF compact bar labeled "Assinatura RedePill: R$ 120/mês", followed by a clear highlight strip reading "Receita digital sem venda casada". Below the comparison sits the payment selector with two tabs: selected green-accented tab "Pix Automático" and unselected tab "Cartão de crédito", showing a clean QR Code preview box, instant activation note, full-width #FF5A1F CTA button reading "Ativar assinatura com Pix", and reassuring microcopy "Cancele quando quiser". Crisp fintech-meets-wellness Brazilian UI.
```

### 6. Área Mínima do Paciente (`/app`) + Receita QR Code — Celular
- **Por que gerar:** mostra o produto real entregue pós-pagamento (status claro da consulta online e a receita digital com QR Code pronta para usar na farmácia).
- **Prompt (EN):**
```text
High-fidelity mobile web patient portal UI mockup, vertical 9:16 aspect ratio, edge-to-edge smartphone screen. Clean functional interface in the "Rótulo Solar" system: background #FAF8F4, crisp white main prescription card #FFFFFF, cobalt blue #0057FF accents, pharmacy verification green #0F766E status banner, orange #FF5A1F action button, charcoal text #14181F. Typography: Archivo bold titles and DM Sans UI text. Top compact app bar displays "Olá, Marcos" and a green status pill "Assinatura ativa". Below, a horizontal 4-dot step tracker shows completed steps leading to active green banner "Receita digital disponível". Centerpiece is a structured digital medical prescription card styled like a modern verified Brazilian ICP-Brasil document: header badge reads "Assinada por médico CRM-SP", centered high-contrast scannable QR Code graphic, helper text "Mostre o QR Code na farmácia", and primary #FF5A1F button reading "Baixar PDF da receita". Below the card sits a secondary clean white row with calendar/medical icon reading "Minha consulta online". Sharp, trustworthy, uncluttered mobile health dashboard.
```

---

## O que eu faria diferente dos outros planejadores (e por quê)

1. **Triagem anônima antes da LGPD e cobrança só depois da anamnese + Garantia de 1ª Avaliação:** a maioria dos planos coloca cadastro + TCLE na primeira tela (derrubando metade dos cliques vindos do TikTok) ou tenta cobrar na landing page. Deixar os 2 primeiros passos anônimos, pedir identificação + aceite LGPD explícito só antes do histórico clínico e cobrar no fim com **reembolso de 100% caso o médico veja contraindicação absoluta na 1ª avaliação** elimina o medo de "pagar e o médico negar tudo igual ao plano" sem infringir o CFM prometendo prescrição.
2. **Uma única fonte variável (`Archivo`) mudando o porte físico entre Ele e Ela via CSS:** em vez de escolher duas fontes diferentes (como uma serifada para Ela, que encarece a percepção de preço para "clínica de luxo" e dobra o peso de fonte no 4G), uso o eixo variável de largura `wdth` da `Archivo` (`90` atlética e compacta em `/ele`; `105` aberta e acolhedora em `/ela`). Pesa menos na rede móvel e aceita o rebranding da Malu mexendo em um só arquivo de tokens.
3. **Transformar "remédio NÃO incluso" em bandeira de economia popular (zero ambiguidade com Hims/Manual):** como o visitante conhece anúncios de kits prontos, esconder que a V1 entrega apenas consulta + receita gera estorno e Procon. Eu coloco *"Receita digital sem venda casada"* como benefício central na seção de preço: o paciente ganha liberdade para comprar genérico, usar desconto de laboratório na farmácia do bairro ou seguir primeiro só o item principal que cabe no bolso.
4. **Pseudonimização obrigatória antes da IA + bloqueio de parâmetros clínicos nos pixels de anúncio:** não basta dizer "banco criptografado na LGPD". Eu separo o banco em `public` e `clinical` em São Paulo (`sa-east-1`), **removo nome, CPF e telefone antes de enviar o JSON da anamnese ao LLM do copiloto** e proíbo o envio de sintomas/pilares nos eventos do Meta/TikTok Pixel (vazamento clássico de telemedicina D2C).
5. **Zero "chat livre com IA" na V1 — questionário de botões determinísticos no front, IA só no resumo médico:** construir um chatbot generativo entrevistando pacientes em 1–2 semanas atrasa o Hélio e cria risco jurídico imediato de a IA simular aconselhamento médico. Botões grandes de toque único no celular convertem mais rápido no 4G e mantêm a IA 100% nos bastidores, onde ela gera valor real: permitir que 1 médico avalie com segurança de 1.500 a 2.000 casos por mês.
