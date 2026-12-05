Não consegui gravar a auditoria em `docs2.0/governanca/auditorias/01_AUDITORIA_OPUS.md` porque a permissão de escrita não foi concedida. O texto completo está abaixo. Se você liberar a escrita, eu gravo no arquivo, que hoje está vazio.

**Veredito: 48/100, BLOQUEADO.** O Squad não deve construir produto, preço e GTM sobre esta base ainda. A trilha regulatória da Onda 0 (CNPJ, Diretor Técnico, CRM, contratação do parecer) está correta e pode seguir em paralelo.

---

# 01 — Auditoria Opus · Documento Consolidado v1.0

**Convenções:**
- Números marcados como **[PREMISSA]** são estimativas minhas, feitas para testar a lógica. Troque por cotações reais.
- Meu conhecimento confiável vai até meados de 2026. Não verifiquei as normas e os fatos posteriores: Res. CFM 2.454/2026, Parecer CFM 15/2026, RDC 1.000/2025, Parecer CRM-PA 07/2026, compra da Counsel pela Oura e margem da Hims no Q3/2026.

## 1. Veredito Executivo

| Dimensão | Nota | Comentário |
|---|---|---|
| Diagnóstico regulatório | 72 | Bom no que cobre. Ignora ANS (Lei 9.656), publicidade de medicamento e a LGPD além do pixel. |
| Consistência interna | 45 | Conflitos de gate (SNCR), de preço, de IDs e de severidade. |
| **Unit economics** | **20** | Não há modelo de custo. O "ARPU líquido R$ 119" está inflado. Com 150–400 ativos/médico, a margem é negativa ou mínima. |
| Lógica da V1 | 40 | Os pilares foram escolhidos por conveniência regulatória e são as categorias mais comoditizadas. |
| Evidência | 40 | Zero voz do cliente. O Quality Gate foi aprovado pelo próprio autor. |
| Execução | 40 | Sem orçamento, runway ou critérios de corte. |

**Por que bloqueado:**
1. O documento diz que a tese é "vencedora" sem mostrar que ela fecha financeiramente.
2. A V1 aposta em cabelo e disfunção erétil, mas a Manual vende cabelo **com remédio** a ~R$ 55 e a Medleve dá a receita aberta por R$ 69 uma vez.
3. Falta o risco de a assinatura ser enquadrada como **plano de saúde** (Lei 9.656/98).

**O que está sólido e deve ser preservado:**
- O hard stop de PJ + DT + parecer.
- O descarte de IA oculta, anabolizantes estéticos e rebate.
- O lançamento faseado.
- A transparência na cobrança.
- Software antes de hardware.
- A derrubada do 1:2.000.

## 2. Falhas de Lógica e Inconsistências

| # | Conflito | Por que é falha |
|---|---|---|
| L1 | **SNCR é hard stop da V1** (§1, §8) **e também gate da Fase 1B** (§13). A V1 é descrita como "sem controlados". | Só uma das duas afirmações pode valer. A própria REF-020 (L51/L162) diz que **C1** exige SNCR. Trazodona, amitriptilina e mirtazapina são C1. "Sono sem B1" não é "sem controlados". |
| L2 | CRM aparece como "PJ inscrita" (§1) e como "protocolo CRM" (§13, RSK-001). | Protocolo não é inscrição deferida. O gate fica indefinido. |
| L3 | O parecer é pré-requisito da V1 e também gatilho da Fase 1B. | O gatilho real da 1B não foi definido. |
| L4 | O documento usa "ARPU líquido R$ 119". | Não desconta tributos (~14%), gateway e antecipação do 12x (~4%) nem estornos (~3%). A meta da HIP-003 (≥35% em anual/trimestral) puxa o ARPU para baixo. O valor real fica em **~R$ 85–95**, e o ARR está superestimado em ~25–30%. |
| L5 | HIP-001 pede ≥200 ativos/médico e HIP-002 pede margem ≥45%. | Com 200 ativos, a contribuição é negativa em todos os cenários. Margem de 45% exige 325–820 ativos/médico. As duas hipóteses não podem passar juntas. |
| L6 | O documento promete "cancelar em 1 clique, sem fidelidade" e usa o "anual 12x" como trava de churn. | Se o anual cancela livremente, vira um mensal de R$ 99. Se não cancela, contradiz a Transparência Radical. |
| L7 | Promete "feminino de igual peso na V1" e deixa a perimenopausa para a Fase 1B. | A "Ela" da V1 fica vazia. Estradiol e progesterona convencionais **não estão na Portaria 344**, então o adiamento "pós-SNCR" não se justifica. |
| L8 | A REC-001 diz que o faseamento permite "ir ao ar semanas antes". | A V1 tem os mesmos gates. O faseamento reduz o risco, não o prazo. |
| L9 | A regra dos 180 dias só é aplicada a TRT, saúde mental e obesidade (RSK-009). | Alopecia, disfunção erétil e insônia também são crônicas. A regra pega a V1 inteira. |
| L10 | O preço aparece como R$ 99–149 (§1), R$ 99–129 (§14) e R$ 120–150 (CONTR-002). | O preço não foi derivado de custo nem de pesquisa de disposição a pagar. |
| L11 | Os IDs colidem entre documentos: RSK-003 e RSK-005 significam coisas diferentes no 01_VISAO e no 07. RSK-006 da REF-020 ≠ RSK-006 do 07. | A rastreabilidade está quebrada. |
| L12 | RSK-004 e RSK-006 têm a mesma probabilidade e o mesmo impacto, mas severidades diferentes. | Falta uma matriz de severidade. |
| L13 | O documento chama a ANS de "fonte primária". | A própria REF-020 L62 diz que o dado veio de O Liberal/Estadão. |
| L14 | O posicionamento é "contra o descaso do convênio", mas os exames dependem do convênio. | É uma tensão de mensagem e limita o ICP a quem tem plano. |
| L15 | Prevê mídia paga "após payback" e "zero pixel pós-quiz". | Sem pixel, a otimização fica cega e o CAC pago sobe. Isso não foi modelado. |

## 3. Viés de Confirmação e Pontos Cegos

1. **Boa parte da dor que funda o negócio não pode ser atendida legalmente.** O exemplo é "testosterona 500, o convênio nega" (REU-005, L165). A CFM 2.333 proíbe a RedePill de tratar exatamente esse caso. Os canais fitness e Cellfit vão trazer muita demanda inelegível, com custo de reembolso, tempo médico perdido e reclamação pública. O documento corrigiu a oferta, mas não recalculou a demanda.
2. **A V1 foi escolhida pelo regulador, não pelo cliente.** Por que alguém pagaria R$ 1.188–1.548/ano pelo que consegue por R$ 69–276/ano? Além disso, sucesso na V1 não valida a tese hormonal e metabólica.
3. **Hims e Ro foram importados sem ajuste.**
   - O "desacoplamento" vem do GLP-1 nos EUA. Em cabelo e disfunção erétil, Hims e Ro **incluem** o remédio.
   - A Liti (R$ 350–483) prova retenção com outra intensidade de serviço. A evidência não vale para um preço três vezes menor.
4. **Receita aberta acelera o churn.** Com uma receita longa de finasterida ou tadalafila, o custo de sair é zero. Ninguém definiu o que o paciente recebe no mês 7 de um cabelo estável.
5. **Um número sem base foi trocado por outro.** 150–400 ativos/médico não tem cálculo de minutos por tipo de contato.
6. **A correção da remuneração médica foi longe demais.** Capitação não é encaminhamento remunerado (Art. 59). Pagar por hora vira custo fixo e gera ociosidade justo na fase de baixo volume.
7. **O canal nº 1 não tem dado de audiência** (LAC-006). A Fit Feed é capacidade de produção, não alcance.
8. **Não há nenhuma entrevista com cliente.** Quando o §1 diz "comprova", afirma mais do que a evidência permite.
9. **"Equilíbrio hormonal" no território de marca (§12)** é vocabulário próximo da "modulação hormonal" que a 2.333 proíbe.
10. **O Quality Gate foi aprovado pelo próprio autor.** É um checklist, não um gate.

## 4. Riscos Regulatórios, Jurídicos e Clínicos

**Ausentes do documento:**
- **ANS / Lei 9.656/98.** Uma assinatura de assistência médica continuada a preço pré-estabelecido pode ser enquadrada como plano de saúde sem registro. O risco é potencialmente existencial. A defesa ("prestador próprio, escopo delimitado, sem risco atuarial") é plausível, mas exige parecer.
- **Publicidade de medicamento (Lei 9.294/96; RDC 96/2008).** O Renato, a Fit Feed ou influenciadores citarem finasterida ou tadalafila pelo nome é infração sanitária. O guia do §15 só fala de CFM.
- **CDC.** A plataforma responde objetivamente pelo serviço (Art. 14). O arrependimento de 7 dias (Art. 49) afeta a regra do anual. Falta seguro de responsabilidade civil.
- **Trabalhista.** Médico PJ pago por hora e com escala carrega risco de vínculo. Pelo que eu sabia até meados de 2026, o tema estava em discussão no STF (Tema 1.389).
- **Prontuário.** A guarda é de 20 anos. Interação clínica feita por WhatsApp tem que ir para o prontuário.

**Mal endereçados:**
- **LGPD reduzida a pixel.** Faltam:
  - encarregado (DPO);
  - RIPD;
  - análise da transferência internacional (LLM, Meta; Art. 33 e Res. ANPD 19/2024);
  - análise do Art. 11 §4 na parceria com a Cellfit.
  
  Além disso, k≥10 é uma agregação fraca.
- **SaMD.** Os "alertas determinísticos de contraindicação" (mitigação do RSK-013) **são** suporte à decisão clínica e aumentam o RSK-002. Copiloto na V1 não compensa com 100–200 pacientes.
- **Regra dos 180 dias.** Pela minha lembrança, o texto diz "é recomendado", não "obrigatória". Anexe a redação literal. A diferença muda o modelo: rede presencial custeada ou orientação ao médico assistente.
- **Normas pós-2025 sustentando hard stops sem texto anexado.** A advogada tem que conferir artigo por artigo.

**Clínicos (não existe nenhum protocolo):**

| Pilar | Risco |
|---|---|
| Saúde sexual | A disfunção erétil sinaliza doença cardiovascular: rastrear. Interação com nitratos. Priapismo. |
| Cabelo (Ela) | Finasterida, dutasterida e espironolactona são **teratogênicas**: excluir gestação e exigir contracepção e TCLE. Pedir ferritina e TSH. |
| Cabelo (Ele) | Minoxidil oral é off-label: TCLE, hipotensão, edema. Finasterida: efeitos sexuais e de humor. |
| Sono | Rastrear depressão e suicídio (fluxo de crise, CVV 188) e apneia antes de qualquer hipnótico. |
| Transversal | Verificação de identidade e de idade ≥18, Notivisa, critérios de exclusão, escalonamento para presencial. |

## 5. Unit Economics (teste da matemática)

**ARPU líquido real:**
- Mix [PREMISSA]: 40% a R$ 129, 25% a R$ 109, 35% a R$ 99. ARPU bruto: **R$ 113,50**.
- Deduções de −21% (tributos 14%, gateway 4%, estornos 3%). ARPU líquido: **≈ R$ 89,70**.
- Se todos forem para o anual cancelável: **≈ R$ 78**.

**Contribuição por ativo/mês, sem consulta presencial:**
- Outros custos variáveis [PREMISSA]: WhatsApp R$ 12, tecnologia R$ 8.
- Médico com 160 h/mês. Cenário A: R$ 100/h. Cenário B: R$ 150/h.

| Ativos/médico | Min./ativo/mês | Contribuição A | Contribuição B |
|---|---|---|---|
| 150 | 64 | **−R$ 37** | **−R$ 90** |
| 200 (critério da HIP-001) | 48 | **−R$ 10** | **−R$ 50** |
| 300 | 32 | +R$ 16 | −R$ 10 |
| 400 | 24 | +R$ 30 (33%) | +R$ 10 (11%) |

**Break-even e metas:**
- Break-even: **~230 (A) / ~345 (B) ativos/médico**.
- Margem ≥45% exige 550–820 ativos/médico com todos os custos variáveis, ou 325–490 contando só o médico.
- Com a consulta presencial de 180 dias custeada pela empresa (R$ 25–42/ativo/mês), o break-even sobe para ~440 no cenário A.
- Com o "R$ 119" do documento, o break-even cairia para ~160. Essa é a ilusão que o número inflado cria.

**Capacidade:** 24 min/ativo só é realista em carteira madura. No lançamento quase todos são pacientes novos: 1ª consulta por vídeo de 20–30 min, revisão de exames e dúvidas clínicas escaladas do WhatsApp. Se o parecer exigir vídeo nos retornos (a HIP-004 sumiu do §11), a capacidade cai ainda mais.

**LTV e CAC:**
- Retenção: M2 75%, M3 60%, depois 10% de churn ao mês. Vida média de **~7,8 meses**.
- LTV de contribuição: **R$ 75–230**.
- Teto de CAC para LTV/CAC 3:1: **R$ 25–77**. Mídia paga em saúde custa R$ 150–400 [PREMISSA] e fica pior sem pixel. O modelo só para em pé com aquisição orgânica ou B2B2C.
- Retenção tem que ser medida **só na coorte do plano mensal**.

**Custo fixo:**
- R$ 22,5–33,5 mil/mês [PREMISSA].
- Break-even operacional: **750–2.100 ativos**.
- Isso torna o Ano 1 provavelmente deficitário e contradiz o "rentável desde o início" (REU-035). Não há plano de capital nem runway.

**Avaliação inicial:** reembolsável se inelegível e convertida se aprovada, a receita de entrada é **R$ 0**. Os 20–30 min de médico do inelegível ficam sem cobertura. Além disso, a pré-autorização do cartão expira em poucos dias.

## 6. Lacunas de Evidência e Execução

1. Nenhuma entrevista com cliente nem teste de disposição a pagar.
2. A audiência do Renato não foi medida.
3. Ninguém validou se operadoras e laboratórios aceitam pedido de médico externo (glosa de painel hormonal). Também falta a % do ICP que tem plano.
4. As notas (4,55…) têm falsa precisão, e os "32% de queixas" vêm de matéria paga.
5. O cronograma é irreal:
   - a Onda 0 tem "4 semanas" atravessando o recesso;
   - o naming está no caminho crítico do CNPJ;
   - o escopo do §8 é incompatível com o "MVP em 1 semana".
6. Não há plano de recrutamento, treinamento nem auditoria de médicos.
7. A sociedade 50/50 não tem acordo assinado, desempate nem vesting. A importadora do Renato é possível conflito de interesse. O DT não tem veto formal sobre o conteúdo.
8. Não há critérios de corte em nenhuma hipótese.

## 7. Correções Obrigatórias

### P0 — Crítico (bloqueia o Squad)

| ID | Problema | Evidência | Correção exata |
|---|---|---|---|
| **OPUS-01** | Unit economics não demonstrado. HIP-001 e HIP-002 são impossíveis juntas. | §3 "R$ 119"; §11; RSK-005 | Criar a seção "Modelo de Contribuição por Ativo", de baixo para cima, com cotação real de ≥5 médicos. Trocar o R$ 119 pelo ARPU líquido calculado e refazer SOM e ARR. Ajustar a HIP-001 para ≥ break-even + 20%. Definir a margem da HIP-002. Se não fechar, reprecificar antes do Squad. |
| **OPUS-02** | V1 comoditizada que não valida a tese. Perimenopausa adiada por um motivo (SNCR) que não se aplica. | §13; §4 (Manual R$ 55, Medleve R$ 69) | Fazer a análise de disposição a pagar por pilar. Testar preço por pilar (cabelo e disfunção erétil a R$ 39–69) contra o multipilar a R$ 129. Submeter ao parecer **Menopausa com terapia hormonal convencional na V1** (estradiol e progesterona registrados, sem testosterona, sem implantes, sem "bioidênticos" manipulados, com vídeo e exames). |
| **OPUS-03** | Risco ANS / Lei 9.656/98 ausente. | Nenhuma menção no conjunto | Incluir como pergunta nº 1 do parecer. Desenhar o contrato como prestação de serviço próprio com escopo delimitado. Criar o RSK-016 (Existencial). |
| **OPUS-04** | Contradição do SNCR. O pilar Sono contém C1. | §1, §8, §13; REF-020 L51 | Escolher **(A)** V1 sem nenhuma lista da Portaria 344 (Sono = higiene do sono, TCC-I, melatonina), e SNCR sai do hard stop. Ou **(B)** V1 com C1, e SNCR fica. Publicar um formulário fechado por pilar, assinado pelo DT. |
| **OPUS-05** | A demanda principal é inelegível pela 2.333, e o canal academia a concentra. | §1; REU-005; §15; §14 | Medir a inelegibilidade por canal e colocá-la no modelo. Barrar estética, performance e exames normais **antes do pagamento**. Reescrever a dor-fundadora como "sintomas não investigados". Tirar "equilíbrio hormonal" do §12. |
| **OPUS-06** | Retenção contraditória: anual vs. 1 clique, e receita aberta sem modelo de churn. | §6.2; §14; RSK-008 | Escrever a regra de cancelamento do anual compatível com o CDC. Medir só a coorte mensal. Definir o valor clínico mínimo por mês, por pilar, a partir do mês 3. |
| **OPUS-07** | Sem capital nem runway. "Rentável desde o início" contra um break-even de 750–2.100 ativos. | §19; REU-035 | Criar a seção "Orçamento Onda 0 + 12 meses" com aporte por sócio, runway e 3 cenários. Abrir a DEC-PEND-07: os sócios aceitam prejuízo no Ano 1? |

### P1 — Alto

| ID | Problema | Correção exata |
|---|---|---|
| **OPUS-08** | CAC ausente; a restrição de pixel não está refletida. | Teto de CAC derivado do LTV (hoje R$ 25–77). Stage-gate numérico para mídia paga: payback ≤3 meses. Avaliar conversão server-side com eventos não sensíveis. |
| **OPUS-09** | Publicidade de medicamento; Renato (não-médico) como rosto. | Proibir nome de medicamento de prescrição no conteúdo. Veto formal e registrado do DT sobre 100% do conteúdo. Nada de influenciador pago até o parecer. |
| **OPUS-10** | LGPD reduzida a pixel. | DPO, RIPD antes do go-live, mapa de transferência internacional (LLM e Meta), Art. 11 §4 na Cellfit, e para academias só métricas de uso, nunca clínicas. |
| **OPUS-11** | Copiloto na V1 aumenta o risco de SaMD sem ganho. | Adiar até ≥300 ativos ou gargalo medido. Na V1, usar template de anamnese e SOAP preenchido pelo médico. |
| **OPUS-12** | Sem protocolos clínicos. | Anexo "Protocolos Clínicos V1" assinado pelo DT, cobrindo os rastreios e o fluxo de crise da Seção 4. |
| **OPUS-13** | Responsabilidade civil e trabalhista; remuneração médica com correção exagerada. | Levar ao parecer: CDC Art. 14, seguro de responsabilidade civil, vínculo PJ e **legalidade da capitação com salvaguardas**. Na V1, pagar por ato realizado, não por hora. |
| **OPUS-14** | Regra dos 180 dias mal escopada. | Anexar o texto literal. Estender a todos os pilares crônicos. Escolher a política e lançar o custo no OPUS-01. |
| **OPUS-15** | Cronograma irreal. | Plano com dependências e folga de recesso (1º paciente pagante ~**mar/2027**, a confirmar). CNPJ com razão social neutra, separando o naming. Comprar prontuário e prescritor de mercado em vez de construir. |
| **OPUS-16** | Zero voz do cliente. | 15–20 entrevistas por segmento mais um teste de fumaça (landing page com preço real e lista de espera) no Instagram do Renato. Trocar "comprova" por "indica". |
| **OPUS-17** | Rastreabilidade quebrada. | Registro mestre único de IDs. Renumerar as colisões. ANS reclassificada como fonte secundária. Texto integral e link oficial de cada norma usada como hard stop. |
| **OPUS-18** | Governança societária informal. | Acordo de sócios antes de qualquer aporte: desempate, vesting, aportes, conflito de interesse da importadora. |

### P2 — Médio

| ID | Problema | Correção exata |
|---|---|---|
| **OPUS-19** | Faixa de preço inconsistente. | Uma tabela única "a testar", derivada do OPUS-01. |
| **OPUS-20** | Severidade dos riscos sem critério. | Publicar a matriz probabilidade × impacto e reclassificar. |
| **OPUS-21** | "Custo zero" de exames não validado. | Testar 3–5 operadoras e laboratórios. Convênio laboratorial a preço de custo já na V1. |
| **OPUS-22** | Avaliação inicial: receita zero, pré-autorização que expira. | Triagem antes do pagamento. SLA médico menor que a validade da pré-autorização. Regra para o "aprovado que não assina". |
| **OPUS-23** | Falsa precisão nas notas; Quality Gate aprovado pelo autor. | Notas em faixas, com sensibilidade aos pesos. Marcar o QG2 como autoavaliação. |
| **OPUS-24** | Renda média usada como proxy. | Usar mediana e distribuição por classe (PNAD), cruzada com a posse de plano. |

**Para desbloquear (vira "Aprovado com Ressalvas"):** a v2.0 resolve os itens OPUS-01 a 07 e traz um plano datado, com responsável, para os itens OPUS-08 a 18. Nos itens 03 e 04, basta formalizar a pergunta no parecer e tomar uma decisão provisória de escopo.

---

**Próximo passo:** libere a escrita em `docs2.0/governanca/auditorias/` para eu gravar este texto no `01_AUDITORIA_OPUS.md`. Leva menos de 1 minuto.
