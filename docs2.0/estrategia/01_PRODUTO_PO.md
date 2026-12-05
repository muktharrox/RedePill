# 01 — Visão de Produto, Tese Funcional, KPIs e Pontos Cegos (Head of Product / PO)

- **Projeto:** RedePill (Holding / Chassi Tecnológico-Clínico — Arquitetura Multimarca **Ele & Ela**)
- **Versão:** `v2.1 — Fundação Estratégica Integral (Pós-12 Áudios AUD-01..12, 18 Imagens IMG-01..18, 36 Referências REF-001..036 e Auditoria Dupla Opus + Fable)`
- **Responsável:** Agente 1 — Head of Product / Product Owner (Líder Funcional do Squad Estratégico)
- **Base Rastreável Vinculante:** [`00_DOCUMENTO_CONSOLIDADO.md`](file:///C:/Projetos/RedePill/docs2.0/pesquisa/00_DOCUMENTO_CONSOLIDADO.md), [`02_INVENTARIO_WHATSAPP.md`](file:///C:/Projetos/RedePill/docs2.0/pesquisa/02_INVENTARIO_WHATSAPP.md), [`07_OPORTUNIDADES_E_RISCOS.md`](file:///C:/Projetos/RedePill/docs2.0/pesquisa/07_OPORTUNIDADES_E_RISCOS.md) (`RSK-001..018`), [`02_LOG_DECISOES.md`](file:///C:/Projetos/RedePill/docs2.0/governanca/02_LOG_DECISOES.md) (`DEC-001..015`), [`03_LOG_REVISOES.md`](file:///C:/Projetos/RedePill/docs2.0/governanca/03_LOG_REVISOES.md) (`OPUS-01..24`, `FABLE-01..13`), [`04_PENDENCIAS_VALIDACAO.md`](file:///C:/Projetos/RedePill/docs2.0/governanca/04_PENDENCIAS_VALIDACAO.md) (`DEC-PEND-01..07`).
- **Regra Inviolável de Execução:** **ZERO código de produto nesta fase.** Qualquer desenvolvimento de software prescritivo ou alocação de verba em mídia paga está estritamente travado aos Hard Gates da Pré-Onda (Sprint 14d) e da Onda 0 (`DEC-007`, `DEC-014`, `DEC-PEND-01..07`).

---

## 1. Declaração de Visão de Produto e Tese Funcional

### 1.1. O Problema Real que o Produto Resolve (Purificado Pós-Auditoria `OPUS-05`, `OPUS-02`, `AUD-07/08`)
- **`[FATO]`** A imersão inicial (`REU-005..008`) e os dados macro brasileiros recentes (`IMG-11` / `EXT-017` — Vigitel 2025, Ministério da Saúde: **31,7% dos adultos com sintomas de insônia**, **20,2% dormindo <6h/noite**, **12,9% com diabetes [+135% desde 2006]**, **+118% obesidade**; `IMG-13/14` / `EXT-018` — McKinsey Future of Wellness 2027: **>50%** ampliando gastos com exames/biomarcadores e **~40%** insatisfeitos com soluções de longevidade e saúde mental) evidenciam um vácuo concreto no Brasil entre:
  1. **O plano de saúde restritivo** (53,1M de vidas — fonte secundária citando ANS set/2026 `REF-020`), onde consultas rápidas ignoram queixas persistentes de perimenopausa, sono, fadiga, queda capilar e saúde sexual;
  2. **A medicina particular especializada/integrativa** (R$ 700 a R$ 2.000 por consulta avulsa — `REU-006`, `WPP-053`), financeiramente proibitiva para recorrência;
  3. **O risco sanitário do mercado paralelo / automedicação** (`REU-007`, `REF-028`).
- **`[DECISÃO ARBITRADA — Veto de Compliance]`** Após audição integral de `AUD-07` (onde a plataforma masculina ainda foi verbalizada como *"focada entre aspas em 'bomba', TRT e derivados, academia, sexo"*) e das auditorias `OPUS-05` / `FABLE-04`, fica estabelecido como **fronteira inegociável de produto**:
  - **O que o produto NÃO É:** NÃO é "fábrica de receitas" (`CONTR-001`), NÃO oferece anabolizantes ou testosterona para estética/performance (`Res. CFM 2.333/2023`, `RSK-003`), NÃO opera fluxo *"determinação pronta para o médico só clicar OK"* (`WPP-059`, `RSK-017`), NÃO promete "plano de saúde" (`Lei 9.656/98`, `RSK-016`) e NÃO disputa preço-chão de consulta avulsa comoditizada (`Medleve` R$ 69 / `dr.consulta` R$ 9,90–34,90 — `FABLE-01`, `RSK-008`).
  - **O que o produto É (`[DECISÃO / RECOMENDAÇÃO]`):** Uma **clínica digital de cuidado longitudinal acessível** focada em **sintomas persistentes subatendidos**, estruturada em **Arquitetura Multimarca por Público sobre Chassi Único (`DEC-008`, `AUD-05/10/11`, `WPP-060`)**:
    - **Marca Ela (FemTech Blue Ocean — 20 a 60 anos):** Posicionamento científico, adulto e acolhedor estilo `Clue / Flo / Elektra / Charli` (`REF-029`, `REF-033`, `AUD-06/08/11`). Captura a **janela aberta no Brasil** comprovada por `IMG-18`: a Flo Health (>80M mulheres/mês) adquiriu a Elektra Health para lançar a **Flo Clinic em 2027 apenas nos EUA**.
    - **Marca Ele (Saúde Masculina Viril & Baseada em Evidência — 28 a 50+ anos):** Estética direta, limpa, masculina e madura — **100% dentro da Res. CFM 2.333/2023** (zero estética anabólica, zero "bomba", zero estigma "red pill" `CONTR-005`, `RSK-011`).

### 1.2. Tese Funcional da V1 — "Opção A Limpa (ZERO Portaria 344) + Perimenopausa como Motor de Diferenciação" (`DEC-010`, `OPUS-02`, `OPUS-04`)
`[DECISÃO ARBITRADA — sujeita a DEC-PEND-05 e parecer DEC-PEND-01]`
A V1 original (apenas Cabelo + DE + Sono C1) sofria simultaneamente de dois defeitos fatais: (1) contradição técnica com o SNCR por incluir Lista C1 no sono (`OPUS-04`, `RSK-010`) e (2) comoditização mortal contra a Manual (~R$ 55/mês c/ remédio*) e Medleve (R$ 69 avulso) mantendo a linha feminina vazia (`OPUS-02`, `FABLE-01`).

A **Opção A Limpa** resolve ambos os problemas na raiz:
- **Regra de Corte Regulatório da V1:** **ZERO substâncias da Portaria SVS/MS 344/98** (`DEC-010`, `RSK-010`). Tira a homologação SNCR do caminho crítico da estreia e protege a operação contra bloqueios sanitários.
- **Os 4 Pilares Clínicos da V1 (Formulário Fechado Assinado pelo Diretor Técnico):**
  1. **Perimenopausa & Saúde Feminina (Âncora de Diferenciação — Marca Ela):** Estradiol e progesterona convencionais registrados na Anvisa (**fora da Portaria 344/98** — `OPUS-02`), sem testosterona e sem bioidênticos manipulados, com **teleconsulta obrigatória por vídeo + exames laboratoriais prévios** (via plano do paciente ou particular) + diário longitudinal de sintomas vasomotores/sono/humor/libido (`Clue REF-029`, `Flo+Elektra REF-033`). *(Condicionado à confirmação expressa na Pergunta #4 do parecer `DEC-PEND-01`.)*
  2. **Queda Capilar (Marca Ele & Marca Ela):** Avaliação médica de alopecia androgenética e eflúvio telógeno, investigação de ferritina/TSH, protocolo rigoroso de teratogenicidade/gestação/contracepção + TCLE no público feminino e TCLE *off-label* (ex.: minoxidil oral) (`OPUS-12`, `RSK-013`).
  3. **Saúde Sexual (Marca Ele; acolhimento de libido integrado em Marca Ela):** Disfunção erétil e ejaculação precoce com cardiorrastreio obrigatório, bloqueio absoluto de nitratos e investigação de causas clínicas subjacentes (`OPUS-12`, `FABLE-10`).
  4. **Sono, Estresse & Hábitos — Sem B1/C1 (Marca Ele & Marca Ela):** Apoiado na dor massiva do Vigitel 2025 (`IMG-11`: 31,7% insônia / 20,2% <6h sono); protocolo estruturado de higiene do sono, TCC-I educacional guiada, opções não controladas (ex.: melatonina/fitoterápicos quando indicado) e triagem obrigatória de depressão/risco suicida com desvio imediato para rede de crise (CVV 188 / SAMU 192) (`OPUS-04`, `OPUS-12`).
- **Sequenciamento Disciplinado das Ondas Seguintes:**
  - **Fase 1B** *(Gatilhos: parecer favorável + SNCR homologado + retenção M3 V1 validada + ≥300 ativos)*: **TRT Clínica (C5)** com deficiência laboratorial comprovada + vídeo obrigatório; **Protocolo Investigativo Legal para Homens com Sintomas e Testosterona 300–500** (sono, apneia, metabolismo, tireoide, microdeficiências — `FABLE-04`, `RSK-012`); **Saúde Mental/Sono Lista C1**; e **Copiloto LLM de bastidor** (CFM 2.454/2026).
  - **Fase 2** *(Gatilhos: break-even operacional + parecer multidisciplinar)*: **Metabólico/GLP-1** (apenas fármacos registrados Anvisa, receita retida aberta — `RSK-014`); **Nutrição (CFN) + Treino (CONFEF)** (`DEC-006`, `LAC-012`); **Clube de Desconto em Farmácias sem rebate** (`Impulso+`/`Liti`); **APIs de Wearables** (Apple Health / Health Connect — `DEC-004`); **B2B2C Academias** pós-piloto Cellfit (`RSK-006/007`).
  - **Fase 3** *(Gatilhos: delta de retenção comprovado via APIs + distribuição massiva)*: Hardware próprio (sem SpO2/pressão, HRV+temperatura, Anatel — `RSK-015`) ou dispositivos FemTech pós-tração (`AUD-06`) e ecossistema financeiro futuro (*FemFin* — `WPP-056`).

### 1.3. Tratamento Explícito da Escada de 3 Planos do Renato (`AUD-09`) vs. Ancoragem Clínica V1 (`IMG-15` Hello Alpha)
- **`[FATO — AUD-05, AUD-09]`** Nos áudios de 03/12, Renato defendeu lançar com **2 a 3 planos** pelo **efeito ancoragem** (usando 1/4 da consulta particular de R$ 600–800 → teto ≤ R$ 200/mês) e especificou em `AUD-09` (`12:18`) sua proposta inicial inspirada em clínicas de Florianópolis:
  - **Plano Básico (~R$ 99,90/mês):** Médico / anamnese + prescrição de medicação;
  - **Plano Intermediário (~R$ 149,90/mês):** Médico + **prescrição de dieta por nutricionista**;
  - **Plano Avançado (~R$ 199,90/mês):** Médico + dieta + **prescrição de treino por educador físico** (ou atendimento por vídeo nos planos superiores, caso o parecer dispensasse vídeo no básico).
- **`[INFERÊNCIA + RECOMENDAÇÃO DO PO — LAC-012]`** Incluir **Nutrição (CFN)** e **Treino (CONFEF)** já na V1 nos tiers de R$ 149,90 e R$ 199,90 gera **três riscos simultâneos** antes de provar Product-Market Fit:
  1. **Compressão severa de margem unitária (`RSK-005`):** A R$ 149,90 brutos (líquido ~R$ 118,40 após −21% de tributos/gateway/estornos), pagar ato médico (~R$ 30–38/mês diluído) + nutricionista (~R$ 35–50/ato) + suporte/tech (~R$ 18–20) destrói a margem de contribuição justamente no plano de maior complexidade.
  2. **Duas novas camadas regulatórias na Onda 0 (`LAC-009`, `LAC-012`):** Exigiria registros/protocolos independentes perante **CFN** (Res. CFN 760/2023 para telenutrição) e **CONFEF** (prescrição remota de exercício), atrasando o go-live já apertado pelo recesso (`OPUS-15`).
  3. **Contraria a própria decisão anterior de foco enxuto (`DEC-006`, `REU-034`):** *"V1 foca primeiro no médico; nutri e personal entram depois."*
- **`[RECOMENDAÇÃO VENCEDORA PARA TESTAR NO SPRINT 14D — Inspirada em Hello Alpha IMG-15]`:** Preservar 100% da genialidade comercial do **efeito ancoragem em 2–3 planos** defendido por Renato (`AUD-05`), mas operando **100% dentro do escopo clínico-médico na V1** (modelo `Hello Alpha IMG-15`: `Basic US$ 29` para condições simples vs. `Plus+ US$ 79 "Most Popular"` para condições longitudinais/menopausa/hormônios e maior cadência):
  - **Plano Essencial (Ancoragem de Entrada — ex.: R$ 99,90/mês ou Entrada + Leve):** 1 pilar de baixa complexidade (Cabelo, Saúde Sexual ou Sono/Hábitos sem controlados), 1 avaliação + revisão trimestral + diário de sintomas + WhatsApp administrativo/clínico padrão.
  - **Plano Completo / Plus+ (Âncora "Mais Popular" — ex.: R$ 149,90/mês):** Acesso a **Perimenopausa & Saúde Feminina** ou **múltiplos pilares integrados** (ex.: Sono + Cabelo + Sexual), reavaliações bimestrais/revisão de exames contínua, prioridade de agenda e SLA prioritário no WhatsApp Clínico.
  - **Plano Premium / Longitudinal (Opcional ou Fase 2 — ex.: R$ 199,90/mês):** Na V1, apenas se validado no Sprint 14d com foco em acompanhamento intensivo/multiprofissional; **recomendação PO:** reservar o tier de R$ 199,90 com **Nutrição (CFN) + Treino (CONFEF)** para a **Fase 2**, após validar retenção Mês 3 no núcleo médico.
  - *Nota crítica sobre vídeo (`AUD-09`):* Jamais "esconder vídeo" como paywall se o parecer jurídico (`DEC-PEND-01` Pergunta #3) ou o protocolo clínico (ex.: Perimenopausa) exigir vídeo obrigatório na 1ª consulta.

### 1.4. Estratégia Buy vs. Build & IA Segura (`DEC-011`, `OPUS-11`, `REF-030`, `REF-032`)
`[DECISÃO ARBITRADA]`
- **Por que adiar o Copiloto LLM próprio na V1 (<300 ativos):** A Anvisa suspendeu a Voy Brasil por ~40 dias (`REF-005`) sob suspeita de SaMD sem registro/AFE (`RDC 657/2022`). Construir um copiloto LLM customizado na V1 adiciona risco existencial (`RSK-002`), obriga Comissão de IA (`CFM 2.454/2026`), auditoria anti-*prompt injection* (`REF-008`) e custo de engenharia **sem ROI real para 50–250 pacientes**.
- **O que CONSTRUIR (BUILD — diferencial proprietário):** Front-ends segregados (**Marca Ele** e **Marca Ela**), Pré-triagem determinística (gate ético pré-pagamento), Checkout transparente anti-ANS/CDC, Portal do Paciente (Diário de 30s estilo Clue, Linha do Tempo de Exames, Dossiê 180d, Cancelamento 1 clique) e Orquestrador WhatsApp Dual-Lane.
- **O que COMPRAR / INTEGRAR (BUY — risco regulatório terceirizado com segurança):**
  - **Prontuário Eletrônico NGS2** pronto de mercado (guarda legal de 20 anos, trilha de auditoria, LGPD);
  - **Prescritor Eletrônico ICP-Brasil** de mercado (com roadmap/integração SNCR pronta para Fase 1B);
  - **Doctor Wise PRO (`REF-032`, `WPP-043`):** ~R$ 19–35/mês/médico como apoio bibliográfico interno (PubMed + bulas Anvisa), **sob regra inviolável de uso 100% anonimizado** (zero nome/CPF/exame identificável inserido);
  - **Rapidoc Brasil (`REF-030`, `DEC-015`, `FABLE-11`):** Avaliar exclusivamente mediante parecer jurídico (Pergunta #11) como **eventual ponte Fast-Track temporária (Onda 0)** ou **retaguarda híbrida de PA 24/7** — nunca substituindo os protocolos longitudinais proprietários de Perimenopausa/Cabelo/Sexual/Sono.

---

## 2. Arquitetura Funcional do Ecossistema (Chassi Único → Duas Marcas)

```mermaid
flowchart TD
    subgraph FRONT ["Camada 1 — Marcas & Domínios 100% Separados (DEC-008 · AUD-05/10/11)"]
        ME["MARCA ELE (Domínio & Visual Próprios)\nCabelo | Saúde Sexual | Sono/Hábitos (sem B1/C1)\nEstética masculina limpa/adulta — ZERO 'bomba'/redpill (CFM 2.333)"]
        ML["MARCA ELA (Domínio & Visual Próprios)\nPerimenopausa (Estradiol/Prog.) | Cabelo | Sono/Hábitos\nEstética científica/acolhedora estilo Clue/Flo/Elektra/Charli"]
    end

    subgraph GATE ["Camada 2 — Gate Ético Pré-Pagamento (ZERO PIXEL A PARTIR DAQUI — LGPD Art. 11)"]
        ID["Verificação Identidade + Idade >= 18\n+ Termo Anti-ANS (Lei 9.656) + Consentimento LGPD"]
        PRE["Pré-Triagem Clínica Determinística (Master Medical Profile)\nBloqueia: nitratos em DE, gestação/teratogenicidade, estética anabólica,\nrisco suicida -> redireciona CVV 188 / SAMU 192"]
        PAY["Checkout Transparente CDC\nSem promessa de receita | Aviso remédio/exame à parte\nReembolso integral APENAS se inelegível na pré-triagem"]
    end

    subgraph CORE ["Camada 3 — Chassi Tecnológico-Clínico Único (CNPJ Neutro — DEC-015)"]
        PAC["Portal Web do Paciente (Mobile-First)\n- Diário de Sintomas 30s (link WhatsApp)\n- Upload & Linha do Tempo de Exames (plano próprio)\n- Minhas Receitas Abertas (ICP-Brasil)\n- Calendário Clínico M1-M6 + Dossiê Portável 180d\n- Aviso 3d + Cancelamento 1 Clique"]
        WPP["WhatsApp Dual-Lane (2 Filas Segregadas)\n- Fila Admin (<=2h úteis): cobrança/app/agenda (ZERO clínica)\n- Fila Clínica (<=8h úteis): equipe habilitada, log 100% no PEP,\n  auto-resposta crise 24h (SAMU 192 / CVV 188)"]
        CLIN["Retaguarda Clínica (BUY na V1 — DEC-011)\n- Prontuário NGS2 (guarda 20 anos)\n- Teleconsulta Vídeo + SOAP Manual Estruturado\n- Prescritor ICP-Brasil (Formulário Fechado ZERO Port. 344)\n- Doctor Wise PRO (apoio bibliográfico anonimizado)\n- Painel de Auditoria & Veto do Diretor Técnico"]
    end

    ME --> ID
    ML --> ID
    ID --> PRE
    PRE -->|Elegível| PAY
    PRE -->|Inelegível / Red Flag| END1["Encerramento Ético + Orientação Presencial\n(Zero Cobrança ou Reembolso Integral Pré-Triagem)"]
    PAY --> PAC
    PAY --> CLIN
    PAC <--> WPP
    WPP <--> CLIN
```

### Matriz de Segregação Arquitetural (Chassi Único vs. Experiência de Marca)
| Camada Funcional | Compartilhada Ele/Ela? | Visível ao Paciente? | Trava Regulatória / Operacional Crítica |
|---|---|---|---|
| **Domínio, Nome Fantasia, UI, Copy, Redes Sociais, WABA** | **Não** (`DEC-008`, `AUD-10/11`) | Sim | Zero nomes de remédios tarjados (`Lei 9.294/96`), zero estética hormonal (`CFM 2.333`), CRM PJ + DT visíveis no rodapé (`CFM 2.336`), criativos 100% humanos (`DEC-009`). |
| **Gate Identidade ≥18 + Pré-Triagem + Master Medical Profile** | **Sim** (tematizado por marca) | Sim | **ZERO pixel** de Meta/Google/TikTok/Clarity após tela 1 (`RSK-007`, FTC vs. Hims); checagem cruzada de polifarmácia entre pilares. |
| **Checkout, Recorrência, Aviso 3d e Cancelamento** | **Sim** (CNPJ neutro) | Sim | Contrato de prestação ambulatorial própria (anti-ANS `RSK-016`); regra CDC explícita do anual; reembolso somente pré-triagem (`DEC-013`). |
| **Prontuário NGS2 + Vídeo + Prescritor ICP-Brasil + Doctor Wise** | **Sim** | Indireto (vídeo/PDF) | Guarda 20 anos; formulário fechado ZERO Portaria 344 (`DEC-010`); receita aberta sem rebate (`RSK-006`); zero copiloto LLM próprio na V1 (`DEC-011`). |
| **WhatsApp Dual-Lane (Admin vs. Clínico) + Auditoria DT** | **Sim** (máscara por marca) | Sim | Separação rígida de filas (`FABLE-07`); leigo nunca opina sobre dose/efeito; 100% da fila clínica registrada no PEP NGS2; protocolo crise 24h. |

---

## 3. Métricas de Produto (North Star + Guardrails Clínicos, Regulatórios e Financeiros)

`[DECISÃO / RECOMENDAÇÃO]` Métricas que incentivam volume de receitas emitidas ou velocidade cega de prescrição são **estritamente proibidas** (`CFM 2.454 Art. 19 §2º`, `RSK-004`, `RSK-017`). Toda a árvore de KPIs parte do **unit economics corrigido** (`OPUS-01`, `FABLE-02`: ARPU líquido real **~R$ 89,70** no mix base, remuneração médica variável por ato `DEC-012`, margem de contribuição unitária **+R$ 31,70 a +R$ 45,37** sem presencial custeado, break-even **~500–880 ativos**).

### 3.1. North Star Metric (NSM)
> **Assinantes Ativos em Cuidado Longitudinal no Mês 3+ (Medidos na Coorte Mensal Pura)**
> *Definição operacional:* Total de pacientes pagantes que concluíram a 1ª avaliação clínica, permanecem ativos há **≥ 90 dias** na **coorte mensal pura** (sem maquiagem de retenção forçada por planos anuais — `OPUS-06`) e realizaram ao menos **1 evento clínico válido nos últimos 45 dias** (check-in no diário de sintomas, upload de exame ou retorno médico).

### 3.2. Painel de KPIs de Produto e Guardrails Vinculantes

| Pilar | KPI | Definição / Fórmula | Meta V1 `[HIPÓTESE]` | Gatilho Vermelho (Ação Obrigatória) |
|---|---|---|---|---|
| **Retenção Real (`OPUS-06`)** | Retenção Mês 3 (Coorte Mensal) | `% coorte mensal ativa no D90` | **≥ 60%** (Perimenopausa: **≥ 70%**) | `< 45%` → pausar mídia paga; auditar fricção de exames e calendário M1–M3 |
| **Retenção Real** | Vida Média (Coorte Mensal) | `1 / Churn Mensal Médio` | **6 a 8 meses** | `< 4 meses` → LTV abaixo do piso econômico (`RSK-005`) |
| **Qualidade de Demanda (`RSK-012`)** | Taxa de Elegibilidade Pré-Triagem | `% que iniciam pré-triagem e são elegíveis` | **55% a 75%** | `< 40%` → copy atraindo demanda inelegível (ex.: estética/testo normal) |
| **Ativação Clínica** | Taxa de Conclusão de Exame + 1ª Conduta (Perimenopausa/Cabelo Fem.) | `% pagantes que completam 1ª conduta em ≤ 30d` | **≥ 75%** | `< 60%` → ativar rede de desconto em lab e ajuste de ciclo de cobrança |
| **Engajamento Longitudinal** | Adesão ao Diário 30s (30d) | `% ativos com ≥ 2 registros no mês` | **≥ 50%** (Marca Ela: **≥ 65%**) | `< 30%` → reduzir fricção do link WhatsApp de 1 toque |
| **Unit Economics (`OPUS-01`, `DEC-012`)** | Margem de Contribuição Unitária | `ARPU Líquido (~R$ 89,70) − (Ato Médico + Suporte + Tech)` | **+R$ 31,70 a +R$ 45,37** (35%–51%) | `< R$ 25,00` → revisar mix de planos ou remuneração por ato |
| **Aquisição (`OPUS-08`)** | CAC Blended & Payback | `Custo Aquisição / Novos Pagantes` | **CAC R$ 65–120 · Payback ≤ 3m** | `Payback > 3,5m` → congelar escala de mídia paga (*stage-gate*) |
| **SLA Operacional (`FABLE-07`)** | Tempo de 1ª Resposta WhatsApp | Mediana e P90 em horário comercial | **Admin ≤ 2h · Clínico ≤ 8h úteis** | `Clínico > 24h úteis` → acionar escala médica reserva / pausar tráfego |
| **Capacidade Clínica** | Tempo até 1ª Teleconsulta | Intervalo entre aprovação pré-triagem e vídeo | **≤ 48–72h úteis** | `> 72h úteis` → ativar lista de espera automática no checkout |
| **Guardrail Clínico (`RSK-013`)** | Conformidade de Protocolos & Notivisa | Auditoria DT em 100% dos 50 primeiros casos; ≥10% depois | **0 violações graves** (nitratos, teratogenicidade, crise) | `≥ 1 violação grave` → **Freeze imediato do pilar + revisão DT** |
| **Guardrail Ético (`RSK-004`, `RSK-017`)** | Taxa de Prescrição (Apenas Alerta — NUNCA Meta) | `% teleconsultas com receita emitida` | **Sem meta comercial** (esperado 65%–85%) | `> 95%` persistente em médico → auditoria DT contra "carimbo automático" |
| **Guardrail Reputacional (`REF-017`)** | Chargeback & Queixa de Cobrança | `% faturamento contestado` | **Chargeback < 1,5% · 0 queixa renovação oculta** | `> 2,5%` → auditar aviso 3d e copy do checkout |

---

## 4. O QUE AINDA NÃO ESTAMOS ENXERGANDO

> **Nota do Head of Product:** Esta seção é o radar anti-autoengano da RedePill. Ela mapeia **14 pontos cegos críticos** (classificados por **Probabilidade × Impacto × Urgência**) que ainda não foram percebidos ou resolvidos nas discussões dos sócios (`reuniao.md`, `chat.md`, `AUD-01..12`), além de **4 oportunidades de diferenciação ocultas** capazes de construir MOAT real frente a Manual, Voy, Medleve, Liti e Figo Saúde.

### 4.1. Tabela-Resumo dos 14 Pontos Cegos Críticos

| ID | Ponto Cego Crítico | Domínio | Prob. | Impacto | Urgência | Risco Vinculado |
|---|---|---|---|---|---|---|
| `PC-01` | **Assimetria de Audiência do Renato na Marca Ela** (público masculino/fitness vs. mulheres 35–55 em perimenopausa) | Distribuição / GTM | **Muito Alta** | **Crítico** | **Imediata (Sprint 14d)** | `RSK-005`, `RSK-012` |
| `PC-02` | **Abismo do Exame Laboratorial e Glosa de Convênio** (abandono de 30–50% no M1 esperando exames + glosa de médico fora da rede) | Produto / Ativação | **Alta** | **Crítico** | **Imediata (Sprint 14d)** | `RSK-008`, `LAC-006` |
| `PC-03` | **Colapso de Alinhamento Emocional/Ético na Marca Ele (`AUD-07` "bomba/viril")** — expectativa oculta dos sócios vs. CFM 2.333 | Governança / Marca | **Muito Alta** | **Existencial** | **Imediata (Onda 0)** | `RSK-003`, `RSK-017` |
| `PC-04` | **Delegação do Veto Regulatório a Sócio Tributarista (`AUD-12` / `WPP-059`)** — falsa sensação de segurança jurídica | Governança / Legal | **Alta** | **Existencial** | **Imediata (Hoje)** | `RSK-016`, `RSK-017` |
| `PC-05` | **Desalinhamento de Incentivo: Médico por Ato (`DEC-012`) vs. WhatsApp Clínico Contínuo** — quem responde o efeito colateral no Dia 10? | Operação / Clínica | **Alta** | **Alto** | **Onda 0 (Antes do Contrato Médico)** | `RSK-005`, `RSK-013` |
| `PC-06` | **Falsa Economia do "Chassi Único = Custo Único"** — duplicação oculta de recrutamento médico (gineco/menopausa ≠ clínico geral), WABAs, redes e foco | Operação / Caixa | **Alta** | **Alto** | **Imediata (Sprint 14d / Onda 0)** | `RSK-005`, `RSK-011` |
| `PC-07` | **Seleção Adversa / "Turismo de Consulta e Pedido de Exames"** no plano mensal com cancelamento em 1 clique | Comercial / Preço | **Muito Alta** | **Alto** | **Imediata (Sprint 14d)** | `RSK-005`, `RSK-008` |
| `PC-08` | **Polifarmácia Silenciosa entre Pilares** (ex.: minoxidil oral + tadalafila = hipotensão; estrogênio + enxaqueca com aura = AVC) | Segurança Clínica | **Média** | **Existencial** | **Onda 0 (PRD / PEP)** | `RSK-013` |
| `PC-09` | **Usuários de Anabolizantes Underground Entrando Disfarçados por Cabelo e DE** (hematócrito alto, eixo HPT suprimido, hipertensão) | Segurança Clínica | **Alta** | **Crítico** | **Onda 0 (Protocolos V1)** | `RSK-013`, `RSK-003` |
| `PC-10` | **Armadilha de Margem e Conselho (CFN/CONFEF) na Escada R$ 149,90 / R$ 199,90 (`AUD-09`)** | Preço / Regulatório | **Alta** | **Alto** | **Imediata (Sprint 14d)** | `RSK-005`, `LAC-012` |
| `PC-11` | **Dependência de Número Único de WhatsApp Business (Risco de Banimento Meta)** em saúde/telemedicina | Tecnologia / Operação | **Média** | **Crítico** | **Onda 0 (Arquitetura WABA)** | `RSK-007`, `RSK-013` |
| `PC-12` | **Fricção de Receita Aberta na Farmácia Física** (preço de balcão surpresa, falta de dosagem em estradiol transdérmico, recusa de QR Code por balconista) | Experiência / Retenção | **Alta** | **Alto** | **V1 (Onboarding / UX)** | `RSK-008` |
| `PC-13` | **Sombra da Figo Saúde (`REF-031`) e Incumbentes no Mesmo Ecossistema (WBC)** — risco de guerra de narrativa no "exame + WhatsApp + IA" | Competitivo | **Média** | **Alto** | **Onda 0 / V1** | `RSK-008`, `RSK-012` |
| `PC-14` | **Gargalo Invisível do Recrutamento de Médicos Capacitados em Perimenopausa (FEBRASGO) vs. Remuneração por Ato de R$ 40–55** | Oferta Clínica | **Alta** | **Crítico** | **Imediata (Sprint 14d — 10 médicos)** | `RSK-005`, `RSK-013` |

### 4.2. Análise Aprofundada dos Pontos Cegos Mais Perigosos

1. **`PC-01` — O Elefante na Sala do Founder-Led Growth na Marca Ela `[INFERÊNCIA CRÍTICA]`:**
   - *Suposição perigosa:* Renato é o canal orgânico gratuito (`DEC-002`) e Perimenopausa é o oceano azul da V1 (`AUD-08`, `DEC-010`).
   - *Realidade oculta:* Renato (43 anos, histórico Fit Feed/esporte) tem altíssima probabilidade de possuir audiência majoritariamente masculina e jovem (`LAC-005`). Uma mulher de 46 anos com fogachos, insônia e queda de libido **não** confia seu tratamento hormonal a um criador masculino fitness — ela exige **escuta de médicas mulheres e criadoras 40+** (`REF-033`). Sem um **Co-Rosto Clínico Feminino** (ex.: Diretora Técnica mulher ou médica embaixadora sob CFM 2.336) já na Onda 0, a Marca Ela cairá na mídia paga sem pixel (`FABLE-13`) com CAC > R$ 200–300, quebrando o teto de CAC (R$ 65–120).
2. **`PC-02` — O Abismo do Exame Laboratorial e Glosa de Planos `[INFERÊNCIA CRÍTICA]`:**
   - *Suposição perigosa:* O paciente usa o plano de saúde para exames (custo zero de lab — `REF-014`).
   - *Realidade oculta:* Na Perimenopausa (mamografia/preventivo recente, perfil lipídico, glicemia, TSH, FSH/estradiol quando indicado) e Cabelo Feminino (ferritina, TSH, hemograma), entre a 1ª consulta, a **glosa do pedido de médico não credenciado** (`LAC-006`, `OPUS-21`), a coleta e o retorno (10–20 dias), **30% a 50% das pacientes travam ou cancelam no Mês 1** sentindo que pagaram e "não receberam tratamento". *Remédio de Produto:* validar glosa em 3–5 operadoras/labs no Sprint 14d + convênio de tabela popular direta em laboratórios (sem rebate!) + entrega imediata no Dia 1 de plano estruturado de manejo de sintomas/sono + diário de 30s.
3. **`PC-03` e `PC-04` — O Risco Duplo de Governança Revelado em `AUD-07` e `AUD-12` `[FATO + ALERTA EXISTENCIAL]`:**
   - *Realidade oculta:* Mesmo após a reunião inicial, em 03/12 (`AUD-07`) o discurso mental para a Marca Ele continuava ancorado em *"bomba, TRT e derivados, academia, sexo"*; e em 04/12 (`AUD-12`) Renato autorizou João Henrique (tributarista/societário, não especialista em Direito Médico/Anvisa/ANS) a *"bater no peito"* e dispensar advogados especialistas. Se essa fratura de alinhamento não for resolvida **por escrito** no Acordo de Sócios (`DEC-PEND-02`) e no Parecer Formal das 32 Perguntas (`DEC-PEND-01`), o produto nascerá em rota de colisão direta com interdição Anvisa, autuação ANS e denúncia CRM.
4. **`PC-05` e `PC-14` — A Dupla Armadilha na Oferta Médica (Remuneração por Ato vs. Qualificação em Perimenopausa + WhatsApp) `[INFERÊNCIA]`:**
   - *Realidade oculta:* Pagar R$ 40–55 por teleconsulta inicial (`DEC-012`) atrai médicos generalistas recém-formados (adequados para alopecia simples/DE sob protocolo fechado), mas **pode não atrair ginecologistas/endocrinologistas ou médicos de família experientes em climatério/FEBRASGO** — que cobram R$ 120–250/consulta fora do plano! Além disso, pagar apenas por consulta fechada cria **incentivo zero** para o médico responder dúvidas clínicas no WhatsApp no Dia 10. *Remédio de Produto:* validar cotações reais com **5 médicos generalistas + 5 médicos com prática em climatério/menopausa** no Sprint 14d (`LAC-006`), estruturar **tabela diferenciada por complexidade de ato** (ex.: ato Perimenopausa/Plus+ maior, absorvido pela ancoragem do Plano Plus+ a R$ 149,90) e incluir **taxa de cobertura clínica de 30 dias (bundle)** ou plantão clínico assíncrono dedicado.
5. **`PC-06` — Duplicação Silenciosa de Esforço nas Duas Marcas `[INFERÊNCIA]`:**
   - *Realidade oculta:* Software compartilhado não impede que duas marcas simultâneas dupliquem WABAs, identidades visuais, produção de vídeo humano (`DEC-009`), atendimento e recrutamento médico, diluindo o caixa de R$ 120k–220k (`DEC-PEND-03`). *Remédio de Produto:* chassi nasce 100% *multi-brand ready*, mas o **Sprint de 14 dias define a sequência disciplinada de estreia** (Onda V1A na marca de maior evidência orgânica/conversão + Onda V1B na segunda marca 30–45 dias depois).
6. **`PC-07` — Seleção Adversa ("Turismo de Consulta") no Mensal 1-Clique `[INFERÊNCIA]`:**
   - *Realidade oculta:* Assinar R$ 119–129, consumir 1 vídeo de 20 min + bateria de exames + receita de 90 dias e cancelar no Dia 25 gera prejuízo líquido imediato (CAC não recuperado). *Remédio de Produto:* testar no Sprint 14d (1) **Taxa de Avaliação + Mensalidade Leve**, (2) **Ciclo Trimestral Transparente**, e (3) **Ancoragem Clínica 2–3 planos (Hello Alpha)**, travando o modelo que maximiza payback ≤ 3m sem ferir o CDC.
7. **`PC-08` e `PC-09` — Polifarmácia Cruzada e Usuários Underground Disfarçados `[INFERÊNCIA CLÍNICA]`:**
   - *Realidade oculta:* Minoxidil oral + tadalafila somam vasodilatação (síncope/hipotensão); estrogênio oral + enxaqueca com aura eleva risco de AVC; usuários de estanozolol/testosterona underground entram na V1 por queda capilar ou DE com hematócrito alto e eixo suprimido. *Remédio de Produto:* **Master Medical Profile único** entre todos os pilares + pergunta obrigatória acolhedora/sigilosa sobre uso de hormônios/SARMs nos últimos 12 meses + protocolos clínicos fechados assinados pelo DT.
8. **`PC-11` e `PC-12` — Pontos Únicos de Falha Operacional (Banimento WABA + Atrito no Balcão da Farmácia) `[INFERÊNCIA OPERACIONAL]`:**
   - *Realidade oculta:* A Meta bloqueia números WhatsApp Business por denúncias ou palavras-chave ligadas a fármacos — se o WhatsApp for o único canal clínico, a clínica "fica muda" da noite para o dia! No balcão, pacientes frequentemente desistem do tratamento ao descobrir que o estradiol gel/adesivo custa R$ 120–180 ou quando o balconista recusa a receita digital ICP-Brasil por desconhecimento. *Remédio de Produto:* Portal Web autenticado como **fonte primária de verdade** (WhatsApp é camada de notificação/acesso sobre API Oficial com WABA separada por marca e número reserva quente) + **Guia Prático de Farmácia** anexado à receita (passo a passo de validação QR Code ICP-Brasil/ITI + faixa média transparente de custo dos fármacos em grandes redes, sem rebate).

### 4.3. Oportunidades de Diferenciação Ainda Não Percebidas pelo Time
1. **Dossiê Clínico Portável para os 180 Dias (Transformar Risco `RSK-009` em Moat — `[RECOMENDAÇÃO]`):** No Mês 5, o sistema gera automaticamente um PDF clínico estruturado (evolução do diário de sintomas, exames comparados, medicações e tolerabilidade) para o paciente levar ao seu médico presencial do convênio ou parceiro. Nenhum player BR (`Manual`, `Medleve`, `Omens`) entrega isso — transforma a clínica em **aliada do médico presencial**, reduzindo atrito ético no CRM.
2. **Diário de Sintomas de 30 Segundos via WhatsApp (Zero Fadiga de App — `[RECOMENDAÇÃO]`):** Em vez de obrigar o paciente a baixar um app nativo estilo `Clue` (alta taxa de desinstalação D30 no Brasil), enviar 1x/semana um link web autenticado de 1 toque no WhatsApp (3 perguntas rápidas de fogachos/sono/libido/queda) que alimenta o gráfico visual do paciente e o resumo clínico do médico no retorno.
3. **Protocolo "Causa Raiz" como Ponte Ética (Homem Testo 300–500 & Mulher Cansada — `[RECOMENDAÇÃO]`):** Capturar positivamente o homem sintomático com testosterona normal-baixa (`REU-005`) via trilha legítima de **Sono Profundo, Apneia, Estresse/Cortisol, Tireoide e Microdeficiências**, resolvendo a causa real e criando confiança de longo prazo em vez de rejeição seca.
4. **Selo de Transparência Radical ("Anti-Manual / Anti-Hims") (`[RECOMENDAÇÃO]`):** Três compromissos auditáveis impossíveis de copiar rápido por incumbentes dependentes de margem de manipulado e renovação opaca: (a) *"Receita 100% sua — zero comissão de farmácia"*, (b) *"Zero rastreador de anúncio nos seus dados de saúde"*, e (c) *"Aviso 3 dias antes de cobrar + cancelamento em 1 clique"*.

---

## 5. Mapa dos Entregáveis de Produto (Suite Completa v2.1)

| Documento | Finalidade | Link |
|---|---|---|
| **PRD Completo + Anexo de Protocolos Clínicos V1** | Personas, jornadas, RFs/RNFs, regras anti-ANS/LGPD/WhatsApp Dual-Lane e protocolos médicos assináveis pelo DT | [`produto/PRD_REDEPILL.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/PRD_REDEPILL.md) |
| **User Story Mapping & Backlog Priorizado** | Épicos, Histórias de Usuário, Critérios de Aceite e Priorização **RICE + MoSCoW** | [`produto/BACKLOG_PRIORIZADO.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/BACKLOG_PRIORIZADO.md) |
| **Roadmap por Ondas & Hard Gates** | Pré-Onda 14d → Onda 0 → V1 → Fase 1B → Fase 2 → Fase 3, dependências e cronograma realista | [`produto/ROADMAP.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/ROADMAP.md) |
| **Matriz Mestre de Riscos (`RSK-001..018`)** | Alinhamento 1:1 ao Registro Único, KRIs de alerta precoce, mitigação e playbooks de crise | [`produto/MATRIZ_RISCOS.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/MATRIZ_RISCOS.md) |
| **Contrato Vinculante Produto → GTM** | Fonte de verdade obrigatória para Marketing (Agente 2) e Vendas (Agente 3) | [`produto/CONTRATO_PRODUTO_GTM.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/CONTRATO_PRODUTO_GTM.md) |
