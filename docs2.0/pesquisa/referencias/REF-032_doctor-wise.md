# Ficha de Referência `REF-032` — Doctor Wise

> **Código de Rastreabilidade:** `REF-032` | **Origens Internas:** `docs2.0/whatsup/extraido/chat.md` (`L421–427`, envio e comentários de Renato Curia em 01/12/2026) | **Fonte Externa:** `EXT-012` (`doctorwise.com.br`, App Store e Google Play verificados em 05/12/2026) | **Data de Consolidação:** 05/12/2026

---

## 1. Identificação e classificação

- **Nome oficial / Marca:** Doctor Wise (`doctorwise.com.br/pt`) `[FATO]`. Razão social exata e CNPJ: `[NÃO VERIFICADO]`.
- **Domínio principal:** `https://www.doctorwise.com.br/pt` `[FATO]`.
- **Sede e geografia de operação:** Brasil (plataforma em português brasileiro integrada à base regulatória da Anvisa) `[FATO]`.
- **Fundação e fundadores:** `[NÃO VERIFICADO]` nas fontes públicas consultadas.
- **Classificação no ecossistema RedePill:** **Ferramenta SaaS de Apoio à Decisão Clínica (CDSS / Copiloto Médico — Decisão "Buy vs. Build")** — Prioridade **Alta** `[FATO / INFERÊNCIA]`.
- **Contexto interno de entrada:** Enviada por Renato em 01/12/2026 (`L421–427`): *"Isso pode funcionar como ferramenta de apoio à tomada de decisão do nosso médico. Assinatura barata"* `[FATO]`.

---

## 2. O que é

A **Doctor Wise** é uma plataforma brasileira de inteligência artificial generativa desenvolvida exclusivamente para **médicos, estudantes de medicina e profissionais de saúde** `[FATO]`. Funciona como um copiloto clínico baseado em evidências científicas que responde dúvidas técnicas rápidas, apoia formulação de hipóteses diagnósticas e condutas terapêuticas com **referências bibliográficas indexadas (links diretos para o PubMed)**, acesso integrado às **bulas profissionais registradas na Anvisa** e geração de mapas mentais/fluxogramas clínicos `[FATO]`.

---

## 3. Qual problema resolve

- **Risco de alucinação de IAs generalistas na prática clínica:** ferramentas genéricas (como ChatGPT padrão) frequentemente inventam referências ou ignoram apresentações e bulas válidas no Brasil; a Doctor Wise ancora respostas em literatura revisada por pares (PubMed) e bulas da Anvisa `[FATO]`.
- **Sobrecarga cognitiva e tempo limitado na teleconsulta:** reduz o tempo que o médico gasta consultando posologias, interações medicamentosas, diretrizes recentes e protocolos durante ou entre atendimentos `[FATO / INFERÊNCIA]`.
- **Custo e risco de construir um LLM clínico proprietário do zero:** oferece a clínicas e plataformas de telessaúde (como a RedePill na V1) uma solução pronta, de baixíssimo custo, para elevar a consistência e velocidade dos médicos sem investir em engenharia de IA clínica própria `[INFERÊNCIA]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Cadastro e escolha do plano:** o médico ou profissional de saúde cria conta via web ou aplicativo mobile (iOS/Android), iniciando no plano gratuito limitado ou contratando assinatura PLUS/PRO `[FATO]`.
2. **Consulta em linguagem natural (chat clínico):** o profissional digita uma dúvida clínica, cenário de caso, posologia ou hipótese diagnóstica em português `[FATO]`.
3. **Resposta fundamentada com rastreabilidade:** a IA retorna a síntese técnica acompanhada de referências científicas com **links clicáveis para o PubMed** e/ou dados extraídos diretamente de **bulas profissionais da Anvisa** `[FATO]`.
4. **Visualização estruturada:** permite organizar raciocínio e condutas por meio de **mapas mentais e fluxogramas clínicos** `[FATO — EXT-012]`.
5. **Auditoria e decisão humana:** o médico valida as fontes originais e mantém 100% da autonomia e responsabilidade pela prescrição final `[FATO / INFERÊNCIA]`.

---

## 5. Público atendido

- **Público primário:** médicos atuantes (clínicos gerais, especialistas, médicos de telemedicina e plantonistas) no Brasil `[FATO]`.
- **Público secundário:** estudantes de medicina, residentes e outros profissionais da área da saúde (nutricionistas, farmacêuticos, enfermeiros) que precisam de consulta rápida baseada em evidências e bulário Anvisa `[FATO]`.

---

## 6. Funcionalidades (separando comprovadas vs. comunicadas/inferidas)

### Funcionalidades Comprovadas `[FATO]`
- Chat de IA clínica em português voltado a dúvidas de conduta, hipóteses diagnósticas e estudos.
- Citação de referências bibliográficas com links diretos para o **PubMed** e grandes bases científicas.
- Consulta integrada às **bulas profissionais registradas na Anvisa** (posologia, apresentações comerciais no Brasil, segurança de fármacos) dentro do próprio ambiente de chat.
- Mapas mentais e fluxogramas clínicos de apoio ao raciocínio (`EXT-012`).
- Disponibilidade multiplataforma: Web (`doctorwise.com.br`), aplicativo iOS (App Store) e aplicativo Android (Google Play).
- Modelo *freemium* com planos escalonados (Free, PLUS e PRO) controlando volume de perguntas, histórico e tamanho de contexto.

### Funcionalidades Comunicadas / Inferidas `[COMUNICADA / INFERÊNCIA]`
- **Integração nativa (API/plugin) com prontuários eletrônicos (PEP) ou plataformas de telemedicina:** não há evidência pública de API B2B para embutir o Doctor Wise diretamente dentro do PEP da RedePill `[NÃO VERIFICADO]`.
- **Taxa real de precisão clínica / benchmark contra OpenEvidence ou UpToDate:** ausência de estudo independente revisado por pares publicado sobre acurácia ou taxa de alucinação `[NÃO VERIFICADO]`.
- **Cobertura de protocolos manipulados / medicina integrativa avançada:** foco comprovado está em PubMed + bulas registradas na Anvisa; fórmulas magistrais/manipuladas fora de bula padrão tendem a ter cobertura parcial `[INFERÊNCIA]`.

---

## 7. Modelo operacional

- **SaaS B2C/Prosumer de autoatendimento (Product-Led Growth):** aquisição direta de médicos e estudantes via web e lojas de aplicativos, com baixa necessidade de força comercial e alto índice de margem bruta típica de wrappers/aplicações RAG (*Retrieval-Augmented Generation*) sobre literatura médica e base Anvisa `[FATO / INFERÊNCIA]`.

---

## 8. Modelo de receita e preços públicos

Estrutura pública verificada em `doctorwise.com.br` (`EXT-012`, sujeita a variações promocionais sazonais) `[FATO]`:

| Plano | Preço Público Verificado | Escopo Principal |
|---|---|---|
| **Gratuito (Free)** | **R$ 0** | Limite reduzido (~20 perguntas/semana), histórico de curto prazo e limite menor de caracteres por mensagem. |
| **PLUS (Anual)** | **~R$ 229,90/ano** (~**R$ 19,16/mês** equivalentes) | Conversas ilimitadas, histórico estendido e maior capacidade de consulta. |
| **PRO (Anual)** | **~R$ 419,90/ano** (~**R$ 34,99/mês** equivalentes) | Limites estendidos de caracteres, histórico amplo e recursos avançados de análise acadêmica/regulatória. |

- **Licenciamento corporativo (B2B para clínicas/equipes) e valores de assinatura puramente mensal (sem desconto anual):** `[NÃO VERIFICADO]`.

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** copiloto brasileiro de IA médica confiável, rápido e acessível — funcionando como uma alternativa local, em português e de baixo custo frente a ferramentas internacionais caras (como *UpToDate*) ou restritas aos EUA (como *OpenEvidence*) `[FATO / INFERÊNCIA]`.
- **Proposta de valor:** entregar precisão científica rastreável (PubMed) combinada à realidade prática do consultório brasileiro (bulas Anvisa) por menos de R$ 35/mês `[FATO]`.

---

## 10. Estratégia de aquisição observável

- **Freemium de conversão rápida:** 20 perguntas semanais gratuitas permitem que o médico teste a ferramenta durante plantões ou teleconsultas antes de assinar `[FATO]`.
- **Distribuição via App Store / Google Play e busca orgânica (SEO)** para termos de IA médica no Brasil `[FATO]`.
- **Boca a boca em faculdades de medicina, residências e grupos médicos de WhatsApp** `[INFERÊNCIA]`.

---

## 11. Diferenciais

1. **Integração nativa com bulas da Anvisa:** diferencial crítico no Brasil frente a IAs internacionais (como OpenEvidence), que operam com base FDA e nomes comerciais americanos `[FATO]`.
2. **Preço extremamente acessível (~R$ 19 a R$ 35/mês no plano anual):** viabiliza adoção imediata por qualquer médico ou clínica sem impacto relevante no orçamento `[FATO]`.
3. **Rastreabilidade explícita (links diretos ao PubMed):** permite ao médico conferir a fonte em segundos antes de adotar uma conduta `[FATO]`.
4. **Recursos visuais (mapas mentais e fluxogramas clínicos):** aceleram a revisão de condutas em tela `[FATO]`.

---

## 12. Pontos fortes

- **Excelente relação custo-benefício ("buy vs. build")** para clínicas digitais em estágio inicial `[FATO / INFERÊNCIA]`.
- **Localização completa para a prática médica brasileira** (PT-BR + bulário Anvisa) `[FATO]`.
- **Fricção zero de implantação:** basta assinar licenças individuais para os médicos parceiros da RedePill `[INFERÊNCIA]`.

---

## 13. Fragilidades e limitações

- **Não substitui protocolos proprietários da clínica nem se integra (por enquanto) ao prontuário da RedePill:** opera como uma aba/app externo de consulta, exigindo disciplina operacional do médico `[INFERÊNCIA]`.
- **Ausência de evidência pública sobre certificações de segurança/LGPD para inserção de dados identificáveis de pacientes:** os médicos **nunca** devem colar nome, CPF ou prontuário identificável do paciente no chat de uma IA de terceiros sem DPA/anonimização `[INFERÊNCIA]`.
- **Vulnerabilidade competitiva de médio prazo:** entrada localizada de gigantes globais (ex.: *OpenEvidence*, *Google MedGemma*, *UpToDate AI*) pode pressionar players locais de IA clínica `[INFERÊNCIA]`.

---

## 14. Reclamações recorrentes verificáveis

| Canal | Situação Verificada (05/12/2026) | Análise |
|---|---|---|
| **Reclame Aqui** | Sem volume expressivo de reclamações públicas identificadas nas buscas `[NÃO VERIFICADO]` | Base nichada de médicos/estudantes e ticket anual baixo reduzem litígios de consumo em massa `[INFERÊNCIA]`. |
| **App Store / Google Play** | Aplicativos publicados e ativos; métricas detalhadas de reclamações por versão não auditadas `[NÃO VERIFICADO]` | Recomenda-se teste prático direto por 1 médico da RedePill (via plano Free) antes de contratar licenças PRO `[REC-036]`. |

---

## 15. Tecnologias publicamente identificáveis

- **Arquitetura provável de RAG (*Retrieval-Augmented Generation*)** conectando LLMs a bases indexadas do **PubMed** e repositório estruturado de **bulas da Anvisa** `[INFERÊNCIA baseada em FATO]`. *(Fornecedor do modelo fundacional e infraestrutura cloud: `[NÃO VERIFICADO]`.)*
- **Front-end multiplataforma:** aplicação web responsiva + aplicativos móveis para iOS e Android `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Privacidade e LGPD (Art. 11 — Dados Sensíveis de Saúde — `RSK-012`):** utilizar uma ferramenta externa de IA durante teleconsultas cria risco jurídico grave se o médico inserir dados que identifiquem o paciente (nome, CPF, data de nascimento, exames com cabeçalho). A regra operacional obrigatória é uso **100% anonimizado** (apenas parâmetros clínicos e dúvidas técnicas) `[INFERÊNCIA]`.
- **Responsabilidade civil e ética médica (CFM):** nenhuma IA de suporte substitui o julgamento clínico; o médico permanece integralmente responsável pela prescrição e eventuais erros de conduta decorrentes de alucinação ou leitura incompleta de bula `[FATO / INFERÊNCIA]`.
- **Classificação SaMD (Software como Dispositivo Médico — Anvisa RDC 657/2022):** ferramentas posicionadas como consulta bibliográfica e apoio informacional educacional/referencial evitam o enquadramento regulatório pesado de SaMD diagnóstico — motivo adicional para a RedePill **comprar** esse apoio externo na V1 em vez de desenvolver um "motor de diagnóstico por IA" próprio sujeito à Anvisa `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Moderadas a baixas no curto prazo:** indexar PubMed e bulas públicas da Anvisa com RAG é tecnicamente replicável; a defensabilidade depende de curadoria contínua, UX médica rápida, base fiel de médicos pagantes e eventual integração com prontuários eletrônicos brasileiros `[INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que COPIAR / ADOTAR `[REC-036]`
1. **Decisão "Buy, Don't Build" na V1:** fornecer licenças do **Doctor Wise PRO** (~R$ 35/mês por médico) como ferramenta oficial de consulta bibliográfica e bulário Anvisa para o corpo clínico da RedePill, economizando meses de engenharia e eliminando o risco regulatório de criar um LLM clínico proprietário do zero.
2. **Padrão de transparência com fontes (PubMed + Anvisa):** adotar a mesma disciplina nos materiais internos de protocolos clínicos da RedePill (cada protocolo de TRT, menopausa, emagrecimento e saúde sexual documentado com referências auditáveis).

### O que EVITAR `[REC-037]`
1. **Inserir dados pessoais/identificáveis de pacientes no chat da ferramenta** (criar política interna rígida de uso anonimizado).
2. **Automatizar prescrição ("só clicar OK", hipótese ventilada em `L618–621`) apoiada cegamente em IA:** a IA deve acelerar a checagem de evidências e interações medicamentosas, jamais substituir o exame clínico individualizado e a decisão autônoma do médico.

---

## 19. Aplicabilidade direta à RedePill

A **Doctor Wise** tem aplicabilidade **imediata, prática e de baixíssimo custo** na operação da RedePill (`V1`). Com investimento de aproximadamente **R$ 35/mês por médico** (plano PRO anual), a RedePill equipa seus médicos com consulta instantânea a bulas da Anvisa e literatura do PubMed durante as teleconsultas — atendendo exatamente à sugestão de Renato (`L425–427`) e evitando o erro estratégico de desviar recursos de tecnologia da V1 para construir uma IA clínica proprietária (que exigiria validação clínica, alto custo de manutenção e análise de enquadramento SaMD na Anvisa) `[FATO / INFERÊNCIA]`.
Em paralelo, a RedePill pode combinar o **Doctor Wise** (consulta externa de evidências/bulas) com **fichas de protocolos internos aprovadas pelo Diretor Técnico Médico** para garantir padronização de qualidade sem engessar a autonomia médica `[REC-038]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Objetiva |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 4,0 | 1,000 | Resolve a decisão crítica "buy vs. build" de apoio à decisão médica na V1, poupando caixa e mitigando risco regulatório de LLM clínico próprio. |
| Aplicabilidade à RedePill | 20% | 4,5 | 0,900 | Adoção plug-and-play imediata para os médicos da RedePill a ~R$ 19–35/mês por profissional. |
| Aderência ao mercado brasileiro | 20% | 5,0 | 1,000 | 100% em português brasileiro com integração direta às bulas registradas na Anvisa + PubMed. |
| Qualidade da proposta de valor | 15% | 4,0 | 0,600 | Proposta clara, rastreável e de altíssimo custo-benefício para o dia a dia médico. |
| Força do modelo de negócio | 10% | 3,5 | 0,350 | SaaS freemium de ticket baixo e alta margem, porém exposto à futura entrada localizada de gigantes de IA médica. |
| Qualidade das evidências disponíveis | 10% | 4,0 | 0,400 | Site oficial, preços públicos verificados (Free/PLUS/PRO) e apps ativos; faltam benchmarks independentes de acurácia clínica. |
| **NOTA FINAL PONDERADA** | **100%** | — | **4,25 / 5,00** | **Ferramenta Tática Recomendada ("Buy vs. Build") para o Corpo Médico na V1** |

- **Grau de Confiança:** **Média** (funcionalidades e faixas de preço confirmadas diretamente em `doctorwise.com.br` e lojas de apps; acurácia clínica real, políticas LGPD/DPA corporativas e integração via API não auditadas diretamente).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

- **Fatos confirmados (`[FATO]`):** proposta de IA médica baseada em evidências com referências clicáveis para o **PubMed**, integração com **bulas profissionais da Anvisa**, mapas mentais/fluxogramas clínicos, apps iOS/Android/Web e estrutura de planos (Free ~20 perguntas/semana; PLUS ~R$ 229,90/ano ou R$ 19,16/mês; PRO ~R$ 419,90/ano ou R$ 34,99/mês) (`doctorwise.com.br`, App Store, Google Play); envio e comentário de Renato em 01/12/2026 (`chat.md` `L421–427`).
- **Itens não verificados (`[NÃO VERIFICADO]`):** razão social/CNPJ, fundadores, taxa empírica de alucinação/acurácia, existência de API/integração com prontuário eletrônico, licenciamento corporativo B2B e avaliações consolidadas no Reclame Aqui.
- **Inferências (`[INFERÊNCIA]`):** arquitetura provável baseada em RAG; necessidade de uso 100% anonimizado por LGPD art. 11; vantagem estratégica de adotar via "buy vs. build" para evitar escopo SaMD na V1.
- **Fontes rastreadas:** `docs2.0/whatsup/extraido/chat.md` (`L421–427`, `L618–625`), `EXT-012` (`doctorwise.com.br` e buscas web verificadas em 05/12/2026).

---

## 22. Resumo Executivo da Ficha

A **Doctor Wise** (`4,25/5,00`, confiança **média**) é uma IA brasileira de apoio à decisão clínica ancorada em referências do **PubMed** e **bulas profissionais da Anvisa**, comercializada por apenas **~R$ 19 a R$ 35/mês** (planos anuais). Ela oferece à RedePill uma saída elegante de **"buy vs. build"** na V1: entrega suporte científico rápido aos médicos sem desviar capital de desenvolvimento nem assumir o risco regulatório (Anvisa/SaMD) de construir um LLM clínico proprietário do zero. A recomendação prática é **testar a ferramenta com 1–2 médicos parceiros no plano gratuito, contratar licenças PRO para a equipe clínica e instituir protocolo rígido de uso 100% anonimizado (zero dados identificáveis de pacientes no chat)**.
