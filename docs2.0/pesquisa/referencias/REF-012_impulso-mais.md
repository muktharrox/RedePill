# REF-012 — Impulso+

> **Código de rastreabilidade:** `REF-012` | **Origem interna:** Pesquisas de wearables e contexto Brasil (`04-wearables-noom-naturalcycles-impulso-veryfit-blife.md`); possível correspondência ao "app do Fábio Gurgel (Alliance Jiu-Jitsu)" citado em `REU-001` *(hipótese não confirmada)* | **Data-base das evidências:** 28/11/2026 | **Escopo:** Missão Master RedePill

---

## 1. Identificação e classificação

- **Nome comercial:** Impulso+ (`impulsomais.app`, `loja.impulsomais.app`, `clinica.impulsomais.app`) `[FATO]`
- **Razão social e CNPJ:** Impulso Mais Performance Corporativa Ltda., CNPJ `63.666.995/0001-44`, Av. Brig. Faria Lima, 1.982, São Paulo/SP `[FATO]`.
- **País de atuação:** Brasil, Portugal e Espanha (declarados no site) `[FATO]`.
- **Fundação, fundadores e investimento:** **Não verificados nas fontes disponíveis** `[NÃO VERIFICADO]`. Os fundadores não constam no manifesto, rodapé nem páginas comerciais; não há imprensa, Crunchbase nem rodadas públicas. `[INFERÊNCIA]` Pela sequência numérica do CNPJ (`63.6...`, posterior ao CNPJ `61.5...` da Halo aberta em jul/2024), infere-se que a empresa foi constituída em 2025 ou 2026 (não confirmado na Receita Federal).
- **Possível vínculo com Alliance Jiu-Jitsu (`HIP-012-01`):** O site lista a **Alliance** entre os logos de clientes B2B e os níveis do Score de Saúde usam exatamente as **faixas do jiu-jitsu** (Branca, Azul, Roxa, Marrom e Preta — inclusive nos tokens CSS `--color-belt-roxa`) `[FATO]`. `[INFERÊNCIA FORTE — NÃO CONFIRMADA]` É provável que a Impulso+ corresponda ao "app do Fábio Gurgel (Alliance Jiu-Jitsu)" citado na reunião (`REU-001`), mas a confirmação direta ainda está pendente.
- **Categoria / Arquétipo:** Ecossistema brasileiro integrado de wearable sem tela (Impulso Band) + app com assistente de IA (C.E.S.A.R.) + Painel Médico B2B para clínicas + bem-estar corporativo B2B `[FATO]`.
- **Papel no benchmark RedePill:** **Concorrente/benchmark brasileiro mais próximo da Fase 3** da RedePill (wearable + IA + painel médico + farmácia + B2B), com lições imediatas de arquitetura clínica, compliance CFM e alertas severos de preço e regulação sanitária `[INFERÊNCIA]`.

---

## 2. O que é

A Impulso+ é uma plataforma brasileira de saúde preventiva, monitoramento contínuo e performance sustentável ("Do dado à ação" / "Autonomia para viver melhor") estruturada em três frentes simultâneas: **Para você (B2C)**, **Para empresas (B2B)** e **Para clínicas (Painel Médico)** `[FATO]`. Reúne uma pulseira sem tela proprietária (Impulso Band), um aplicativo com Score de Saúde (0 a 100), o assistente de IA **C.E.S.A.R.**, comunidade gamificada, 2 teleconsultas/ano no plano PF, benefícios de desconto nas farmácias Droga Raia/Drogasil e monitoramento remoto entre consultas para clínicas parceiras `[FATO]`.

---

## 3. Qual problema resolve

- **Para o consumidor (B2C):** Traduz sinais biométricos contínuos e PDFs de exames laboratoriais em um plano de ação diário inteligível via Score de Saúde e IA C.E.S.A.R., evitando o excesso de dados brutos sem interpretação `[FATO]`.
- **Para clínicas e médicos:** Resolve o "ponto cego" entre consultas (D+1 a D+90), organizando a carteira de pacientes em uma fila priorizada por alertas de tendência e tabulando exames/biometria antes do retorno `[FATO]`.
- **Para empresas (RH / NR-1):** Ataca o absenteísmo e o "presenteísmo" corporativo oferecendo programa contínuo de bem-estar compatível com a NR-1 e LGPD, com dados estritamente agregados para o gestor `[FATO]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Jornada B2C:** O usuário assina o "Plano Mensal" (adesão de R$ 1.499/R$ 1.349 Pix + R$ 129/mês; a Band **não é vendida avulsa** e chega via SEDEX) `[FATO]`. No app, acompanha sono, FC, HRV, passos, calorias, SpO2 e pressão arterial "inferida", recebe Score de 0 a 100 (faixas Branca a Preta), interage com o assistente **C.E.S.A.R.** (texto, voz ou imagem; traduz PDF de exames), participa da comunidade e tem direito a **2 teleconsultas grátis/ano por CPF** (demais com desconto) + benefícios na Droga Raia/Drogasil `[FATO]`.
2. **Jornada Clínicas (Painel Médico):** Mediante consentimento do paciente, o médico visualiza biometria, dieta, estresse (escala SRQ-20), PDFs de exames tabulados contra referência e o resumo gerado pelo C.E.S.A.R. `[FATO]`. Opera em ciclo **D+1** (plano médico vira plano ativo no app) → **D+30** (paciente sobe de prioridade se trajetória desviar do padrão, com alertas como "glicose subindo" ou "pressão noturna instável") → **D+90** (consulta de retorno já com resumo consolidado de 90 dias) `[FATO]`. Regra explícita: *"Nenhuma conduta é comunicada ao paciente sem validação do profissional"* `[FATO]`.
3. **Jornada Empresas (B2B):** Implantação declarada em 4 semanas (mínimo 30 vidas), com compatibilidade para relógios próprios via **Impulso+ Connect** (Apple Watch, Garmin, Samsung, Oura, Whoop, Fitbit). O RH enxerga apenas a faixa/engajamento individual e indicadores de saúde **agregados em grupos de ≥10 pessoas** `[FATO]`.

---

## 5. Público atendido

- **B2C:** Público brasileiro de renda média-alta/alta disposto a desembolsar ~R$ 2.897 a R$ 3.047 no 1º ano por monitoramento de performance e longevidade preventiva (estética escura/esportiva estilo Whoop) `[FATO / INFERÊNCIA]`.
- **Empresas (B2B):** Organizações a partir de 30 vidas (logos exibidos: Alliance, G4 Educação, Basseto Grupo, Medvale, Wekoos AI) `[FATO]`.
- **Clínicas e médicos:** Clínicas de longevidade, medicina esportiva/integrativa e consultórios particulares a partir de 10 Bands (~32 a 34 logos exibidos no site) `[FATO]`.
- **Volume real de usuários/clientes ativos:** **Não verificado nas fontes disponíveis** `[NÃO VERIFICADO]`.

---

## 6. Funcionalidades (comprovadas vs. comunicadas/inferidas)

### Funcionalidades comprovadas (verificadas no site oficial/loja) `[FUNCIONALIDADE COMPROVADA]`
- **Impulso Band (sem tela):** Pulseira de nylon trançado com placa de aço (4 cores: preto, marrom, laranja, bege), bateria de até 7 dias, medindo sono, FC, HRV, passos, calorias, **SpO2** e **pressão arterial inferida** ("somente informação de bem-estar"; não monitora ciclo menstrual) `[FATO]`.
- **Score de Saúde (0–100)** com gamificação em 5 faixas (Branca, Azul, Roxa, Marrom, Preta) e comunidade (ranking, feed, grupos) `[FATO]`.
- **Assistente de IA C.E.S.A.R.:** Monta plano diário, traduz PDF de exames laboratoriais, interage por texto/voz/imagem e prepara resumos de casos para o médico ("não diagnostica") `[FATO]`.
- **Painel Médico (D+1/D+30/D+90):** Fila de pacientes ordenada por prioridade, alertas de tendência, integração SRQ-20 e citação explícita da **Resolução CFM 2.454/2026** e LGPD `[FATO]`.
- **Impulso+ Connect:** Integração de Apple Watch, Garmin, Samsung, Oura, Whoop e Fitbit nos planos B2B e clínicas `[FATO]`.
- **Benefício Farmácia (Droga Raia / Drogasil — RD Saúde):** Aferições grátis (pressão, glicemia, bioimpedância, oximetria), até 50% em procedimentos, até 60% em genéricos de uso contínuo, 35% genéricos sem prescrição, 25% marca com receita, 15% OTC e 5% higiene pessoal `[FATO]`.
- **Revisão médica assinada no conteúdo web:** Página da Band traz revisão assinada (Thiago Delneri, CRM-SP 275054, 23/11/2026) e seção de fontes `[FATO]`.

### Funcionalidades comunicadas / inferidas `[FUNCIONALIDADE COMUNICADA/INFERIDA]`
- **Precisão da Band:** Testes internos próprios de set/2026 com **apenas 5 a 8 voluntários** (95% das leituras de FC a até 5 bpm de cinta ECG; sono a <10 min do Apple Watch; passos até 3% de diferença) — a própria empresa admite que **não é estudo clínico** `[FATO]`.
- **Ganho de tempo clínico de 35% para 90% da consulta** e **38% da folha perdida por presenteísmo:** Números de marketing da empresa **sem validação independente** `[FATO — AUTODECLARADO]`.
- **Origem do hardware:** Fabricante da Band não declarado; `[INFERÊNCIA]` características físicas (nylon trançado, sem tela, placa de aço) lembram white-labels chineses, mas a bateria (7 dias vs. 20–25 dias do Veryfit) difere — fornecedor real **não verificado** `[NÃO VERIFICADO]`.

---

## 7. Modelo operacional

- **Nascimento já verticalizado em hardware + B2C + B2B + Clínicas:** Diferente de Noom e Natural Cycles, aparenta ter nascido já com a pulseira e três verticais simultâneas desde o início (CNPJ recente) `[INFERÊNCIA]`.
- **Não é plataforma de prescrição de protocolos hormonais/GLP-1:** Nas páginas analisadas, a Impulso+ **não prescreve** TRT, GLP-1, saúde sexual nem queda capilar; atua em *wellness*, teleconsultas pontuais (2/ano) e software de apoio para clínicas parceiras `[FATO]`.
- **Blindagem contratual de hardware no B2C:** A taxa de adesão (R$ 1.499 / R$ 1.349 Pix) remunera integralmente o custo do hardware na entrada; após os 7 dias do direito de arrependimento (CDC art. 49), **a adesão não é reembolsada** (garantia legal de 90 dias) `[FATO]`.

---

## 8. Modelo de receita e preços públicos

| Canal | Estrutura de preço público | Condições | Epistêmico |
|---|---|---|---|
| **B2C (Pessoa Física)** | **R$ 1.499 adesão** (12x R$ 124,92) ou **R$ 1.349 Pix** + **R$ 129/mês** | Sem fidelidade; 1ª mensalidade cobrada após 1 mês. **Custo 1º ano:** ~R$ 2.897 a R$ 3.047 (ou ~R$ 2.770 considerando 11 mensalidades após o 1º mês no Pix). Inclui Band + 2 teleconsultas/ano | `[FATO]` |
| **B2B (Empresas — ≥30 vidas)** | **R$ 599/vida ativação** + mensalidade variável por faixa do Score do time: Branca **R$ 139**, Azul **R$ 119**, Roxa **R$ 99**, Marrom **R$ 79**, Preta **R$ 59** | Mês de baseline R$ 99; aviso prévio de 60 dias para cancelamento (**preço cai conforme a saúde do time melhora**) | `[FATO]` |
| **Clínicas (Painel Médico — ≥10 Bands)** | **Preço sob consulta** (após demo de 30 min) | Plano mensal por licença/Band com pacientes vinculados ilimitados; 60 dias de aviso para cancelar | `[FATO]` |

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** Plataforma premium-esportiva de autonomia em saúde baseada em dados contínuos e IA supervisionada ("Do dado à ação" / "Viva Mais") `[FATO]`.
- **Estética:** Visual escuro/tech (`#0D1116` obsidian, `#161B27` carbon, `#0A72D0` pulse, verde-clínico `#0E6E5C`, fontes Author + Montserrat + JetBrains Mono), muito próximo à **Whoop** — e diametralmente oposto ao posicionamento colorido e popular desejado pela RedePill (`REU-001`) `[FATO / INFERÊNCIA]`.
- **Proposta de valor diferenciada no B2B:** Precificação inversa por desfecho (quanto maior o Score da equipe, menor a mensalidade por vida) + enquadramento de compliance com NR-1 e LGPD `[FATO]`.

---

## 10. Estratégia de aquisição observável

- **Venda consultiva B2B e Clínicas:** Landing pages dedicadas com calculadora de "folha em jogo", diagnóstico gratuito, demo de 30 min e argumento de conformidade com NR-1 e Res. CFM 2.454/2026 `[FATO]`.
- **Conversão B2C com fricção na home:** O CTA principal do hero é *"Ler o manifesto"* (e não *"Assinar"*), o que prioriza marca/filosofia sobre conversão direta em massa `[FATO / INFERÊNCIA]`.
- **Parceria de ecossistema como benefício tangível:** Benefício Droga Raia/Drogasil (aferições grátis e descontos de até 60%) ajuda a justificar a mensalidade de R$ 129/mês `[FATO / INFERÊNCIA]`.

---

## 11. Diferenciais

1. **Painel Médico já adaptado à realidade regulatória brasileira:** Fila priorizada (D+1/D+30/D+90), tradução de PDFs de exame pelo C.E.S.A.R., validação obrigatória pelo profissional e menção explícita à **Res. CFM 2.454/2026** `[FATO]`.
2. **Parceria de benefício com RD Saúde (Droga Raia/Drogasil) sem rebate de prescrição:** Agrega valor econômico claro ao assinante sem cair na vedação ética de comissão por receita `[FATO / INFERÊNCIA]`.
3. **Precificação B2B gamificada por desfecho (faixas Branca → Preta):** Argumento comercial poderoso para RHs `[FATO]`.
4. **Arquitetura de privacidade B2B (dados agregados em grupos ≥10 vidas)** e revisão médica assinada com CRM nas páginas de conteúdo `[FATO]`.

---

## 12. Pontos fortes

- **Integração completa já no mercado brasileiro:** Único player nacional identificado nas fontes que une band sem tela + copiloto IA + painel médico + B2B + benefício em grande rede farmacêutica `[FATO]`.
- **Boa governança de copy médica/CFM:** Aviso reiterado de "não diagnostica", revisão médica assinada (CRM-SP 275054) e conformidade declarada com a Res. CFM 2.454/2026 `[FATO]`.
- **Flexibilidade via Impulso+ Connect:** Aceita wearables já possuídos pelos usuários no B2B e nas clínicas `[FATO]`.

---

## 13. Fragilidades e limitações

- **Ticket de entrada proibitivo para classe média/popular:** R$ 1.349 a R$ 1.499 de adesão + R$ 129/mês (~R$ 3.047 no 1º ano) limita drasticamente o mercado endereçável B2C no Brasil `[FATO / INFERÊNCIA]`.
- **Exposição regulatória sanitária e de telecomunicações severa:** Anuncia **SpO2 e pressão arterial inferida** sem qualquer menção a registro/notificação na **Anvisa** ou homologação **Anatel** `[FATO]`.
- **Opacidade institucional total:** Fundadores não divulgados, fabricante da Band oculto, zero histórico público em imprensa, Reclame Aqui ou lojas de app `[FATO]`.
- **Amostra de validação técnica minúscula e bateria curta:** Teste interno com 5 a 8 voluntários não confere validade clínica; autonomia de até 7 dias é inferior à média recente da categoria screenless (14–25 dias) `[FATO]`.
- **Não cobre saúde feminina (ciclo/temperatura):** Declara expressamente que **não acompanha ciclo menstrual** `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

- **Reclame Aqui, App Store, Google Play e imprensa:** **Nenhuma reclamação, avaliação ou notícia encontrada** nas fontes disponíveis até 28/11/2026 `[NÃO VERIFICADO]`. `[INFERÊNCIA]` A ausência absoluta de rastro público reforça o indício de empresa muito recente e/ou operação ainda em fase inicial de escala.

---

## 15. Tecnologias publicamente identificáveis

- **Web stack:** Frontend em Next.js (`/_next/static/chunks/...`), tokens CSS customizados para temas dark/clínico e faixas (`--color-belt-*`), fontes Author, Montserrat e JetBrains Mono `[FATO]`.
- **IA C.E.S.A.R.:** Processamento multimodal declarado (texto, voz, imagem), OCR/tabulação de PDFs de exames laboratoriais contra faixas de referência e geração de resumos clínicos para o Painel Médico (arquitetura técnica interna não divulgada) `[FATO]`.
- **Hardware Impulso Band:** Pulseira sem tela, nylon trançado + placa de aço, bateria até 7 dias, sensores de FC, HRV, sono, passos, SpO2 e pressão inferida (fabricante não divulgado) `[FATO]`.
- **Integrações (Impulso+ Connect):** Apple Watch, Garmin, Samsung, Oura, Whoop e Fitbit `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **RISCO CRÍTICO 1 — ANVISA (Nota Técnica 12/2024 e RDC 657/2022) (`RSK-012-01`) `[FATO]`:** A NT 12/2024 da Anvisa (23/02/2024) estabelece explicitamente que **oximetria (SpO2)** e **pressão arterial** são parâmetros de uso tipicamente médico; qualquer dispositivo que os meça **exige regularização na Anvisa antes da comercialização no Brasil, independentemente de o fabricante declarar "uso exclusivo de bem-estar"**. Além disso, a Pergunta 55 do Q&A da RDC 657/2022 indica enquadramento como SaMD quando dados vitais de wearables são apresentados para uso em decisão clínica/diagnóstica pelo médico. A Impulso+ anuncia ambos os parâmetros e os exibe no Painel Médico sem declarar registro na Anvisa (ausência de registro no portal oficial da Anvisa ainda `[NÃO VERIFICADO]`, pois o portal não foi consultado diretamente).
- **RISCO CRÍTICO 2 — ANATEL (Resolução 715/2019, alterada pela Res. 780/2025) (`RSK-012-02`) `[FATO]`:** Qualquer pulseira Bluetooth (transceptor de radiação restrita) comercializada no Brasil exige homologação prévia na Anatel via requerente brasileiro/OCD e exibição da identificação de homologação (art. 63). O site da Impulso+ não menciona homologação Anatel.
- **RISCO CLÍNICO — Pressão arterial "inferida" por PPG:** Fornecer medida não validada clinicamente dentro de um Painel Médico cria risco de decisão médica baseada em dado impreciso `[INFERÊNCIA]`.
- **Direito do consumidor (CDC):** Retenção integral da adesão de R$ 1.499 após 7 dias pode gerar contestações futuras em escala B2C caso haja falha de hardware ou insatisfação `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Integrações comerciais prontas no Brasil:** Parceria já ativa com RD Saúde (Droga Raia/Drogasil) e carteira inicial declarada de ~32–34 clínicas e clientes corporativos `[FATO]`.
- **Software de painel médico verticalizado em PT-BR** com fluxos D+1/D+30/D+90 e tradução de PDFs laboratoriais `[FATO]`.
- **Barreira baixa em hardware:** Por não revelar fabricante próprio e parecer utilizar hardware white-label, o hardware em si não constitui fosso tecnológico defensável `[INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que copiar `[REC-012-01]`
- **Painel Médico com fila priorizada por alertas + resumo do copiloto + tradução de PDF de exames + validação obrigatória do médico:** Desenho exato para o copiloto e futuro acompanhamento contínuo da RedePill `[FATO / INFERÊNCIA]`.
- **Blindagem jurídica na comunicação brasileira:** Revisão médica assinada com nome/CRM/data, seção de fontes, ressalva explícita de que a IA não diagnostica e citação/conformidade expressa com a **Res. CFM 2.454/2026** `[FATO]`.
- **Privacidade B2B agregada (grupos ≥10 vidas):** Modelo pronto para o futuro canal B2B2C da RedePill em redes de academias (Cellfit, Pratique) e empresas `[FATO / INFERÊNCIA]`.

### O que adaptar `[REC-012-02]`
- **Parceria com grandes redes de farmácia como benefício de desconto (modelo RD Saúde) em vez de rebate:** Resolve o dilema ético-jurídico do item 5 da seção 11 do briefing (`REU-001`), gerando valor tangível ao assinante sem a plataforma lucrar com a venda da receita médica (sujeito a validação jurídica) `[INFERÊNCIA]`.
- **Impulso+ Connect → Fase 2 da RedePill:** Integrar Apple Watch, Garmin, Samsung, Oura e Whoop antes de lançar qualquer hardware próprio `[FATO / INFERÊNCIA]`.
- **Gamificação por faixas:** Trocar faixas de jiu-jitsu por níveis aderentes ao público fitness/academia da RedePill `[INFERÊNCIA]`.

### O que evitar `[REC-012-03]`
- **Adesão de R$ 1.349–1.499 no B2C:** Inviável para o público popular da RedePill; diluir hardware no plano anual (Natural Cycles) ou desbloquear por marco (Noom) `[INFERÊNCIA]`.
- **Incluir SpO2 e "pressão arterial inferida" sem registro Anvisa:** Desligar ou ocultar essas métricas no wearable da Fase 3 para respeitar estritamente a NT 12/2024 da Anvisa e não poluir o painel médico com dado clinicamente inválido `[FATO / INFERÊNCIA]`.
- **Visual escuro/elitista e CTA fraco ("Ler o manifesto"):** Manter estética acessível/colorida e CTA direto de avaliação/elegibilidade `[INFERÊNCIA]`.
- **Testes internos minúsculos (n=5–8) usados como prova técnica e números de marketing sem auditoria (35%→90%)** `[FATO]`.

---

## 19. Aplicabilidade direta à RedePill

A Impulso+ é o **benchmark doméstico mais relevante e alerta competitivo direto** para a RedePill (`REU-001`), com complementaridade clara hoje e convergência provável amanhã:
- **Onde não colidem na V1:** A Impulso+ foca em *wellness* preventivo e clínicas terceiras (sem prescrever TRT, GLP-1, sono/ansiedade, sexual ou capilar) a um custo de ~R$ 3.047 no 1º ano; a RedePill nasce como telemedicina de **prescrição ativa por assinatura popular (R$ 90–150/mês)** `[FATO / INFERÊNCIA]`.
- **Onde colidirão nas Fases 2–3 e B2B:** No canal corporativo/academias e na camada de wearable + copiloto médico `[INFERÊNCIA]`.
- **Ação imediata para a V1/Fase 2:** Aproveitar imediatamente o desenho do **Painel Médico priorizado + tradução de PDF de exames + compliance explícito à Res. CFM 2.454/2026**, explorar **convênio de descontos em farmácias (sem rebate)** e consultar o CNPJ `63.666.995/0001-44` + confirmar com Renato se trata do app da Alliance `[INFERÊNCIA]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Sintética |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 5,00 | 1,250 | Concorrente/benchmark brasileiro mais próximo da visão completa da RedePill (wearable + IA + painel médico + farmácia + B2B). |
| Aplicabilidade à RedePill | 20% | 4,50 | 0,900 | Painel Médico D+1/D+30/D+90, tradução de PDFs, conformidade CFM 2.454/2026, privacidade B2B e benefício farmácia são altamente adaptáveis. |
| Aderência ao mercado brasileiro | 20% | 4,50 | 0,900 | Operação 100% desenhada para o Brasil (NR-1, LGPD, CFM 2.454, RD Saúde), limitada apenas pelo ticket de entrada alto e risco Anvisa. |
| Qualidade da proposta de valor | 15% | 3,50 | 0,525 | Forte para clínicas e B2B, mas frágil no B2C popular pelo desembolso de ~R$ 3.047 no 1º ano com hardware de origem desconhecida. |
| Força do modelo de negócio | 10% | 3,00 | 0,300 | Monetização diversificada e criativa no B2B, porém empresa muito recente, sem tração auditada e exposta a risco sanitário/Anatel. |
| Qualidade das evidências disponíveis | 10% | 2,00 | 0,200 | 100% oriunda do site oficial; sem fundadores, sem fabricante da Band, sem imprensa, sem Reclame Aqui e sem validação independente. |
| **TOTAL PONDERADO** | **100%** | — | **4,08 / 5,00** | *(Soma exata: 1,250 + 0,900 + 0,900 + 0,525 + 0,300 + 0,200 = 4,075 → 4,08)* |

- **Grau de Confiança da Ficha:** **Baixa** (todas as informações provêm exclusivamente das páginas oficiais da própria empresa; ausência total de fontes independentes, imprensa, Reclame Aqui, quadro societário verificado, fabricante da Band e métricas reais de usuários).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

### Mapa Epistêmico
- **FATOS confirmados (via site oficial em 28/11/2026):** Razão social/CNPJ (`63.666.995/0001-44`), preços B2C (R$ 1.499 / R$ 1.349 Pix + R$ 129/mês), preços B2B (R$ 599 ativação + R$ 139→R$ 59/mês, ≥30 vidas), Clínicas (≥10 Bands, D+1/D+30/D+90, citação Res. CFM 2.454/2026), specs da Band (sem tela, 7 dias, SpO2 e pressão inferida, sem ciclo menstrual), IA C.E.S.A.R., parceria Droga Raia/Drogasil, revisão médica CRM-SP 275054, teste interno de n=5–8 pessoas, ausência de menção a Anvisa/Anatel, regras da NT 12/2024 da Anvisa e Res. Anatel 715/2019.
- **DADOS AUTODECLARADOS SEM AUDITORIA:** Ganho de tempo clínico de 35%→90%, 38% de folha perdida por presenteísmo, logos de ~32–34 clínicas e empresas.
- **INFERÊNCIAS / HIPÓTESES:** Vínculo provável com "app do Fábio Gurgel / Alliance Jiu-Jitsu" (`HIP-012-01`); abertura da empresa em 2025/2026 pela numeração do CNPJ; uso de hardware white-label chinês.
- **NÃO VERIFICADOS:** Fundadores, investimento, número de usuários/receita, fabricante da Band, existência ou ausência de registro formal na consulta pública da Anvisa/Anatel, reclamações em Reclame Aqui/App Store.

### Fontes Rastreáveis
- `REU-001` — `C:\Projetos\RedePill\docs\briefing.md`.
- `EXT-04P` — `C:\Projetos\RedePill\docs\referencias\pesquisa\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 3, 6.2, 6.3, 7, 8 e 9; cita `impulsomais.app`, `loja.impulsomais.app`, `clinica.impulsomais.app`, `/band`, `/empresas`, `/termos`, NT 12/2024 Anvisa, Q&A RDC 657/2022, Res. Anatel 715/2019).
- `EXT-04A` — `C:\Projetos\RedePill\docs\referencias\analise\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 3 e 6; leitura de HTML/CSS de `impulsomais.app` e `clinica.impulsomais.app`).

---

## 22. Resumo Executivo da Ficha

A Impulso+ é o benchmark e potencial concorrente brasileiro mais próximo do ecossistema de Fase 3 da RedePill, já operando no Brasil com pulseira sem tela, IA (**C.E.S.A.R.**), **Painel Médico** priorizado (D+1/D+30/D+90, citando a Res. CFM 2.454/2026), B2B por faixas e benefício de descontos na **Droga Raia/Drogasil** (modelo ético sem rebate). Contudo, sua operação apresenta confiança evidencial baixa (100% autodeclarada, sem fundadores ou fabricante públicos), barreira de preço alta no B2C (~R$ 3.047 no 1º ano) e **exposição regulatória severa** ao anunciar SpO2 e pressão arterial inferida sem menção a Anvisa (NT 12/2024) ou Anatel (Res. 715/2019). A RedePill deve copiar o Painel Médico, a tradução de exames e o benefício de farmácia sem rebate, evitando o ticket de entrada elitista e qualquer biomarcador que dispare exigência sanitária sem registro.
