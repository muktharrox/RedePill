# 04 — Registro de Lacunas, Bloqueios de Acesso e Limitações de Evidência

- **Última atualização:** 05/12/2026 (pós-recebimento da exportação integral de texto do WhatsApp `16/11–04/12/2026`)
- **Finalidade:** Transparência metodológica total sobre o que foi verificado, o que foi resolvido e o que ainda exige validação humana ou mídia complementar.

---

## 1. Status dos Bloqueios Técnicos e de Acesso

| Código | Recurso / Fonte | Status Atual | Detalhe Real | Mitigação Aplicada |
|---|---|---|---|---|
| `BLK-001` | **WhatsApp Web (`Nimbus + Renato - Iniciativas`) — Mensagens de Texto e Links** | **RESOLVIDO (via Exportação ZIP do Usuário)** | Exportação completa `docs2.0/whatsup/extraido/chat.md` (16/11–04/12/2026, 745 linhas) processada integralmente; +15 novos links e todas as discussões incorporadas | Todas as mensagens e links de 29/11–04/12 catalogados em `02_INVENTARIO_WHATSAPP.md` e `REF-029`..`REF-036` |
| `BLK-002` | **Instagram (Reels e Posts privados/login wall)** | Parcial | Links do Instagram (`WPP-004`, `WPP-024`, `WPP-039`, `WPP-055`, `WPP-058`) exigem login | Conteúdo essencial extraído dos comentários do Renato e de fontes primárias oficiais (CFM/Anvisa) |
| `BLK-003` | **Reclame Aqui, Reddit, Crunchbase** | Ativo | Bloqueio anti-bot/paywall; dados Reclame Aqui de Manual/Voy vêm de matéria paga | Marcados explicitamente como `NÃO VERIFICADO (matéria paga)`; consulta manual antes do go-live |
| `BLK-004` | **Telas internas de quizzes médicos (pós-tela 1)** | Ativo | Exige envio de dados pessoais ou cartão | Analisados termos, FAQs, preços públicos e capturas locais |

---

## 2. Lacunas de Evidência e Pendências de Mídia (`LAC-001` a `LAC-011`)

| Código | Lacuna Identificada | Impacto | Ação Requerida |
|---|---|---|---|
| `LAC-001` | **"Manuscrito" do Renato** (prometido para 29/11, ainda pendente em 01/12 segundo `chat.md` L341–351) | Médio — Renato elogiou e validou grande parte da visão no `RedePill-Check-up-CTO.pdf` (03/12), mas não consolidou por escrito a V1 | Fechar decisões formais `DEC-PEND-01..07` com Renato |
| `LAC-002` | **Link do "concorrente de R$ 150/mês"** citado na reunião | Baixo (substituído por benchmark real completo BR + proposta 3 tiers do Renato em 03/12) | Opcional confirmar |
| `LAC-003` | **Parecer jurídico formal de Direito Médico + Regulatório Anvisa + ANS** | **CRÍTICO (Hard Stop)** — Contatos já identificados (`WPP-054`: Leandro, Fernanda Mattos, Marina de Andrade); risco elevado após João sugerir em 04/12 que parecer seria "desnecessário" (`WPP-059`) | Contratar parecer formal imediatamente cobrindo as **32 perguntas consolidadas** (25 iniciais + 7 novas apontadas por Opus/Fable, começando por **ANS Lei 9.656/98**) |
| `LAC-004` | **Zero entrevistas com pacientes e médicos reais (voz do cliente)** — apontado por Opus (`OPUS-16`) e Fable (`FABLE-05`) | **CRÍTICO** — Pesquisa secundária não substitui prova de disposição a pagar | Executar Sprint de Evidência de 14 dias (15–20 entrevistas pacientes + 10 médicos + teste de fumaça LP) |
| `LAC-005` | **Tamanho e perfil demográfico/renda real da audiência do Renato** (`FABLE-05`, `OPUS-16`) | **CRÍTICO** — Base do canal #1 de aquisição ainda não quantificada | Solicitar print do Instagram Insights do Renato (2 min) |
| `LAC-006` | **Cotações reais de médicos (por ato vs. hora), operadoras/labs (glosa de exames externos) e orçamento de caixa/runway Ano 1** (`OPUS-01`, `OPUS-07`, `OPUS-21`) | **CRÍTICO** — Impede fechar unit economics real | Cotar ≥5 médicos, testar 3–5 labs/planos e fechar orçamento/aporte por sócio |
| `LAC-007` | **Textos literais das normas 2025–2026 usadas como hard stop** (`OPUS-14`, `OPUS-17`, incluindo redação exata do Art. 6º §2º da Res. CFM 2.314 sobre 180 dias) | Alto | Validar artigo por artigo com a advogada no parecer |
| `LAC-008` | **Custo e prazo Anatel/Anvisa de wearable próprio** | Baixo (Fase 3) | Cotar apenas pós-gatilho de dados da Fase 2 |
| `LAC-009` | **Regras CFN/CONFEF** para planos multidisciplinares futuros | Baixo (Fase 2) | Incluir antes de lançar planos com nutri/personal |
| `LAC-010` | **12 mensagens de voz (`AUD-01..12`) + 18 imagens do WhatsApp** | **RESOLVIDO 100% (05/12/2026)** | Todos os 12 arquivos `.ogg` e todas as imagens de `docs2.0/whatsup/midia/` foram ouvidos/inspecionados integralmente e incorporados em `02_INVENTARIO_WHATSAPP.md` e `00_DOCUMENTO_CONSOLIDADO.md` (v2.1). |
| `LAC-011` | **Regime tributário real (Lucro Presumido vs. Simples/Fator R, ISS, transição IBS 2027 — `WPP-058`)** | Alto — Impacta diretamente o ARPU líquido real (~14% vs. ~6–11% de carga) | Validação formal pela Capitol |
| `LAC-012` | **Viabilidade jurídica e de custo de incluir Nutrição (CFN) e Treino (CONFEF) já nos planos de entrada (R$ 149,90 e R$ 199,90 — `AUD-09`)** | Alto — Renato propôs 3 planos com dieta/treino no áudio `03/12 12:18`; exige validar regras CFN/CONFEF e impacto na margem unitária | Incluir no Sprint de 14 dias + parecer regulatório (recomendação: manter V1 focada em médico e usar escada de ancoragem por escopo/acompanhamento clínico estilo Hello Alpha $29 vs $79, deixando nutri/personal para Fase 2) |
