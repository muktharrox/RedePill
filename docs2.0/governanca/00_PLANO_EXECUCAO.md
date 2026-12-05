# 00 — Plano de Execução Operacional · Missão Master RedePill

- **Projeto:** RedePill — Deep Research, Market Intelligence, Product Discovery & Go-to-Market
- **Diretório raiz:** `C:\Projetos\RedePill`
- **Data de abertura:** 05/12/2026
- **Orquestrador:** Chief AI Orchestrator (Gemini 4 Neon, Antigravity)
- **Princípio de preservação:** Todos os arquivos originais (`docs/reuniao.md`, `docs/briefing.md`, `docs/compilado-negocio.md`, `docs/referencias/*`, `layout/*`, `marketing/*`) permanecem intactos e sem sobrescrita.

---

## 1. Diagnóstico Real de Ferramentas, Plugins e Modelos (Verificado em 05/12/2026)

| Recurso | Status Real | Evidência de Verificação | Papel na Missão |
|---|---|---|---|
| **Antigravity Orchestrator (Gemini 4 Neon)** | **Disponível** | Sessão ativa | Coordenação geral, arbitragem, consolidação e entregas executivas |
| **Multiagente Nativo (`define_subagent` / `invoke_subagent`)** | **Disponível** | Ferramenta nativa ativa | Paralelização de Deep Research (Fase 2), Squad Estratégico permanente (Fase 4) e War Room (Fase 5) |
| **Plugin Swarm (`@[plugin:swarm]`)** | **Instalado (uso indireto)** | Inspecionado em `builtin/plugins/swarm`; política interna restringe a ferramenta `swarm` a sessões iniciadas com `/swarm` | Orquestração multiagente executada integralmente via subagentes especialistas paralelos com isolamento de escrita (sem simulação) |
| **Claude Code CLI — Modelo `opus`** | **Disponível (verificado ao vivo)** | `claude.cmd -p "Responda apenas: OK" --model opus` → `OK` (`v2.1.331`) | Auditoria estratégica independente (Fase 3.2) e Auditoria Final (Fase 7) |
| **Claude Code CLI — Modelo `fable`** | **Disponível (verificado ao vivo)** | `claude.cmd -p "Responda apenas: OK" --model fable` → `OK` (`v2.1.331`) | Red Team independente de Produto e Negócios (Fase 3.3) e revisão final (Fase 7) |
| **Claude Code CLI — Modelo `sonnet`** | **Disponível (verificado ao vivo)** | `claude.cmd -p "Responda apenas: OK" --model sonnet` → `OK` | Reserva técnica caso necessário |
| **Pesquisa Web (`search_web`)** | **Disponível** | Ferramenta nativa ativa | Pesquisa independente complementar de concorrentes, mercado BR/US, regulação e alternativas não tecnológicas |
| **Navegador (Chrome DevTools / WhatsApp Web)** | **Bloqueado no ambiente atual** | Subagente `browser` retornou `BLOCKED_BROWSER_CONNECTION` (`DevToolsActivePort` ausente; depuração remota do Chrome desativada) | Bloqueio registrado para o delta `28/11/2026 → 05/12/2026` no grupo *Nimbus + Renato - Iniciativas*. Inventário já extraído em `28/11/2026` (`docs/referencias/00-referencias-whatsapp.md`, 24 itens + 6 imagens) aproveitado integralmente sem reinício desnecessário |

---

## 2. Skills e Metodologias Aplicadas

Não foram instaladas skills externas desconhecidas (preservando segurança e procedência). As disciplinas exigidas pela missão serão executadas por meio de agentes especialistas com protocolos metodológicos explícitos:
- **Deep Research & Competitive Intelligence:** fontes primárias (CFM, Anvisa, SEC, IBGE, ANS), verificação cruzada, matriz ponderada (0–5), SWOT, 5 Forças de Porter, JTBD, Value Proposition Canvas, Oceano Azul e TAM/SAM/SOM baseado apenas em dados verificáveis.
- **Product Discovery & PO:** User Story Mapping, RICE, MoSCoW, arquitetura funcional, regras de negócio, compliance médico/sanitário, LGPD, gestão de riscos e Contrato de Produto → GTM.
- **Marketing & Growth:** ICP, posicionamento, arquitetura de mensagens compatível com CFM 2.336/2023 e 2.333/2023, GTM, funis, campanhas e experimentos.
- **Sales & Revenue Ops:** SPIN Selling, BANT, MEDDIC, cadências inbound/outbound/B2B2C, scripts prontos, matriz de objeções, monetização e SLA Marketing↔Vendas.

---

## 3. Arquitetura de Agentes, Responsabilidades e Contratos de Entrega

| Agente | Tipo / Motor | Responsabilidade Exclusiva | Arquivos Sob Sua Posse (Sem Conflito) |
|---|---|---|---|
| **Chief AI Orchestrator** | Gemini 4 Neon (principal) | Governança, Fase 1 (visão Renato, WhatsApp, catálogo, lacunas), sínteses consolidadas, arbitragem de auditorias, War Room Rodada 4, Master Strategy e Relatório Final | `docs2.0/governanca/*`, `docs2.0/pesquisa/00..07_*.md`, `docs2.0/estrategia/04..09_*.md`, `docs/00_*.md`, `docs/README.md` |
| **Researcher Batch 1 (D2C EUA & Hormônios)** | Subagente especialista `pesquisador-mercado` | Fichas `REF-001` a `REF-006` (Hims & Hers, Joi + Blokes, KINSYN, Hone Health, Voy UK/BR, Brello Health) | `docs2.0/pesquisa/referencias/REF-001..006_*.md` |
| **Researcher Batch 2 (IA Clínica & Wearables)** | Subagente especialista `pesquisador-mercado` | Fichas `REF-007` a `REF-013` (Form Health, Doctronic, Counsel Health, Noom, Natural Cycles, Impulso+, Veryfit/IDOO) | `docs2.0/pesquisa/referencias/REF-007..013_*.md` |
| **Researcher Batch 3 (Brasil, Ecossistema & Fontes)** | Subagente especialista `pesquisador-mercado` | Fichas `REF-014` a `REF-020` (B-Life Care, Clínica Inteligente/Super Doutores, Soul8, Manual BR, Omens/Isha/Medleve, Eles/Elas, Artigos Forbes/Exame & Marco CFM/Anvisa) | `docs2.0/pesquisa/referencias/REF-014..020_*.md` |
| **Researcher Batch 4 (Descoberta Independente + Substitutos)** | Subagente especialista `pesquisador-mercado` com `search_web` | Novas referências independentes `REF-021` a `REF-028` (Ro, Function Health, Superpower, Liti Saúde, The Men's, Conexa/dr.consulta/Sami, Fit Feed & Growth Supplements, Alternativas Não Tecnológicas) | `docs2.0/pesquisa/referencias/REF-021..028_*.md` |
| **Auditor Estratégico Independente** | Claude CLI (`--model opus`) | Auditoria crítica independente da Fase 3 e avaliação rigorosa da Fase 7 | `docs2.0/governanca/auditorias/01_AUDITORIA_OPUS.md` |
| **Red Team Produto & Negócios** | Claude CLI (`--model fable`) | Revisão adversarial independente (por que a RedePill pode fracassar) na Fase 3 e validação final na Fase 7 | `docs2.0/governanca/auditorias/02_AUDITORIA_FABLE.md` |
| **Agente 1 — Head of Product / PO** | Subagente permanente `head-product-po` | Liderança funcional do Squad, PRD, Backlog, Roadmap, Matriz de Riscos e **Contrato de Produto → GTM** | `docs2.0/estrategia/01_PRODUTO_PO.md`, `docs2.0/estrategia/produto/*` |
| **Agente 2 — Head of Marketing & Growth** | Subagente permanente `head-marketing-growth` | Posicionamento, GTM, Mensagens, Campanhas, Copy de LP (subordinado ao Contrato de Produto) | `docs2.0/estrategia/02_MARKETING.md`, `docs2.0/estrategia/marketing/*` |
| **Agente 3 — Head of Sales & Revenue** | Subagente permanente `head-sales-revenue` | Playbook comercial completo, scripts, objeções, monetização, SLA com Marketing (subordinado ao Contrato de Produto) | `docs2.0/estrategia/03_VENDAS_PLAYBOOK.md`, `docs2.0/estrategia/vendas/*` |

---

## 4. Cronograma por Fases e Quality Gates

1. **Fase 0 — Governança:** Diagnóstico real, definição de squad e criação dos 5 arquivos em `docs2.0/governanca/`.
2. **Fase 1 — Imersão & Coleta:** Leitura integral de `reuniao.md` + consolidação do inventário WhatsApp + catálogo deduplicado + lacunas → **Quality Gate 1**.
3. **Fase 2 — Deep Research Paralelo:** 28 fichas individuais (`REF-001` a `REF-028`) com pontuação ponderada + 3 documentos de inteligência de mercado → **Quality Gate 2**.
4. **Fase 3 — Consolidação & Auditoria Dupla Independente:** `00_DOCUMENTO_CONSOLIDADO.md` (v1 preservada) → Auditoria real Claude **Opus** + Red Team real Claude **Fable** → Arbitragem registrada e versão consolidada final → **Quality Gate 3**.
5. **Fase 4 — Squad Estratégico Permanente:** PO gera Contrato + artefatos → Marketing e Vendas executam em paralelo sobre o contrato travado.
6. **Fase 5 — War Room Estratégica:** 4 rodadas estruturadas (PO → Mkt/Vendas; Mkt → PO; Vendas → PO/Mkt; Arbitragem do Orquestrador).
7. **Fase 6 — Viabilidade & Execução:** Modelo de Negócio, Plano 30-60-90 dias, Validação/Piloto Go/No-Go e Pré-Mortem 12 meses.
8. **Fase 7 — Auditoria Final & Entrega Executiva:** Auditoria independente real (Opus + Fable) com nota ponderada (meta ≥ 90/100 sem manipulação), ciclos de refinamento necessários, criação de `00_REDEPILL_MASTER_STRATEGY.md`, `00_RESUMO_EXECUTIVO.md`, `docs/README.md` e Relatório Final no chat.

---

## 5. Convenção de Códigos de Rastreabilidade

- `REU-XXX` — Evidência/trecho da reunião inicial (`docs/reuniao.md`)
- `WPP-XXX` — Evidência coletada do grupo WhatsApp *Nimbus + Renato - Iniciativas*
- `REF-XXX` — Referência catalogada e analisada em `docs2.0/pesquisa/referencias/`
- `EXT-XXX` — Pesquisa externa (fontes oficiais CFM, Anvisa, SEC, IBGE, ANS, web)
- `HIP-XXX` — Hipótese estratégica/operacional que precisa de validação
- `RSK-XXX` — Risco identificado (regulatório, operacional, comercial, tecnológico, financeiro)
- `DEC-XXX` — Decisão explícita (da reunião ou arbitragem registrada)
- `REC-XXX` — Recomendação fundamentada dos agentes
