# REF-019 — Eles & Elas (com Proself)

> **Data da ficha:** 05/12/2026 | **Lote:** Batch 3 — Ecossistema Brasil & Regulação  
> **Origem na Missão:** Mapeamento competitivo Brasil (`docs2.0/pesquisa/03_CATALOGO_REFERENCIAS.md`, `REF-019`)  
> **Fontes-base lidas:** `docs/referencias/pesquisa/05-brasil-mercado-regulacao.md`, `docs/referencias/pesquisa/01-hims-hers-joi-blokes.md`, `docs/referencias/layouts/eles/_indice.md`

---

## 1. Identificação e classificação

- **Código de rastreabilidade:** `REF-019`
- **Nome oficial:** **eles.** (`https://eles.com.br`) e vertical feminina **Elas** (`https://elas.com.br`), originada da fundação no fim de 2024 pelo médico **Felipe Ribeiro** e posterior fusão com a **Proself** **[FATO]**.
- **Categoria:** Concorrente direto brasileiro — clone local mais fiel à arquitetura D2C multipilar por assinatura da Hims & Hers (Ele/Ela).
- **País / Mercado:** Brasil (operação 100% nacional) **[FATO]**.
- **Prioridade estratégica na RedePill:** **Alta** (modelo de assinatura multipilar Ele/Ela diretamente sobreposto aos pilares da RedePill: cabelo, emagrecimento, saúde mental e planos para menopausa).

---

## 2. O que é

A **Eles / Elas** é uma healthtech brasileira de telemedicina D2C por assinatura inspirada explicitamente no modelo norte-americano **Hims & Hers**, mas declarando buscar *"mais profundidade clínica"* **[FATO — Exame]**. Sua oferta empacota **triagem online, avaliação médica, prescrição e entrega discreta do medicamento em casa** dentro de uma mensalidade única nas verticais de **queda de cabelo, saúde mental e emagrecimento** (e, na marca feminina **Elas**, emagrecimento ativo e planejamento para menopausa e anticoncepção) **[FATO]**.

---

## 3. Qual problema resolve

Busca eliminar a fragmentação e a fricção de acesso para tratamentos contínuos sensíveis ou recorrentes (calvície, sobrepeso/obesidade, ansiedade/saúde mental e, na Elas, saúde feminina), oferecendo em um único fluxo digital a avaliação médica e a entrega regular da formulação em casa — posicionando-se explicitamente contra a jornada *"Por conta própria"* (tabela comparativa na página de emagrecimento) **[FATO]**.

---

## 4. Como funciona (operação e jornada do usuário)

Fluxo comprovado nas capturas de `eles.com.br` (`28/11/2026`) **[FATO]**:
1. **Escolha do tratamento na home ou `/produtos/`:** O usuário seleciona entre **Queda de cabelo**, **Emagrecimento** ou **Saúde mental**, visualizando opções de ativos/fórmulas, preços e descontos (ex.: Black Friday "até 64% OFF").
2. **Triagem online (`app.eles.com.br`):** Clicar em *"Começar triagem"* ou *"Faça a triagem online"* redireciona para o aplicativo/subdomínio de questionário (`app.eles.com.br` — questionário interno não aberto por restrição de domínio na captura) **[FATO]**.
3. **Análise médica especializada:** Um médico credenciado revisa a triagem e avalia elegibilidade clínica **[FATO]**.
4. **Dispensação e entrega discreta:** Se prescrito, farmácias de manipulação credenciadas (listadas com CNPJ e contato no rodapé do site) produzem e enviam o medicamento diretamente ao paciente **[FATO]**.
5. **Acompanhamento contínuo em assinatura:** Cobrança mensal recorrente com suporte contínuo e renovação do tratamento **[FATO]**.

---

## 5. Público atendido

- **Eles (`eles.com.br`):** Homens brasileiros adultos (classe média / B–C+) interessados em conveniência, discrição e acompanhamento para queda de cabelo, emagrecimento e saúde mental **[FATO + INFERÊNCIA]**.
- **Elas (`elas.com.br`):** Mulheres brasileiras buscando emagrecimento (com oferta publicada de bupropiona + naltrexona, tirzepatida e Mounjaro em nov/2026) e, no roadmap reportado, menopausa e anticoncepção **[FATO]**.
- **Base de clientes (autodeclarada):** Reportagem da *Exame* informa **mais de 1.000 pacientes recorrentes** (sem auditoria independente) **[FATO — AUTODECLARADO]**.

---

## 6. Funcionalidades (separando comprovadas vs. comunicadas/inferidas)

| Categoria | Funcionalidade | Status Epistêmico | Evidência / Observação |
|---|---|---|---|
| **Vitrine Web** | Home multipilar com 3 verticais (Cabelo, Emagrecimento, Saúde Mental), página `/produtos/` e landings específicas | **COMPROVADA** | Verificada em `eles.com.br` e capturas `docs/referencias/layouts/eles/` (`28/11/2026`) |
| **Transparência Sanitária** | Bloco permanente no rodapé listando **farmácias de manipulação credenciadas com CNPJ e contato** | **COMPROVADA** | Verificado em `03-produtos-desktop.png` e rodapé de todas as páginas |
| **Conversão Web** | Tabela comparativa *"Por conta própria × Com a eles"*, âncora diária (*"menos de R$ 9 por dia"*), antes/depois (6 meses) e FAQ em acordeão | **COMPROVADA** | Verificados em `04-tratamento-cabelos-desktop.png`, `05-tratamento-emagrecimento-desktop.png` e `06-como-funciona-faq-desktop.jpg` |
| **Vertical Feminina** | Site `elas.com.br` ativo com oferta pública de emagrecimento (bupropiona+naltrexona, tirzepatida, Mounjaro) | **COMPROVADA** | Verificado em `28/11/2026` (Black Friday 2026) |
| **Triagem / App** | Fluxo de triagem em `app.eles.com.br` e acompanhamento contínuo | **COMUNICADA** | Subdomínio não aberto na captura; detalhes de síncrono vs. assíncrono não verificados na tela |
| **Saúde Hormonal / TRT** | Reposição hormonal masculina (TRT) ou menopausa/anticoncepção | **NÃO VERIFICADA / EM PLANEJAMENTO** | Sem preço público para hormonal; menopausa e anticoncepção citadas como planos na matéria da Exame |
| **IA Clínica** | Copiloto de IA ou chat de IA | **NÃO OBSERVADA** | Sem menção pública a IA nas páginas capturadas |

---

## 7. Modelo operacional

- **Estrutura de divisão de receita (split):** Segundo a matéria da *Exame*, a empresa **nega ser um marketplace**; na assinatura, **uma parte da mensalidade vai para o médico e outra parte vai para a farmácia parceira** responsável pela manipulação e entrega **[FATO]**.
- **Foco declarado em profundidade clínica:** Fundada por um médico (Felipe Ribeiro, aos 25 anos segundo a Exame), busca diferenciar-se de modelos puramente transacionais enfatizando acompanhamento médico contínuo **[FATO]**.
- **Cadeia de suprimentos:** Baseada em farmácias de manipulação credenciadas autorizadas pela Anvisa, expostas publicamente com CNPJ no rodapé — prática superior em transparência à de concorrentes que omitem quem manipula os fármacos **[FATO + INFERÊNCIA]**.

---

## 8. Modelo de receita e preços públicos

Diferentemente da RedePill (que discute mensalidade de R$ 90–150 **sem** medicamento), a assinatura da Eles/Elas **embute avaliação médica, receita e entrega do medicamento** **[FATO]**:

| Vertical / Produto | Preço Público Observado | Fonte e Data |
|---|---|---|
| **Queda de cabelo (Eles)** | A partir de **~R$ 80/mês** | *Exame* (anterior a mar/2026 — data exata não capturada) **[FATO]** |
| **Saúde mental (Eles)** | A partir de **R$ 180/mês** | *Exame* **[FATO]** |
| **Emagrecimento (Eles)** | A partir de **R$ 295/mês** (*Exame*); **R$ 249,83/mês** em oferta Black Friday (*"menos de R$ 9/dia"*, `eles.com.br`, `28/11/2026`) | *Exame* + site oficial `28/11/2026` **[FATO]** |
| **Emagrecimento (Elas — Black Friday 2026)** | Bupropiona + naltrexona: **R$ 395**; Tirzepatida: desde **R$ 416,50**; Mounjaro: desde **R$ 1.755** | `elas.com.br` (`28/11/2026`) **[FATO]** |
| **Hormonal / TRT** | **Sem preço público** | Não localizado **[NÃO VERIFICADO]** |

- **Métricas financeiras (ESTRITAMENTE AUTODECLARADAS, sem auditoria):** Receita anual reportada de **~R$ 1,5 milhão** com mais de 1.000 pacientes recorrentes, e **projeção da própria empresa** de alcançar **R$ 10 a 12 milhões** de receita recorrente até o fim de 2026 (*Exame*) **[FATO — AUTODECLARADO / PROJEÇÃO, NÃO VERIFICADO]**.
- **Investimento captado, CAC, LTV e churn:** **Não verificados nas fontes disponíveis** **[NÃO VERIFICADO]**.

---

## 9. Posicionamento de mercado e proposta de valor

- **Headlines observadas (`eles.com.br`):** *"Sua saúde merece cuidado agora, não depois."*, *"Emagrecer começa com uma equipe ao seu lado"*, *"Tudo isso por menos de R$ 9 por dia"* **[FATO]**.
- **Identidade visual observada (`eles/_indice.md`):** Estética limpa, editorial-moderna e discreta — fundo cinza-gelo (`#F3F4F4`), superfícies `#EAEAEC`, azul-claro (`#9AB5CA`) para emagrecimento, bege/dourado para cabelo, preto (`#0B0C0D`) no rodapé, tipografia **Saans** **[FATO]**.
- **Proposta de valor:** Conveniência "tudo incluso" (triagem + médico + manipulado entregue em casa com sigilo), traduzindo o preço mensal para micro-âncora diária ("menos de R$ 9/dia").

---

## 10. Estratégia de aquisição observável

- **Campanhas promocionais agressivas de fundo de funil:** Landings sazonais dedicadas (ex.: `/black-friday/cabelo/` com 20% OFF e faixa *"até 64% OFF"* na home) **[FATO]**.
- **PR de fundador (storytelling de mídia):** Matéria de perfil na *Exame* (*"Aos 25 anos, médico criou uma startup para saúde masculina que vai do tratamento capilar a Ozempic"*) posicionando o fundador médico como fonte de autoridade e atraindo visibilidade orgânica **[FATO]**.
- **Arquitetura de confiança imediata:** Barra logo abaixo dos cards: *"Médicos credenciados · Farmácias autorizadas pela Anvisa · Sigilo médico · Entrega discreta"* **[FATO]**.
- **Canais pagos / influenciadores / indicação:** Não detalhados nas fontes disponíveis **[NÃO VERIFICADO]**.

---

## 11. Diferenciais

1. **Pacote all-in-one em múltiplos pilares no Brasil:** Único concorrente brasileiro mapeado que já combina **cabelo + emagrecimento + saúde mental** sob assinatura única com medicamento incluído **[FATO]**.
2. **Transparência exemplar de farmácias credenciadas:** Exposição direta de CNPJ e contato das farmácias parceiras no rodapé de todas as páginas **[FATO]**.
3. **Estratégia dupla Ele/Ela já em execução:** Domínios espelhados `eles.com.br` e `elas.com.br` capturando ambos os gêneros com posicionamento limpo **[FATO]**.
4. **Posicionamento antecipado para o pós-patente de GLP-1:** A matéria da Exame destaca que a empresa se estruturou visando a queda da patente da semaglutida no Brasil (`20/03/2026`) **[FATO]**.

---

## 12. Pontos fortes

- **Forte aderência ao modelo de assinatura recorrente:** Ao contrário de Omens/Medleve (avulsas), captura recorrência mensal nativa em todas as verticais **[FATO]**.
- **Excelente tradução comercial de valor:** Quebrar R$ 249,83/mês em *"menos de R$ 9 por dia"* e contrastar *"Por conta própria × Com a eles"* reduz objeção de preço **[FATO + INFERÊNCIA]**.
- **Liderança médica fundadora:** Ter um médico como fundador facilita diálogo com o corpo clínico e narrativa de credibilidade técnica **[INFERÊNCIA]**.

---

## 13. Fragilidades e limitações

- **Zona cinzenta ética no split da mensalidade com farmácias:** O modelo em que *"parte da mensalidade vai para o médico e parte para a farmácia parceira"* — mesmo negando ser marketplace — toca diretamente os **arts. 58, 68 e 69 do Código de Ética Médica** (vedação de interação/dependência de farmácia ou vantagem vinculada à prescrição) e o espírito do **Parecer CRM-PA 07/2026** (`REF-020`) **[FATO + INFERÊNCIA]**.
- **Exposição regulatória em tirzepatida manipulada (`elas.com.br` a R$ 416,50):** Em 2025–2026, a Anvisa endureceu severamente a fiscalização sobre manipulação de GLP-1 (`NT 200/2025`, fiscalização reforçada abr/2026 e pauta de nov/2026 proibindo produção antecipada de tirzepatida — resultado final ainda não verificado) **[FATO + INFERÊNCIA]**.
- **Escala ainda inicial e projeção agressiva:** Partir de ~R$ 1,5M/ano e ~1.000 pacientes (autodeclarados) para R$ 10–12M em menos de um ano exige salto de ~7–8x com alto risco de pressão de CAC e qualidade clínica **[INFERÊNCIA]**.
- **Ausência de TRT/hormonal masculino e de IA/wearables:** Não há oferta pública de TRT masculina nem diferenciação tecnológica por IA ou monitoramento biométrico **[FATO]**.
- **Risco em publicidade médica:** Exibir preços com descontos de *"até 64% OFF"* sobre tratamentos médicos + fotos de "Antes e Em 6 meses" na vitrine exige cuidado estrito perante a `Res. CFM 2.336/2023` (que proíbe vendas casadas e regula severamente antes/depois) **[FATO + INFERÊNCIA]**.

---

## 14. Reclamações recorrentes verificáveis

- **Nenhuma reclamação ou índice de Reclame Aqui verificado** nas fontes disponíveis devido ao bloqueio técnico (`BLK-003`) e ao porte ainda jovem da operação (fundada no fim de 2024) **[NÃO VERIFICADO]**.
- **Ressalva metodológica:** Todos os números de tração (>1.000 pacientes, R$ 1,5M de receita anual e projeção de R$ 10–12M) são **autodeclarados pela empresa** na imprensa (*Exame*) e **não possuem auditoria independente**.

---

## 15. Tecnologias publicamente identificáveis

- **CMS / Mídia Web:** **Prismic** (identificado via CDN `images.prismic.io/eles/...` nas imagens oficiais), formatos modernos AVIF e tipografia proprietária servida em `woff2` (`Saans`) **[FATO]**.
- **Aplicação de triagem:** Subdomínio separado `app.eles.com.br` (não inspecionado internamente) **[FATO]**.
- **Inteligência Artificial:** Não identificada nas fontes públicas **[FATO]**.

---

## 16. Dependências críticas e riscos regulatórios

- **Código de Ética Médica (`Res. CFM 2.217/2018`, Arts. 58, 59, 68 e 69):** O split financeiro direto da mensalidade entre médico e farmácia de manipulação é um risco regulatório de primeira ordem a ser evitado sem blindagem jurídica formal (`REF-020`) **[INFERÊNCIA fundamentada em fonte primária]**.
- **Anvisa GLP-1 (`RDC 973/2025`, `IN 360/2025`, `NT 200/2025`, pauta nov/2026) e SaMD (`RDC 657/2022`):** Oferta de tirzepatida a R$ 416,50 na Elas e triagem digital de emagrecimento operam exatamente no foco de fiscalização prioritária da Anvisa em 2026 **[FATO + INFERÊNCIA]**.
- **CFM nº 2.314/2022 e Anvisa `RDC 1.000/2025` (SNCR):** A vertical de **saúde mental** envolve medicamentos de controle especial (listas C1/B1), exigindo prescrição digital com certificado ICP-Brasil, integração ao SNCR e atenção à regra de consulta presencial a cada 180 dias para quadros crônicos **[INFERÊNCIA fundamentada em fonte primária]**.
- **Publicidade Médica (`CFM 2.336/2023`):** Descontos promocionais agressivos ("64% OFF") combinados com venda de medicamentos/tratamentos correm risco de interpretação como mercantilismo ou venda casada **[INFERÊNCIA]**.

---

## 17. Barreiras de entrada

- **Baixas em tecnologia e capital (early-stage):** Com ~1.000 pacientes autodeclarados e sem rodada de VC de grande porte divulgada, ainda não construiu fosso defensivo de escala nem de marca nacional **[INFERÊNCIA]**.
- **Moderadas em rede clínica/magistral:** Integração operacional já em funcionamento com múltiplas farmácias de manipulação credenciadas e médicos prescritores em 3 verticais **[FATO + INFERÊNCIA]**.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

| Diretriz | Elemento da Eles & Elas | Racional Estratégico |
|---|---|---|
| **COPIAR** | **Bloco de transparência de parceiros (CNPJ e contato) + barra de 4 selos de confiança** | Aumenta drasticamente a credibilidade sanitária quando a RedePill ativar farmácias parceiras na Fase 2 |
| **COPIAR** | **Âncora de preço diário (*"menos de R$ X por dia"*) + tabela *"Por conta própria × Com a plataforma"*** | Traduz R$ 120–150/mês em R$ 4–5/dia — muito mais palatável para o público popular/classe C (`REU-014`) |
| **COPIAR** | **Separação visual/temática por cor entre verticais** (ex.: azul para peso, bege para cabelo) | Organiza uma plataforma multipilar sem confundir o usuário (corrigindo a confusão da Hims criticada por Hélio em `WPP-002`) |
| **ADAPTAR** | **Arquitetura Ele/Ela (`eles.com.br` / `elas.com.br`)** | Validar se na V1 vale lançar duas rotas/submarcas sob um domínio principal (modelo Voy Men/Women) antes de duplicar custo de SEO/mídia em dois domínios separados |
| **EVITAR** | **Divisão (split) direta da mensalidade entre médico e farmácia parceira na V1** | Alto risco ético perante CEM Arts. 68–69 e CRM; separar 100% a receita de assinatura médica da dispensação farmacêutica |
| **EVITAR** | **Apostas agressivas em tirzepatida manipulada barata e "64% OFF" em vitrine médica** | Exposição frontal à fiscalização da Anvisa (NT 200/2025 / nov/2026) e às vedações de publicidade médica da Res. CFM 2.336/2023 |

---

## 19. Aplicabilidade direta à RedePill

A Eles & Elas é o **alerta competitivo mais direto** de que a tese *"Hims & Hers do Brasil"* já está em execução por fundadores locais — e evidencia exatamente **onde a RedePill precisa se diferenciar para vencer**:
1. **Armadilha da comparação de preço (`REU-018`):** A Eles oferece cabelo a partir de **R$ 80/mês** e saúde mental a partir de **R$ 180/mês** **já incluindo o medicamento**. Portanto, se a RedePill cobrar R$ 90–150/mês *apenas pela assinatura médica*, precisa comunicar de forma cristalina que o valor cobre **múltiplos pilares integrados (incluindo saúde hormonal/TRT e perimenopausa, que a Eles ainda não publicou), copiloto/acompanhamento contínuo e liberdade de comprar o medicamento onde for mais barato** (inclusive genéricos de farmácia popular/convencional, em vez de ficar preso à margem do manipulado).
2. **Diferenciação pela segurança jurídica:** Ao evitar o split médico-farmácia e a vitrine de tirzepatida manipulada na V1, a RedePill reduz o risco de sofrer paralisação súbita pela Anvisa ou processo ético no CRM.
3. **Vantagem de distribuição (`DEC-002`):** Como a Eles ainda é pequena (~1.000 pacientes autodeclarados), o canal orgânico Founder-Led Growth do Renato + parcerias com academias pode gerar tração inicial mais rápida com CAC significativamente menor.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Subtotal Ponderado | Justificativa Objetiva |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 4,6 | 1,15 | Concorrente direto brasileiro mais fiel ao modelo Hims/Hers (assinatura multipilar Ele/Ela) |
| Aplicabilidade à RedePill | 20% | 4,2 | 0,84 | Referência direta de empacotamento por pilar, âncora diária ("menos de R$ X/dia") e transparência de CNPJ; alerta no split com farmácia |
| Aderência ao mercado brasileiro | 20% | 4,8 | 0,96 | 100% brasileira, precificada em reais e posicionada para a realidade local (incluindo pós-patente de GLP-1) |
| Qualidade da proposta de valor | 15% | 4,0 | 0,60 | Assinatura conveniente all-in-one com boa clareza visual; ainda sem TRT publicada e em estágio inicial |
| Força do modelo de negócio | 10% | 3,4 | 0,34 | Estágio early-stage (~1.000 pacientes autodeclarados) com exposição regulatória em split farmacêutico e tirzepatida |
| Qualidade das evidências disponíveis | 10% | 3,2 | 0,32 | Sites `eles.com.br` e `elas.com.br` + layouts verificados; métricas financeiras autodeclaradas na Exame, sem Reclame Aqui nem acesso ao app |
| **NOTA FINAL PONDERADA** | **100%** | — | **4,21 / 5,00** | — |

- **Grau de Confiança:** **Média** *(alta confiança nos sites públicos, preços atuais e proposta de valor visível; confiança moderada/baixa nos números de tração — autodeclarados na imprensa — e ausência de acesso ao fluxo interno `app.eles.com.br` e ao Reclame Aqui).*

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

- **Fatos confirmados:** Fundador Felipe Ribeiro (fim de 2024) + fusão com Proself; verticais ativas em `eles.com.br` (cabelo, emagrecimento, saúde mental) e `elas.com.br` (emagrecimento); preços públicos (cabelo ~R$ 80, saúde mental R$ 180, emagrecimento R$ 295 / R$ 249,83 Black Friday; na Elas: bupropiona+naltrexona R$ 395, tirzepatida R$ 416,50, Mounjaro R$ 1.755); split de mensalidade entre médico e farmácia parceira; farmácias credenciadas com CNPJ no rodapé; uso de Prismic/AVIF.
- **Dados estritamente autodeclarados (não auditados):** ">1.000 pacientes recorrentes", "~R$ 1,5 mi de receita anual", projeção de "R$ 10–12 mi até o fim de 2026".
- **Não verificados:** Data exata da matéria da Exame (inferida como anterior a mar/2026 por tratar expiração da patente da semaglutida no futuro), formato exato da consulta em `app.eles.com.br`, preços de hormonal/menopausa, investimento captado e Reclame Aqui (`BLK-003`).
- **Fontes rastreáveis:**
  - `docs/referencias/pesquisa/05-brasil-mercado-regulacao.md` (Seção 5)
  - `docs/referencias/pesquisa/01-hims-hers-joi-blokes.md` (Seção 3)
  - `docs/referencias/layouts/eles/_indice.md`
  - URLs originais citadas: `https://eles.com.br`, `https://elas.com.br`, `Exame` (acesso `28/11/2026`).

---

## 22. Resumo Executivo da Ficha

A **Eles & Elas (`4,21/5,00`, confiança média)** é o clone brasileiro mais próximo da tese multipilar Hims & Hers, operando em assinatura all-in-one (médico + medicamento) de **R$ 80 a R$ 295+/mês** em cabelo, saúde mental e emagrecimento, com ~1.000 pacientes autodeclarados. Sua existência prova que a RedePill **não pode** competir apenas com preço baixo isolado em cabelo ou peso — precisa destacar **acompanhamento hormonal/multipilar unificado, liberdade de farmácia e compliance rigoroso**, copiando a transparência de CNPJs e a âncora diária (*"menos de R$ X/dia"*), mas **evitando** o split direto com farmácias (risco CEM Arts. 68–69) e a oferta agressiva de tirzepatida manipulada na V1.
