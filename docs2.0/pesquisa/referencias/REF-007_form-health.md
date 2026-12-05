# REF-007 — Form Health

> **Código de rastreabilidade:** `REF-007` | **Origem interna:** `WPP-015` (referência 15 de `00-referencias-whatsapp.md`, analisada em `03-assincrono-ia-brello-form-doctronic.md`) | **Data-base das evidências:** 28/11/2026 | **Escopo:** Missão Master RedePill

---

## 1. Identificação e classificação

- **Nome comercial:** Form Health (`formhealth.co`) `[FATO]`
- **País de atuação:** Estados Unidos `[FATO]`
- **Fundação e liderança:** Fundada em 2019 por Evan Richardson (CEO). CMO: Dra. Florencia Halperin (descrita como cofundadora de um centro de obesidade do Brigham and Women's, não como cofundadora da Form) `[FATO]`.
- **Estrutura societária/médica:** Opera sob modelo de grupos médicos independentes (*PC/MSO*) para atender leis estaduais de *Corporate Practice of Medicine* (CPOM), listando entidades como *Form Health Associates (MA) P.C.* e *Healthy Life Physicians Group, P.C.* para *Form Health Inc.* `[FATO]`.
- **Investimento levantado:** Cerca de **US$ 65 milhões** até a Série B — US$ 26,8 milhões prévios + Série B de US$ 38 milhões em jun/2024 liderada por Sound Ventures (com M13, SignalFire e Next View) `[FATO]`. Seed de US$ 4 mi (2019) e Série A de US$ 12 mi (jun/2021, M13) são parcialmente verificados (apenas resumo de busca) `[FATO — PARCIALMENTE VERIFICADO]`. Um suposto *follow-on* Série B-II de US$ 4,99 mi (abr/2025, total US$ 70,07 mi via CB Insights) é **não verificado nas fontes disponíveis** `[NÃO VERIFICADO]`.
- **Categoria / Arquétipo:** Clínica digital síncrona de medicina da obesidade e cuidado cardiometabólico (B2B2C via empregadores/planos de saúde + B2C particular) `[FATO]`.
- **Papel no benchmark RedePill:** Contraponto clínico-síncrono ao modelo assíncrono puro e referência direta de **funil de elegibilidade por quiz de motivação** e credibilidade médica `[INFERÊNCIA]`.

---

## 2. O que é

A Form Health é uma clínica médica online especializada em emagrecimento e cuidado cardiometabólico integrado ("Online Medical Weight Loss Clinic" / "Work 1:1 with an expert Care Team") `[FATO]`. Ao contrário de plataformas D2C focadas em dispensação rápida de manipulados, posiciona-se como prestadora de cuidado clínico contínuo liderado por médicos especialistas em obesidade (certificação ABOM ou endocrinologistas) em conjunto com nutricionistas registradas (*Registered Dietitians*), utilizando exclusivamente medicamentos aprovados pela FDA quando clinicamente indicados `[FATO]`.

---

## 3. Qual problema resolve

- **Para pacientes:** Resolve a falta de acesso a médicos especialistas em obesidade (ABOM) e acompanhamento multidisciplinar contínuo (médico + nutricionista) coberto por seguro de saúde ou Medicare, evitando abordagens meramente transacionais sem seguimento clínico `[FATO]`.
- **Para empregadores e planos de saúde (B2B):** Resolve a gestão de custos e critérios de elegibilidade no acesso a agonistas de GLP-1 (*every GLP-1 Rx acquisition pathway*), exigindo acompanhamento médico estruturado para sustentar desfechos de perda de peso e controle glicêmico `[FATO]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Porta de entrada — Quiz de elegibilidade (~3 minutos):** Acessado via `formhealth.co/start-quiz` e carregado em *iframe* (`join.formhealth.co/flow/onboarding`) `[FATO]`.
   - **Tela 1 (única mapeada diretamente no acesso parcial):** Alerta para uso de dispositivo pessoal (evitar bloqueios corporativos), solicita *First name* e *Last name* e faz uma pergunta de escolha única sobre a **motivação principal** (*"What is your top motivation for joining Form Health?"*) com 5 opções em botões-pílula (perder peso e manter; manter peso já perdido; suporte em condições crônicas como diabetes/pré-diabetes/pressão/colesterol; mudança de estilo de vida/comportamento; saúde proativa de longo prazo) `[FATO]`.
   - **Telas seguintes:** Não observadas diretamente (exigiam submissão de formulário com nome) `[NÃO VERIFICADO]`. `[INFERÊNCIA]` Infere-se pelos critérios publicados no FAQ que coletam data de nascimento, estado, altura/peso (IMC), comorbidades, médico de família (PCP), convênio, e-mail e telefone.
2. **Elegibilidade explícita (FAQ):** Exige ≥18 anos, IMC ≥30 (ou ≥27 com comorbidade ligada ao peso, como DM2, hipertensão ou dislipidemia) e ter um médico de atenção primária (*Primary Care Physician*) com consulta realizada nos últimos 12 meses `[FATO]`. Após a inscrição, o paciente autoriza a Form a obter o prontuário do PCP `[FATO]`.
3. **Desenvolvimento do plano (Síncrono):** Cadastro no app e 1ª consulta **por vídeo** com o clínico e a nutricionista para montar o plano personalizado `[FATO]`.
4. **Acompanhamento contínuo:** Consultas mensais **síncronas por vídeo** com clínico e nutricionista + mensagens assíncronas ilimitadas com a equipe pelo app `[FATO]`. Não existe modalidade de prescrição puramente assíncrona `[FATO]`.
5. **Prescrição e farmácia:** A Form **não vende nem entrega medicamentos**; a receita (apenas medicamentos aprovados pela FDA) é enviada à farmácia, e o paciente paga exames e medicamentos à parte (conforme cobertura do convênio ou particular) `[FATO]`.

---

## 5. Público atendido

- **B2C:** Adultos (≥18 anos) nos EUA com sobrepeso com comorbidades (IMC ≥27) ou obesidade (IMC ≥30), preferencialmente segurados por planos privados ou Medicare, ou dispostos a pagar US$ 299/mês (elegível a HSA/FSA) além do medicamento `[FATO]`.
- **B2B2C:** Empregadores, planos de saúde e consultorias de benefícios nos EUA `[FATO]`. (Nota: o comunicado da Série B cita clientes *Fortune 200* e o investidor cita *Fortune 500*; por divergência entre fontes, o recorte exato de contas enterprise é tratado como **não confiável / não verificado** `[NÃO VERIFICADO]`.)

---

## 6. Funcionalidades (comprovadas vs. comunicadas/inferidas)

### Funcionalidades comprovadas `[FUNCIONALIDADE COMPROVADA]`
- Quiz de elegibilidade web incorporado em *iframe* com pergunta de motivação em botões-pílula e botão *Next* bloqueado até seleção (`join.formhealth.co/flow/onboarding`) `[FATO]`.
- Consultas mensais síncronas por vídeo com clínico (médico ABOM/endocrinologista/NP) e nutricionista registrada (`FAQ` e `/how-it-works`) `[FATO]`.
- Mensagens assíncronas ilimitadas no aplicativo com a equipe de cuidado `[FATO]`.
- Prescrição eletrônica apenas de fármacos aprovados pela FDA enviada diretamente à farmácia do paciente `[FATO]`.
- Cobertura via planos de saúde privados e Medicare, além de opção particular elegível a HSA/FSA `[FATO]`.
- Cancelamento a qualquer momento com plano de transição (*transition plan*) `[FATO]`.

### Funcionalidades comunicadas / inferidas `[FUNCIONALIDADE COMUNICADA/INFERIDA]`
- Fluxo condicional do quiz após a tela 1 (cálculo automático de IMC, checagem de estado e convênio via plataforma estilo Formsort) `[INFERÊNCIA]`.
- Solicitação e importação de prontuário junto ao médico de família (PCP) mediante autorização pós-inscrição `[FATO — fonte secundária de busca no FAQ]`.
- "AI receptionist" no suporte/atendimento ao cliente (citado em avaliação negativa recente no Trustpilot de 16/11/2026, não declarado oficialmente na página de produto) `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.
- Uso clínico de IA no cuidado: **nenhum declarado nas fontes disponíveis** `[FATO]`.

---

## 7. Modelo operacional

- **Cuidado intensivo em trabalho especializado (High-Touch Síncrono):** Cada paciente realiza vídeo mensal com clínico e nutricionista `[FATO]`. `[INFERÊNCIA]` Isso limita severamente a razão pacientes/médico, impossibilitando a escala de 1:1.500–2.000 buscada pela RedePill (`REU-001`).
- **Separação clínica e comercial:** Emprega grupos médicos separados (*P.C.*) para cumprir regras estaduais de CPOM nos EUA `[FATO]`.
- **Sem logística farmacêutica própria:** Não opera farmácia nem *fulfillment* de medicamentos; toda prescrição vai para a rede farmacêutica tradicional/convênio `[FATO]`.
- **Critério clínico rígido:** Exige participação ativa no programa como condição para renovação segura de medicamentos de emagrecimento `[FATO]`.

---

## 8. Modelo de receita e preços públicos

| Modalidade | Preço público | O que inclui | O que fica fora | Epistêmico |
|---|---|---|---|---|
| **Particular (sem seguro)** | **US$ 299/mês** (elegível a HSA/FSA) | Visitas mensais por vídeo (clínico + nutricionista), mensagens ilimitadas e app | Medicamentos e exames laboratoriais | `[FATO]` (FAQ oficial) |
| **Com seguro / Medicare** | Copagamento (*copay*) ou franquia conforme o plano | Mesmo programa clínico, faturado ao plano de saúde | Custo de medicamento/exames conforme plano | `[FATO]` (FAQ oficial) |
| **B2B (Empregadores / Planos)** | Não publicado | Programa integrado + gestão de vias de acesso a GLP-1 | Não verificado nas fontes disponíveis | `[NÃO VERIFICADO]` |

- **Observação de divergência:** Fontes antigas/terceiros mencionam US$ 99 a US$ 199/mês; prevalece o valor oficial de **US$ 299/mês** do FAQ vigente `[FATO]`.
- **Política de reembolso:** Cancelamento a qualquer momento; o FAQ não detalha política de reembolso `[FATO]`.

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** Líder em cuidado clínico integrado de obesidade e saúde cardiometabólica ("The leader in integrated obesity and cardiometabolic care") `[FATO]`.
- **Proposta de valor:** Emagrecimento médico supervisionado 1:1 por especialistas certificados (ABOM/endócrinos + nutricionistas), coberto pelo seguro e baseado exclusivamente em medicamentos aprovados pela FDA — posicionando o remédio como parte de um plano comportamental e médico de longo prazo, não como compra avulsa `[FATO]`.
- **Métricas de desfecho comunicadas (AUTODECLARADAS SEM AUDITORIA):** O site destaca **16% de perda de peso média em 18 meses** e redução média de **HbA1c de 9,0% para 6,2%** (↓2,8) em pacientes de maior risco `[FATO]`. **Alerta crítico:** Trata-se de dado interno do próprio *book of business* da empresa, **sem estudo clínico independente revisado por pares** `[FATO]`.
- **Base declarada:** "Dezenas de milhares de pacientes" (*tens of thousands*, Pulse 2, jun/2024 — autodeclarado) `[FATO]`.

---

## 10. Estratégia de aquisição observável

- **Canal B2B2C institucional:** Forte ênfase na home em empregadores, planos de saúde e consultores de benefícios (bloco dedicado logo após o hero) `[FATO]`.
- **Conversão B2C via quiz de baixa fricção:** Convite *"Take our 3 minute quiz to see if Form Health is right for you"* com captura de motivação emocional antes de perguntas clínicas ou preço `[FATO]`.
- **Cobertura de seguro como argumento central:** Destaque na home para aceitação de grandes seguradoras nacionais e Medicare, ocultando o preço particular na página inicial `[FATO]`.
- **Sinais de confiança e compliance:** Selos HIPAA, SOC 2 Type II, LegitScript e Trustpilot visíveis `[FATO]`.

---

## 11. Diferenciais

1. **Rigor clínico e credenciais médicas:** Médicos com certificação específica em obesidade (ABOM) e endocrinologistas + nutricionistas, prescrevendo apenas fármacos aprovados pela FDA `[FATO]`.
2. **Cobertura por seguro e Medicare:** Diferenciação relevante frente a players puramente *cash-pay* de manipulados (como Brello) `[FATO]`.
3. **Onboarding centrado em motivação e elegibilidade transparente:** Primeira tela acolhedora (motivação) combinada com critérios objetivos publicados (idade, IMC, PCP) `[FATO]`.
4. **Identidade visual clínica-acolhedora:** Paleta laranja quente (`#FE4700`), fundos creme (`#FFF6E2`/`#FFFCF6`), tipografia Archia + DM Sans e ilustrações inclusivas com cards de desfecho `[FATO]`.

---

## 12. Pontos fortes

- **Credibilidade regulatória e clínica elevada:** Sem exposição ao risco de GLP-1 manipulado (farmácias 503A sob escrutínio da FDA em mar/2026) `[FATO]`.
- **Ausência de ações regulatórias identificadas:** Nenhuma ação regulatória ou matéria investigativa negativa localizada nas fontes consultadas (não prova inexistência, mas contrasta com players agressivos) `[FATO]`.
- **Alta avaliação média de cuidado humano:** Trustpilot **4,0 / 5,0** (821 avaliações em 28/11/2026), sendo **81% de 5 estrelas**, com elogios frequentes à atenção de médicos e nutricionistas `[FATO]`.
- **Proteção de margem na entrada do funil:** Filtragem explícita de elegibilidade (IMC, idade, PCP) evita desperdício de agenda médica com leads inelegíveis `[INFERÊNCIA]`.

---

## 13. Fragilidades e limitações

- **Estrutura de custo incompatível com baixa renda / D2C popular:** US$ 299/mês sem medicamento nem exames torna a oferta particular inacessível para público de massa `[INFERÊNCIA]`.
- **Baixa escalabilidade por médico:** Vídeo mensal obrigatório com médico e nutricionista impede alavancagem operacional alta `[INFERÊNCIA]`.
- **Falta de transparência de preço na home:** A página inicial esconde o preço particular e o FAQ, gerando fricção e surpresa de cobrança para quem não tem cobertura integral `[FATO]`.
- **Falhas operacionais em bastidores críticos:** Relatos de falhas recorrentes na renovação de receitas contínuas, confusão de faturamento de seguros e suporte automatizado ineficiente `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

- **Fonte:** Trustpilot (28/11/2026): nota **4,0** em **821 avaliações** — **81% cinco estrelas** vs. **9% uma estrela** `[FATO]`.
- **Padrões recorrentes nas avaliações de 1 estrela `[FATO]`:**
  1. **Falha na renovação de receitas contínuas:** Exemplo literal verificado: *"every renewal of what is intended as a continuing prescription is a total failure"* (Brooke Benzio, 30/09/2026).
  2. **Cobranças inesperadas e confusão com planos de saúde:** Dúvidas sobre coparticipação/franquia e faturamento surpresa (padrão também citado em comparativo do concorrente TrimRx — fonte com viés `[C]`).
  3. **Suporte automatizado por IA mal calibrado:** Exemplo literal verificado: *"AI receptionist could not get the spelling of my name correctly"* (Ryan Klemetson, 16/11/2026).
- **Reddit:** Não verificado (plataforma bloqueada na coleta original) `[NÃO VERIFICADO]`.

---

## 15. Tecnologias publicamente identificáveis

- **Frontend / Quiz:** Quiz hospedado em subdomínio dedicado (`join.formhealth.co/flow/onboarding`) via *iframe* e endpoint `flow-api/client/Formhealth/deployment/...`, sugerindo plataforma de formulários condicionais estilo Formsort `[FATO / INFERÊNCIA]`.
- **Aplicativo móvel:** App próprio para agendamento de vídeo, acompanhamento do plano e mensagens assíncronas com a equipe `[FATO]`.
- **Segurança e conformidade:** Declara conformidade **HIPAA**, **SOC 2 Type II** e certificação **LegitScript** `[FATO]`.
- **IA:** Nenhuma tecnologia de IA clínica declarada; uso de "AI receptionist" no atendimento relatado por paciente `[FATO / INFERÊNCIA]`.
- **Tipografia e tokens CSS observados:** Archia (títulos, paga), DM Sans (corpo/botões), cores `#FE4700`, `#1C1716`, `#FFF6E2`, `#FFFCF6` `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Dependência de operadoras e regras de cobertura de GLP-1:** A tese B2B2C e de seguro depende diretamente da manutenção de cobertura de GLP-1 por planos privados e Medicare `[INFERÊNCIA]`.
- **Estrutura CPOM nos EUA:** Necessidade permanente de manutenção de grupos médicos estaduais independentes (*P.C.*) `[FATO]`.
- **Exigência de vínculo com PCP (12 meses):** Cria fricção operacional na aquisição de prontuário e pode limitar conversão `[INFERÊNCIA]`.
- **Espelhamento regulatório no Brasil (`RSK-007-01`):** A exigência da Form de acompanhamento presencial prévio (PCP nos últimos 12 meses) conversa com o **art. 6º, §2º da Res. CFM 2.314/2022**, que determina consulta presencial a cada **180 dias** no máximo para doenças crônicas ou acompanhamento prolongado `[FATO]`. Além disso, a divulgação de números de desfecho ("16% de perda de peso") sem comprovação científica independente colidiria com regras de publicidade médica do CFM/CONAR no Brasil `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Credenciamento com seguradoras e Medicare:** Processo longo, burocrático e de alta barreira para entrantes `[INFERÊNCIA]`.
- **Corpo clínico especializado (ABOM) e governança multiestadual:** Escassez de médicos certificados em obesidade e custo jurídico de licenciamento nos EUA `[INFERÊNCIA]`.
- **Capital acumulado:** ~US$ 65 milhões captados sustentam aquisição B2B/enterprise de ciclo longo `[FATO / INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que copiar `[REC-007-01]`
- **Abrir o quiz pela motivação principal (não pela doença):** Tela inicial acolhedora com 5 opções em botões-pílula grandes, uma pergunta por tela, coluna estreita mobile-first e botão *Next* desativado até resposta `[FATO]`.
- **Publicar critérios de elegibilidade no FAQ:** Idade mínima, faixas de IMC (ex.: ≥30 ou ≥27 com comorbidade, a validar com médico de referência) e contraindicações explícitas para filtrar inelegíveis antes do pagamento `[FATO / INFERÊNCIA]`.
- **Promessa de baixo esforço ("Quiz de 3 minutos")** como gancho de entrada no funil `[FATO]`.
- **Rodapé transparente com PJ médica responsável:** No Brasil, razão social da clínica, registro no CRM estadual e nome/CRM do Diretor Técnico (Res. CFM 2.314/2022, art. 17) `[FATO]`.

### O que adaptar `[REC-007-02]`
- **Captura antecipada de contato:** Na Form, a tela 1 pede nome/sobrenome; no Brasil, recomenda-se sequência: motivação → 3–4 perguntas de elegibilidade → WhatsApp ("para receber seu resultado") → restante da anamnese `[INFERÊNCIA]`.
- **Exigência de consulta com PCP nos últimos 12 meses → Upload de exames recentes (6–12 meses):** Essencial para pilares como TRT (Res. CFM 2.333/2023) e GLP-1, além de preparar rotina de retorno presencial em 180 dias para crônicos `[INFERÊNCIA]`.

### O que evitar `[REC-007-03]`
- **Esconder o preço na home:** Incompatível com público B2C popular brasileiro sensível a preço; a RedePill deve exibir claramente a mensalidade e o comparativo "cerca de 1/4 de uma consulta particular" `[INFERÊNCIA]`.
- **Consulta mensal obrigatória por vídeo com médico + nutricionista no plano base:** Inviabiliza economicamente a assinatura de R$ 90–150/mês e a meta de escala médica da V1 `[INFERÊNCIA]`.
- **Automação mal calibrada em suporte/renovações ("AI receptionist"):** Reclamações de renovação de receita e atendimento robótico destroem retenção em assinaturas contínuas `[FATO / INFERÊNCIA]`.
- **Promessas numéricas de desfecho sem auditoria no hero:** Risco ético-publicitário no Brasil (CFM/CONAR) `[INFERÊNCIA]`.

---

## 19. Aplicabilidade direta à RedePill

A Form Health **não é modelo de unit economics** para a RedePill (seu ticket particular de US$ 299/mês sem remédio e o formato 100% síncrono contradizem a meta de R$ 90–150/mês e 1 médico para 1.500–2.000 pacientes descrita em `REU-001`) `[FATO / INFERÊNCIA]`. Contudo, sua aplicabilidade é **alta em duas frentes imediatas da V1**:
1. **Arquitetura da anamnese padrão ("chassi"):** Começar pela motivação do paciente traduzida nos 5 pilares da RedePill (energia/disposição, emagrecimento, sono/ansiedade, desempenho sexual, queda capilar), seguida por filtros claros de exclusão para proteger o tempo médico `[INFERÊNCIA]`.
2. **Proteção regulatória e credibilidade clínica:** Adotar comunicação transparente de elegibilidade, vínculo com exames laboratoriais recentes e identificação formal da PJ médica/diretor técnico no rodapé (Res. CFM 2.314/2022, art. 17), evitando o posicionamento vulnerável de "venda de receita" `[FATO / INFERÊNCIA]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Sintética |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 3,50 | 0,875 | Referência valiosa de funil por quiz de motivação e rigor clínico, mas contraponto (não modelo base) para a escala assíncrona. |
| Aplicabilidade à RedePill | 20% | 3,50 | 0,700 | Alta aplicabilidade na V1 para quiz/elegibilidade e compliance visual; baixa no formato síncrono mensal e custo. |
| Aderência ao mercado brasileiro | 20% | 2,50 | 0,500 | Dependência de seguros/Medicare/HSA-FSA e preço particular de US$ 299/mês não cabem no B2C popular brasileiro. |
| Qualidade da proposta de valor | 15% | 4,00 | 0,600 | Cuidado 1:1 com especialistas ABOM + nutricionista + fármacos FDA aprovados entrega proposta clínica sólida. |
| Força do modelo de negócio | 10% | 3,50 | 0,350 | US$ 65 mi+ levantados e canal B2B2C robusto, porém alta intensidade de mão de obra clínica e atritos em renovação/seguro. |
| Qualidade das evidências disponíveis | 10% | 3,50 | 0,350 | Site, FAQ, Trustpilot (821 reviews) e imprensa da Série B verificados; porém quiz só 1ª tela acessada e desfechos autodeclarados. |
| **TOTAL PONDERADO** | **100%** | — | **3,38 / 5,00** | *(Soma exata: 0,875 + 0,700 + 0,500 + 0,600 + 0,350 + 0,350 = 3,375 → 3,38)* |

- **Grau de Confiança da Ficha:** **Média** (acesso apenas parcial ao fluxo do quiz após tela 1; desfechos clínicos de 16% e base de clientes são autodeclarados; follow-on 2025 e lista de contas Fortune 200/500 não verificados).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

### Mapa Epistêmico
- **FATOS confirmados:** Estrutura de preço particular (US$ 299/mês sem medicamento/exames), atendimento síncrono mensal por vídeo, critérios de elegibilidade do FAQ (≥18 anos, IMC ≥30 ou ≥27 com comorbidade, PCP <12 meses), tela 1 do quiz (motivação), Trustpilot 4,0 (821 reviews, 81% 5★ / 9% 1★), Série B de US$ 38 mi (jun/2024) sobre US$ 26,8 mi prévios, estrutura jurídica P.C.
- **DADOS AUTODECLARADOS SEM AUDITORIA:** Perda média de 16% em 18 meses, queda de HbA1c 9,0%→6,2%, "tens of thousands of patients".
- **INFERÊNCIAS:** Sequência das telas 2+ do quiz; uso de ferramenta estilo Formsort; inviabilidade econômica do modelo síncrono mensal na RedePill.
- **NÃO VERIFICADOS:** Follow-on Série B-II de US$ 4,99 mi (CB Insights), telas internas do quiz, lista completa de exclusões clínicas, número exato de clientes Fortune 200/500, Reddit.

### Fontes Rastreáveis
- `REU-001` — `C:\Projetos\RedePill\docs\briefing.md` (Briefing da reunião de alinhamento RedePill).
- `EXT-03P` — `C:\Projetos\RedePill\docs\referencias\pesquisa\03-assincrono-ia-brello-form-doctronic.md` (seções 1, 3, 6 e 7; cita FAQ oficial `formhealth.co/faqs`, home `formhealth.co`, `start-quiz`, Pulse 2 jun/2024, Trustpilot 28/11/2026, Res. CFM 2.314/2022).
- `EXT-03A` — `C:\Projetos\RedePill\docs\referencias\analise\03-assincrono-ia-brello-form-doctronic.md` (seção 2 e seção 4; análise de UX/CSS de `formhealth.co` e `join.formhealth.co/flow/onboarding`).

---

## 22. Resumo Executivo da Ficha

A Form Health (US$ 65 mi+ captados, US$ 299/mês particular sem remédio ou via seguro) representa o padrão-ouro clínico-síncrono em obesidade nos EUA, operando com vídeo mensal obrigatório entre médicos ABOM e nutricionistas — o oposto econômico da escala de 1:1.500–2.000 buscada pela RedePill. Seu valor acionável para a V1 está no desenho do **topo de funil**: abrir o quiz de 3 minutos pela motivação do paciente em botões-pílula, publicar critérios claros de elegibilidade (idade, IMC, exames) e exibir governança médica transparente no rodapé. Deve-se evitar estritamente esconder preços na home, exigir vídeo mensal obrigatório no plano base e reproduzir promessas de desfecho não auditadas (como os 16% autodeclarados da Form) sob pena de colisão com o CFM e o CONAR no Brasil.
