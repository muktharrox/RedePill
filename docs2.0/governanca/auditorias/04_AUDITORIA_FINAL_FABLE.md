**Entregue o pacote aos sócios só como base do Sprint 14d: nota final 64/100.** Ele ainda não serve como fundação da Onda 0, porque nenhum gate foi executado e as decisões da War Room não chegaram aos arquivos-fonte.

Limites desta auditoria:
- **Base:** li os 7 documentos colados e conferi 6 arquivos do repositório (LP, GTM, Backlog, Monetização, PRD, Scripts).
- **Independência:** não abri `03_AUDITORIA_FINAL_OPUS.md`.
- **Fatos pós-junho/2026:** não verifiquei Flo+Elektra, FTC×Hims, CFM 2.454 nem "McKinsey 2027".
- **Arquivo de saída:** `04_AUDITORIA_FINAL_FABLE.md` está vazio e eu não gravei nele; este texto é a auditoria.

## 1. Pontuação ponderada

| Critério | Peso | Nota | Justificativa adversarial | Pontos |
|---|---|---|---|---|
| Rigor e evidências | 20% | 58 | As tabelas do `06` fecham (refiz as contas) e as premissas estão marcadas. Não há evidência primária nova de mercado desde a Fase 3, e os números divergem entre documentos. | 11,6 |
| Profundidade estratégica | 20% | 68 | Perimenopausa, multimarca sequenciada e médico por ato são pivôs reais. O "oceano azul" não tem varredura de concorrente brasileiro de menopausa. | 13,6 |
| Coerência entre áreas | 15% | 60 | A War Room achou contradições reais, mas os arquivos-fonte continuam com o texto antigo. | 9,0 |
| Aplicabilidade prática | 20% | 60 | O Sprint é barato e executável. O calendário não tem folga e o teste de preço não tem amostra. | 12,0 |
| Clareza e organização | 10% | 62 | A estrutura é boa, mas há excesso de códigos e a versão aparece como v2.0 e v2.1 no mesmo arquivo. As "32 perguntas" aparecem como 12 itens. | 6,2 |
| Identificação de riscos | 10% | 80 | O pré-mortem com sinais de alerta é o melhor documento do pacote. Faltam o Hélio como ponto único de falha e o volume do funil Ela. | 8,0 |
| Rastreabilidade | 5% | 70 | Há códigos e logs, mas o "100% incorporado" é autodeclarado e não confere nos arquivos. | 3,5 |
| **Nota final** | | | 11,6 + 13,6 + 9,0 + 12,0 + 6,2 + 8,0 + 3,5 | **63,9 ≈ 64** |

A escala mudou: a Fase 3 usou 7 dimensões de negócio com média simples, então 34 → 64 mostra a direção, não uma medida exata.

**O que encontrei nos arquivos:**
- **`LANDING_PAGE_COPY.md`:** ainda traz "M1, M2/ajuste, M3" (linha 89), `R$ 59/mês` (242), `R$ 199,90` (240), o Dossiê só no card Plus+ (199) e "Mês 5".
- **`PLANO_GTM.md`:** a Cellfit segue no "Mês 2" (linhas 81–82).
- **`BACKLOG_PRIORIZADO.md`:** `US-026` e `US-030` seguem como "S", e `US-NEW-01/02` não existem em Backlog nem PRD.
- **`ESTRATEGIA_MONETIZACAO.md`:** a linha 127 mantém a opção de R$ 59, contra a `ARB-01`.
- **O que foi corrigido:** "pré-triagem gratuita" saiu do Playbook e da Matriz de Objeções; resta 1 ocorrência de "gratuita" em `SCRIPTS_COMERCIAIS.md`, cujo contexto não abri.
- **`00_RESUMO_EXECUTIVO.md`:** a reunião do D1 depende dele e ele ainda não existe.

**Números que divergem entre documentos:**
- **Break-even:** 500–880 ativos (`00`), 375–420 ou 675–765 (`06`), 500–800 (`09`).
- **Capital:** R$ 120–220 mil (`00`), 135–245 mil (`04`), 140–260 mil (tabela do `06`).
- **Mix:** 40% de R$ 99,90 e 60% de R$ 149,90 dá R$ 129,90, não R$ 125,00. O "conservador" de R$ 113,50 vem de preços que o Híbrido A+C extinguiu (129/109/99).

## 2. Evolução vs. Fase 3

Nenhum cenário de morte foi neutralizado na realidade: todos dependem de gates ainda não executados. No desenho, a situação é esta:

| Situação | Itens | Observação |
|---|---|---|
| Neutralizado no desenho | FABLE-02, 06, 07, 08, 09, 10, 12, 13 | Médico por ato, reembolso só na pré-triagem, WhatsApp em duas filas, revisão do DT em 24–48h, perguntas no parecer, protocolos clínicos, marcas sequenciadas, teto de CAC. |
| Parcial | FABLE-01, 04, 11 | Ver abaixo. |
| Aberto até executar | FABLE-03, 05 | Acordo de sócios não assinado. O print do Instagram que pedi na Fase 3 continua sem coleta. |

**Os três parciais:**
- **FABLE-01:** a perimenopausa muda a comparação, mas o Essencial de R$ 99,90 sem remédio para cabelo e ereção continua sem resposta a Manual e Medleve.
- **FABLE-04:** há FAQ para testosterona 380–450, mas a Fase 1B segue sem data-alvo e sem estimativa de elegibilidade.
- **FABLE-11:** o texto admite 8–10 semanas, e o plano agenda o Go-Live Legal no D60 (8,4 semanas, com recesso no meio).

**Riscos residuais que ainda matam na execução:**
1. **Volume da Marca Ela.** A lista de 300–600 leads rende, na melhor hipótese, 54–150 pagantes (18–25%), o que cobre um mês de piloto. Com Co-Rosto, o break-even (675–765) fica acima do cenário "conservador" (500 ativos).
2. **Caixa subestimado.** Nesse cenário, minha conta linear dá R$ 260–300 mil sem CAC, contra R$ 140–180 mil no documento.
3. **Payback otimista.** O `06` usa margem diluída. Com a 1ª consulta paga no mês 1 e retenção de 75%/67%/60%, o Plus+ com CAC de R$ 108 se paga em cerca de 3,7 meses, não 2,5 (cálculo meu, com as premissas do documento).
4. **Regra dos 180 dias.** O plano trata como custo de R$ 25–35. Se o parecer exigir presencial com o médico assistente da própria operação, o problema é geográfico e o modelo nacional quebra.
5. **Retenção sem remédio.** O gate de 75% em D30 é aposta. Estradiol e progesterona convencionais são o que o ginecologista do convênio já prescreve sem custo.

## 3. Teste de estresse final

- **Plano 30-60-90: não aguenta como escrito.**
  - Parecer de 32 perguntas com três especialistas, CNPJ no recesso e CRM deferido até o D50 formam uma cadeia sem folga.
  - O Hélio configura sozinho cerca de 30 histórias em 20 dias, com R$ 6–12 mil.
  - O parecer (D1–D5) depende de orçamento que só é aprovado no Gate 1 (D14).
- **Sprint 14d: aguenta como exercício, não como decisão de preço.**
  - 150 visitas em 2 LPs e 3 variantes dão 25 por célula; 8% são 2 cadastros.
  - A amostra vem dos stories do Renato, então mede fãs, não mercado.
  - O teste de glosa não tem método: sem médico e sem paciente não há pedido de exame para testar.
  - A Variante C usa `3x R$ 89,67`, igual ao ARPU líquido do `00`. Confira se é preço ou número copiado (10% de desconto daria R$ 89,91).
- **Híbrido A+C: aguenta com ajuste.** A conta fecha se as cotações confirmarem R$ 55 e R$ 110 por ato. O WhatsApp clínico a R$ 8,50–9,67 por ativo é o item mais frágil: ajuste de dose gera muita mensagem nos meses 1–3.
- **Marca Ela primeiro: aposta de convicção, não de evidência.**
  - Empilha marca nova, rosto não contratado, médico escasso, o maior custo variável e dependência de exame.
  - O único ativo próprio (a audiência do Renato) fica na Marca Ele.
  - Nenhum documento cita concorrente brasileiro de menopausa. De memória existe ao menos a Plenapausa; verifique.
- **Dinâmica dos quatro: é o ponto mais fraco.**
  - "Veto absoluto" e "Hard Stop" escritos por IA não obrigam um sócio de 50% sem acordo assinado.
  - Em 03/12, depois de todo o material, o Renato ainda falava em "bomba".
  - Se a Ela estrear, ele não é rosto nem audiência, paga R$ 4.500/mês e espera uma 1B sem data.
  - A contratação do parecer está com o João, que o considerou desnecessário.
  - O acordo de sócios pede "Adv. Societário" sem nome; se for o João, definam antes quem ele representa.

## 4. Ajustes cirúrgicos finais

1. **Propagar e unificar (meio dia).** Aplicar `ARB-01..12` nos arquivos-fonte listados na seção 1 e criar uma tabela única de números canônicos: break-even, capital, custo fixo, mês do Dossiê.
2. **Sprint com poder de decisão.**
   - Usar 1 LP por marca, sem split de preço, com meta de pelo menos 400 visitas cada.
   - Medir preço nas 15–20 entrevistas.
   - Fazer o teste de glosa com pedidos reais dos próprios sócios e familiares.
   - Incluir meio dia de varredura de concorrentes brasileiros de menopausa.
3. **Parecer em duas fases, contratado pelo Ederson.**
   - Fase 1, em cerca de 10 dias: ANS, 180 dias com "médico assistente", perimenopausa por vídeo, piloto via PJ parceira e limites do Renato como rosto.
   - As outras perguntas só entram depois do resultado do Sprint.
4. **Página do Renato.** Uma folha com "o caminho mais curto até a TRT legal": data-alvo da 1B, os gates, a elegibilidade estimada na lista de espera e a tarefa dele em cada fase. O especialista e o DT dão os "nãos", numa conversa de 1 hora.
5. **Caixa e calendário honestos.**
   - Acrescentar o cenário "Ela + Co-Rosto + 250 ativos no mês 12" e o payback por coorte.
   - Tratar o Gate 3 como janela D60–D90.
   - Reduzir o piloto dos primeiros 50 pacientes a operação manual: prontuário pronto, formulário e WhatsApp, sem portal nem circuit breaker automático.
   - Nomear um reserva técnico para o Hélio.

## 5. Veredito final adversarial

- **Sprint 14d: pronto, com os ajustes 1 e 2 feitos antes.** O pacote passou de "não mostra por que alguém compraria" para "sabe o que precisa provar e quando parar".
- **Onda 0: não está pronto.** Até o Sprint terminar, gastem só com o acordo de sócios e a fase 1 do parecer. Marca primeiro, preço e capital dependem de dados que ainda não existem.
- **Desfecho mais provável hoje:** atraso de 6–10 semanas e atrito com o Renato sobre a 1B antes do primeiro paciente, não interdição.

Próximo passo: peça hoje ao Renato o print do Instagram Insights (gênero, idade, cidades). É o mesmo pedido da Fase 3 e decide a ordem das marcas e a rubrica do Co-Rosto.
