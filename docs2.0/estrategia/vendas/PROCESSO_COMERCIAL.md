# Processo Comercial — Arquitetura B2C (WhatsApp Consultivo) & B2B2C (Academias / Cellfit)

- **Projeto:** RedePill (Chassi Único — Arquitetura Multimarca **Ele & Ela**)
- **Versão:** `v2.1 — Subordinado ao Contrato de Produto → GTM (v2.1)`
- **Responsável:** Agente 3 — Head of Sales & Revenue Operations
- **Nota de Estágio:** Todas as metas de conversão e tempos de ciclo abaixo estão explicitamente marcadas como `[HIPÓTESE / META DE PILOTO]` e serão calibradas nos primeiros 30–90 dias pós-Hard Gates.

---

## 1. Visão Geral das Duas Frentes Comerciais

A operação comercial da RedePill não adota força de vendas inflada nem SDR outbound agressivo em saúde. Ela é estruturada em **duas frentes enxutas, auditáveis e proporcionais ao estágio de caixa (`DEC-PEND-03`: R$ 120k–220k)**:

1. **Frente 1 — Core V1 (B2C Inside Sales / Concierge Consultivo via WhatsApp Administrativo):** Foco em maximizar conversão de demanda quente (orgânico Renato/Co-Rosto Feminino, comunidade, busca educativa) com **CAC alvo R$ 65–120** e defender retenção real M1–M3 (`OPUS-06`, `OPUS-08`).
2. **Frente 2 — Piloto Controlado Fase 1B/2 (B2B2C Redes de Academias & Empresas — começando por Cellfit):** Foco em construir canal de distribuição de baixo CAC via **benefício corporativo / patrocínio institucional fixo** (`REU-014`, `RSK-006`, `RSK-007`), usando **SPIN Selling, BANT e MEDDIC**.

---

## 2. Frente 1 (Core V1) — Funil Comercial B2C via WhatsApp Consultivo

### 2.1. Arquitetura do Funil B2C (LGPD-Safe & Dual-Lane)

> **TRAVA CRÍTICA DE PRIVACIDADE (`VETO #7`, `RSK-007`):** O CRM Comercial **NUNCA** recebe respostas clínicas da pré-triagem (sintomas, doenças, medicamentos em uso). O CRM enxerga exclusivamente metadados administrativos mínimos: `Marca (Ele/Ela)`, `Status_Etapa (Ex.: Abandonou_PreTriagem / Elegivel_Abandonou_Checkout / Pagante_Ativo)`, `Canal_Origem (UTM genérico)` e `Consentimento_Contato_WhatsApp (Sim/Não)`.

```mermaid
flowchart TD
    A["Topo de Funil (Orgânico / Comunidade / Conteúdo Educativo)\nMarca Ele ou Marca Ela"] --> B["Landing Page Institucional\n(Sem nomes de remédios | Rodapé CFM 2.336)"]
    B --> C["Gate Identidade >= 18 + Consentimento LGPD\n(ZERO PIXEL A PARTIR DAQUI)"]
    C --> D{"Pré-Triagem Clínica\nDeterminística"}
    D -->|Inelegível / Red Flag| E["Encerramento Ético Automático\nOrientação Presencial / CVV 188 / SAMU 192\n(ZERO venda / ZERO follow-up comercial)"]
    D -->|Abandonou no Meio| F["Fila Concierge Admin B2C\nCadência Leve D0-D+7 (Somente c/ opt-in)"]
    D -->|Elegível -> Checkout| G{"Concluiu Pagamento?"}
    G -->|Sim - Self-Serve| H["Ativação & Agendamento Vídeo\n(SLA 48-72h úteis)"]
    G -->|Não - Abandonou Checkout| I["SQL Quente -> WhatsApp Concierge Admin\nSLA <= 2h úteis (D0 a D+14)"]
    I -->|Dúvida Administrativa| J["Esclarecimento Ético\n(Preço/Ancoragem, Exames, Receita Aberta, Cancelamento)"]
    I -->|Dúvida Clínica| K["Escalonamento: Orientar concluir\ne levar dúvida ao médico na teleconsulta\n(Admin NUNCA opina clinicamente)"]
    J -->|Converteu| H
    J -->|Perdido| L["Registro de Motivo de Perda Estruturado\n(Feedback Semanal p/ Mkt e Produto)"]
    H --> M["Pós-Venda Anti-Churn M1-M3\nD+2 Boas-vindas | D+5 Guia Farmácia\nD+7 Checagem Exame/Glosa | D-3 Aviso Cobrança"]
```

### 2.2. Critérios de Qualificação B2C (MQL / SQL / Desqualificado)

| Estágio | Definição Operacional (Sem Dados Sensíveis no CRM) | Ação Comercial | SLA de Resposta |
|---|---|---|---|
| **Lead Educativo (Topo)** | Entrou em lista de espera educativa ou interagiu em DM/comentário pedindo informações sobre como funciona. | Nutrição educativa (sem oferta de remédio) + envio de link da LP oficial da marca correspondente (Ele ou Ela). | ≤ 4h úteis (DM/WhatsApp) |
| **MQL Administrativo** | Iniciou a pré-triagem (com opt-in explícito de WhatsApp), mas parou antes de concluir, sem marcação de inelegibilidade. | 1 abordagem consultiva leve perguntando se houve dúvida técnica ou de funcionamento do programa. | ≤ 2h úteis (horário comercial) |
| **SQL Quente (Prioridade 1)** | **Aprovado na pré-triagem**, chegou à tela de escolha de plano/checkout e **abandonou antes do pagamento** (ou clicou no botão "Tirar dúvida no WhatsApp" na página de preço). | Atendimento consultivo ativo no WhatsApp Administrativo (esclarecer escopo, planos/ancoragem, exames pelo convênio, receita aberta e cancelamento transparente). | **≤ 30 min** (alvo) / **≤ 2h úteis** (teto SLA) |
| **Desqualificado Ético / Clínico** | Declarado inelegível na pré-triagem (red flag clínica, <18 anos, crise aguda) OU manifestou no WhatsApp busca por item fora da V1 (ex.: "bomba", estética hormonal, zolpidem, GLP-1). | **STOP COMERCIAL IMEDIATO.** Encerramento educado e ético (ou lista de espera educativa futura se autorizada na Pergunta #9 do parecer). Proibido insistir ou tentar "contornar". | Imediato |

### 2.3. Cadência de Contato e Follow-up B2C (D0 a D+14 — Apenas Opt-In)

> **Regra Anti-Spam & Opt-Out (`LGPD` / `PC-11` proteção WABA):** Todo primeiro contato informa como sair (*"Se preferir não receber mensagens, basta responder SAIR"*). Se o lead responder "não tenho interesse" ou "SAIR", a cadência encerra na hora e o contato entra em lista de supressão permanente.

| Dia | Gatilho | Canal | Objetivo da Mensagem | Limite de compliance |
|---|---|---|---|---|
| **D0 (+30 min a +2h úteis)** | Abandono de checkout (SQL) ou pré-triagem (MQL) | WhatsApp Admin (Marca Ele ou Ela) | Acolher, confirmar se houve erro técnico e abrir espaço para dúvida de funcionamento/preço. | Sem citar sintoma específico do paciente no texto! |
| **D+1 (24h úteis)** | Sem resposta no D0 | WhatsApp Admin + E-mail transacional | Endereçar as 3 dúvidas mais comuns: (1) como funcionam os exames pelo convênio, (2) receita aberta sem vínculo com farmácia, (3) cancelamento transparente. | Incluir aviso explícito: exames/remédios à parte; conduta depende do médico. |
| **D+3** | Sem resposta no D+1 | WhatsApp Admin (mensagem curta de 2 linhas) | Comparar de forma objetiva o valor do acompanhamento contínuo vs. consulta isolada + oferecer escolha entre Plano Essencial vs. Completo/Plus+ (ou modelo vencedor do Sprint 14d). | Zero escassez falsa (*"últimas vagas"*, *"acaba hoje"* são proibidos!). |
| **D+7** | Sem resposta no D+3 | E-mail educativo (sem WhatsApp para não cansar) | Compartilhar guia educativo geral do programa (como funciona o Dossiê 180d, o Diário 30s e a política de privacidade sem rastreadores). | Zero pixel sensível; zero menção a fármacos tarjados. |
| **D+14 (Encerramento)** | Sem resposta no D+7 | WhatsApp Admin (mensagem de encerramento elegante) | *"Para não incomodar, vou encerrar seu atendimento por aqui. Quando quiser retomar sua avaliação com a [Marca], o link segue ativo."* + pergunta rápida de 1 clique sobre motivo (preço / momento / outro). | Encerra definitivamente o ciclo ativo; registra motivo de perda no CRM. |

---

## 3. Frente 2 (Piloto Controlado Fase 1B/2) — Funil B2B2C Academias & Empresas (Piloto Cellfit)

### 3.1. Arquitetura do Funil B2B2C (Compliance CEM + LGPD)

```mermaid
flowchart LR
    P1["1. Mapeamento & Prospecção\n(Piloto Cellfit + Redes 500+ alunos)"] --> P2["2. Reunião de Descoberta\n(SPIN Selling — 30 min)"]
    P2 --> P3["3. Qualificação Formal\n(BANT + Scorecard MEDDIC >= 70%)"]
    P3 -->|Score < 70%| P3N["Nurturing / Reciclagem 90d"]
    P3 -->|Score >= 70%| P4["4. Desenho de Piloto & Proposta\n(Patrocínio/Benefício Fixo — ZERO comissão por vida)"]
    P4 --> P5["5. Validação Jurídica & Compliance\n(DT + Parecer Pergunta #10 + Cláusula LGPD Art. 11 §4)"]
    P5 --> P6["6. Assinatura & Onboarding B2B2C\n(Kit Mídia aprovado DT + Landing exclusiva)"]
    P6 --> P7["7. Operação Piloto 90d & QBR\n(Relatório agregado >= 10 vidas -> Expansão)"]
```

### 3.2. Qualificação B2B2C — Frameworks BANT & MEDDIC Aplicados a Academias

#### Checklist BANT (Filtro Rápido na 1ª Reunião — Gate de 15 min)
- **B — Budget (Orçamento / Modelo Econômico):** A academia tem capacidade para estruturar (a) **patrocínio/taxa fixa mensal de benefício** (ex.: R$ 1.500–5.000/mês para subsidiar condição corporativa aos alunos/staff `[HIPÓTESE]`) OU (b) subsídio corporativo para seus próprios funcionários/professores? *(Se insistir exclusivamente em "só aceito comissão por paciente indicado", **desqualificar na V1/Fase 1B** até eventual liberação jurídica `CEM Art. 59`.)*
- **A — Authority (Autoridade):** Estamos falando com o sócio-fundador, diretor operacional/comercial ou head de experiência/RH que assina parcerias institucionais?
- **N — Need (Necessidade Real):** A academia sofre com churn de alunos acima do desejado (especialmente público 35–55 feminino e executivos 30–50) ou busca diferencial premium frente a redes low-cost?
- **T — Timeline (Prazo):** Há janela concreta para lançar um piloto controlado de 90 dias em 1–3 unidades nos próximos 30–60 dias (após desbloqueio da Fase 1B/2)?

#### Scorecard MEDDIC (Obrigatório Antes de Enviar Proposta Formal — Corte ≥ 14/20 pts)

| Letra | Critério MEDDIC | Perguntas de Validação no Contexto Academias / Cellfit | Pontuação (0 a 3/4) |
|---|---|---|---|
| **M — Metrics** | Métricas de sucesso tangíveis | Qual o churn mensal atual de alunos? Quanto vale 1 mês extra de retenção (LTV do aluno)? Quantos alunos ativos existem na(s) unidade(s) piloto? Meta de adesão acordada (ex.: 5%–10% da base ativa em 90d `[HIPÓTESE]`)? | 0–4 |
| **E — Economic Buyer** | Decisor financeiro final | O proprietário / CEO / CFO validou que o retorno vem da **retenção de mensalidades da academia e posicionamento premium**, e não de comissão médica? | 0–4 |
| **D — Decision Criteria** | Critérios técnicos e legais de escolha | Segurança jurídica (CRM/DT/Seguro RC), zero passivo LGPD (sem dado clínico), zero peso operacional na recepção e estética compatível com a marca da academia. | 0–3 |
| **D — Decision Process** | Passos até assinatura | Quem revisa o contrato (jurídico da academia)? Quem aprova a comunicação interna nas TVs/app/WhatsApp? Datas exatas de cada etapa. | 0–3 |
| **I — Identify Pain** | Dor prioritária verbalizada | Ex.: *"Perdemos mulheres 40+ no 3º mês por fadiga/sono"*, *"Nossos alunos compram protocolo perigoso fora e queremos orientar com medicina séria"*, *"Precisamos justificar mensalidade premium frente à concorrência"*. | 0–3 |
| **C — Champion** | Patrocinador interno ativo | Existe um gerente de unidade, coordenador técnico ou sócio (ex.: conexão direta na Cellfit) que defende o piloto internamente e abre espaço nos canais de comunicação com alunos? | 0–3 |

### 3.3. Cadência B2B2C (Prospecção Consultiva — D0 a D+21)
- **D0:** Contato quente (introdução via rede dos sócios/Cellfit ou abordagem personalizada via LinkedIn/WhatsApp corporativo) ancorado em dado oficial (`IMG-11` Vigitel 2025: 31,7% insônia / 20,2% <6h sono impactando retenção em academias).
- **D+3:** Envio de 1-pager executivo (sem preços B2C promocionais, destacando blindagem CFM/LGPD e estudo de impacto em retenção de alunos).
- **D+7:** Ligação curta ou áudio consultivo (máx. 45s) convidando para diagnóstico SPIN de 20 minutos.
- **D+12:** Compartilhamento de exemplo anonimizado de como funciona o **Relatório Gerencial Agregado (≥ 10 vidas)** e o **Kit de Comunicação Pré-Aprovado pelo DT**.
- **D+21:** Mensagem de encerramento cortês ("break-up email") mantendo porta aberta para o próximo trimestre.

---

## 4. SLA Marketing ↔ Vendas ↔ Clínica & Circuit Breaker de Capacidade

A quebra de SLA em saúde gera churn imediato, chargeback e risco regulatório. Este acordo é vinculante entre as áreas:

| Interface | Métrica / Entrega | SLA Acordado | Responsável | Gatilho de Escalonamento (Circuit Breaker) |
|---|---|---|---|---|
| **Marketing → Vendas** | Taxa de elegibilidade da pré-triagem (`RSK-012`) | **55% a 75%** dos iniciantes elegíveis `[HIPÓTESE]` | Head of Marketing | `< 40%` por 7 dias → Vendas aciona alerta vermelho; Marketing revisa criativos/segmentação em 48h (excesso de público inelegível/estética). |
| **Marketing → Vendas** | Volume mensal de demanda na V1 Piloto | **50 a 150 novos pagantes/mês** (`CONTRATO_PRODUTO_GTM.md` Seção 6) | Marketing + PO | Se demanda projetada > 150/mês sem novos médicos credenciados → travar mídia paga. |
| **Vendas → Marketing** | Atendimento de SQL quente (checkout abandonado) | **≤ 2h úteis** (alvo ≤ 30 min) seg–sex 08h–19h, sáb 09h–13h | Concierge Admin | `> 4h úteis` em >15% dos SQLs na semana → redistribuir turnos ou simplificar cadência de MQL frio. |
| **Vendas → Produto/Mkt** | Classificação de motivo de perda | **100% dos SQLs perdidos** tagueados no CRM até sexta 18h | RevOps / Concierge | `< 90%` tagueados → bloqueio de revisão de metas até saneamento do CRM. |
| **Clínica → Vendas & Mkt (CIRCUIT BREAKER)** | Tempo até 1ª Teleconsulta por vídeo | **48h a 72h úteis** pós-aprovação | Diretor Técnico / Ops | **> 72h úteis:** Marketing **PAUSA** mídia paga imediatamente e Vendas ativa **Script de Lista de Espera** até credenciamento de novo médico pelo DT. |
| **WhatsApp Dual-Lane** | Tempo de resposta Fila Clínica (Assíncrona) | **≤ 8h úteis** (seg–sex 09h–18h) | Equipe Clínica | `> 24h úteis` → acionar médico reserva; Vendas proibido de prometer retorno rápido enquanto fila estiver pressionada. |

---

## 5. Taxonomia Estruturada de Motivos de Perda (B2C & B2B2C)

Todo lead perdido no CRM deve receber **exatamente 1 motivo primário** para alimentar o ritual semanal de Produto e Marketing:

### 5.1. Motivos de Perda B2C (Códigos CRM)
1. `B2C-01_PRECO_VS_MANUAL_MEDLEVE` — Achou caro comparado a Manual (~R$ 55 c/ remédio) ou Medleve (R$ 69 avulso).
2. `B2C-02_REMEDIO_EXAME_NAO_INCLUSO` — Esperava medicamento ou exame incluso na mensalidade.
3. `B2C-03_MEDO_GLOSA_CONVENIO` — Insegurança de o convênio não aceitar o pedido de exame (`PC-02`).
4. `B2C-04_BUSCA_ITEM_FORA_V1` — Queria TRT/testosterona, "bomba"/estética, GLP-1/caneta, tarja preta ou nutri/treino (`RSK-012`).
5. `B2C-05_INELEGIVEL_PRE_TRIAGEM` — Barrado eticamente pelas regras clínicas da pré-triagem (não entra no denominador de win-rate comercial!).
6. `B2C-06_DESCONFIANCA_TELEMEDICINA` — Preferiu médico presencial / receio de comprar assinatura digital nova.
7. `B2C-07_TEMPO_AGENDA` — Prazo de 48–72h úteis para 1ª consulta considerado longo (queria consulta imediata).
8. `B2C-08_FALTA_DE_CONFIANCA_MARCA` — Não reconheceu a marca ou sentiu falta de rosto médico feminino (`PC-01`).
9. `B2C-09_SEM_RESPOSTA_GHOSTING` — Não respondeu à cadência D0–D+14.

### 5.2. Motivos de Perda B2B2C (Códigos CRM)
1. `B2B-01_EXIGIU_COMISSAO_POR_VIDA` — Recusou patrocínio fixo e insistiu em comissão por paciente (`CEM Art. 59`).
2. `B2B-02_EXIGIU_DADOS_CLINICOS` — Pediu acesso a dados individuais de saúde dos alunos (`LGPD Art. 11 §4`).
3. `B2B-03_SEM_ORCAMENTO_BENEFICIO` — Sem verba para subsídio/patrocínio no trimestre atual.
4. `B2B-04_CONCORRENTE_INTERNO` — Já possui convênio exclusivo com clínica local ou plataforma concorrente.
5. `B2B-05_SEM_CHAMPION_OU_PRIORIDADE` — Projeto parou por falta de dono interno na academia.

---

## 6. Onboarding e Pós-Venda Anti-Churn (Mês 1 a Mês 3)

> **Tese RevOps (`OPUS-06`, `PC-02`, `PC-07`, `PC-12`):** Na RedePill, **vendas não termina no pagamento** — ela só fecha o payback quando o assinante da coorte mensal atravessa o **Vale da Morte dos primeiros 90 dias** (North Star Metric = Assinantes Ativos M3+ na Coorte Mensal Pura). O pós-venda administrativo atua em **5 marcos preventivos** sem jamais invadir a seara clínica:

| Marco | Responsável | Ação Exata (Zero Orientação Clínica) | Ponto Cego Atacado |
|---|---|---|---|
| **D0 (Imediato pós-pagamento)** | Automação + Portal | E-mail/WhatsApp de boas-vindas confirmando agendamento da 1ª teleconsulta (48–72h úteis), link do Portal Web e explicação visual das 2 filas (Admin vs. Clínica). | Reduz ansiedade pré-consulta e arrependimento CDC 7d. |
| **D+2 (Pós-1ª Teleconsulta)** | Concierge Admin | Mensagem curta de check-in de experiência: *"Deu tudo certo com o acesso ao vídeo e aos documentos no seu portal?"* + reforço de como acessar a receita digital ICP-Brasil. | Detecta atrito técnico no nascedouro. |
| **D+5 (Barreira da Farmácia)** | Automação / Concierge | Envio do **Guia Prático de Farmácia (`PC-12`)**: passo a passo para validação do QR Code ICP-Brasil pelo farmacêutico e lembrete de que a receita é aberta para pesquisar melhor preço em qualquer rede. | Evita abandono silencioso no balcão da farmácia (`PC-12`). |
| **D+7 a D+10 (Abismo do Exame)** | Concierge Admin | Checagem proativa (apenas se houver pedido de exame registrado como status "emitido", sem ver quais exames são): *"Conseguiu agendar seus exames pelo convênio ou precisa da nossa lista de laboratórios com tabela particular acessível?"* | Ataca diretamente o abandono de 30–50% no M1 por glosa/fricção de exame (`PC-02`). |
| **D+27 (Aviso Prévio D-3) & D+57 (Mês 2)** | Automação + Portal | **Aviso transparente obrigatório 3 dias antes da renovação** (`DEC-013`, `OPUS-06`) + resumo visual do progresso no Diário de 30s + data do próximo marco do calendário clínico M1–M6 (lembrando do **Dossiê Portável 180d** no Mês 5). | Zera chargeback por surpresa, reduz "turismo de 1ª consulta" (`PC-07`) e tangibiliza valor contínuo. |
