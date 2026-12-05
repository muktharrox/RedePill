# 00 — Documento Consolidado de Inteligência e Estratégia Inicial · Projeto RedePill

- **Projeto:** RedePill — Telemedicina Multipilar por Assinatura (Brasil)
- **Diretório da documentação nova:** `C:\Projetos\RedePill\docs2.0\`
- **Data da consolidação (v1 pré-auditoria):** 05/12/2026
- **Responsável:** Chief AI Orchestrator (Fase 3.1 — Síntese Analítica para Auditoria Dupla Independente por Claude Opus e Claude Fable)
- **Base rastreável:** `docs/reuniao.md` (`REU-001..036`), `docs2.0/pesquisa/02_INVENTARIO_WHATSAPP.md` (`WPP-001..036`), `28 fichas individuais` (`REF-001..028`), fontes primárias oficiais (`EXT-001..008`: CFM, Anvisa, IBGE, ANS, SEC) e `docs2.0/pesquisa/04..07_*.md`.

---

## 1. Sumário Executivo

A **RedePill** nasceu da visão do idealizador **Renato Curia** em sociedade **50/50** com **Ederson e Hélio** (`DEC-001`) para construir uma plataforma brasileira de telemedicina por assinatura recorrente inspirada na **Hims & Hers** (`REF-001`), resolvendo uma dor real e massiva: o vácuo entre o **plano de saúde restritivo** (que nega tratamentos de qualidade de vida, libido, sono e hormônios quando exames estão na "normalidade estatística", `REU-005`), a **medicina particular elitizada** (R$ 700–2.000 por consulta avulsa, `REU-006`) e o **risco sanitário do mercado negro** (`REU-007`).

Nossa imersão de Deep Research em **28 referências** (20 do repertório inicial + 8 novas descobertas independentes, incluindo alternativas não tecnológicas) comprova que **a oportunidade comercial é real e defensável**, mas **a execução literal de diversas premissas levantadas na reunião inicial levaria à paralisação regulatória ou à quebra financeira nos primeiros 90 dias**. Especificamente, o cruzamento de evidências primárias (CFM, Anvisa, SEC, IBGE, ANS) impõe cinco correções estruturais antes de escrever uma linha de código ou lançar qualquer campanha:

1. **Bloqueio regulatório imediato (Hard Stop):** Sem **PJ inscrita no CRM + Diretor Técnico médico** (Parecer CFM 15/2026; Res. 2.314/2022), **parecer jurídico formal** (`LAC-003`) e **prescritor integrado ao SNCR + ICP-Brasil** (Anvisa RDC 1.000/2025), **não é legalmente possível operar na 2ª quinzena de dezembro/2026** (`RSK-001`).
2. **Descarte de premissas ilegais:** "IA fingindo ser médico humano" é vedada pela **Res. CFM 2.454/2026** (`CONTR-003`); prescrição e publicidade de testosterona/esteroides (oxandrolona, Hemogenin) para estética ou performance são proibidas pela **Res. CFM 2.333/2023** (`CONTR-001`); rebate de 30% de farmácia e indicação/remuneração por paciente ativo colidem com o **CEM (Arts. 58, 59, 68, 69)** (`RSK-006`).
3. **Recalibração do público e do unit economics:** O piso popular do `dr.consulta` (R$ 9,90–34,90/mês, `REF-025`) e a renda per capita brasileira de R$ 2.316/mês (IBGE 2025) mostram que uma assinatura de R$ 99–149/mês *sem remédios* não atende o "público mais pobre", e sim as **classes C alta e B** (`CONTR-002`, `RSK-012`). Além disso, a premissa de **1 médico : 1.500–2.000 pacientes/mês** (`HIP-001`) não tem lastro auditado (o benchmark 1:25.000 da Counsel Health é autodeclarado em chat freemium) e deve ser reduzida para **150–400 ativos/médico** no planejamento conservador (`RSK-005`).
4. **Lançamento faseado por risco regulatório (`REC-001`):** Estrear a **V1** em pilares fora das listas pesadas de controlados (**Queda Capilar + Saúde Sexual + Sono/Hábitos sem B1**) com **receita aberta** e **domínio único Ele/Ela**, liberando **TRT Clínica + Perimenopausa (Fase 1B)** após SNCR + parecer jurídico e **Metabólico/GLP-1 (Fase 2)** após consolidação regulatória (NT Anvisa 200/2025).
5. **Revisão crítica do naming "RedePill" (`REC-002`, `CONTR-005`):** O nome provisório carrega estigma cultural *"red pill"* que repele a vertical feminina (perimenopausa), médicos éticos e o futuro canal B2B2C/corporativo; recomenda-se sprint de naming com a designer Malu antes do registro no CRM/INPI.

---

## 2. Síntese da Visão do Renato (Diretrizes vs. Tensões)

| Dimensão | Essência da Visão do Renato (`REU-001..036`) | Status Epistêmico | Direcionamento Estratégico Recomendado |
|---|---|---|---|
| **Modelo central** | Assinatura recorrente B2C multipilar inspirada em Hims & Hers, com ambição de escala e *exit* (`REU-001`, `REU-002`) | `DECISÃO` (`DEC-003`) | **Manter 100%** como núcleo estratégico |
| **Motor de aquisição** | Founder-Led Growth (Renato full-time + ex-equipe Fit Feed já contratada a R$ 4.500/mês) + academias (`REU-036`) | `FATO` + `DECISÃO` (`DEC-002`) | **Manter e blindar** sob guia rigoroso CFM 2.336 + 2.333 |
| **Hardware/Wearable** | Software primeiro; integrar relógios depois; pulseira própria apenas pós-tração (`REU-003`) | `DECISÃO` (`DEC-004`) | **Manter**, trocando gatilho "1k–3k usuários" por gatilho de dados de retenção (`REF-010`, `REF-011`) |
| **Acesso a fármacos / TRT estética** | Facilitar acesso a hormônios (inclusive oxandrolona/Hemogenin) para público fitness/Cariani (`REU-009`, `REU-013`) | `CONTRADIÇÃO` (`CONTR-001`) | **Pivotar obrigatoriamente** para saúde hormonal/vitalidade ética baseada em exames e sintomas |
| **IA clínica** | Copiloto para acelerar o médico (`REU-026`); cogitou chat IA simulando humano (`REU-028`) | `HIPÓTESE` + `CONTRADIÇÃO` (`CONTR-003`) | **Manter copiloto de bastidor** (nota SOAP + respostas brutas); **arquivar** IA oculta (proibida pela CFM 2.454/2026) |
| **Rebate 30% farmácias** | Capturar ≥30% de farmácias de manipulação no mês 2–3 (`REU-020`) | `HIPÓTESE` (`HIP-005`) | **Suspender na V1** (receita aberta); testar clube de desconto sem rebate na Fase 2 (`REF-012`, `REF-024`) |

---

## 3. Panorama do Mercado e Contexto Macro (Brasil vs. Global)

- **Escala global comprovada com alerta de margens (`REF-001`, `REF-021`, `REF-004`):** Nos EUA, a **Hims & Hers** atingiu **US$ 2,3476 bilhões** de receita em 2025 (SEC 8-K, `FATO`), porém gastou **US$ 919,3 milhões em marketing (39,2% da receita)** e viu sua margem bruta despencar de **74% para 57%** no Q3/2026 após o fim da parceria com a Novo Nordisk e a transição de GLP-1 manipulado para fármacos de marca. A **Ro (`REF-021`)** consolidou o modelo desacoplado (assinatura separada do medicamento, com 1º mês reembolsável a US$ 39 e descontos agressivos em planos 3/6/12 meses).
- **Convergência telemedicina + biometria validada em M&A (`REF-009`, `REF-010`, `REF-011`):** A aquisição anunciada da **Counsel Health pela Oura por US$ 625 milhões** (10/11/2026, `FATO`) e a expansão de **Noom** (18 anos até o Noom Band) e **Natural Cycles** (13 anos e >5M usuárias até a NC° Band) confirmam que o futuro é híbrido — mas **ninguém construiu escala começando pelo hardware**.
- **Realidade socioeconômica brasileira (`REF-020`):** Renda domiciliar per capita média de **R$ 2.316/mês** (IBGE 2025, `FATO`) e **53,1 milhões de beneficiários** em planos de saúde privados (ANS set/2026, `FATO`, dos quais ~39M empresariais). Um plano de R$ 150/mês consome **6,5% da renda per capita média** antes mesmo de contar remédios e exames.
- **Dimensionamento defensível (`05_INTELIGENCIA_MERCADO.md`):** TAM proxy de ~35M–40M adultos com plano privado (`FATO`+`INFERÊNCIA`); SAM estimado em **5,25M–8,75M adultos** classes A/B/C alta com dor ativa nos 5 pilares (`HIPÓTESE`); SOM realista de Ano 1 entre **1.000 e 3.000 assinantes ativos** (ARR run-rate hipotético de R$ 1,43M–R$ 4,28M a ARPU líquido de R$ 119/mês, `HIPÓTESE`).

---

## 4. Principais Concorrentes e Benchmarks (Síntese das 28 Referências)

As 28 referências (`REF-001` a `REF-028`) agrupam-se em **5 blocos estratégicos**:
1. **Concorrentes Diretos Brasil (`REF-017`, `REF-005`, `REF-018`, `REF-019`, `REF-024`, `REF-025`):**
   - **Manual Brasil (`4,55/5`):** Líder capitalizado (£ 50M+) focado em cabelo (~R$ 55/mês 1º pedido trimestral com remédio*), vulnerável a renovação automática opaca (32% de queixas segundo matéria paga*).
   - **Voy Brasil (`4,55/5`):** Braço GLP-1 da Manual/Revia; sofreu **interdição de 40 dias pela Anvisa** (26/06–05/08/2026) por suspeita de SaMD sem registro/AFE (`FATO`).
   - **Grupo Omens (`4,46/5`):** `Omens` (R$ 79–89 avulso), `Medleve` (R$ 69 vídeo em 5 min + receita aberta) e `Isha` (feminino anual alto custo). Não oferece assinatura multipilar acessível.
   - **Eles & Elas (`4,21/5`):** Réplica direta da Hims no Brasil (R$ 80–295/mês*), porém pequena e exposta ao risco ético de dividir mensalidade com farmácia.
   - **Liti Saúde (`4,49/5`):** Prova retenção no Brasil **sem vender remédios** (descontos em farmácias + WhatsApp contínuo + B2B Ticket), mas a preço alto (**R$ 500 diagnóstico + R$ 350–483/mês**).
   - **The Men's (`4,18/5`):** Venda de protocolos/produtos próprios sem assinatura recorrente pura.
2. **Substitutos Populares e Offline (`REF-025`, `REF-028` — `4,50/5`):**
   - `dr.consulta` (R$ 9,90 online / R$ 29,90–34,90 cartão familiar + consultas R$ 39–99) estabelece o piso intransponível das classes D/C baixa.
   - Plano de saúde (53,1M vidas), particular integrativo (R$ 700–2.000/consulta) e mercado negro (Landerlan/Paraguai) são os verdadeiros rivais comportamentais.
3. **Benchmarks Globais D2C, Hormônios & Biomarcadores (`REF-001`, `REF-002`, `REF-004`, `REF-006`, `REF-021`, `REF-022`, `REF-023`):**
   - `Ro` (`4,33`), `Hone Health` (`4,15`, Trustpilot 4,8), `Hims & Hers` (`4,15`), `Function Health` (`3,84`, US$ 365/ano), `Joi+Blokes` (`3,80`), `Superpower` (`3,80`, US$ 199/ano) e `Brello` (`2,85`, BBB F).
4. **IA Clínica, Wearables & B2B2C (`REF-007`, `REF-008`, `REF-009`, `REF-010`, `REF-011`, `REF-012`, `REF-013`, `REF-014`, `REF-026`):**
   - `Wellhub/TotalPass` (`4,16`), `Impulso+` (`4,08`), `B-Life` (`3,90`), `Noom` (`3,88`), `Natural Cycles` (`3,83`), `Doctronic` (`3,78`), `Counsel+Oura` (`3,63`), `Form Health` (`3,38`), `Veryfit/IDO` (`2,98`).
5. **Cultura, Luxo & B2B Clínicas (`REF-027`, `REF-015`, `REF-016`, `REF-003`):**
   - `Fit Feed & Growth` (`4,39`), `Clínica Inteligente` (`2,90`), `Soul8` (`2,71`, âncora R$ 6.250/mês), `KINSYN` (`2,20`).

---

## 5. Padrões de Mercado Observados

1. **Cobrança e cancelamento — não a medicina — são o calcanhar de Aquiles global do setor:** Processo da FTC contra a Hims (29/07/2026), acordo de US$ 62M da Noom, acordo de US$ 400k da Thirty Madison (ago/2026), nota F da Brello no BBB e 32% das queixas da Manual* têm a mesma raiz: renovação automática opaca e cancelamento oculto.
2. **Desacoplamento receita vs. farmácia ganha força sob pressão regulatória:** Ro, Hone, Form, Medleve e Liti provam que separar mensalidade de medicamento protege margens (evita o colapso de margem da Hims) e elimina riscos ético-sanitários no Brasil.
3. **Reteste laboratorial e acompanhamento no WhatsApp são os verdadeiros motores de retenção:** Hone (Trustpilot 4,8) retém via exames trimestrais/semestrais; Liti e Voy/Isha retêm via contato contínuo no WhatsApp. Quem vende apenas "acesso à 1ª receita" sofre churn severo no mês 1.
4. **Software → Integração API → Hardware próprio:** Nenhuma referência de sucesso começou com estoque de pulseira/anel.

---

## 6. Oportunidades Estratégicas Identificadas (Top 6)

1. **Multipilar Ele & Ela acessível em domínio único (`REC-002`):** Preencher o vazio entre o `dr.consulta` (generalista) e a `Liti`/`Soul8` (caras), servindo homens e mulheres (perimenopausa/sono/libido) sob a mesma infraestrutura.
2. **"Transparência Radical" como arma de aquisição e marca (`REC-004`):** Garantia de reembolso se inelegível (`Brello`/`Ro`/`Joi`), preço total aberto antes do cartão, aviso de renovação por WhatsApp 3 dias antes e cancelamento em 1 clique.
3. **Infraestrutura zero-CAPEX de exames via plano de saúde do paciente (`REC-005`):** Modelo `B-Life` aplicado a tratamentos reais, acoplado a painel visual longitudinal de biomarcadores (`Hone`).
4. **Copiloto de IA transparente nos bastidores (`REC-006`):** Triagem → nota SOAP + exibição obrigatória das respostas brutas (`Doctronic` + mitigação anti-*prompt injection*) + fila priorizada (`Impulso+`), 100% aderente à Res. CFM 2.454/2026.
5. **Aquisição orgânica pré-financiada + piloto B2B2C em academias (`REC-007`):** Escapar da armadilha de CAC de 39% da Hims ativando Founder-Led Growth (Renato + Fit Feed) e piloto na Cellfit antes de escalar mídia paga.
6. **Clube de desconto em farmácias (sem rebate) na Fase 2 (`REC-008`):** Modelo `Impulso+` (Raia/Drogasil) e `Liti`, gerando economia ao paciente com risco ético zero.

---

## 7. Gaps de Mercado (Onde os Concorrentes Falham)

- **Perimenopausa e saúde hormonal feminina acessível:** Isha é cara; Elas ainda é incipiente; Manual/Omens/The Men's são majoritariamente masculinos.
- **Continuidade acessível entre consultas:** Medleve (R$ 69) e Omens (R$ 79–89) são transacionais (consulta única sem acompanhamento); Liti (R$ 350–483/mês) é restritiva em preço.
- **Confiança contratual e ética:** Consumidores desconfiam de renovação surpresa (Manual/Hims) e temem produtos underground/falsificados (mercado negro / tirzepatida irregular).

---

## 8. Funcionalidades Essenciais vs. Diferenciais

| Essenciais (Table Stakes — Obrigatórias na V1) | Diferenciais Competitivos (Ganhadores de Jogo) | Fora da V1 (Fases Futuras) |
|---|---|---|
| Cadastro + Termo LGPD granular + Consentimento/Opt-out de IA (CFM 2.454) | **Transparência Radical:** pré-autorização/reembolso total se não aprovado + aviso WhatsApp 3 dias antes + cancelar em 1 clique | Estoque ou pulseira/anel próprio (Fase 3 pós-gatilho de dados) |
| Quiz orientado a motivação (3 min, 1 pergunta/tela, sem pixel de anúncio) | **Domínio único Ele/Ela** com experiência feminina de igual peso | Marketplace / venda direta ou rebate de farmácias |
| Anamnese padrão validada por médico + upload de exames (PDF/foto) | **Copiloto médico seguro (nota SOAP + respostas brutas + alertas determinísticos de alergia)** | GLP-1 / tirzepatida e controlados B1 (zolpidem/benzos) |
| Prontuário eletrônico certificado NGS2 + Teleconsulta (vídeo/chat conforme parecer) | **Painel longitudinal de biomarcadores** usando exames do próprio plano de saúde do paciente | Planos com nutricionista e personal trainer |
| Prescritor digital integrado ao SNCR + assinatura ICP-Brasil (receita aberta) | **Suporte humano contínuo no WhatsApp** (separado de bot administrativo) + rotina proativa de check-in D+15/D+30 | Simulação corporal por IA ("antes/depois" — descartada por risco CFM) |
| Rodapé regulatório obrigatório (CNPJ, CRM PJ, Nome e CRM do Diretor Técnico) | **Comunidade & Founder-Led Growth educativo** com estética vibrante popular (Fit Feed) | App nativo complexo (V1 web mobile-first / PWA rápido) |

---

## 9. Riscos Estratégicos, Regulatórios, Operacionais e Comerciais

Os **15 riscos mapeados (`RSK-001` a `RSK-015`)** em `docs2.0/pesquisa/07_OPORTUNIDADES_E_RISCOS.md` concentram-se em **5 ameaças de severidade CRÍTICA**:
1. **`RSK-001` (Existencial):** Operar sem PJ no CRM + Diretor Técnico médico (`Parecer CFM 15/2026`).
2. **`RSK-002` (Existencial):** Interdição pela Anvisa enquadrando o copiloto/quiz como SaMD sem registro/AFE (`Precedente Voy`, 40 dias fora do ar).
3. **`RSK-003` (Existencial):** Infração à Res. CFM 2.333/2023 (anabolizantes estéticos ou publicidade fitness estimulando hormônios).
4. **`RSK-004` (Crítico):** Infração à Res. CFM 2.454/2026 (IA oculta, ausência de opt-out, ou metas comerciais pressionando médicos).
5. **`RSK-005` (Crítico Financeiro):** Quebra de caixa caso a capacidade médica real seja 150–400 ativos/médico em vez dos 1.500–2.000 assumidos na reunião (`HIP-001`).

Somam-se riscos de severidade **ALTA**: conflito CEM em rebate/pagamento por paciente/afiliados (`RSK-006`), vazamento LGPD em pixels (`RSK-007`), churn de mês 1 (`RSK-008`), consulta presencial obrigatória a cada 180 dias (`RSK-009`), gargalo SNCR/notificação azul B1 (`RSK-010`), estigma do nome "RedePill" (`RSK-011`), desalinhamento renda popular vs. ticket (`RSK-012`), *prompt injection* no copiloto (`RSK-013`) e exposição a GLP-1 manipulado (`RSK-014`).

---

## 10. Contradições Encontradas (Reunião vs. Evidências)

1. **`CONTR-001`:** "Saúde integrada" vs. "venda de receitas / oxandrolona / Hemogenin para estética" → **Bloqueado pela Res. CFM 2.333/2023.**
2. **`CONTR-002`:** "Público mais pobre/popular" vs. "R$ 120–150/mês sem remédio nem exame" → **Inviável frente a IBGE (R$ 2.316) e `dr.consulta` (R$ 9,90–34,90); reposicionar para C alta / B.**
3. **`CONTR-003`:** "IA fingindo ser médico humano" vs. "operação segura para o médico" → **Ilegal pela Res. CFM 2.454/2026; arquivar.**
4. **`CONTR-004`:** "Disciplina de CAC / sem queimar caixa" vs. "lançar em 2 semanas + outbound telefônico B2C + 2 sites separados" → **Substituir por 1 domínio Ele/Ela, lançamento pós-CRM/parecer e orgânico primeiro.**
5. **`CONTR-005`:** "Linha feminina perimenopausa forte" vs. "nome RedePill + comunicação maromba" → **Revisar naming com Malu e adotar estética unissex vibrante.**

---

## 11. Hipóteses Críticas a Validar

| Código | Hipótese | Como Validar no Piloto (30–60 dias) | Critério de Validação (`HIPÓTESE`) |
|---|---|---|---|
| `HIP-001` | Capacidade real de atendimento por médico com copiloto no Brasil | Medir minutos reais/caso + taxa de retorno/mês nos primeiros 100–200 pacientes | ≥ 200 ativos/médico equivalentes em tempo integral com NPS ≥ 60 |
| `HIP-002` | Modelo de remuneração médica legal e atrativo (hora/plantão ou por consulta vs. R$ 10/ativo) | Parecer jurídico + entrevistas com 10 médicos elegíveis | Adesão de ≥ 3 médicos qualificados mantendo margem bruta ≥ 45% |
| `HIP-003` | Disposição a pagar R$ 99–129/mês (sem fármaco) pela audiência orgânica C alta / B | Pré-venda / lista de espera + checkout piloto (mensal vs. anual) | Conversão quiz→pagante ≥ 5% e ≥ 35% escolhendo plano trimestral/anual |
| `HIP-007` | Retenção pós-mês 1 sem venda de medicamento embutido | Acompanhamento de coorte D+30, D+60 e D+90 | Retenção M2 ≥ 75% e M3 ≥ 60% |
| `HIP-009` | Parecer jurídico aprova fluxo híbrido (1ª consulta vídeo/chat + retornos assíncronos + copiloto) | Consulta formal à advogada de Direito Médico (25 perguntas) | Parecer escrito favorável sem ressalvas bloqueadoras |

---

## 12. Recomendações de Posicionamento

- **Território de marca:** *"Acompanhamento médico contínuo, acessível e sem julgamentos para energia, sono, cabelo, vida sexual e equilíbrio hormonal — para Ele e para Ela."*
- **Contra quem se posiciona:** Contra o descaso do convênio (5 minutos e "está tudo normal"), contra o elitismo da consulta particular de R$ 1.000+ e contra a armadilha das assinaturas opacas que prendem o cliente.
- **Identidade visual e tom:** Colorido, limpo, contemporâneo e humano (inspirado na energia editorial da Fit Feed/Brello/B-Life, fugindo do preto/dourado elitista da Soul8 e do bege farmacêutico confuso da Hims); temas distintos para Ele e Ela dentro do mesmo domínio; revisão prioritária do nome "RedePill" (`PEND-007`).

---

## 13. Recomendações de Produto e MVP (Visão Direcionadora para o PO)

- **Arquitetura de Lançamento em Ondas:**
  - **Onda 0 (Pré-lançamento obrigatório — Semanas 1–4):** Constituição PJ + Diretor Técnico + protocolo CRM + parecer jurídico (25 perguntas) + definição de naming/marca + escolha de prescritor SNCR + prontuário NGS2.
  - **V1 (MVP Comercial Seguro):** Domínio único Ele/Ela com **3 pilares fora das listas pesadas de controlados**: (1) **Queda Capilar**, (2) **Saúde Sexual**, (3) **Sono, Estresse & Hábitos (sem notificações azuis B1)**. Fluxo: Quiz motivacional (3 min) → Pré-autorização transparente → Avaliação médica (ao vivo na 1ª consulta até parecer) assistida por copiloto de bastidor (com opt-out) → Receita aberta ICP-Brasil → Acompanhamento contínuo via WhatsApp + Painel do Paciente.
  - **Fase 1B (Pós-parecer + SNCR validado):** Entrada estruturada de **TRT Clínica & Perimenopausa/Menopausa** (exame obrigatório pelo plano do paciente + vídeo obrigatório + painel colorido de biomarcadores + filtro anti-estética).
  - **Fase 2 (Pós-PMF e retenção comprovada):** **Emagrecimento/Metabólico (GLP-1 regularizado)**, clube de descontos em farmácias (sem rebate), integração API com wearables (Apple Health/Health Connect) e expansão B2B2C (academias).
  - **Fase 3 (Pós-gatilho de dados de retenção):** Avaliação de pulseira própria (sem SpO2/pressão, com HRV+temperatura, homologada Anatel).

---

## 14. Recomendações de Modelo de Negócio e Monetização

- **Estrutura de receita V1 (100% assinatura transparente, receita aberta):**
  - **Entrada / Avaliação Inicial (`HIPÓTESE` de teste):** **R$ 79 a R$ 99** (reembolsável 100% se o médico não indicar tratamento — padrão Ro/Brello/Joi; descontado/convertido na 1ª mensalidade se aprovado).
  - **Plano Mensal Flexível:** **R$ 129/mês** (sem fidelidade, cancelamento em 1 clique).
  - **Plano Trimestral / Anual Anti-Churn (Foco de Conversão):** **R$ 109/mês (trimestral)** ou **12x R$ 99/mês (anual)** — espelhando a lógica da Ro (`REF-021`) para neutralizar o churn "pegou a receita e saiu".
- **Remuneração médica V1 (Segura):** Pagamento por consulta/hora médica contratada na V1 (evitando violação do CEM até parecer), migrando para modelo de produtividade legalmente validado apenas após medir minutos/caso no piloto.
- **Exames:** Solicitados pelo médico da plataforma para realização pelo **próprio plano de saúde ou SUS** do paciente (custo zero de lab na V1).

---

## 15. Recomendações de Go-to-Market e Aquisição

- **Ordem disciplinada de canais (Anti-queima de caixa):**
  1. **Founder-Led Growth Orgânico (Renato + equipe Fit Feed):** Conteúdo educativo sobre sintomas reais (cansaço, sono, queda capilar, libido, perimenopausa), sempre revisado pelo guia de compliance CFM 2.336/2.333 e **sempre com médico/Diretor Técnico visível** (lição KINSYN).
  2. **Piloto B2B2C em Academia Parceira (Cellfit):** Oferta exclusiva de lançamento para alunos/colaboradores com tracking isolado de CAC e retenção (LGPD: dados apenas agregados ≥ 10 vidas).
  3. **WhatsApp Consultivo (Recuperação de Quiz & Retenção):** Humano real respondendo dúvidas comerciais/operacionais e conduzindo check-ins D+15 e D+30.
  4. **Mídia Paga Controlada (Meta/Google Search) — somente após payback validado:** Com zero pixel em páginas pós-quiz (LGPD) e verba liberada por etapas (*stage-gates*).
  5. **Indicação / Afiliados:** Apenas após parecer jurídico sobre CEM Art. 59.

---

## 16. Recomendações de Diferenciação Sustentável

No médio prazo (12–24 meses), tecnologia de teleconsulta vira commodity. Os **4 fossos defensáveis** que a RedePill deve construir progressivamente são:
1. **Confiança e Reputação (Marca + Selo RA1000 + Transparência Radical):** Difícil de copiar por incumbentes dependentes de renovação opaca ou venda casada de manipulados.
2. **Dados Longitudinais de Saúde do Paciente:** Histórico contínuo de exames (via convênio), sintomas, respostas de protocolo e (Fase 2) biometria de wearables, elevando o custo de troca genuíno (por valor, não por multa).
3. **Eficiência Clínica com IA Segura em Conformidade CFM 2.454:** Copiloto treinado em POPs brasileiros auditáveis, reduzindo custo por caso sem sacrificar segurança clínica.
4. **Distribuição Híbrida (Comunidade/Creator + Redes de Academias B2B2C):** CAC estruturalmente inferior ao D2C puro dependente de leilão de mídia paga.

---

## 17. Pontos que Exigem Decisão do Renato (e Sócios)

1. **`DEC-PEND-01` (Cronograma):** Aceitar formalmente adiar o lançamento comercial da 2ª quinzena de dez/2026 para **jan–fev/2027** para concluir CRM + Diretor Técnico + parecer jurídico?
2. **`DEC-PEND-02` (Advogada e Parecer):** Confirmar se a advogada é **Marina de Andrade** ou **Fernanda** e autorizar contratação imediata do parecer jurídico sobre as 25 perguntas críticas?
3. **`DEC-PEND-03` (Escopo V1):** Aprovar estreia faseada (**V1: Cabelo + Sexual + Sono sem B1**; **Fase 1B: TRT Clínica + Perimenopausa**; **Fase 2: GLP-1**), descartando definitivamente anabolizantes estéticos e IA oculta?
4. **`DEC-PEND-04` (Naming e Domínio Único):** Aprovar **domínio único Ele/Ela** e autorizar sprint com a Malu para avaliar troca do nome provisório **"RedePill"** por uma marca sem estigma cultural?
5. **`DEC-PEND-05` (Público e Preço):** Confirmar reposicionamento do ICP para **Classes C alta e B** com escada **Avaliação R$ 79–99 (reembolsável) + Mensal R$ 129 / Anual 12x R$ 99** (receita aberta, sem rebate de farmácia)?
6. **`DEC-PEND-06` (Lacunas de Input):** Enviar o **"Manuscrito"** (`PEND-001`), o link do "concorrente de R$ 150" (`LAC-002`), confirmar se Impulso+ é o "app do Fábio Gurgel" e validar abertura da Cellfit para piloto?

---

## 18. Lacunas e Limitações de Pesquisa

Conforme detalhado em `docs2.0/pesquisa/04_LACUNAS_EVIDENCIAS.md`:
- **`BLK-001`:** Delta de 7 dias no WhatsApp Web (`28/11–05/12/2026`, incluindo eventual envio do "Manuscrito") não acessível por bloqueio de conexão DevTools do navegador local.
- **`BLK-002` / `BLK-003` / `BLK-004`:** Login walls no Instagram, bloqueio anti-bot no Reclame Aqui/Reddit/Crunchbase (dados RA de Manual/Voy vêm de matérias pagas — não verificados independentemente) e telas internas de quizzes estrangeiros.
- **`LAC-004` a `LAC-009`:** Ausência de dados auditados de CAC/churn no Brasil, capacidade real por médico a medir em piloto, perfil de renda real da audiência do Renato, custos/prazos Anatel/Anvisa de hardware e regras CFN/CONFEF para Fase 2.

---

## 19. Conclusão Estratégica

A **RedePill** tem em mãos uma **tese vencedora — desde que passe por uma cirurgia estratégica imediata antes do lançamento**. O mercado brasileiro possui um vácuo genuíno para uma assinatura de saúde contínua multipilar Ele/Ela de R$ 99–129/mês baseada em transparência radical, exames pelo convênio, receita aberta e acompanhamento humano potencializado por IA nos bastidores. Tentar queimar etapas lançando sem CRM/Diretor Técnico, prometendo hormônios estéticos ou apostando em premissas não auditadas (1:2.000 pacientes/médico e rebate de 30%) destruiria o negócio antes mesmo de validar o produto. Executando com rigor regulatório, foco em C alta/B e disciplina de caixa, a RedePill pode construir uma das marcas de saúde digital mais defensáveis do Brasil.

---

## 20. Evidências e Fontes Utilizadas

- **Internas:** `docs/reuniao.md` (`REU-001..036`), `docs/briefing.md`, `docs/compilado-negocio.md`, `docs/referencias/00-referencias-whatsapp.md` (`WPP-001..036`), `docs/referencias/pesquisa/01..05` e `docs/referencias/analise/01..05`.
- **Fichas Produzidas:** `docs2.0/pesquisa/referencias/REF-001` a `REF-028` (28 fichas completas).
- **Fontes Primárias Externas (`EXT-001..008`):** CFM (Res. 2.314/2022, 2.333/2023, 2.336/2023, 2.454/2026, CEM 2.217/2018, Parecer 15/2026), Anvisa (RDC 1.000/2025, RDC 657/2022, RDC 973/2025, IN 360/2025, NT 12/2024, NT 200/2025), IBGE 2025, ANS set/2026, SEC Form 8-K Hims & Hers FY2025, sites oficiais `ro.co`, `functionhealth.com`, `superpower.com`, `liti.com.br`, `drconsulta.com`, `themensbrasil.com.br`, `wellhub.com`, `gsuplementos.com.br`.

---

## 21. Controle de Versão e Preparação para Auditoria Dupla

- **Versão atual:** `v1.0 — Pré-Auditoria` (cópia íntegra arquivada em `docs2.0/pesquisa/00_DOCUMENTO_CONSOLIDADO_v1_PRE_AUDITORIA.md`).
- **Próximo passo obrigatório (Fase 3.2 & 3.3):** Submeter esta versão `v1.0` a **auditoria independente real pelo Claude Opus** (`01_AUDITORIA_OPUS.md`) e **Red Team independente real pelo Claude Fable** (`02_AUDITORIA_FABLE.md`, sem ver a auditoria do Opus), seguido de arbitragem documentada em `docs2.0/governanca/03_LOG_REVISOES.md` e atualização para `v2.0 — Pós-Auditoria`.
