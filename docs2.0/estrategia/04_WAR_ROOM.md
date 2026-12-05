# 04 — War Room Estratégica (4 Rodadas · PO × Marketing × Vendas × Orquestrador)

- **Data:** 05/12/2026
- **Participantes Permanentes:**
  - **Agente 1 — Head of Product / PO (`head-product-po`):** Líder funcional sobre escopo, viabilidade clínica/regulatória e `CONTRATO_PRODUTO_GTM.md`
  - **Agente 2 — Head of Marketing & Growth (`head-marketing-growth`):** Posicionamento, aquisição, copy, LPs e GTM
  - **Agente 3 — Head of Sales & Revenue (`head-sales-revenue`):** Funis B2C/B2B2C, scripts, objeções, monetização e RevOps
  - **Chief AI Orchestrator (Rodada 4):** Arbitragem final, consolidação de conflitos e escalonamento de pendências humanas
- **Regra da War Room:** Debate genuíno baseado na leitura cruzada dos 18 documentos reais produzidos na Fase 4 — zero consenso artificial.

---

## 1. Síntese das Rodadas 1, 2 e 3 (Críticas Cruzadas Reais)

### Rodada 1 — Produto (`head-product-po`) Audita Marketing e Vendas
O PO auditou linha a linha `02_MARKETING.md`, `LANDING_PAGE_COPY.md`, `PLANO_GTM.md`, `03_VENDAS_PLAYBOOK.md`, `ESTRATEGIA_MONETIZACAO.md` e `MATRIZ_OBJECOES.md`, identificando **6 desvios concretos**:
1. **Desalinhamento do Piloto Cellfit (`PLANO_GTM.md` §4.1 vs. `BACKLOG` / `PLAYBOOK`):** Marketing colocou ativação da Cellfit no Mês 2 da V1, enquanto Produto e Vendas exigem pós-Parecer #10 e fila estabilizada (Mês 3–4 / Fase 1B).
2. **Paywall Indevido no Dossiê 180d (`LANDING_PAGE_COPY.md` A7/B6):** Marketing restringiu o Dossiê Clínico Portável ao plano Plus+. **Veto do PO:** a regra dos 180 dias (`CFM 2.314 Art. 6º §2º`, `RSK-009`) alcança todos os pilares crônicos — o dossiê precisa estar em **100% dos planos**.
3. **Promessa Ambígua de Vídeos Mensais (`LANDING_PAGE_COPY.md` A7 L89):** *"Reavaliações médicas programadas (M1, M2/ajuste, M3)"* pode ser lida como 3 vídeos em 90 dias com médico FEBRASGO, estourando o honorário médico. Precisa explicitar: *"1ª teleconsulta em vídeo + revisão de exames + retornos trimestrais + ajustes clínicos via WhatsApp Clínico"*.
4. **Risco Semântico `CFM 2.336` em Vendas (`03_VENDAS_PLAYBOOK.md` L99 e `MATRIZ_OBJECOES.md` `OBJ-E06`):** Uso da expressão *"pré-triagem gratuita"* → substituir por **"pré-triagem online de elegibilidade antes de qualquer pagamento"**.
5. **Jargão Interno e Ancoragem Fase 2 na LP (`LANDING_PAGE_COPY.md` A5/A10/C2):** Remover `"na V1"` e `"M1–M6"` da copy externa e não ancorar Fase 2 (Médico+Nutri+Treino) em R$ 199,90 quando a simulação de Vendas mostra piso real de R$ 229–249.
6. **Rastreabilidade & Micro-Verba:** Corrigir códigos `REF` na tabela do Playbook (`Manual` = `REF-017`, `Medleve/Omens` = `REF-018`, `Liti` = `REF-024`); validar subsídio corporativo Cellfit na Pergunta #10 do Parecer; manter Sprint 14d preferencialmente 100% orgânico.

### Rodada 2 — Marketing (`head-marketing-growth`) Questiona Produto e Responde a Vendas
Marketing desafiou Produto em **5 fricções críticas de conversão e escala** e respondeu ao risco `PC-01`/`PC-03` de Vendas:
1. **Preço Oculto até Pós-Triagem (`PRD §3.1`):** Esconder a faixa de preço até o fim do quiz atrai leads fora das Classes C alta/B e satura o WhatsApp Admin. Propôs tabela sóbria já na LP pública com checkout travado pós-pré-triagem.
2. **Abismo do Exame no Mês 1 (`PC-02`):** Sem entrega tangível no Dia 1 na Perimenopausa, o churn M1 dispara. Propôs **"Plano dos Primeiros 15 Dias"** + Diário 30s + Diretório de Labs Populares sem rebate como `Must-Have` V1.
3. **Estreia Sequenciada (`V1A → V1B +45d`):** Sob teto piloto de 50–150 novos/mês (`PC-06`), dividir entre 2 marcas simultâneas esmaga a significância estatística (25–75/marca).
4. **Rubrica Separada para Co-Rosto Clínico Feminino (`PC-01`):** Acumular Direção Técnica (gestão CRM) + gravação de 8–12 Reels/mês é irreal; propôs linha própria de **R$ 2,5k–4,5k/mês `[PREMISSA]`** (fee fixo educativo, zero comissão).
5. **Atribuição *First-Party* + CAPI Agnóstico:** Exigiu UTMs *first-party* internas + pergunta 1-clique pós-checkout no PRD + estudo jurídico na Pergunta #12 sobre 1 evento CAPI agnóstico.
- **Resposta a Vendas (`PC-01` / `PC-03`):** Assinou gatilho de revisão de criativos em 48h se elegibilidade cair <40%, bloco explícito *"O Que NÃO Fazemos"* na LP Ele, bloqueio determinístico pré-CRM para intenção estética e motor orgânico independente para Marca Ela (Co-Rosto + 8–12 micro-criadoras 40+ em cachê fixo) se IG Insights Renato tiver <25% mulheres 35+.

### Rodada 3 — Vendas (`head-sales-revenue`) Questiona Produto e Marketing
Vendas atacou pontos vitais de **margem, fechamento e retenção M1–M3**:
1. **Bug Matemático na Variante B da LP (`LANDING_PAGE_COPY.md` C2 / `EXP-S02`):** `R$ 89 entrada + R$ 59/mês` gera apenas **R$ 50,56/mês de ARPU líquido** em 6 meses — **margem negativa** frente ao custo variável da Perimenopausa (R$ 63–75/mês). Exigiu recalibragem imediata (≥ R$ 79/mês em pilares simples) e foco no **Híbrido A+C** (Ancoragem 2 tiers + Toggle Trimestral 3x sem juros com 10–12% economia) contra o "turismo de 1ª consulta" (`PC-07`).
2. **Rota de Escape na LP + Unificação da Cadência de Abandono:** Falta botão discreto *"Tirar dúvida administrativa no WhatsApp"* em Preços/FAQ (`A7/B6`), e a cadência passiva de Marketing (+4h/+48h) colidia com o SLA ativo de Vendas (≤ 30–120 min, D0–D+14).
3. **4 Elevações Obrigatórias no Backlog (`BACKLOG_PRIORIZADO.md`):**
   - Subir `US-030` (Diário 30s WhatsApp) de `Should` → `Must` V1 (prometido na LP e componente da NSM).
   - Subir `US-026` (Circuit Breaker > 72h úteis) de `Should` → `Must` V1 (protege SLA e evita chargebacks).
   - Criar `US-NEW-01` (`Must` V1): **Webhook de Abandono LGPD-Safe para CRM Admin** (apenas `Nome, WhatsApp, Opt-in, Marca, Etapa_Admin` — zero dado clínico).
   - Criar `US-NEW-02` (`Must` V1): **Plano dos Primeiros 15 Dias** no Portal + **Mockup PDF do Dossiê 180d no Dia 1** (entrega real até Mês 3).
4. **Prova Visual & FAQ Ele:** Adicionar na LP exemplos visuais do Calendário/Guia/Dossiê e incluir no FAQ Ele (`B7`) resposta ética para *"testosterona 380–450 + cansaço"* (`REU-005`).

---

## 2. Rodada 4 — Arbitragem Oficial do Chief AI Orchestrator (`ARB-01` a `ARB-12`)

| Código | Conflito / Questão | Partes | Decisão Arbitrada (Vinculante) | Responsável pela Atualização |
|---|---|---|---|---|
| `ARB-01` | **Variante B da LP (`R$ 89 + R$ 59/mês`) com margem negativa** | Vendas × PO/Mkt | **APROVADO RECALIBRAR:** Variante B no Sprint 14d passa para **`R$ 89 + R$ 79/mês` (restrito a pilares simples)**; desenho-alvo V1 converge para **Híbrido A+C** (Ancoragem 2 tiers `R$ 99,90 / R$ 149,90` com **Toggle Mensal vs. Trimestral 3x sem juros 10–12% off**, e gatilho automático do Plus+ para `R$ 169–179` se médicos FEBRASGO cotarem > R$ 130/ato). | PO (`CONTRATO`), Mkt (`LANDING_PAGE_COPY`), Vendas (`MONETIZACAO`) |
| `ARB-02` | **Estreia Simultânea vs. Sequenciada (`V1A → V1B +45d`)** | Mkt/Vendas × PO | **APROVADO SEQUENCIAMENTO OBRIGATÓRIO:** Chassi nasce 100% *multi-brand ready*, mas a estreia comercial ocorre em **V1A** (marca vencedora do Sprint 14d, preferência estratégica pela **Marca Ela** se Co-Rosto + ≥2 médicos climatério fecharem) → **V1B +45 dias depois** (com fila <48h e 0 incidentes DT). | PO (`ROADMAP`), Mkt (`PLANO_GTM`), Vendas (`PROCESSO`) |
| `ARB-03` | **Preço Visível na LP Pública vs. Oculto até Pós-Triagem** | Mkt/Vendas × PRD | **APROVADO PREÇO VISÍVEL COMO BASELINE:** Exibir tabela sóbria já na LP pública (dentro da `CFM 2.336`, sem adjetivos promocionais), mantendo checkout travado atrás da pré-triagem. `EXP-06` só pode rodar no M2+ mantendo piso explícito (*"a partir de R$ 99,90/mês"*). | PO (`PRD §3.1`), Mkt (`LANDING_PAGE_COPY`) |
| `ARB-04` | **Paywall do Dossiê Clínico Portável 180d no Plus+** | PO × Mkt | **VETO MANTIDO (100% DOS PLANOS):** Dossiê Portável 180d (`US-035`) é garantido em **todos os planos** (compliance `CFM 2.314`), com **mockup PDF pronto no Dia 1** para demo/LP e entrega produtiva obrigatória até o **Mês 3 da V1**. | PO (`BACKLOG`), Mkt (`LANDING_PAGE_COPY`) |
| `ARB-05` | **Elevação de 4 itens críticos a `Must-Have` V1** | Vendas/Mkt × PO | **APROVADO INTEGRALMENTE:** Sobem para `Must-Have` V1: **`US-030`** (Diário 30s WhatsApp), **`US-026`** (Circuit Breaker >72h úteis), **`US-NEW-01`** (Webhook Abandono LGPD-Safe para CRM Admin — zero dado clínico) e **`US-NEW-02`** (Plano dos Primeiros 15 Dias + Diretório Labs Populares sem rebate + Guia Prático de Farmácia + UTMs *first-party* + pergunta 1-clique pós-checkout). | PO (`PRD`, `BACKLOG`) |
| `ARB-06` | **Janela do Piloto Cellfit (M2 V1 vs. Fase 2)** | Mkt × PO/Vendas | **ARBITRADO EM 3 PASSOS:** (1) Conversa exploratória não-vinculante na Onda 0; (2) **Piloto controlado em 1 unidade Cellfit no Mês 3–4 / Fase 1B** *somente após* Parecer Pergunta #10 favorável + Retenção D30 saudável + fila <48h; (3) Escala B2B2C multiunidades na Fase 2 (`US-038`). | Mkt (`PLANO_GTM`), PO (`ROADMAP`), Vendas (`PROCESSO`) |
| `ARB-07` | **Rota WhatsApp na LP + Unificação de Cadência de Abandono** | Vendas × Mkt | **APROVADO:** Inserir botão secundário discreto *"Tirar dúvida administrativa no WhatsApp"* apenas nas seções de Preços e FAQ da LP; **unificar 100% da recuperação de SQLs abandonados sob SLA de Vendas (`≤ 30–120 min`, D0–D+14)**, removendo disparo duplicado de Marketing (+4h/+48h). | Mkt (`LANDING_PAGE_COPY`, `PLANO_GTM`), Vendas (`PROCESSO`) |
| `ARB-08` | **Precisão de Copy Clínica & Compliance Micro-Fixes** | PO/Mkt × Vendas/Mkt | **OBRIGATÓRIO EM TODOS OS DOCS:** (a) Trocar *"reavaliações M1/M2/M3"* por *"1ª teleconsulta em vídeo + revisão de exames + retornos trimestrais + WhatsApp Clínico"*; (b) Banir *"pré-triagem gratuita"* → **"pré-triagem de elegibilidade antes do pagamento"**; (c) Remover jargões internos `"V1/M1–M6"` da LP e remover âncora R$ 199,90 de Fase 2 (ajustar referência Fase 2 p/ R$ 229–249 `[HIPÓTESE]`); (d) Adicionar objeção *"testo 380–450 + cansaço"* no FAQ Ele; (e) Corrigir códigos `REF-017/018/024` no Playbook. | Mkt & Vendas (registrado na Matriz de Alinhamento `05_MATRIZ`) |
| `ARB-09` | **CAPI Server-Side Agnóstico vs. Risco FTC/LGPD** | Mkt × PO | **TRAVADO CONDICIONAL:** Proibido disparar CAPI a partir de domínio específico de marca feminina/masculina (permite inferência de saúde). Só poderá operar sob **domínio neutro da holding**, payload estritamente booleano e **aval explícito na Pergunta #12 do Parecer Jurídico**; sem aval, operamos 100% com UTMs *first-party* + pergunta 1-clique. | PO + Jurídico (Pergunta #12) |
| `ARB-10` | **Sprint 14d: 100% Orgânico vs. Micro-Impulsionamento** | PO × Mkt | **APROVADO ORGÂNICO FIRST:** Sprint 14d roda **100% orgânico nos primeiros 7 dias**; micro-verba (≤ R$ 500–1.000) só entra como fallback do Dia 8–14 se amostra < 150 visitas, mediante aprovação dos sócios e zero pixel no formulário. | Mkt (`PLANO_GTM`), Sócios |
| `ARB-11` | **Rubrica Separada de Co-Rosto Clínico Feminino (`PC-01`)** | Mkt/Vendas × Orçamento | **ESCALADO PARA DECISÃO DOS SÓCIOS (`DEC-PEND-03`):** Se o print real do IG Insights do Renato tiver `< 25%` mulheres 35+, incluir rubrica de **R$ 2.500–4.500/mês `[PREMISSA]`** (Médica Educadora / Co-Rosto + criadoras 40+ em fee fixo) no orçamento de Onda 0 / V1A. | Sócios (Ederson + Renato + Hélio) |
| `ARB-12` | **Protocolo de Glosa de Exames (`PC-02`) como Hard Gate** | Vendas × PO | **APROVADO COMO GATE DE GO-LIVE:** Testar 5 planos/labs no Sprint 14d; se houver glosa em ≥ 2 operadoras, o **Diretório de Labs Populares sem rebate** torna-se Hard Gate obrigatório de Go-Live antes de aceitar a 1ª paciente de Perimenopausa/Cabelo Feminino. | PO (`ROADMAP`), Operação |

---

## 3. Divergências Que Exigem Validação Humana / Dados Reais (Não Arbitráveis em Mesa)

1. **Escolha definitiva de `V1A` (Marca Ela vs. Marca Ele primeiro) e Naming Final com a Malu:** Depende 100% do print real do Instagram Insights do Renato (`LAC-005`), da taxa de intenção das 2 LPs no Sprint 14d e do fechamento de ≥2 médicos qualificados em climatério (`DEC-PEND-04/06`).
2. **Teto de Orçamento / Runway e Rubrica de Co-Rosto Feminino (`DEC-PEND-03`):** Sócios precisam aprovar formalmente o aporte inicial (**R$ 135k–245k** já contemplando eventual rubrica de Co-Rosto Feminino de R$ 2,5k–4,5k/mês) e aceitar o déficit operacional previsto nos primeiros 4–6 meses.
3. **Respostas das 32 Perguntas do Parecer Jurídico (`DEC-PEND-01`):** Especialmente **ANS (Lei 9.656/98)**, **180 dias presenciais** (se custeado, piso sobe para ≥R$ 149/mês), **Perimenopausa na V1 sem SNCR**, **CAPI em domínio neutro** e **contrapartida Cellfit**.
4. **Proposta de Nutrição/Treino já na V1 (`AUD-09` do Renato):** Os 3 agentes do Squad convergem unanimemente em **adiar Nutrição (CFN) e Treino (CONFEF) para a Fase 2** e usar **ancoragem clínica (modelo Hello Alpha)** na V1 — decisão final cabe ao Renato e sócios.
