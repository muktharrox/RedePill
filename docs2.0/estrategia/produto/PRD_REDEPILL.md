# PRD — Documento de Requisitos de Produto (RedePill · Chassi Multimarca Ele & Ela)

- **Projeto:** RedePill (Holding / Chassi Tecnológico-Clínico — **Marca Ele** & **Marca Ela**)
- **Versão:** `v2.1 — Especificação Funcional, Clínica e Regulatória (SEM CÓDIGO DE PRODUTO)`
- **Responsável:** Agente 1 — Head of Product / Product Owner
- **Documentos Vinculados:** [`01_PRODUTO_PO.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/01_PRODUTO_PO.md), [`CONTRATO_PRODUTO_GTM.md`](file:///C:/Projetos/RedePill/docs2.0/estrategia/produto/CONTRATO_PRODUTO_GTM.md), [`00_DOCUMENTO_CONSOLIDADO.md`](file:///C:/Projetos/RedePill/docs2.0/pesquisa/00_DOCUMENTO_CONSOLIDADO.md), [`07_OPORTUNIDADES_E_RISCOS.md`](file:///C:/Projetos/RedePill/docs2.0/pesquisa/07_OPORTUNIDADES_E_RISCOS.md).
- **Trava de Implementação:** Nenhum módulo clínico/transacional entra em desenvolvimento antes da aprovação dos Hard Gates de Pré-Onda (Sprint 14d) e Onda 0 (`DEC-PEND-01..07`).

---

## 1. Contexto, Escopo e Classificação Epistêmica

- **`[FATO]`** A arquitetura do produto atende à convergência dos sócios em 04/12 (`DEC-008`, `WPP-060`, `AUD-05/10/11`) e às auditorias independentes Opus/Fable (`OPUS-02/04/11/12`, `FABLE-06/07/10/12`): **um único chassi tecnológico-clínico sob CNPJ neutro**, operando **duas experiências de marca 100% segregadas** (**Marca Ele** e **Marca Ela**).
- **`[DECISÃO ARBITRADA — DEC-010, DEC-011]`** A V1 adota a **Opção A Limpa (ZERO Portaria SVS/MS 344/98)** e estratégia **Buy vs. Build** para infraestrutura regulada (Prontuário NGS2 pronto + Prescritor ICP-Brasil + apoio bibliográfico **Doctor Wise PRO** `REF-032`), adiando copiloto LLM próprio para ≥ 300 ativos (Fase 1B) para eliminar exposição SaMD/Anvisa (`RSK-002`).

### 1.1. Matriz de Escopo (In-Scope V1 vs. Out-of-Scope)
| Módulo / Capacidade | V1 (Opção A Limpa) | Fase 1B (≥300 ativos + SNCR) | Fase 2 (Break-even) | Fase 3 (Pós-APIs) |
|---|---|---|---|---|
| **Pilares Clínicos** | Perimenopausa convencional (estradiol/progesterona), Queda Capilar, Saúde Sexual, Sono/Hábitos (sem B1/C1) | TRT Clínica (C5) + Protocolo Testo 300–500 + Saúde Mental/Sono (C1) | Metabólico/GLP-1 registrado (receita retida aberta) | Expansão FemTech (assoalho pélvico/fertilidade) |
| **Profissionais** | Médicos (remuneração variável por ato `DEC-012`) + Diretor Técnico | + Médicos especializados em endócrino/psiquiatria | + Nutricionistas (`CFN`) + Educadores Físicos (`CONFEF`) | Rede multidisciplinar + parceiros presenciais |
| **IA & Apoio Clínico** | **ZERO copiloto LLM próprio**; apoio bibliográfico anonimizado via **Doctor Wise** (`DEC-011`) | Copiloto LLM de bastidor (SOAP + respostas brutas + opt-out `CFM 2.454`) | Parsing avançado de exames + wearables (bastidor) | Motor preditivo longitudinal (sob auditoria CFM/Anvisa) |
| **Farmácia & Exames** | Receita aberta ICP-Brasil; exames via plano do paciente ou guia popular sem rebate | Mesma regra + SNCR homologado | Clube de descontos em farmácia **sem rebate** (`Impulso+`/`Liti`) | Ecossistema de benefícios/FemFin (`WPP-056`) |
| **Wearables / Hardware** | **ZERO hardware e ZERO API** (`DEC-004`) | **ZERO** | APIs Apple Health / Health Connect | Hardware próprio (HRV+temp, sem SpO2, Anatel) ou FemTech devices |

---

## 2. Personas de Produto

### 2.1. Persona 1 — "Carla" (Marca Ela · Core Perimenopausa / Sono / Cabelo)
- **Perfil `[INFERÊNCIA — REU-011, AUD-06..08, REF-029/033]`:** Mulher, 44 anos, Classe B / C alta, renda familiar R$ 7k–18k/mês, possui plano de saúde empresarial, trabalha fora e tem rotina sobrecarregada.
- **Dores Reais:** Insônia recorrente (alinhado ao Vigitel 2025 `IMG-11`: 31,7% insônia), ondas de calor noturnas, névoa mental, queda de libido e cabelo raleando; foi ao ginecologista do convênio em consulta de 10 minutos e ouviu *"é estresse/normal da idade"*; clínica particular de climatério custa R$ 800–1.500 avulsa.
- **Objeções / Medos:** Rejeição visceral a estética masculina/maromba ou nome "red pill" (`CONTR-005`); medo de hormônio sem controle ou manipulado duvidoso; receio de renovação escondida; frustração se pagar e travar esperando exames glosados pelo convênio (`PC-02`).
- **O que valoriza no produto:** Estética limpa e científica (`Clue / Flo / Elektra / Charli`), médica que escuta em vídeo, explicação clara dos exames, diário de sintomas de 30s no WhatsApp e receita aberta transparente.

### 2.2. Persona 2 — "Marcos" (Marca Ele · Core Queda Capilar / Saúde Sexual / Sono)
- **Perfil `[INFERÊNCIA — REU-005..007, REF-017/018]`:** Homem, 36 anos, Classe B / C alta, digitalizado, consome conteúdo de saúde/rotina/esporte, busca discrição e resolutividade.
- **Dores Reais:** Vergonha de falar de disfunção erétil ou queda capilar em consultório presencial; sono fragmentado (<6h/noite `IMG-11`); desconfiança da renovação automática da Manual (`REF-017`) e falta de continuidade em consultas avulsas de 5 minutos (`Medleve`).
- **Subperfis Críticos de Risco que o Produto DEVE Tratar (`FABLE-04`, `FABLE-10`, `PC-09`):**
  - *Subperfil 2A — "Pós-Ciclo / Underground":* Homem de 24–38 anos usando esteroides clandestinos que busca a V1 por queda capilar acelerada ou DE; exige triagem acolhedora (não punitiva) sobre uso de hormônios/SARMs nos últimos 12 meses para conduta segura de redução de danos.
  - *Subperfil 2B — "Sintomático Testo 300–500" (`REU-005`):* Homem cansado buscando "reposição" com exame normal; barrado para TRT na V1/estética, mas acolhido eticamente na trilha de **Sono, Estresse & Investigação de Causas Reversíveis** (`PC-03`).

### 2.3. Persona 3 — "Dra. Beatriz / Dr. Lucas" (Médico Parceiro · Remunerado por Ato `DEC-012`)
- **Perfil `[INFERÊNCIA — REU-019/024, PC-14]`:** Dois perfis necessários desde o dia 1: (a) Clínico Geral / MFC experiente para Cabelo, Saúde Sexual e Sono sem controlados; (b) Ginecologista / Endocrinologista / MFC capacitado em climatério (FEBRASGO) para Perimenopausa.
- **Dores Reais:** Plantões exaustivos; medo de exposição ética no CRM (`RSK-001/003/017`); perda de tempo lendo formulários desestruturados; recusa absoluta em "só clicar OK em receita pronta" (`WPP-059`).
- **Necessidades no Produto:** Anamnese limpa e estruturada + *Master Medical Profile* com alertas de interação/red flags; autonomia clínica soberana; remuneração justa por ato (diferenciada por complexidade + cobertura de ciclo); acesso rápido a **Doctor Wise PRO**; proteção de Seguro RC institucional e respaldo do DT.

### 2.4. Persona 4 — "Dr(a). Diretor(a) Técnico(a) (DT)" (Guardião Regulatório `RSK-001`, `FABLE-08`)
- **Perfil `[FATO — Parecer CFM 15/2026]`:** Médico(a) com CRM ativo no estado da sede, legalmente corresponsável por todos os atos clínicos e publicidade médica da PJ.
- **Necessidades no Produto:** Painel de auditoria de prontuários (100% dos primeiros 50 casos + amostragem ≥ 10%), alertas de taxa de prescrição atípica (>95% por médico), fluxo simples de revisão/veto de peças de marketing (SLA 24–48h), registro central de eventos adversos (Notivisa) e cláusula de veto absoluto no Acordo de Sócios (`DEC-PEND-02`).

---

## 3. Jornadas Ponta a Ponta

### 3.1. Fluxo Ponta a Ponta — Paciente (Aquisição → Pré-Triagem → Consulta → Cuidado M1–M6)

```mermaid
sequenceDiagram
    actor P as Paciente (Ele ou Ela)
    participant LP as LP Marca Dedicada (Com Pixel Institucional)
    participant GATE as Gate Ético & Pré-Triagem (ZERO PIXEL)
    participant PAY as Checkout Anti-ANS / CDC
    participant CLIN as Teleconsulta Vídeo + PEP NGS2 + ICP-Brasil
    participant PAC as Portal + WhatsApp Dual-Lane

    P->>LP: Acessa Marca Ele ou Marca Ela (conteúdo humano)
    LP->>GATE: Inicia avaliação (corte absoluto de pixels LGPD)
    GATE->>P: Verificação idade >= 18 + CPF + Termo Anti-ANS & LGPD
    GATE->>P: Preenche Master Medical Profile + Quiz do Pilar
    alt Red Flag Grave / Crise Suicida / Nitrato / Gestação Teratogênica / Estética Anabólica
        GATE->>P: Bloqueio Ético Imediato (CVV 188 / SAMU 192 / Orientação Presencial) — ZERO COBRANÇA
    else Elegível para Avaliação Médica
        GATE->>PAY: Exibe Planos (Escada Validada Sprint 14d) + Aviso Remédio/Exame à Parte
        P->>PAY: Pagamento (com aviso claro: reembolso 100% só pré-consulta / CDC 7d)
        PAY->>CLIN: Gera agendamento vídeo (48–72h úteis) + envia resumo estruturado ao médico
        CLIN->>P: Teleconsulta em vídeo + conduta soberana (SOAP manual + Doctor Wise se necessário)
        CLIN->>PAC: Libera Receita Aberta ICP-Brasil + Pedido de Exames + Guia de Farmácia
        loop Ciclo Longitudinal M1 a M6
            PAC->>P: Check-in Diário 30s via WhatsApp (semanal/quinzenal)
            P->>PAC: Upload de Exames (plano próprio) / Dúvida na Fila Clínica (<=8h úteis)
            PAC->>P: Aviso 3 dias antes de cobrança (Cancelamento 1 clique sempre visível)
        end
        PAC->>P: Mês 5 — Gera Dossiê Clínico Portável PDF (para revisão presencial 180d)
    end
```

### 3.2. Fluxo WhatsApp Dual-Lane (Separação Rígida Admin vs. Clínico + Crise 24h — `FABLE-07`)

```mermaid
flowchart LR
    MSG["Mensagem do Paciente no WhatsApp Oficial (WABA por Marca)"] --> BOT["Triagem Transparente (Aviso Explícito: Assistente Automático de Direcionamento)"]
    BOT -->|"Palavras-chave Crise (suicídio, dor no peito, falta de ar, desmaio, reação alérgica grave)"| CRISE["RESPOSTA IMEDIATA 24/7\nEmergência: SAMU 192 / Pronto-Socorro\nCrise Emocional: CVV 188\n+ Alerta Prioritário ao DT / Médico Plantonista"]
    BOT -->|"1. Cobrança, Acesso, Agenda, Cancelamento, Nota Fiscal"| ADM["FILA ADMINISTRATIVA\nAtendente Humano (SLA <= 2h úteis)\nREGRA: PROIBIDO OPINAR SOBRE DOSE/SINTOMA"]
    BOT -->|"2. Sintomas, Efeitos Colaterais, Exames, Dúvida de Uso"| CLI["FILA CLÍNICA\nEquipe Clínica Habilitada (seg-sex 09h-18h · SLA <= 8h úteis)\nOBRIGATÓRIO: 100% transcrito/anexado no PEP NGS2"]
    ADM -->|"Se paciente citar sintoma no chat admin"| CLI
    CLI -->|"Fora do horário comercial"| OOH["Auto-resposta clara: Horário clínico + Orientação de urgência SAMU 192 / CVV 188"]
```

---

## 4. Requisitos Funcionais (RF)

### Módulo A — Chassi Multimarca & Identidade (`DEC-008`, `CFM 2.336`)
- **`RF-001` [Must]:** Suportar renderização *multi-tenant* de marca (domínio, logo, paleta, tipografia, copy e remetentes de e-mail/WABA independentes para **Marca Ele** e **Marca Ela**) sobre a mesma base de código e banco de dados.
- **`RF-002` [Must]:** Exibir obrigatoriamente no rodapé de todas as páginas públicas e logadas: Razão Social do CNPJ neutro, número de registro PJ no CRM, nome completo e CRM/RQE do Diretor Técnico (`CFM 2.336/2023`).
- **`RF-003` [Must]:** Bloquear publicação de páginas/banners sem flag de aprovação do Diretor Técnico no CMS leve de conteúdo (`FABLE-08`).

### Módulo B — Gate de Identidade, Pré-Triagem Determinística & *Master Medical Profile* (`OPUS-12`, `FABLE-10`, `PC-08/09`)
- **`RF-004` [Must]:** Exigir cadastro com validação de CPF, data de nascimento (bloqueio duro `< 18 anos`) e verificação de identidade por documento + selfie antes da 1ª teleconsulta (`OPUS-12`, `RSK-013`).
- **`RF-005` [Must]:** Coletar consentimentos **separados e granulares** (caixas não pré-marcadas): (1) Termo de Prestação de Serviço Ambulatorial Próprio Anti-ANS (`RSK-016`), (2) Consentimento LGPD para Dados Sensíveis de Saúde (`Art. 11`), (3) Termo de Telemedicina (`CFM 2.314/2022`).
- **`RF-006` [Must]:** Manter um **Master Medical Profile (Perfil Clínico Único)** por paciente, compartilhado entre todos os pilares: alergias, medicações atuais, pressão arterial autorreportada, histórico cardiovascular/tromboembólico, enxaqueca com aura, histórico oncológico mamário/endometrial, gestação/lactação e pergunta sigilosa/acolhedora sobre uso de hormônios/esteroides/SARMs nos últimos 12 meses (`PC-08`, `PC-09`).
- **`RF-007` [Must]:** Executar motor **100% determinístico** (zero IA generativa — `DEC-011`, `RSK-002`) de pré-triagem por pilar que **nunca sugere fármaco ou dose ao paciente**, mas bloqueia red flags críticos pré-pagamento:
  - Uso de nitratos ou cardiopatia grave descompensada em Saúde Sexual;
  - Gestação, tentativa de engravidar ou lactação em opções teratogênicas de Queda Capilar;
  - Contraindicações absolutas de terapia hormonal em Perimenopausa (histórico de CA de mama/endométrio, TEV prévio, sangramento vaginal não investigado, doença hepática ativa);
  - Ideação suicida ou depressão grave em Sono/Estresse (exibindo tela imediata de acolhimento com links discáveis **CVV 188** e **SAMU 192**);
  - Intenção declarada de uso estético/performance anabólica (`CFM 2.333`).
- **`RF-008` [Must]:** Registrar log imutável (timestamp, IP, versão do questionário, respostas brutas) de toda pré-triagem concluída ou bloqueada.

### Módulo C — Checkout Transparente Anti-ANS / CDC & Gestão de Planos (`OPUS-03/06`, `DEC-013`, `AUD-05/09`)
- **`RF-009` [Must]:** Suportar configuração dinâmica de planos definidos pós-Sprint 14d (Ancoragem Clínica 2–3 planos estilo Hello Alpha `IMG-15`, Entrada+Leve ou Trimestral) sem alteração de código-fonte.
- **`RF-010` [Must]:** Exibir antes do botão "Confirmar Pagamento" caixa obrigatória de resumo em linguagem clara contendo: (1) *"Medicamentos e exames não estão inclusos"*, (2) *"Não somos plano de saúde nem pronto-socorro"*, (3) *"Prescrição depende exclusivamente de avaliação médica; reembolso integral ocorre apenas se inelegível antes da consulta ou por arrependimento CDC em 7 dias pré-consulta"*, (4) Regra exata de renovação e cancelamento (inclusive pró-rata no anual/trimestral).
- **`RF-011` [Must]:** Disparar automaticamente notificação por WhatsApp + e-mail **72 horas (3 dias corridos) antes** de toda cobrança recorrente (`OPUS-06`).
- **`RF-012` [Must]:** Disponibilizar botão **"Cancelar Assinatura" em 1 clique** no Portal do Paciente (plano mensal sem atrito; planos longos exibindo cálculo transparente do pró-rata compatível com CDC antes da confirmação).
- **`RF-013` [Must]:** Executar **Circuit Breaker de Capacidade**: quando a fila de agendamento da 1ª teleconsulta superar **72 horas úteis**, pausar checkout imediato e redirecionar novos usuários para Lista de Espera priorizada, disparando alerta ao PO e DT.

### Módulo D — Portal Web do Paciente (Mobile-First) & Continuidade M1–M6 (`REF-029`, `PC-02/12`)
- **`RF-014` [Must]:** Exibir Calendário Clínico visual M1–M6 personalizado por pilar (avaliação → check-in tolerabilidade D15 → revisão exames D30 → ajuste D60 → revisão D90 → Dossiê 180d).
- **`RF-015` [Must]:** Disponibilizar **Diário de Sintomas de 30 Segundos** acessível via link autenticado de 1 toque enviado no WhatsApp (ex.: escala semanal de fogachos/sono/humor em Perimenopausa; qualidade de sono em Sono; adesão/queda em Cabelo), gerando gráfico evolutivo no portal do paciente e na tela do médico.
- **`RF-016` [Must]:** Permitir upload seguro de exames laboratoriais (PDF/imagem) realizados pelo convênio ou particular, organizados em Linha do Tempo de Exames, com guia explicativo de exames e **Diretório de Laboratórios com Tabela Popular** (sem rebate) para mitigar glosas (`PC-02`).
- **`RF-017` [Must]:** Exibir área **"Minhas Receitas e Pedidos"** com download do PDF ICP-Brasil + **Guia Prático de Farmácia** (instruções de validação QR Code ITI para o balconista e orientação transparente sobre opções genéricas/referência — `PC-12`).
- **`RF-018` [Should]:** Gerar automaticamente no Mês 5 o **Dossiê Clínico Portável (PDF)** consolidando histórico de sintomas, exames anexados e medicações prescritas para apoiar o paciente no retorno presencial de 180 dias (`RSK-009`).

### Módulo E — Retaguarda Clínica (BUY na V1: PEP NGS2 + Vídeo + ICP-Brasil + Doctor Wise)
- **`RF-019` [Must]:** Integrar via SSO/link seguro (ou API oficial) com **Prontuário Eletrônico certificado NGS2** de mercado, garantindo guarda legal de **20 anos** e trilha de auditoria.
- **`RF-020` [Must]:** Exibir na tela do médico **100% das respostas brutas da pré-triagem + Master Medical Profile + alertas determinísticos de interação/red flags + histórico do Diário de Sintomas** (sem resumo gerado por LLM na V1 — `DEC-011`, `RSK-002`).
- **`RF-021` [Must]:** Prover sala de teleconsulta em vídeo criptografada (integrada ao PEP ou provedor de telemedicina) com registro de data/hora/duração e consentimento de teleconsulta (`CFM 2.314`).
- **`RF-022` [Must]:** Disponibilizar template **SOAP Manual Estruturado** por pilar + coleta digital obrigatória de **TCLE específico** antes da liberação de prescrição *off-label* (ex.: minoxidil oral) ou teratogênica (cabelo feminino — exigindo confirmação de contracepção/teste negativo) (`OPUS-12`).
- **`RF-023` [Must]:** Integrar **Prescritor Eletrônico ICP-Brasil** travado em **Formulário Fechado da V1 (ZERO Portaria 344/98)** aprovado pelo DT — emitindo aviso bloqueante caso um médico tente selecionar substância controlada (B1/C1/C5) fora do escopo da V1 (`DEC-010`, `RSK-010`).
- **`RF-024` [Should]:** Disponibilizar atalho externo autenticado para **Doctor Wise PRO (`REF-032`)** com banner permanente de aviso: *"Uso estritamente anonimizado: NUNCA insira nome, CPF, telefone ou PDF identificável do paciente"*.
- **`RF-025` [Must]:** Calcular e registrar extrato transparente de **Remuneração Variável por Ato Médico Concluído** (`DEC-012`), separado por tipo de ato (1ª consulta simples, 1ª consulta Perimenopausa/complexa, retorno/revisão de exames, cobertura clínica do ciclo), sem qualquer bonificação vinculada à emissão de receita (`CFM 2.454 Art. 19 §2º`).

### Módulo F — WhatsApp Dual-Lane & Farmacovigilância (`FABLE-07`, `OPUS-12`, `PC-11`)
- **`RF-026` [Must]:** Operar sobre **WhatsApp Business API (WABA) Oficial** com números segregados por marca (e contingência quente / fallback no Portal Web — `PC-11`).
- **`RF-027` [Must]:** Implementar roteamento explícito com identificação clara de automação (nunca fingindo humano — `CFM 2.454`) separando **Fila Administrativa** (SLA ≤ 2h úteis) e **Fila Clínica** (seg–sex 09h–18h, SLA ≤ 8h úteis).
- **`RF-028` [Must]:** Detectar palavras-chave de emergência/crise 24/7 disparando imediatamente mensagem padronizada (**SAMU 192 / Pronto-Socorro / CVV 188**) e gerando alerta crítico ao plantão clínico/DT.
- **`RF-029` [Must]:** Exportar/sincronizar **100% das conversas da Fila Clínica** (texto, anexos, timestamps, CRM/COREN do profissional) como anexo/evolução imutável no **Prontuário NGS2** (guarda de 20 anos).

### Módulo G — Painel do Diretor Técnico & Auditoria (`FABLE-08`, `RSK-004`, `RSK-013`)
- **`RF-030` [Must]:** Prover fila de auditoria clínica para o DT revisar **100% dos primeiros 50 atendimentos** de cada pilar/médico e amostragem aleatória de **≥ 10%** em regime contínuo.
- **`RF-031` [Must]:** Gerar alerta automático ao DT quando: (a) médico apresentar taxa de prescrição > 95% em janela ≥ 20 consultas (`RSK-017`); (b) SLA clínico exceder 24h úteis; (c) qualquer evento adverso moderado/grave for reportado (abrindo fluxo obrigatório de notificação **Notivisa/Anvisa**).

---

## 5. Requisitos Não Funcionais (RNF) e Arquitetura LGPD Completa (`OPUS-10`, `RSK-007`)

| Código | Categoria | Requisito Objetivo | Critério de Verificação |
|---|---|---|---|
| `RNF-001` | **Privacidade / Zero Pixel (`RSK-007`)** | **ZERO scripts de terceiros publicitários** (Meta Pixel, Google Ads, TikTok, Hotjar, Clarity) carregados a partir da rota `/avaliacao/*`, `/portal/*`, `/checkout/*` (dados clínicos) e `/prontuario/*`. | Auditoria de rede (DevTools / CSP strict Content-Security-Policy bloqueando domínios de ad-tech nas rotas sensíveis). |
| `RNF-002` | **LGPD — Governança (`OPUS-10`)** | Nomeação formal de **DPO (Encarregado de Dados)** publicado no site + elaboração e assinatura do **RIPD (Relatório de Impacto à Proteção de Dados)** antes do primeiro paciente real. | Documento RIPD assinado + canal do DPO ativo no rodapé. |
| `RNF-003` | **LGPD — Transferência Internacional (`Art. 33 / Res. ANPD 19/2024`)** | Mapeamento contratual (DPA / cláusulas-padrão) de todo suboperador fora do Brasil (ex.: Meta/WABA, provedor de vídeo, hospedagem cloud). Preferência por região **São Paulo (`sa-east-1`)** para dados clínicos. | Inventário de suboperadores + DPAs arquivados na Onda 0. |
| `RNF-004` | **LGPD — B2B2C / Cellfit (`Art. 11 §4`)** | Segregação absoluta de dados corporativos: relatórios para academias/empresas exibem apenas indicadores agregados de adesão/uso (**mínimo k-anonimato ≥ 10 vidas**), **jamais** diagnósticos, pilares escolhidos ou prescrições. | Teste de permissão e contrato de parceria revisado no parecer. |
| `RNF-005` | **Segurança & Prontuário (`NGS2`)** | Criptografia em trânsito (TLS 1.3) e em repouso (AES-256), MFA obrigatório para médicos/DT/admin, RBAC (controle de acesso por perfil — atendente admin **nunca** vê prontuário), guarda legal de **20 anos** (`Lei 13.787/2018`). | Certificado NGS2 do fornecedor + teste de controle de acesso RBAC. |
| `RNF-006` | **Performance Mobile** | Páginas de pré-triagem e Diário de 30s com carregamento inicial `< 2,5s` em 4G brasileiro (LCP < 2,5s) e 100% responsivas em telas de 360px+. | Lighthouse Mobile ≥ 85 antes do go-live. |
| `RNF-007` | **Disponibilidade & Backup** | Disponibilidade alvo ≥ 99,5% para Portal/Pré-triagem e backup diário criptografado com RPO ≤ 24h e RTO ≤ 4h. | Monitoramento ativo + teste de restauração pré-V1. |
| `RNF-008` | **Auditabilidade Regulatória** | Logs imutáveis (append-only) de consentimentos, versões de termos, vetos do DT, prescrições emitidas e integrações de WhatsApp Clínico. | Verificação em trilha de auditoria na homologação da Onda 0. |

---

## 6. Regras de Negócio Vinculantes (RN)

- **`RN-001` (Blindagem Anti-ANS — Lei 9.656/98 · `OPUS-03`, `RSK-016`):** O contrato comercial deve definir explicitamente prestação de serviços médicos ambulatoriais digitais **exclusivamente pelo corpo clínico próprio da PJ**, com escopo delimitado de especialidades/pilares e cadência definida, **sem cobertura de rede terceirizada, sem internação, sem exames/medicamentos inclusos e sem transferência de risco atuarial** (redação final travada na Pergunta #1 do parecer `DEC-PEND-01`).
- **`RN-002` (Escada de Preços V1 vs. Fase 2 · `AUD-05/09`, `IMG-15`, `DEC-006`):** Nutrição (`CFN`) e Treino (`CONFEF`) não entram na V1. A ancoragem comercial na V1 ocorre exclusivamente por **complexidade clínica, número de pilares e cadência de acompanhamento médico** (modelo Hello Alpha `IMG-15`), validada no Sprint de 14 dias.
- **`RN-003` (Reembolso Ético · `DEC-013`, `FABLE-06`):** Estorno automático 100% somente em inelegibilidade na pré-triagem ou arrependimento CDC (7 dias) **antes** da realização da teleconsulta. Proibido reembolso vinculado à emissão de receita.
- **`RN-004` (Regra CDC de Planos Longos · `OPUS-06`, `DEC-013`):** Planos trimestrais/anuais permitem cancelamento transparente após 7 dias com cálculo pró-rata explícito (sem cláusula penal abusiva), conforme redação validada na Pergunta #8 do parecer.
- **`RN-005` (Remuneração Médica Variável · `DEC-012`, `PC-05/14`):** Na V1, médicos recebem **por ato clínico concluído** com tabela diferenciada por complexidade (ato simples vs. Perimenopausa/climatério) acrescida de cobertura definida para acompanhamento clínico assíncrono do ciclo de 30 dias — zero vínculo de hora fixa ociosa (reduzindo risco STF Tema 1.389) e zero comissão por receita.
- **`RN-006` (Autonomia e Não-Mercantilização · `RSK-004`, `RSK-006`):** Receita sempre aberta (zero rebate de farmácia na V1); proibida qualquer meta comercial de prescrição ou tempo máximo punitivo de teleconsulta.
- **`RN-007` (Veto Soberano do DT · `FABLE-08`):** Qualquer protocolo clínico, peça de marketing ou alteração de formulário fechado requer aprovação formal do DT (SLA 24–48h para marketing; imediato para segurança clínica).

---

## 7. ANEXO OBRIGATÓRIO — PROTOCOLOS CLÍNICOS MÍNIMOS DA V1 (PARA ASSINATURA DO DIRETOR TÉCNICO)

> **Aviso de Governança (`OPUS-12`, `FABLE-10`, `RSK-013`):** Este anexo define os requisitos funcionais e de segurança clínica mínimos que devem constar nos POPs (Procedimentos Operacionais Padrão) elaborados e **assinados formalmente pelo Diretor Técnico Médico** antes da liberação de qualquer paciente pagante na V1. Nenhum pilar pode ir ao ar sem seu POP assinado.

### Protocolo 1 — Perimenopausa & Saúde Feminina Convencional (Marca Ela — Sujeito à Pergunta #4 do Parecer)
- **Escopo Permitido (ZERO Portaria 344):** Manejo clínico de sintomas vasomotores, distúrbios do sono, alterações de humor/libido e síndrome geniturinária da perimenopausa/menopausa utilizando **exclusivamente estradiol e progesterona convencionais registrados na Anvisa** (preferência por vias baseadas em diretrizes FEBRASGO), além de terapias não hormonais não controladas. **Expressamente fora na V1:** testosterona feminina (Lista C5), "bioidênticos" manipulados sem respaldo ou implantes hormonais.
- **Requisitos Obrigatórios de Entrada:**
  1. **Teleconsulta obrigatória por vídeo** com médico habilitado e treinado no POP de climatério (FEBRASGO).
  2. **Avaliação prévia de exames recentes** (conforme diretriz do DT: mamografia/rastreamento etário atualizado, perfil lipídico, glicemia/HbA1c, função hepática, TSH e avaliação clínica individualizada — jamais prescrever TH sem descartar contraindicações).
  3. **Bloqueios Absolutos (Contraindicações):** Histórico pessoal de câncer de mama ou endométrio hormônio-dependente, evento tromboembólico venoso (TVP/TEP) ou trombofilia, AVC/IAM prévio, doença hepática ativa descompensada, sangramento uterino anormal não investigado, gestação suspeita/confirmada, enxaqueca com aura (vedação de estrogênio oral).
  4. **Segurança Endometrial:** Regra bloqueante/alerta no PEP: paciente com útero intacto sob estrogênio sistêmico exige proteção progestagênica adequada.

### Protocolo 2 — Queda Capilar (Marca Ele & Marca Ela)
- **Investigação Obrigatória:** Diferenciação clínica entre alopecia androgenética e eflúvio telógeno; solicitação de **ferritina, hemograma, TSH (e zinco/vitamina D/B12 quando indicado)** especialmente no público feminino antes ou junto à conduta.
- **Protocolo Rígido de Teratogenicidade (Mulheres em Idade Fértil):**
  - Bloqueio automático de inibidores de 5-alfa-redutase (finasterida/dutasterida) e bloqueio rigoroso/condicionado de antiandrogênicos (ex.: espironolactona) para gestantes, lactantes ou mulheres tentando engravidar.
  - Exigência de **exclusão documentada de gestação**, **método contraceptivo eficaz em uso** e **assinatura eletrônica de TCLE específico de teratogenicidade** gravado no prontuário.
- **Uso *Off-Label* (ex.: Minoxidil Oral em Baixa Dose):**
  - Rastreio obrigatório de pressão arterial, histórico de edema/pericardite/arritmia/cardiopatia e checagem de polifarmácia vasodilatadora (`PC-08`).
  - Exigência de **TCLE específico de prescrição *off-label*** assinado pelo paciente (conforme parecer jurídico Pergunta #9).

### Protocolo 3 — Saúde Sexual Masculina (Marca Ele)
- **Cardiorrastreio Obrigatório:** Avaliação de capacidade funcional cardíaca (critérios Princeton), histórico de IAM/AVC recente (< 6 meses), angina instável, insuficiência cardíaca, hipotensão severa (< 90/50 mmHg) ou hipertensão não controlada.
- **Bloqueio Absoluto (Alerta Vermelho no Master Medical Profile):** Uso atual ou eventual de **nitratos orgânicos** (mononitrato/dinitrato de isossorbida, nitroglicerina) ou doadores de óxido nítrico (risco de hipotensão fatal) e estimuladores de guanilato ciclase.
- **Alerta de Polifarmácia:** Checagem cruzada com alfa-bloqueadores e minoxidil oral (pilar Cabelo).
- **Orientação de Emergência Obrigatória:** Instrução escrita de procura imediata a pronto-socorro em caso de priapismo (> 4h), dor torácica ou perda súbita visual/auditiva.

### Protocolo 4 — Sono, Estresse & Hábitos — Sem Controlados B1/C1 (Marca Ele & Marca Ela)
- **Escopo Permitido (ZERO Portaria 344):** Higiene do sono estruturada, intervenções educacionais baseadas em TCC-I, investigação de apneia do sono (STOP-Bang simplificado), rastreio de causas clínicas (tireoide, ferro, cafeína/álcool) e opções não controladas (ex.: melatonina/fitoterápicos) a critério médico. **Proibido na V1:** zolpidem/benzodiazepínicos (B1) e antidepressivos/trazodona (C1).
- **Triagem Obrigatória de Saúde Mental e Risco Suicida:**
  - Aplicação estruturada de triagem de depressão/ansiedade (ex.: **PHQ-2 / PHQ-9** + pergunta específica de ideação autolesiva/suicida).
  - **Protocolo de Crise Imediato:** Qualquer sinal de ideação suicida, psicose ou transtorno bipolar descompensado **interrompe o fluxo padrão**, bloqueia atendimento assíncrono, exibe acolhimento imediato com contato direto **CVV 188** e **SAMU 192 / CAPS / Pronto-Socorro**, e aciona notificação prioritária à equipe clínica/DT.

### Protocolo 5 — Protocolo de Acolhimento Seguro para Usuários de Anabolizantes Underground / Pós-Ciclo (`FABLE-10`, `PC-09`)
- **Detecção Não-Punitiva:** Pergunta sigilosa obrigatória no *Master Medical Profile* masculino: *"Você utilizou testosterona, esteroides anabolizantes ou SARMs (com ou sem prescrição) nos últimos 12 meses?"*.
- **Conduta Segura:** Se "Sim", dispara alerta clínico no PEP (não bloqueia atendimento ético de redução de danos, mas exige obrigatoriamente teleconsulta em vídeo + solicitação de exames de segurança: hemograma/hematócrito, perfil lipídico, TGO/TGP, creatinina, PSA conforme idade, LH/FSH/estradiol/prolactina + aferição de PA) antes de prescrever qualquer fármaco capilar ou vasodilatador. **Proibido** prescrever "terapia pós-ciclo" estética ou manter uso ilícito (`CFM 2.333`).

### Protocolo 6 — Verificação de Identidade, Maioridade, Farmacovigilância e Guarda Legal
1. **Verificação ≥ 18 Anos e Identidade:** Bloqueio técnico para menores de 18 anos + validação documental antes da 1ª consulta.
2. **Farmacovigilância (Notivisa):** Todo evento adverso moderado ou grave reportado via WhatsApp Clínico ou retorno gera abertura obrigatória de ficha interna pelo médico/DT e notificação formal no **Notivisa (Anvisa)**.
3. **Seguro de Responsabilidade Civil (RC):** Contratação obrigatória na Onda 0 de apólice de Seguro RC Institucional da PJ + verificação de apólice/cobertura dos médicos parceiros (`OPUS-13`, `FABLE-10`).
4. **Log de WhatsApp Clínico & Guarda de 20 Anos:** 100% das interações clínicas no WhatsApp registradas no PEP NGS2; guarda mínima legal de 20 anos a partir do último registro (`Lei 13.787/2018`).

---

## 8. Critérios de Aceite (DoR & DoD Regulatório-Funcional)

### Definition of Ready (DoR — Para Iniciar Construção da V1)
- [ ] Sprint de Evidência de 14 dias concluído com definição de preços/sequência de marca (`DEC-PEND-06`).
- [ ] Acordo de Sócios 50/50 assinado (`DEC-PEND-02`) + Orçamento/Runway aprovado (`DEC-PEND-03`).
- [ ] Parecer Jurídico Formal das 32 perguntas entregue e aprovado pelos sócios (`DEC-PEND-01`).
- [ ] CNPJ neutro constituído + Diretor Técnico contratado + protocolo CRM encaminhado + Protocolos Clínicos V1 (Seção 7) assinados pelo DT.

### Definition of Done (DoD — Para Liberar o 1º Paciente Pagante da V1)
- [ ] Inscrição PJ no CRM **deferida** (ou ponte Fast-Track via PJ parceira formalmente aprovada no parecer — `RSK-001`).
- [ ] Auditoria técnica comprovando **ZERO pixel publicitário** nas rotas clínicas (`RNF-001`), DPO nomeado e RIPD assinado (`RNF-002`).
- [ ] Testes ponta a ponta (E2E) aprovados pelo PO + DT cobrindo: (a) bloqueio de menor de 18 anos, (b) bloqueio nitrato em DE, (c) bloqueio gestante + TCLE cabelo feminino, (d) bloqueio crise suicida → CVV 188/SAMU 192, (e) emissão de receita aberta ICP-Brasil bloqueando controlados Portaria 344, (f) sincronização de WhatsApp Clínico no PEP NGS2, (g) aviso 3d + cancelamento 1 clique.
- [ ] Seguro RC ativo, Biblioteca de 20–30 roteiros aprovada pelo DT e 2–4 médicos treinados nos POPs e remunerados por ato.
