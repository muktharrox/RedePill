# User Story Mapping e Backlog Priorizado (RICE + MoSCoW)

- **Projeto:** RedePill (Holding / Chassi Tecnológico-Clínico — Arquitetura Multimarca **Ele & Ela**)
- **Versão:** `v2.1 — Alinhado ao PRD v2.1, Decisões DEC-001..015 e Registro Único RSK-001..018`
- **Responsável:** Agente 1 — Head of Product / Product Owner
- **Regra Inviolável:** **ZERO código de produto nesta missão.** Este backlog serve como espinha dorsal executiva para validar a Pré-Onda (Sprint 14d), destravar a Onda 0 e orientar o time de engenharia/operações somente após os Hard Gates (`DEC-PEND-01..07`).

---

## 1. Metodologia de Priorização Dupla (MoSCoW + RICE)

Para evitar que funcionalidades de vaidade (ex.: copiloto LLM próprio ou pulseira) furem a fila de bloqueadores existenciais (ex.: parecer ANS, zero pixel LGPD, protocolos clínicos), cada História de Usuário (`US`) recebe **duas classificações complementares**:

1. **MoSCoW (Restrição Regulatória / de Negócio na Onda Alvo):**
   - **Must-Have (`M`):** Obrigatório para cumprir lei/ética/segurança clínica ou viabilizar o MVP — sem isso é **No-Go**.
   - **Should-Have (`S`):** Alto valor de retenção/eficiência operacional na V1, mas com contorno manual provisório possível no dia 1.
   - **Could-Have (`C`):** Desejável se houver folga de ciclo, sem impactar o lançamento.
   - **Won't-Have na V1 (`W`):** Explicitamente movido para **Fase 1B, Fase 2 ou Fase 3** para proteger escopo, caixa e compliance.
2. **RICE Score = `(Reach × Impact × Confidence) / Effort`:**
   - **Reach (`R` — 1 a 10):** Alcance relativo nos primeiros 90–180 dias (10 = 100% dos pacientes/médicos/operações; 5 = ~50%; 2 = nicho/piloto).
   - **Impact (`I` — 0.25, 0.5, 1, 2, 3):** Impacto em desbloqueio regulatório, retenção M3 ou unit economics (3 = existencial/massivo; 2 = alto; 1 = médio; 0.5 = baixo).
   - **Confidence (`C` — 50% a 100%):** Grau de evidência atual (`FATO` regulatório = 100%; `INFERÊNCIA` forte = 80%; `HIPÓTESE` pré-Sprint 14d = 50–70%).
   - **Effort (`E` — 0.5 a 5 pessoa-sprints):** Esforço estimado de produto/operação/engenharia (0.5 = dias; 1 = 1 semana; 3 = 3 semanas; 5 = >1 mês).

---

## 2. User Story Mapping (Jornada Ponta a Ponta × Cortes de Release)

| Atividade da Jornada | 1. Descoberta & Validação | 2. Gate Legal & Identidade | 3. Pré-Triagem & Segurança | 4. Oferta & Checkout | 5. Teleconsulta & Prescrição | 6. Cuidado Contínuo M1–M6 | 7. Retaguarda, DT & Escala |
|---|---|---|---|---|---|---|---|
| **Pré-Onda (Sprint 14d — SEM Código/CRM)** | Print IG Insights Renato (`US-001`) · 15–20 Entrevistas Pacientes (`US-002`) · 10 Entrevistas Médicos (`US-003`) | — | Teste de glosa em 3–5 planos/labs (`US-005`) | LP de intenção sem cobrança testando 3 estruturas de preço + marca (`US-004`) | — | — | — |
| **Onda 0 (Fundação Legal & Operacional)** | Naming & Identidades Ele/Ela com Malu (`US-010`) · Biblioteca 20–30 roteiros DT (`US-011`) | Acordo de Sócios 50/50 (`US-006`) · Parecer 32 Perguntas (`US-007`) · CNPJ Neutro + CRM + DT + RC (`US-008`) · DPO + RIPD LGPD (`US-009`) | Protocolos Clínicos V1 assinados pelo DT (`US-012`) | Parecer tributário Capitol (`US-013`) · Aprovação Orçamento/Runway (`US-014`) | Contratação PEP NGS2 + ICP-Brasil + Doctor Wise (`US-015`) · Avaliação Fast-Track Rapidoc (`US-016`) | Contratação WABA Oficial Ele/Ela (`US-017`) | Recrutamento 2–4 médicos por ato + treinamento POP (`US-018`) |
| **V1 — Opção A Limpa (ZERO Portaria 344)** | Front-ends segregados Ele & Ela + Rodapé CFM 2.336 (`US-019`) | Identidade ≥18 + Termo Anti-ANS + LGPD Zero Pixel (`US-020`, `US-021`) | Master Medical Profile + Pré-Triagem Determinística 4 Pilares + Crise CVV/SAMU (`US-022`, `US-023`) | Checkout Transparente CDC + Aviso 3d + Cancelamento 1 Clique + Circuit Breaker 72h (`US-024`, `US-025`, `US-026`) | Teleconsulta Vídeo + SOAP Manual + TCLE Off-label/Teratog. + Receita Aberta ICP-Brasil travada ZERO 344 (`US-027`, `US-028`) | Portal Web + Diário 30s WhatsApp + Upload Exames/Guia Farmácia + WhatsApp Dual-Lane logado no PEP (`US-029`, `US-030`, `US-031`, `US-032`) | Extrato por Ato Médico (`US-033`) · Painel Auditoria DT + Notivisa (`US-034`) · Dossiê Portável 180d (`US-035`) |
| **Fase 1B (≥300 ativos + SNCR)** | Lista de espera educativa TRT pós-parecer | Opt-out IA transparente (`CFM 2.454`) | Triagem TRT C5 + Protocolo Investigativo Testo 300–500 + C1 | Ajuste de tiers para pilares controlados | Prescritor SNCR homologado + Copiloto LLM bastidor (SOAP + brutas) (`US-036`) | Painel longitudinal de biomarcadores hormonais | Comissão de IA (`CFM 2.454`) + teste anti-*prompt injection* |
| **Fase 2 (Break-even)** | Piloto B2B2C Academias (Cellfit patrocínio fixo) | Governança CFN (Nutri) + CONFEF (Treino) + LGPD Art. 11 §4 | Triagem Metabólico/GLP-1 registrado | Tier Multidisciplinar (Médico+Nutri+Treino `AUD-09`) | Receita retida aberta GLP-1 (90d) + Teleconsulta Nutri/Treino (`US-037`) | Clube de Desconto Farmácia sem rebate + APIs Apple Health / Health Connect (`US-038`) | Relatórios agregados B2B (k ≥ 10 vidas) |
| **Fase 3 (Pós-APIs)** | Expansão FemTech / FemFin (`WPP-056`) | Homologação Anatel (zero SpO2) | Protocolos FemTech (assoalho pélvico/fertilidade) | Bundling hardware no plano anual | Integração contínua HRV + temperatura | Dispositivos próprios ou FemTech devices pós-tração | Consolidação nacional / preparação M&A |

---

## 3. Backlog Detalhado por Épicos e Histórias de Usuário

### ÉPICO 1 (`EP-01`): Pré-Onda — Sprint de Evidência de 14 Dias (`DEC-014`, `DEC-PEND-06`)
*Objetivo: Eliminar suposições cegas (`OPUS-16`, `FABLE-05`) em 14 dias, SEM código pesado e SEM esperar CRM.*

| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-001` | Como PO/Growth, quero obter o print completo do **Instagram Insights do Renato** para quantificar gênero, idade e localização da audiência orgânica. | Print auditável entregue (gênero %, faixas 18–24/25–34/35–44/45–54/55+, top cidades, alcance 90d); decisão tomada sobre necessidade de Co-Rosto Feminino (`PC-01`). | `RSK-012` | **M** | 10 | 3 | 100% | 0.5 | **60.0** |
| `US-002` | Como PO, quero entrevistar **15–20 potenciais pacientes** (metade Ele, metade Ela 35–55) para validar dores, disposição a pagar e reação a marcas separadas. | Roteiro padronizado executado; ≥15 entrevistas gravadas/sintetizadas; evidência real de objeção a "receita sem remédio" e exames. | `RSK-008`, `RSK-011` | **M** | 10 | 3 | 90% | 1.0 | **27.0** |
| `US-003` | Como PO/Operações, quero entrevistar e cotar **10 médicos** (5 generalistas + 5 climatério/FEBRASGO) para validar remuneração por ato e cobertura WhatsApp. | ≥10 cotações registradas (valor 1ª consulta simples vs. Perimenopausa, valor retorno, disponibilidade, adesão à remuneração por ato `DEC-012`). | `RSK-005`, `PC-14` | **M** | 10 | 3 | 90% | 1.0 | **27.0** |
| `US-004` | Como PO/Growth, quero publicar **LP de intenção (teste de fumaça SEM cobrança)** comparando 3 modelos de preço (Ancoragem Hello Alpha vs. Entrada+Leve vs. Trimestral) e preferência Ele/Ela. | 3 variantes no ar sem cobrança e sem dados clínicos sensíveis; ≥200 visitas qualificadas/variante; relatório definindo estrutura vencedora e ordem de estreia das marcas. | `RSK-008`, `RSK-005` | **M** | 10 | 3 | 85% | 1.0 | **25.5** |
| `US-005` | Como PO, quero testar na prática a **aceitação/glosa de pedidos médicos externos em 3–5 planos de saúde e laboratórios** para medir a fricção de exames. | Relatório prático com taxa de aceitação/glosa em 3–5 operadoras + tabela particular popular de 2 redes laboratoriais (sem rebate) (`PC-02`). | `RSK-008`, `LAC-006` | **M** | 8 | 2 | 90% | 0.5 | **28.8** |

---

### ÉPICO 2 (`EP-02`): Onda 0 — Blindagem Jurídica, Societária, Regulatória e Financeira (`DEC-PEND-01..05`)
*Objetivo: Zerar riscos existenciais antes do 1º real em código prescritivo ou mídia.*

| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-006` | Como Sócio, quero assinar o **Acordo de Sócios 50/50** (desempate, vesting, propriedade de canais/marcas, veto de compliance do DT, conflito importadora) antes de investir caixa. | Contrato assinado por Renato, Ederson e Hélio com cláusula expressa de veto inapelável do DT (`DEC-PEND-02`). | `RSK-018` | **M** | 10 | 3 | 100% | 1.0 | **30.0** |
| `US-007` | Como Governança, quero receber o **Parecer Jurídico Formal das 32 Perguntas** (Direito Médico + Anvisa + ANS) rejeitando informalidades. | Parecer escrito assinado por especialistas (Leandro/Marina + Fernanda Mattos) respondendo 32/32 perguntas, começando por **ANS Lei 9.656/98** (`DEC-PEND-01`). | `RSK-016`, `RSK-017`, `RSK-009` | **M** | 10 | 3 | 100% | 2.0 | **15.0** |
| `US-008` | Como Operações, quero constituir **CNPJ com razão social neutra**, contratar **Diretor Técnico**, protocolar/deferir **CRM PJ** e contratar **Seguro RC**. | CNPJ ativo, DT com contrato assinado + substituto/aviso prévio, registro CRM deferido e apólice RC vigente (`RSK-001`, `RSK-018`). | `RSK-001`, `RSK-013` | **M** | 10 | 3 | 100% | 3.0 | **10.0** |
| `US-009` | Como Compliance/LGPD, quero nomear **DPO**, elaborar **RIPD pré-go-live** e auditar **transferência internacional (Art. 33 / Res. ANPD 19/2024)**. | DPO publicado, RIPD assinado e DPAs arquivados para WABA, vídeo, PEP e hospedagem (`OPUS-10`). | `RSK-007` | **M** | 10 | 3 | 95% | 1.5 | **19.0** |
| `US-010` | Como Marca/PO, quero definir **naming (INPI) e identidades visuais segregadas (Marca Ele & Marca Ela)** com a Malu, eliminando o nome público "RedePill". | Pesquisa INPI sem colisão; 2 guias visuais completos (Ela estilo Clue/Flo/Elektra/Charli; Ele limpo/adulto); domínios registrados (`DEC-008`). | `RSK-011` | **M** | 10 | 2 | 90% | 1.5 | **12.0** |
| `US-011` | Como PO/DT, quero criar a **Biblioteca de 20–30 Roteiros Pré-Aprovados + Respostas-Padrão de DMs** e definir SLA de veto do DT em 24–48h. | Manual de compliance aprovado pelo DT; zero nomes de tarjados (`Lei 9.294/96`), zero estética hormonal (`CFM 2.333`), criativos 100% humanos (`DEC-009`). | `RSK-003`, `FABLE-08` | **M** | 9 | 3 | 95% | 1.0 | **25.7** |
| `US-012` | Como Diretor Técnico, quero redigir e assinar os **Protocolos Clínicos V1 (POPs)** dos 4 pilares (Perimenopausa, Cabelo, Sexual, Sono sem B1/C1) + Usuários Underground + Crise + Notivisa. | 6 POPs formais assinados pelo DT cobrindo 100% do Anexo 7 do PRD (`OPUS-12`, `FABLE-10`). | `RSK-013`, `RSK-010` | **M** | 10 | 3 | 100% | 1.5 | **20.0** |
| `US-013` | Como Financeiro, quero receber o **Parecer Tributário da Capitol** (Lucro Presumido vs. Simples/Fator R, ISS, transição IBS 2027) para travar o ARPU líquido real. | Alíquota efetiva validada por escrito pela Capitol (`LAC-011`, `WPP-058`), atualizando a planilha de unit economics. | `RSK-005` | **M** | 10 | 2 | 95% | 0.5 | **38.0** |
| `US-014` | Como Sócios, quero aprovar formalmente o **Orçamento da Onda 0 + Runway de 12 Meses (R$ 120k–220k)** reconhecendo o déficit inicial até break-even (500–880 ativos). | Termo de orçamento e cronograma de aporte 50/50 assinado (`DEC-PEND-03`, `OPUS-07`). | `RSK-005`, `RSK-018` | **M** | 10 | 3 | 95% | 0.5 | **57.0** |
| `US-015` | Como Tech/Clínica, quero contratar e homologar **Prontuário NGS2**, **Prescritor ICP-Brasil** (travado ZERO Port. 344) e licenças **Doctor Wise PRO**. | Contratos assinados, ambientes sandbox validados pelo DT, regra de uso anonimizado do Doctor Wise documentada (`DEC-011`). | `RSK-002`, `RSK-010` | **M** | 10 | 3 | 95% | 1.5 | **19.0** |
| `US-016` | Como Governança, quero avaliar (via parecer Pergunta #11) a viabilidade de **Fast-Track via PJ regulada (ex.: Rapidoc `REF-030`)** caso o CRM próprio atrase no recesso. | Decisão binária Go/No-Go registrada: usar PJ própria direto ou ponte regulada de 90 dias sem ceder dados/UX (`DEC-015`, `FABLE-11`). | `RSK-001` | **S** | 6 | 2 | 70% | 0.5 | **16.8** |
| `US-017` | Como Operações, quero provisionar **contas WABA Oficiais segregadas** (Marca Ele + Marca Ela + número contingência) com templates aprovados pela Meta. | 2 WABAs verificadas + templates de aviso 3d, check-in 30s e crise aprovados (`PC-11`). | `RSK-007`, `RSK-013` | **M** | 10 | 2 | 90% | 1.0 | **18.0** |
| `US-018` | Como DT/Operações, quero recrutar, credenciar e treinar **2–4 médicos iniciais** (incluindo perfil climatério/FEBRASGO) sob contrato variável por ato. | Contratos PJ por ato assinados (`DEC-012`), CRM/RQE conferidos, certificação interna nos POPs da V1 concluída (`PC-14`). | `RSK-005`, `RSK-013` | **M** | 10 | 3 | 90% | 2.0 | **13.5** |

---

### ÉPICO 3 (`EP-03`): V1 — Chassi Multimarca, Gate Ético e Zero Pixel LGPD
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-019` | Como Paciente (Ele ou Ela), quero acessar uma experiência visual dedicada à minha marca com identificação legal médica clara no rodapé. | Dois domínios/temas sobre chassi único (`RF-001`); rodapé com CNPJ neutro, CRM PJ, Nome e CRM/RQE do DT (`RF-002`). | `RSK-011`, `RSK-001` | **M** | 10 | 2 | 95% | 1.5 | **12.7** |
| `US-020` | Como Compliance/Paciente, quero validação de identidade/idade ≥ 18 anos e aceites separados (Anti-ANS, LGPD sensível, Telemedicina) antes de responder perguntas de saúde. | Bloqueio duro `< 18 anos`; 3 checkboxes independentes sem pré-marcação; log imutável salvo (`RF-004`, `RF-005`). | `RSK-016`, `RSK-013` | **M** | 10 | 3 | 100% | 1.0 | **30.0** |
| `US-021` | Como Compliance/LGPD, quero bloqueio técnico (CSP) garantindo **ZERO pixel de anúncio** da tela 1 da pré-triagem em diante. | Inspeção de rede comprova 0 chamadas para Meta/Google/TikTok/Clarity em `/avaliacao`, `/portal` e `/prontuario` (`RNF-001`). | `RSK-007` | **M** | 10 | 3 | 100% | 0.5 | **60.0** |

---

### ÉPICO 4 (`EP-04`): V1 — *Master Medical Profile*, Pré-Triagem Determinística e Bloqueio de Riscos
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-022` | Como Médico/Sistema, quero um **Master Medical Profile único** por paciente compartilhado entre pilares para impedir polifarmácia silenciosa e detectar uso de anabolizantes underground. | Perfil centralizado captura medicações, PA, alergias, histórico cardiovascular/TEV/enxaqueca com aura/câncer e uso de hormônios/SARMs nos últimos 12m (`RF-006`, `PC-08/09`). | `RSK-013` | **M** | 10 | 3 | 95% | 1.5 | **19.0** |
| `US-023` | Como Paciente, quero passar por uma **pré-triagem determinística por pilar** antes de pagar, com bloqueio seguro de red flags e desvio imediato para crise (CVV 188 / SAMU 192). | Regras fechadas dos 4 pilares testadas 100% (nitratos, gestação teratogênica, CA mama/TEV, estética anabólica, PHQ-2/suicídio); zero sugestão de fármaco/dose ao paciente (`RF-007`, `RSK-002`). | `RSK-002`, `RSK-003`, `RSK-013` | **M** | 10 | 3 | 95% | 2.0 | **14.3** |

---

### ÉPICO 5 (`EP-05`): V1 — Checkout Anti-ANS/CDC, Transparência Radical e Controle de Capacidade
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-024` | Como Paciente, quero um **checkout transparente** que exiba planos configuráveis (pós-Sprint 14d), deixe explícito que remédios/exames são à parte e explique o reembolso ético pré-consulta. | Caixa de resumo obrigatória pré-cartão (`RF-010`); regras de reembolso pré-triagem/CDC 7d automatizadas; integração gateway recorrente. | `RSK-016`, `RSK-004` | **M** | 10 | 3 | 95% | 1.5 | **19.0** |
| `US-025` | Como Paciente, quero receber **aviso 3 dias antes de toda cobrança** e poder **cancelar em 1 clique** no portal (com pró-rata transparente no plano longo). | Disparo automático D-3 via WABA + e-mail (`RF-011`); fluxo 1-clique funcional sem atendimento humano (`RF-012`). | `RSK-008`, `REF-017` | **M** | 10 | 2 | 95% | 1.0 | **19.0** |
| `US-026` | Como Operações/PO, quero um **Circuit Breaker de Fila** que pause o checkout e ative lista de espera se o prazo da 1ª teleconsulta superar 72h úteis. | Monitor automático de slots disponíveis (ou chave manual no piloto dos primeiros 50 pacientes); bloqueio/reabertura de checkout e alerta para PO + DT (`RF-013`, elevado a `Must` pela War Room `ARB-05`). | `RSK-008`, `RSK-013` | **M** | 8 | 2 | 90% | 1.0 | **14.4** |

---

### ÉPICO 6 (`EP-06`): V1 — Teleconsulta, PEP NGS2, TCLEs e Receita Aberta ZERO Portaria 344
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-027` | Como Médico, quero realizar **teleconsulta por vídeo** vendo 100% das respostas brutas da pré-triagem + alertas de red flags, registrando conduta em **SOAP manual** no PEP NGS2 com atalho seguro ao Doctor Wise. | SSO/integração PEP NGS2 + sala de vídeo funcionando; respostas brutas visíveis lado a lado; aviso de anonimização no atalho Doctor Wise (`RF-019..021`, `RF-024`). | `RSK-002`, `RSK-004` | **M** | 10 | 3 | 95% | 2.0 | **14.3** |
| `US-028` | Como Médico, quero emitir **receita digital aberta (ICP-Brasil)** e pedidos de exame sob **formulário fechado ZERO Portaria 344**, coletando **TCLE obrigatório** para uso *off-label* ou teratogênico. | Prescritor trava substâncias B1/C1/C5 (`RF-023`); bloqueio de emissão sem TCLE assinado quando aplicável (`RF-022`); PDF aberto entregue ao paciente. | `RSK-010`, `RSK-006`, `RSK-013` | **M** | 10 | 3 | 100% | 2.0 | **15.0** |

---

### ÉPICO 7 (`EP-07`): V1 — Portal do Paciente, Diário 30s, WhatsApp Dual-Lane e Dossiê 180d
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-029` | Como Paciente, quero acessar meu **Portal Web Mobile-First** com Calendário Clínico M1–M6, minhas receitas abertas, **Guia Prático de Farmácia** e upload de exames do meu plano. | Área logada responsiva (`RNF-006`); download de receitas + guia QR Code ITI (`PC-12`); upload PDF/foto de exames + guia de labs populares (`PC-02`). | `RSK-008` | **M** | 10 | 2 | 90% | 2.0 | **9.0** |
| `US-030` | Como Paciente (especialmente Marca Ela), quero responder um **Diário de Sintomas de 30 segundos** por link de 1 toque no WhatsApp e ver minha evolução em gráfico. | Disparo semanal/quinzenal WABA; tela de 3 perguntas sem fricção de login pesado; gráfico visível ao paciente e ao médico (`RF-015`, elevado a `Must` pela War Room `ARB-05`). | `RSK-008` | **M** | 9 | 2 | 85% | 1.5 | **10.2** |
| `US-NEW-01` | Como Concierge de Vendas, quero receber um **Webhook de Abandono LGPD-Safe** no CRM Admin quando um lead elegível parar no checkout, contendo **zero dado clínico**. | Payload restrito a `Nome, WhatsApp, Opt-in, Marca, Etapa_Admin`; bloqueio técnico contra campos clínicos (`ARB-05`, `LGPD Art. 11`). | `RSK-007`, `RSK-008` | **M** | 9 | 2 | 95% | 0.5 | **34.2** |
| `US-NEW-02` | Como Paciente/Marketing, quero receber o **Plano dos Primeiros 15 Dias** já na 1ª consulta + **Protocolo TRH Menopausa (DT)** (contraindicações mama/trombose/útero/fígado, mamografia, progesterona) + captura de **UTMs *first-party* e pergunta 1-clique pós-checkout**. | POP TRH assinado pelo DT (`OPUS §4.6`); entrega do Plano 15d no Portal (`ARB-05`); atribuição interna sem pixel (`RNF-001`). | `RSK-008`, `RSK-013` | **M** | 10 | 3 | 95% | 1.0 | **28.5** |
| `US-031` | Como Paciente/Operações, quero um **WhatsApp Dual-Lane** separando Fila Administrativa (≤2h úteis) de Fila Clínica (≤8h úteis) com auto-resposta de crise 24/7 (SAMU 192 / CVV 188). | Menu transparente com aviso de automação; detecção de crise 24/7 testada; atendente admin bloqueado de acessar fila clínica (`RF-026..028`). | `RSK-013`, `FABLE-07` | **M** | 10 | 3 | 95% | 2.0 | **14.3** |
| `US-032` | Como Compliance/Clínica, quero que **100% das conversas da Fila Clínica** sejam transcritas/anexadas automaticamente no Prontuário NGS2 (guarda 20 anos). | Sincronização validada com timestamp + identificação do profissional no PEP (`RF-029`, `RNF-005`). | `RSK-007`, `RSK-013` | **M** | 10 | 3 | 90% | 1.5 | **18.0** |
| `US-035` | Como Paciente no Mês 5, quero baixar meu **Dossiê Clínico Portável em PDF** para levar ao meu médico presencial na revisão de 180 dias. | PDF gerado automaticamente consolidando linha do tempo de sintomas, exames anexados e medicações em uso (`RF-018`, `RSK-009`). | `RSK-009`, `RSK-008` | **S** | 7 | 2 | 85% | 1.0 | **11.9** |

---

### ÉPICO 8 (`EP-08`): V1 — Gestão por Ato Médico, Auditoria do DT e Farmacovigilância
| ID | História de Usuário | Critérios de Aceite (Resumo Objetivo) | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-033` | Como Financeiro/Médico, quero extrato automatizado de **Remuneração Variável por Ato Concluído** (diferenciado por pilar + cobertura de ciclo, zero bônus de prescrição). | Relatório mensal auditável por médico e por tipo de ato (`RF-025`, `DEC-012`); conciliável com a Capitol. | `RSK-005`, `RSK-018` | **M** | 10 | 2 | 95% | 1.0 | **19.0** |
| `US-034` | Como Diretor Técnico, quero um **Painel de Auditoria** cobrindo 100% dos primeiros 50 casos + 10% contínuos, alerta de taxa de prescrição > 95% e registro de **Notivisa**. | Fila de amostragem ativa; alerta de anomalia operacional/clínica; formulário interno de farmacovigilância conectado ao fluxo Notivisa (`RF-030`, `RF-031`). | `RSK-004`, `RSK-013`, `RSK-017` | **M** | 10 | 3 | 95% | 1.5 | **19.0** |

---

### ÉPICO 9 (`EP-09`): Ondas Futuras — Fase 1B, Fase 2 e Fase 3 (`Won't-Have` na V1)
| ID | História de Usuário (Resumo) | Onda / Gatilho de Desbloqueio | Risco | MoSCoW | R | I | C | E | **RICE** |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `US-036` | Integrar **SNCR homologado** (TRT C5 + Protocolo Testo 300–500 + Saúde Mental C1) + **Copiloto LLM de bastidor** sob CFM 2.454 (opt-out + respostas brutas + Comissão de IA + teste anti-*prompt injection*). | **Fase 1B** (≥300 ativos + Retenção M3 ≥60% + SNCR + Parecer) | `RSK-002`, `RSK-004`, `RSK-010` | **W (V1)** | 8 | 3 | 70% | 4.0 | **4.2** |
| `US-037` | Lançar **Metabólico/GLP-1 registrado** (receita retida aberta 90d) + **Tier Multidisciplinar** com Nutricionista (`CFN`) e Educador Físico (`CONFEF` — `AUD-09`). | **Fase 2** (Break-even ~500–880 ativos + Parecer CFN/CONFEF) | `RSK-014`, `LAC-012` | **W (V1)** | 8 | 2 | 65% | 4.0 | **2.6** |
| `US-038` | Integrar **Clube de Desconto em Farmácia sem rebate**, **APIs Wearables** (Apple Health/Health Connect) e **B2B2C Academias** (Cellfit patrocínio fixo + k ≥ 10). | **Fase 2** (Break-even + Payback ≤3m + Parecer CEM/LGPD) | `RSK-006`, `RSK-007`, `RSK-015` | **W (V1)** | 7 | 2 | 65% | 3.5 | **2.6** |

---

## 4. Ranking Consolidado — Top 15 Prioridades Absolutas (Por RICE + MoSCoW)

| Rank | ID | História | Onda | MoSCoW | RICE | Por Que Está no Topo |
|---:|---|---|---|---|---:|---|
| 1 | `US-001` | Print Instagram Insights Renato | Pré-Onda 14d | **M** | **60.0** | Esforço de 2 minutos que define a distribuição real da Marca Ela (`PC-01`). |
| 2 | `US-021` | Bloqueio CSP Zero Pixel pós-tela 1 | V1 | **M** | **60.0** | Esforço baixo que zera risco bilionário estilo FTC vs. Hims (`RSK-007`). |
| 3 | `US-014` | Aprovação Orçamento/Runway (R$ 120k–220k) | Onda 0 | **M** | **57.0** | Impede quebra de caixa e desalinhamento entre sócios no Mês 3 (`DEC-PEND-03`). |
| 4 | `US-013` | Parecer Tributário Capitol | Onda 0 | **M** | **38.0** | Define ARPU líquido real (alíquota ~14% vs. Simples/Fator R — `LAC-011`). |
| 5 | `US-006` | Acordo de Sócios 50/50 + Veto DT | Onda 0 | **M** | **30.0** | Trava societária existencial antes de gastar qualquer capital (`DEC-PEND-02`). |
| 6 | `US-020` | Identidade ≥18 + Aceites Anti-ANS/LGPD | V1 | **M** | **30.0** | Blindagem primária na porta de entrada (`RSK-016`, `RSK-013`). |
| 7 | `US-005` | Teste real de glosa em 3–5 planos/labs | Pré-Onda 14d | **M** | **28.8** | Desarma a maior fricção oculta de churn M1 na Perimenopausa (`PC-02`). |
| 8 | `US-002` | 15–20 Entrevistas Pacientes (Ele & Ela) | Pré-Onda 14d | **M** | **27.0** | Substitui achismo por voz real do cliente antes de codar (`FABLE-05`). |
| 9 | `US-003` | 10 Entrevistas/Cotações Médicos (por ato) | Pré-Onda 14d | **M** | **27.0** | Valida custo médico real (clínico geral vs. climatério FEBRASGO — `PC-14`). |
| 10 | `US-011` | Biblioteca 20–30 Roteiros + SLA DT | Onda 0 | **M** | **25.7** | Protege o DT contra renúncia e destrava produção de conteúdo do Renato (`FABLE-08`). |
| 11 | `US-004` | LP de Intenção (3 Modelos de Preço) | Pré-Onda 14d | **M** | **25.5** | Resolve o dilema de preço (`AUD-09` vs. `IMG-15` vs. `FABLE-01`) sem cobrar. |
| 12 | `US-012` | Protocolos Clínicos V1 assinados pelo DT | Onda 0 | **M** | **20.0** | Base de segurança clínica obrigatória (`OPUS-12`, `FABLE-10`). |
| 13 | `US-009` | DPO + RIPD + Transferência Internacional | Onda 0 | **M** | **19.0** | LGPD de ponta a ponta além do bloqueio de pixel (`OPUS-10`). |
| 14 | `US-022` | Master Medical Profile único entre pilares | V1 | **M** | **19.0** | Previne polifarmácia silenciosa e detecta usuários underground (`PC-08/09`). |
| 15 | `US-024/025/033/034` | Checkout Anti-ANS, Aviso 3d/1-Clique, Ato Médico, Auditoria DT | V1 | **M** | **19.0** | Núcleo de transparência, unit economics sustentável e governança médica. |
