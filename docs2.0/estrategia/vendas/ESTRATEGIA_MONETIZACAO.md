# Estratégia de Monetização, Precificação, Ancoragem & Teste Sprint 14d

- **Projeto:** RedePill (Chassi Único — Arquitetura Multimarca **Ele & Ela**)
- **Versão:** `v2.1 — Construída Sobre Unit Economics Honesto (OPUS-01, FABLE-02, DEC-012, DEC-013, DEC-014)`
- **Responsável:** Agente 3 — Head of Sales & Revenue Operations
- **Trava Vinculante (`DEC-014`):** **PROIBIDO travar tabela final de preços antes do Sprint de Evidência de 14 dias.** Todos os números de conversão, mix e custos operacionais abaixo estão classificados explicitamente como `[FATO]`, `[PREMISSA DE MODELAGEM]` ou `[HIPÓTESE / META DE PILOTO]`.

---

## 1. Fundação Econômica Honesta (O Ponto de Partida Real)

A auditoria dupla (`OPUS-01`, `FABLE-02`) eliminou a ilusão da v1.0 ("ARPU líquido de R$ 119" + médico por hora fixa) e estabeleceu a base financeira inviolável sobre a qual toda a monetização é desenhada:

### 1.1. Cascata do ARPU Líquido Real (Mix Base de Referência)
| Linha Financeira | Valor [PREMISSA] | Base / Justificativa |
|---|---:|---|
| **ARPU Bruto (Mix Base)** | **R$ 113,50** | 40% Mensal R$ 129 + 25% Trimestral R$ 109/mês + 35% Anual R$ 99/mês (`00_DOCUMENTO_CONSOLIDADO.md` 5.1) |
| (−) Tributos (~14% Lucro Presumido) | −R$ 15,89 | A confirmar regime ótimo Simples/Fator R com Capitol (`LAC-011`) e transição IBS/CBS 2027 (`WPP-058`) |
| (−) Gateway + Antecipação (~4%) | −R$ 4,54 | Taxas cartão recorrente/parcelado e Pix |
| (−) Estornos / Chargebacks / Arrependimento (~3%) | −R$ 3,40 | Inclui arrependimento 7d CDC pré-consulta + chargeback alvo < 1,5% |
| **(=) ARPU Líquido Real** | **R$ 89,67 (~R$ 89,70)** | **79,0% do ARPU Bruto** — base única permitida para cálculo de margem e CAC |

### 1.2. Margem de Contribuição Unitária (Remuneração Variável por Ato — `DEC-012`)
- **Por que hora fixa quebra o negócio (`OPUS-01`):** Pagar R$ 100–150/h × 160h (R$ 16k–24k/mês) com 150–200 pacientes gera margem negativa de **−R$ 10 a −R$ 90/paciente**.
- **Estrutura obrigatória V1 (`DEC-012`):** Remuneração variável **por ato clínico concluído** (reduz ociosidade e risco trabalhista STF Tema 1.389 `RSK-018`):
  - Ato médico diluído (média 6 meses): **−R$ 28,33 a −R$ 38,00/mês** *(1ª consulta R$ 50 ÷ 6 = R$ 8,33 + 1 retorno/bimestre R$ 20 = R$ 10 + revisão de exame/ajuste = R$ 10)* `[PREMISSA — validar com 10 médicos no Sprint 14d, atenção especial a PC-14]`.
  - Operação WhatsApp (Admin + escalonamento): **−R$ 10,00 a −R$ 12,00/mês** `[PREMISSA]`.
  - Infraestrutura tech (NGS2 + ICP-Brasil + Doctor Wise): **−R$ 6,00 a −R$ 8,00/mês** `[PREMISSA]`.
  - **(=) Margem de Contribuição Unitária (sem presencial custeado):** **+R$ 31,70 a +R$ 45,37/ativo/mês (35,3% a 50,6% sobre ARPU Líquido)**.
- **Equilíbrio e Travas de Caixa (`DEC-PEND-03`, `OPUS-07/08`):**
  - Custo fixo V1 `[PREMISSA]`: **R$ 18.000 a R$ 28.000/mês** (DT + jurídico/contábil + suporte fixo + ferramentas/RC + conteúdo).
  - **Break-even Operacional:** **~500 a 880 assinantes ativos**.
  - **Vida Média Alvo (Coorte Mensal Pura):** **6 a 8 meses** `[HIPÓTESE]` → **LTV de Contribuição = R$ 190 a R$ 360**.
  - **Teto de CAC Vinculante:** **R$ 65 a R$ 120** (exige **Payback ≤ 3 meses** e **LTV/CAC ≥ 3:1**).

---

## 2. Efeito Ancoragem (`AUD-05`, `AUD-09`, `WPP-053` + `IMG-15` Hello Alpha)

### 2.1. A Tese de Ancoragem do Renato vs. A Armadilha de Margem da V1 (`PC-10`)
- **`[FATO — WPP-053, AUD-05]`:** Renato trouxe duas intuições comerciais de altíssimo valor:
  1. **Âncora Externa (Particular Presencial):** Pacientes de medicina integrativa/especializada gastam **≥ R$ 800 a cada 3 meses** (~R$ 267/mês só de consulta) — portanto, qualquer programa contínuo **abaixo de R$ 200/mês** (regra de 1/4 da consulta de R$ 600–800) ancora como fortemente vantajoso para as Classes C alta e B.
  2. **Âncora Interna (2 a 3 Planos):** Apresentar mais de 1 tier desloca a escolha do cliente de *"eu compro ou não compro?"* para *"qual plano faz mais sentido para mim?"*, puxando o ARPU médio para o plano do meio ("Mais Popular").
- **`[FATO — AUD-09]` vs. `[ALERTA CRÍTICO — PC-10, DEC-006]`:** Em `AUD-09` (`03/12 12:18`), Renato propôs rechear os planos de R$ 149,90 e R$ 199,90 com **Nutricionista (CFN)** e **Personal Trainer / Treino (CONFEF)**. **Do ponto de vista de RevOps/Unit Economics, fazer isso na V1 é fatal:**
  - A R$ 149,90 brutos (**R$ 118,42 líquidos**), pagar médico (~R$ 35–45/mês diluído) + nutricionista (~R$ 35–50/ato) + suporte/tech (~R$ 18–20) reduz a margem para **R$ 3 a R$ 30/mês** — destruindo o payback e ainda travando a Onda 0 com 2 novos conselhos regulatórios (`CFN` e `CONFEF`).

### 2.2. A Solução Comercial Vencedora: Ancoragem Clínica 100% Médica (Estilo Hello Alpha `IMG-15`)
A imagem `IMG-15` enviada pelo próprio Renato (`Hello Alpha`: `Basic US$ 29` para condições simples vs. `Plus+ US$ 79 "Most Popular"` incluindo menopausa, hormônios e saúde mental) prova que **a ancoragem mais lucrativa na V1 é 100% clínica**, diferenciando os planos por **complexidade do pilar e cadência de acompanhamento**:
- **Tier 1 — Essencial (Âncora de Entrada — ~R$ 99,90/mês `[EM TESTE]`):** 1 pilar de menor complexidade clínica (Queda Capilar Masculina/Simples, Saúde Sexual ou Sono/Hábitos sem controlados), 1ª teleconsulta por vídeo + revisões trimestrais + Diário 30s + Fila Clínica padrão.
- **Tier 2 — Completo / Plus+ (Âncora "Mais Popular" — ~R$ 149,90/mês `[EM TESTE]`):** Acesso a **Perimenopausa & Saúde Feminina** (que demanda consulta mais longa e médico capacitado FEBRASGO `PC-14`) **OU** acompanhamento de **múltiplos pilares integrados** (ex.: Sono + Cabelo + Sexual), revisão contínua de exames + retornos bimestrais + prioridade de agenda e SLA prioritário no WhatsApp Clínico.
- **Tier 3 — Longitudinal Integrado (Apenas Fase 2 — R$ 199,90–249,90/mês `[PROJEÇÃO FASE 2]`):** Na LP de teste do Sprint 14d pode aparecer como opção **"Em breve — Lista de Interesse (Fase 2: Médico + Nutrição CFN + Treino CONFEF)"** para medir demanda real sem quebrar o escopo nem a margem da V1!

> **Alerta de Compliance sobre Vídeo (`AUD-09` vs. `CONTRATO_PRODUTO_GTM.md` 4.1):** **JAMAIS** usar "consulta por vídeo" como diferencial pago exclusivo do plano caro se o parecer jurídico (`DEC-PEND-01` Pergunta #3) ou a segurança clínica (Perimenopausa) exigirem vídeo obrigatório na 1ª consulta. O diferencial do Plus+ deve ser **escopo de complexidade clínica + cadência de retornos/exames**, nunca redução de segurança médica no plano de entrada.

---

## 3. Comparação Quantitativa dos 3 Modelos de Preço em Teste no Sprint 14d (`DEC-014`)

Todos os cálculos abaixo assumem deduções de **−21%** (`ARPU Líquido = 79% do Bruto`) e vida média de referência de **6 meses** `[PREMISSA DE MODELAGEM]`:

| Dimensão | **Modelo A — Ancoragem Clínica V1 (Hello Alpha)** `[RECOMENDADO PO + VENDAS]` | **Modelo B — Entrada + Continuidade Leve (`FABLE-01`)** | **Modelo C — Ciclo Clínico Trimestral (`FABLE-01` / `OPUS-02`)** |
|---|---|---|---|
| **Estrutura de Oferta** | **Essencial:** R$ 99,90/mês (1 pilar simples)<br>**Plus+ ("Mais Popular"):** R$ 149,90/mês (Perimenopausa ou multipilar) | **Avaliação Inicial:** R$ 89,00 (pagamento único)<br>**Acompanhamento Contínuo:** R$ 54,90/mês (M2 em diante) | **Ciclo Essencial 90d:** R$ 269 (3x R$ 89,67)<br>**Ciclo Plus+ 90d:** R$ 389 (3x R$ 129,67) |
| **Mix Hipotético `[HIPÓTESE]`** | 45% Essencial / 55% Plus+ | 100% na trilha única (média 6 meses) | 45% Essencial / 55% Plus+ |
| **ARPU Bruto Mensal Equiv.** | **R$ 127,40** | **R$ 60,58** *(R$ 363,50 ÷ 6m)* | **R$ 111,67** *(R$ 335 ÷ 3m)* |
| **ARPU Líquido Real (−21%)** | **R$ 100,65** | **R$ 47,86** | **R$ 88,22** |
| **Custo Variável Médio/Mês `[PREMISSA]`** | R$ 52,00–64,00 *(reflete ato Perimenopausa maior no Plus+)* | R$ 44,33–58,00 | R$ 48,00–60,00 |
| **Margem Contrib. Unitária/Mês** | **+R$ 36,65 a +R$ 48,65** *(36%–48%)* | **−R$ 10,14 a +R$ 3,53** *(INVIÁVEL NA PERIMENOPAUSA!)* | **+R$ 28,22 a +R$ 40,22** *(32%–46%)* |
| **Proteção contra Turismo M1 (`PC-07`)** | **Média** (exige calendário M1–M3 forte ou incentivo trimestral) | **Alta no M1** (taxa de entrada R$ 89 paga 1ª consulta), mas **colapsa margem do M2–M6** | **Muito Alta** (espelha ciclo clínico real de 90d: avaliação + exame + ajuste) |
| **Fricção na Conversão (Checkout)** | **Baixa–Média** (mensalidade clara, escolha intuitiva) | **Muito Baixa** (vence Medleve R$ 69 no psicológico) | **Média–Alta** (exige limite no cartão para 3x) |
| **Veredito Técnico de Vendas** | **Candidato #1** — maximiza ARPU líquido e absorve custo médico da Perimenopausa (`PC-14`). | **Atenção Matemática:** Só fecha conta se a mensalidade pós-entrada for **≥ R$ 79–89/mês** (não R$ 49–59!). Testar versão corrigida (`R$ 89 + R$ 79/mês`) se incluir no Sprint 14d. | **Candidato #1B (Híbrido Ideal):** Combinar **Modelo A + Opção Trimestral com 10%–12% de economia** no checkout! |

> **DESCOBERTA CRÍTICA DE REVOPS PARA A WAR ROOM (SOBRE O MODELO B `FABLE-01`):** A simulação acima prova matematicamente que **Avaliação R$ 79–99 + Continuidade R$ 49–59/mês NÃO fecha a conta** com os custos variáveis reais da V1 (R$ 44–58/mês), gerando ARPU líquido médio de apenas **~R$ 48/mês** em 6 meses (margem próxima de zero ou negativa). **Recomendação Comercial:** No Sprint 14d, testar o Modelo B apenas na versão recalibrada (**Avaliação R$ 89 + Continuidade R$ 79–89/mês** → ARPU líquido 6m de ~R$ 66–71, restrito a pilares simples), concentrando o foco principal no **Híbrido A+C (Ancoragem Clínica 2 Tiers com ciclo Mensal vs. Trimestral)**.

---

## 4. Análise de Sensibilidade (5 Stress Tests Obrigatórios)

Antes de assinar qualquer preço pós-Sprint 14d, a liderança precisa enxergar exatamente onde o modelo quebra:

| Cenário de Stress | Variável Alterada | Impacto no ARPU Líquido / Margem | Regra de Gatilho Automático (Decisão Pré-Travada) |
|---|---|---|---|
| **Stress 1 — Regra dos 180d Presenciais Custeada pela Empresa (`RSK-009`)** | Custo de consulta presencial semestral pago pela RedePill (+R$ 25 a R$ 35/ativo/mês) | Margem no mix base cai de +R$ 31–45 para **+R$ 6 a +R$ 20/mês** (payback estoura > 6m) | **Cláusula de Piso Automático (`CONTRATO_PRODUTO_GTM.md` 4.1):** Se o parecer obrigar presencial custeado, o piso de assinatura sobe imediatamente para **≥ R$ 149/mês** (ou coparticipação transparente do paciente no presencial). |
| **Stress 2 — Remuneração Médica de Perimenopausa Mais Alta (`PC-14`)** | Médicos capacitados em climatério/FEBRASGO cobrarem **R$ 90–120 na 1ª consulta** (vs. R$ 40–55 generalista) | Custo médico diluído no Plus+ sobe para ~R$ 45–55/mês (total variável ~R$ 65–75) | **Blindado pelo Tier Plus+ R$ 149,90** (líquido R$ 118,42 → margem segue saudável em **+R$ 43–53/mês**). **Proibido** vender Perimenopausa no Tier Essencial R$ 99,90! |
| **Stress 3 — Concentração Adversa no Essencial (`CONTRATO_PRODUTO_GTM.md` 4.1)** | 85%–100% dos pagantes escolhendo o Tier Essencial R$ 99,90 | ARPU Líquido cai para **R$ 78,92**; margem encolhe para **+R$ 21 a +R$ 34/mês**; break-even sobe para **~900–1.300 ativos** | Reajustar Essencial para **R$ 109–119/mês** ou migrar Essencial para **Ciclo Trimestral mínimo (R$ 299 / 3x R$ 99,67)** para garantir payback. |
| **Stress 4 — Regime Tributário & Reforma 2027 (`LAC-011`, `WPP-058`)** | Carga tributária variando de **~10% (Simples Fator R)** a **~17% (Lucro Presumido + transição IBS/CBS)** | Cada +3 p.p. de imposto reduz **~R$ 3,40/ativo/mês** direto da margem de contribuição | Validar planejamento tributário oficial com Capitol na Onda 0 antes de definir tabela final. |
| **Stress 5 — "Turismo de 1ª Consulta" (`PC-07`)** | 40% dos assinantes mensais cancelando no Dia 25 após 1ª consulta + exames + receita | Prejuízo líquido por turista: recebe R$ 79–118 líquido, gasta R$ 50–100 médico + R$ 80 CAC = **−R$ 50 a −R$ 60/turista** | Ativar imediatamente incentivo comercial para **Ciclo Clínico Trimestral (3x sem juros)** ou taxa de avaliação inicial transparente + reforço do pós-venda M1 (`PC-02`). |

---

## 5. Evolução da Monetização por Fase (Roadmap de Receita)

| Fase | Fontes de Receita Permitidas | Fontes ESTRITAMENTE PROIBIDAS |
|---|---|---|
| **V1 (Go-Live Controlado)** | 100% Assinatura Clínica Médica B2C (Marca Ele & Marca Ela — 4 Pilares Opção A Limpa). Mix alvo: Ancoragem Clínica 2 tiers (Mensal + Trimestral transparente). | Rebate/comissão de farmácia, venda de fármacos, comissão de afiliados/indicação (tipo Nivo 20%), comissão por aluno em academia, Nutrição/Treino, GLP-1, TRT. |
| **Fase 1B** *(Pós-SNCR + Retenção M3 ≥ 60%)* | Entrada de **TRT Clínica (C5)** e **Saúde Mental/Sono C1** posicionados obrigatoriamente no **Tier Plus+ (≥ R$ 149,90–169,90/mês)** pela maior exigência clínica e vídeo obrigatório + **Piloto B2B2C Cellfit** via **Patrocínio/Benefício Corporativo Fixo** (ex.: R$ 2.000–5.000/mês por unidade/pacote de subsídio `[HIPÓTESE]`). | Qualquer comissão por vida/paciente para academias sem parecer escrito favorável (`CEM Art. 59`). |
| **Fase 2** *(Pós-Break-even ~500–880 ativos)* | **Tier 3 Integrado (R$ 199,90–249,90/mês `[PROJEÇÃO]`):** Médico + Nutrição (CFN) + Treino (CONFEF) com margem validada; **Metabólico/GLP-1** (receita aberta, fármaco registrado Anvisa); **Clube de Desconto Farmácia sem rebate** (valor de retenção, não margem); expansão B2B2C corporativo. | Manipulados de GLP-1 irregulares (`NT Anvisa 200/2025`), rebate oculto de farmácia. |

---

## 6. Política Comercial de Reembolso, Renovação e Cancelamento (CDC + Ética Médica)

> **Princípio Anti-Predatório (`DEC-013`, `OPUS-06`, `REF-017`):** O custo de 1 reclamação viral de "cobrança escondida" no Reclame Aqui ou chargeback acima de 2,5% destrói mais CAC do que qualquer retenção forçada jamais salvaria.

1. **Reembolso 100% Integral (Automático em até 5 dias úteis):**
   - **(a) Inelegibilidade na Pré-Triagem:** Usuário bloqueado antes de qualquer pagamento (ou reembolsado 100% caso haja pré-autorização).
   - **(b) Arrependimento CDC Art. 49 (7 dias corridos):** Garantido integralmente **desde que a 1ª teleconsulta ainda não tenha sido realizada**.
2. **Após Teleconsulta Realizada (Blindagem Ética `FABLE-06`, `RSK-004`):**
   - O ato médico de avaliação foi efetivamente prestado. **Não há reembolso condicionado à emissão ou negativa de receita.** Esta cláusula aparece em caixa de destaque (checkbox explícito) antes do botão "Pagar".
3. **Renovação & Cancelamento sem Fricção:**
   - **Aviso D-3 Obrigatório:** Envio automático por WhatsApp e e-mail **3 dias corridos antes** de toda cobrança recorrente.
   - **Plano Mensal:** Cancelamento em **1 clique** no Portal do Paciente (zero ligação, zero formulário obrigatório). O acesso permanece ativo até o último dia do ciclo pago.
   - **Planos Trimestrais / Anuais (CDC):** Arrependimento 100% em 7 dias pré-consulta; após 7 dias, cancelamento disponível no portal com cálculo **pró-rata transparente** (deduzindo exclusivamente os meses/atos já utilizados, sem multa abusiva — redação final travada na Pergunta #8 do parecer `DEC-PEND-01`).

---

## 7. Desenho Operacional do Teste de Preço do Sprint de 14 Dias (`DEC-014`)

> **Trava Absoluta:** **ZERO cobrança real** no Sprint 14d! O teste usa **LP de Intenção (Fake Door Ético / Lista de Interesse)** deixando explícito no clique final: *"Estamos finalizando o lançamento da clínica com registro no CRM. Deixe seu e-mail/WhatsApp para entrar na lista prioritária e responder a 3 perguntas rápidas."*

### 7.1. Protocolo do Experimento (14 Dias · Sem Código Pesado · Sem CRM)
- **Amostra Alvo `[META DE SPRINT]`:**
  - **15 a 20 entrevistas qualitativas** (8–10 mulheres 35–55 para Marca Ela + 8–10 homens 28–50 para Marca Ele) usando perguntas de disposição a pagar adaptadas de **Van Westendorp** (*"Qual valor pareceria barato demais a ponto de gerar desconfiança? Qual valor seria justo? Qual valor começaria a ficar caro? Qual valor faria você desistir?"*).
  - **10 entrevistas com médicos** (5 generalistas + 5 com prática em climatério/menopausa `PC-14`) coletando cotação real de remuneração por ato (1ª consulta 20–30 min + retorno + cobertura WhatsApp clínico 30d).
  - **1 LP por marca no Sprint 14d (sem pulverização em 6 células — refinamento Pós-Auditoria Opus/Fable `03/04_AUDITORIA_FINAL`):** Meta de **≥ 400 visitas/marca** focadas em medir demanda real + lista de interesse (com aviso de privacidade e nome provisório), deixando a calibração fina de preço ancorada nas **15–20 entrevistas Van Westendorp** + **10 cotações médicas reais**. Cenários de preço avaliados nas entrevistas:
    - **Cenário A (Ancoragem Clínica V1 — Hello Alpha):** Essencial **R$ 99,90/mês** vs. Plus+ **R$ 149,90/mês** *(sem ancorar valor de Fase 2 Nutri+Treino antes de cotar custos CFN/CONFEF)*.
    - **Cenário B (Recalibrado `ARB-01` — pilares simples):** Entrada **R$ 89** + Continuidade **R$ 79/mês** *(opção R$ 59/mês descartada por margem negativa)*.
    - **Cenário C (Ciclo Clínico Trimestral — 10% off exato):** Essencial 90d **3x R$ 89,91** (`R$ 269,73`) vs. Plus+ 90d **3x R$ 134,91** (`R$ 404,73`).

### 7.2. Critério Objetivo de Decisão Pós-Sprint (Go / Pivot)
| Indicador Medido no Sprint 14d | Critério para Travar Modelo Vencedor | Ação se Não Atingir |
|---|---|---|
| **Taxa de Clique em "Quero Esse Plano" (Intenção)** | Variante vencedora com **≥ 8% a 12%** de clique na LP + ≥ 40% escolhendo **Plus+ (R$ 149,90)** na Marca Ela `[HIPÓTESE]` | Se >80% fugir do R$ 149,90 → revisar proposta de valor/comunicação de exames antes da Onda 0. |
| **Cotação Real de Médicos (`PC-14`)** | 1ª consulta generalista ≤ R$ 55 e climatério/menopausa ≤ R$ 110 com cobertura de dúvidas | Se climatério exigir > R$ 130/ato → subir piso do Plus+ para **R$ 169–179/mês**. |
| **Teste de Glosa de Exames (`PC-02`, `LAC-006`)** | ≥ 3 de 5 planos/labs testados aceitando pedido de médico externo sem bloqueio | Se maioria glosar → fechar convênio de tabela popular direta com rede de laboratórios (sem rebate) como pré-requisito da V1! |
| **Print Instagram Insights Renato (`PC-01`)** | Medir % real de mulheres 35–55 | Se **< 25% mulheres 35+**, travar contratação de **Co-Rosto Clínica Feminina** como Hard Gate da Marca Ela na Onda 0. |
