# 08 — Estratégia de Validação de Mercado, Piloto Controlado e Critérios Go/No-Go

- **Data:** 05/12/2026
- **Objetivo:** Eliminar o viés de confirmação (`OPUS-16`, `FABLE-05`) substituindo suposições de mesa por evidências primárias rápidas, baratas e mensuráveis antes de escalar caixa ou desenvolvimento.

---

## 1. Estrutura em Duas Etapas de Validação

| Etapa | Duração | Custo / Risco Legal | Objetivo Principal |
|---|---|---|---|
| **Etapa 1 — Sprint de Evidência (Pré-Onda)** | **14 dias** | Custo ~R$ 0–1.000 · **Zero risco CRM** (nenhuma venda, nenhuma consulta, nenhum dado clínico coletado) | Provar demanda real, auditar audiência do Renato, medir elasticidade de preço, testar glosa de convênios e validar oferta médica |
| **Etapa 2 — Piloto Comercial Controlado (V1A)** | **60–90 dias** (pós-Gate 3 Legal) | Teto rígido de **50–150 novos pacientes/mês** · 100% dentro do CRM/DT | Provar unidade econômica real (ARPU líquido − custo médico por ato), retenção D30/D60/D90 na coorte mensal pura, NPS e SLA |

---

## 2. Etapa 1 — Desenho Detalhado do Sprint de Evidência (14 Dias)

### 2.1. Os 5 Experimentos Obrigatórios do Sprint 14d
1. **Auditoria Real da Audiência do Renato (`EXP-S01`, Dias 1–2):** Coletar print oficial do Instagram Insights (alcance 30d, seguidores, gênero %, faixa etária %, principais cidades).
   - *Regra de decisão imediata:* Se mulheres 35+ representarem `< 25%` da base → dispara automaticamente a rubrica de **Co-Rosto Clínico Feminino + micro-criadoras 40+** (`PC-01`, `ARB-11`).
2. **15–20 Entrevistas Qualitativas com Potenciais Pacientes (Dias 3–10):**
   - **8–10 mulheres (35–55 anos, Classes C alta/B):** foco em perimenopausa, sono, queda capilar; explorar experiências com médicos de convênio, preço percebido (R$ 99,90 vs. R$ 149,90 sem remédio), reação à marca separada e sensibilidade à espera de exames.
   - **7–10 homens (28–50 anos, Classes C alta/B):** foco em sono, cabelo, vida sexual e fadiga; medir qual percentual busca atalho estético ("bomba") vs. cuidado médico ético contínuo.
3. **10 Entrevistas + Cotações com Médicos Elegíveis (Dias 3–12):**
   - **5 clínicos/telemedicina geral** (Cabelo, Sexual, Sono) + **5 médicos qualificados em climatério/gineco/endócrino (`FEBRASGO`, `PC-14`)**.
   - Validar: aceitação do modelo **por ato realizado (`DEC-012`)**, valor real por 1ª teleconsulta vídeo + retorno + **cobertura assíncrona do WhatsApp Clínico no ciclo de 30 dias (`PC-05`)**, e conforto com o apoio bibliográfico do **Doctor Wise**.
4. **Teste de Fumaça de Preço & Intenção via 2 LPs Sem Cobrança (`EXP-S02`, Dias 4–14):**
   - **100% orgânico nos Dias 1–7** (stories Renato + rede pessoal/grupos femininos parceiros; fallback ≤ R$ 500–1.000 nos Dias 8–14 só se < 150 visitas e com aprovação dos sócios).
   - **ZERO dados de saúde coletados** (apenas seleção de interesse macro + clique no plano + e-mail/WhatsApp para lista de espera).
   - Split limpo de **3 variantes (`ARB-01`)**:
     - **Variante A:** Ancoragem Mensal (`Essencial R$ 99,90` vs. `Plus+ R$ 149,90`).
     - **Variante B (Recalibrada):** Entrada + Continuidade (`R$ 89 entrada + R$ 79/mês` — pilares simples).
     - **Variante C:** Ancoragem Trimestral (`3x R$ 89,67` vs. `3x R$ 134,90`).
5. **Teste Prático de Glosa de Exames (`EXP-S03`, Dias 5–12):** Simular/verificar com **5 operadoras e laboratórios** (ex.: Unimed, Bradesco, SulAmérica, Amil, Dasa/Fleury) a aceitação de pedido médico externo de telemedicina para painel de climatério/cabelo feminino (`PC-02`).
   - *Regra de decisão:* Glosa em ≥ 2 de 5 operadoras → **Diretório de Labs Populares sem rebate** vira Hard Gate obrigatório de Go-Live da V1A (`ARB-12`).

---

## 3. Etapa 2 — Perfil dos Early Adopters e Desenho do Piloto V1A

### 3.1. Perfil Ideal dos Primeiros 50–150 Pacientes (Early Adopters)
- **Se Marca Ela liderar `V1A` (Preferência Estratégica pós-Sprint):** Mulheres 38–54 anos, Classes C alta e B (renda familiar ≥ R$ 7.000/mês `[HIPÓTESE]`), moradoras de capitais/cidades médias (início por SC/SP/RJ), com plano de saúde ativo, relatando ≥ 2 sintomas de perimenopausa/insônia/cabelo e frustração recente com consulta rápida de convênio.
- **Se Marca Ele liderar `V1A`:** Homens 30–48 anos, Classes C alta e B, que já investem em saúde/academia, buscam tratamento sério para queda capilar, saúde sexual ou sono/estresse (filtrados contra intenção estética/anabólica na pré-triagem) e valorizam transparência contra renovações surpresa.

### 3.2. Protocolo Operacional do Piloto V1A (Meses 1–3)
- **Entrada cadenciada:** Lotes de 20–30 convites/semana a partir da Lista de Espera da Onda 0 (evitando estourar SLA).
- **Auditoria 100%:** Diretor Técnico audita integralmente os **primeiros 50 prontuários e prescrições** (e 10% por amostragem após o caso #51).
- **Instrumentação obrigatória:** Coorte Mensal Pura isolada da Trimestral; pesquisa NPS 1-clique pós-1ª consulta e D+30; registro de 100% dos motivos de cancelamento e de abandono.

---

## 4. Critérios Objetivos de Sucesso e Matriz Go / Pivot / No-Go

| Indicador / Gate | **GO (Escalar / Abrir V1B & 1B)** | **PIVOT (Ajustar Preço, Copy ou Fluxo antes de Escalar)** | **NO-GO / PAUSA (Parar Aquisição e Corrigir Base)** |
|---|---|---|---|
| **Intenção na LP (Sprint 14d)** `[HIPÓTESE]` | ≥ 8% de cliques no plano + cadastro opt-in | 4% a 7,9% (revisar oferta, copy ou ordem V1A/V1B) | < 4% nas 2 marcas (reavaliar proposta de valor antes de gastar Onda 0) |
| **Custo Médico Real (Cotações Sprint 14d)** | ≤ R$ 60/ato (simples) e ≤ R$ 115/ato (FEBRASGO) → margem ≥ 42% | FEBRASGO R$ 120–145 → **acionar `ARB-01`: subir Plus+ para R$ 169–179** | Margem de contribuição < 30% mesmo a R$ 179 (redesenhar modelo de entrega) |
| **Elegibilidade na Pré-Triagem (Piloto)** | ≥ 50% dos iniciados elegíveis | 35% a 49% (recalibrar topo de funil/copy em 48h) | < 35% (desalinhamento severo de audiência; pausar tráfego) |
| **Retenção D30 (Coorte Mensal Pura)** `[HIPÓTESE]` | **≥ 75%** | 55% a 74% (reforçar entrega Dia 1, Plano 15d e Diário 30s) | **< 55%** (modelo de assinatura mensal sem remédio não retém → migrar para ciclo trimestral/avulso) |
| **Retenção D90 (Coorte Mensal Pura)** `[HIPÓTESE]` | **≥ 60%** | 45% a 59% | **< 45%** |
| **CAC Real & Payback** | CAC ≤ R$ 110 · Payback ≤ 3 meses | CAC R$ 111–140 (otimizar orgânico/CRM antes de mídia paga) | CAC > R$ 140 contínuo (proibido escalar Ads; focar orgânico + B2B2C) |
| **SLA, Chargeback & Segurança Clínica** | 1ª consulta ≤ 48h úteis · Chargeback < 1,5% · **0 falhas graves DT** | Fila 48–72h (recrutar médico antes de abrir lote) · Chargeback 1,5–2,5% | **Fila > 72h (Circuit Breaker automático)** · Chargeback > 2,5% · **Qualquer evento grave não protocolado ou denúncia CRM** |
