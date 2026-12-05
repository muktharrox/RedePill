# Indicadores Comerciais, Painel RevOps & Rituais de Feedback

- **Projeto:** RedePill (Chassi Único — Arquitetura Multimarca **Ele & Ela**)
- **Versão:** `v2.1 — Alinhado 1:1 à North Star Metric do PO e aos Guardrails CFM 2.454 / OPUS / FABLE`
- **Responsável:** Agente 3 — Head of Sales & Revenue Operations
- **Regra de Integridade de Dados:** Nenhuma taxa de fechamento ou receita abaixo é apresentada como fato garantido — toda meta de referência está rotulada explicitamente como `[HIPÓTESE / META DE PILOTO]`, e todas as projeções financeiras partem do **ARPU Líquido Real (~R$ 89,70 no mix base)**.

---

## 1. Princípios Invioláveis de Revenue Operations em Saúde

1. **North Star Metric Compartilhada (PO + Marketing + Vendas):**
   > **Assinantes Ativos em Cuidado Longitudinal no Mês 3+ (Coorte Mensal Pura)** — total de pagantes ativos há ≥ 90 dias na coorte mensal (sem distorção de planos anuais `OPUS-06`) com ≥ 1 evento clínico válido nos últimos 45 dias.
2. **Proibição Absoluta de Meta de Prescrição (`CFM 2.454 Art. 19 §2º`, `RSK-004`, `RSK-017`):**
   - **JAMAIS** existem metas ou bônus comerciais (para vendedores, médicos ou sócios) baseados em *"taxa de aprovação de receita"*, *"volume de prescrições emitidas"* ou *"velocidade de consulta"*.
   - A taxa de prescrição é monitorada exclusivamente pelo **Diretor Técnico** como **guardrail ético** (alerta se > 95% persistente, para impedir comportamento de "carimbo automático").
3. **Remuneração Variável Comercial Ética (Se/Quando Houver Time B2C/B2B2C):**
   - O consultor administrativo B2C **não ganha comissão por consulta médica fechada sem critério de retenção** — eventual variável futura deve ser atrelada a **SLA de atendimento, nota de clareza/CSAT, zero violação de compliance e retenção D90**, nunca a "empurrar plano".

---

## 2. Painel de KPIs — Frente 1 (Core V1: B2C WhatsApp Consultivo)

*Todos os indicadores abaixo devem ser segmentados obrigatoriamente por **Marca (Ele vs. Ela)**, **Canal de Origem** e **Plano (Essencial vs. Plus+ / Mensal vs. Trimestral)**.*

| Categoria | Indicador (KPI) | Fórmula Operacional | Meta Piloto V1 `[HIPÓTESE / META DE PILOTO]` | Gatilho Vermelho (Ação Obrigatória) |
|---|---|---|---|---|
| **Topo / Qualidade** | Taxa de Elegibilidade na Pré-Triagem (`RSK-012`) | `Elegíveis / Total que iniciaram Pré-Triagem` | **55% a 75%** | `< 40%` → Alerta imediato para Marketing revisar copy/segmentação (excesso de demanda inelegível/estética). |
| **Conversão Self-Serve** | Conversão Direta Checkout (Elegível → Pago) | `Pagantes diretos / Elegíveis na Pré-Triagem` | **25% a 40%** | `< 18%` → Auditar UX do checkout, clareza de preço/exames à parte e opções de pagamento (Pix/Cartão). |
| **Eficiência Concierge** | Tempo de 1ª Resposta WhatsApp Admin (SQL) | Mediana e P90 em horário comercial (seg–sex 08–19h, sáb 09–13h) | **Mediana ≤ 30 min · P90 ≤ 2h úteis** | `P90 > 4h úteis` → Revisar alocação de turno e priorização SQL > MQL. |
| **Recuperação B2C** | Win-Rate de Recuperação de Checkout (SQL → Pago) | `SQLs recuperados em D0–D14 / Total SQLs elegíveis abordados` | **15% a 28%** | `< 10%` → Auditar transcrições das últimas 20 conversas + matriz de objeções. |
| **Recuperação B2C** | Win-Rate de Recuperação de Pré-Triagem (MQL → Pago) | `MQLs convertidos / Total MQLs com opt-in abordados` | **5% a 12%** | `< 3%` → Simplificar pré-triagem com Produto (atrito de formulário). |
| **Mix & Ancoragem** | Share do Plano Completo / Plus+ (ou Ciclo Trimestral) | `Novos pagantes Plus+ / Total novos pagantes` | **≥ 45% a 55%** (Marca Ela: **≥ 65%**) | `< 30%` → ARPU líquido cai para zona de risco (~R$ 78); revisar página de planos. |
| **Capacidade Clínica** | Tempo até 1ª Teleconsulta Vídeo (**Circuit Breaker**) | Intervalo entre pagamento confirmado e 1ª consulta | **48h a 72h úteis** | **`> 72h úteis` → PAUSA IMEDIATA de mídia paga + ativar Lista de Espera.** |

---

## 3. Painel de KPIs — Frente 2 (Piloto Controlado Fase 1B/2: B2B2C Academias / Cellfit)

| Categoria | Indicador (KPI) | Fórmula Operacional | Meta Piloto `[HIPÓTESE / META DE PILOTO]` | Trava Legal / Operacional |
|---|---|---|---|---|
| **Pipeline** | Contas Qualificadas (BANT + MEDDIC ≥ 14/20) | Número de redes/unidades com Champion + Economic Buyer validados | **3 a 5 redes em pipeline** (Piloto #1: **Cellfit**) | Proibido avançar conta que exige comissão por aluno (`CEM Art. 59`). |
| **Conversão B2B2C** | Win-Rate Proposta → Piloto Assinado | `Pilotos assinados / Propostas enviadas pós-MEDDIC` | **25% a 35%** | Toda minuta exige aprovação jurídica + DT (Pergunta #10). |
| **Ciclo de Venda** | Tempo Médio Descoberta → Início do Piloto | Dias corridos entre 1ª reunião SPIN e Go-Live na unidade | **30 a 45 dias** | Inclui aprovação de comunicação interna pelo DT (CFM 2.336). |
| **Receita Corporativa** | Receita Fixa de Patrocínio/Benefício por Unidade | Valor mensal fixo contratado (sem vínculo por prescrição) | **R$ 1.500 a R$ 4.000/mês/unidade** | 100% desvinculado de volume de receitas médicas. |
| **Adoção (LGPD-Safe)** | Taxa de Adesão Agregada de Alunos (90d) | `Vidas ativas originadas da unidade / Base ativa da unidade` | **4% a 10% em 90 dias** | **Piso LGPD Art. 11 §4:** Relatório à academia exibido **APENAS se ≥ 10 vidas ativas**, contendo zero dado clínico! |

---

## 4. Painel Econômico, Cohorts & Guardrails de Risco (Visão Sócios)

| Dimensão | Indicador | Meta / Faixa Alvo | Referência Vinculante | Gatilho Vermelho |
|---|---|---|---|---|
| **Receita Real** | ARPU Bruto vs. **ARPU Líquido Real** | Bruto **≥ R$ 113,50** · Líquido **≥ R$ 89,70** *(alvo Ancoragem A: R$ 100+)* | `OPUS-01`, `00_DOCUMENTO_CONSOLIDADO.md` 5.1 | Líquido `< R$ 80,00` → revisão urgente de mix/tabela. |
| **Margem** | Margem de Contribuição Unitária | **+R$ 31,70 a +R$ 45,37/ativo/mês** *(35%–51%)* | `DEC-012`, `01_PRODUTO_PO.md` 3.2 | `< R$ 25,00` → congelar aquisição paga; auditar ato médico/suporte. |
| **Eficiência Aquisição** | CAC Blended & CAC Mídia Paga | **R$ 65 a R$ 120** (Blended) | `OPUS-08`, `CONTRATO_PRODUTO_GTM.md` 4.1 | **Payback > 3,0 meses** → *stage-gate* trava escala de mídia paga! |
| **Retenção Real (`OPUS-06`)** | Churn Mensal (Coorte Mensal Pura) | **≤ 12% a 16%/mês** (Retenção M3 **≥ 60%**; Perimenopausa **≥ 70%**) | `OPUS-06`, `RSK-008` | Retenção M3 `< 45%` → parar mídia; auditar `PC-02` (exames) e `PC-12` (farmácia). |
| **Retenção Ciclo Maior** | Renovação Coorte Trimestral / Anual | Renovação D90 **≥ 65%** `[HIPÓTESE]` | `FABLE-01` | `< 50%` → revisar entrega de valor M2–M3 e Dossiê 180d. |
| **Reembolso & Atrito** | Taxa de Reembolso Pré-Triagem / CDC 7d | **< 4%** sobre checkouts iniciados `[HIPÓTESE]` | `DEC-013`, `FABLE-06` | `> 8%` → desalinhamento entre anúncio/LP e regras do checkout. |
| **Risco Financeiro** | Chargeback & Queixas de Cobrança | **Chargeback < 1,5%** · **0 queixa** de renovação oculta | `REF-017`, `OPUS-06` | `> 2,5%` → auditoria imediata de aviso D-3 e clareza de fatura neutra. |
| **Sustentabilidade** | Distância para Break-even Operacional | Meta operacional: cruzar **500 a 880 ativos** dentro do runway (R$ 120k–220k) | `DEC-PEND-03`, `OPUS-07` | Burn mensal acima do orçamento sem crescimento proporcional de ativos M3+. |

### 4.1. Marcos de Escala Ano 1 (Projeção Transparente `[HIPÓTESE]` — Base ARPU Líquido R$ 89,70)
- **Conservador (M12):** 500 ativos → MRR Líquido ~**R$ 44,8k** · ARR run-rate líquido ~**R$ 538k** (cruzando piso do break-even).
- **Base (M12):** 1.200 ativos → MRR Líquido ~**R$ 107,6k** · ARR run-rate líquido ~**R$ 1,29M**.
- **Otimista (M12 — com Fase 1B TRT + Perimenopausa + Piloto Academias):** 2.500 ativos → MRR Líquido ~**R$ 224k** · ARR run-rate líquido ~**R$ 2,69M**.

---

## 5. Rituais Semanais de Feedback (Vendas → Marketing → Produto → Diretor Técnico)

Para evitar que Vendas, Marketing e Produto operem em silos — e para detectar cedo qualquer ponto cego (`PC-01..14`) — implanta-se a **Reunião Semanal de Revenue & Qualidade (Toda Segunda-feira, 45 minutos exatos)**:

### Pauta Fechada (45 Minutos)
1. **Min 00–10 · Saúde do Funil & Circuit Breakers (Head of Sales / RevOps):**
   - Novos pagantes na semana (Ele vs. Ela) vs. teto piloto (50–150/mês).
   - Tempo até 1ª teleconsulta (verde ≤ 72h / vermelho > 72h) e SLA WhatsApp Admin (≤ 2h) vs. Clínico (≤ 8h).
   - CAC Blended, Payback e Mix Essencial vs. Plus+.
2. **Min 10–20 · Voz do Cliente & Top 3 Motivos de Perda (Vendas → Marketing & Produto):**
   - Ranking semanal dos códigos `B2C-01..09` e `B2B-01..05`.
   - Leitura de **3 objeções literais novas** (anonimizadas, sem dados clínicos) ouvidas no WhatsApp Admin.
   - *Output para Marketing:* Quais criativos estão atraindo público inelegível (`B2C-04` estética/bomba → ajuste imediato) ou confuso sobre remédios à parte (`B2C-02`).
   - *Output para Produto:* Quais travas operacionais estão gerando abandono ou churn M1 (ex.: glosa no convênio X `PC-02`, recusa de QR Code na farmácia Y `PC-12`).
3. **Min 20–30 · Coortes de Retenção M1–M3 & Pós-Venda (PO + RevOps):**
   - Evolução da North Star Metric (Ativos M3+ na coorte mensal pura), adesão ao Diário 30s e taxa de conclusão de exame + 1ª conduta em 30d.
   - Status de cancelamentos D-3 e motivos reais reportados pós-1-clique.
4. **Min 30–40 · Auditoria de Compliance Comercial & Clínico (Diretor Técnico):**
   - Amostragem de **10 conversas aleatórias** do WhatsApp Administrativo (verificação de 0 violações da Lista Vermelha e 0 orientações clínicas por leigos).
   - Revisão de fila de peças/scripts novos aguardando aprovação (SLA 24–48h).
5. **Min 40–45 · Decisões da Semana (máximo 3 ações com Dono e Prazo):**
   - Registro no Log de Decisões e atualização da Matriz de Objeções caso surja objeção recorrente nova.

---

## 6. Arquitetura Enxuta de CRM & Instrumentação LGPD-Safe (V1)

> **Princípio de Arquitetura (`VETO #7`, `RSK-007`, `DEC-011`):** **NÃO** comprar CRM enterprise caro (Salesforce/HubSpot Enterprise) na V1 e **NUNCA** misturar dados clínicos no CRM comercial.

- **Separação Estrita de Bancos:**
  - **Prontuário Eletrônico NGS2 (Clínico):** Guarda 100% das respostas da pré-triagem, exames, notas SOAP, receitas ICP-Brasil e logs da Fila Clínica (guarda legal de 20 anos). Acesso exclusivo de profissionais de saúde habilitados e DT.
  - **CRM Administrativo Enxuto (Comercial — ex.: Pipedrive / Kommo / RD CRM plano básico integrado à API oficial WABA):** Armazena exclusivamente: `ID_Anonimo_Usuario`, `Nome`, `Telefone/Email`, `Marca (Ele/Ela)`, `UTM_Origem_Generico`, `Etapa_Funil_Admin`, `Plano_Escolhido`, `Status_Pagamento`, `OptIn_WhatsApp`, `Codigo_Motivo_Perda`. **Zero campo de sintoma, doença, exame ou medicamento!**
- **Rastreamento de Marketing Sem Violação LGPD (`VETO #7`):**
  - Páginas institucionais abertas (topo): analytics/mídia padrão permitidos.
  - **A partir da Tela 1 da Pré-Triagem em diante:** **ZERO** Meta Pixel, Google Ads Tag, TikTok Pixel, Hotjar ou Clarity. Conversões de pagamento enviadas exclusivamente via **evento server-side (CAPI) genérico** (`Purchase` com valor agregado, **sem** nome do pilar, sintoma ou condição médica no payload!).
