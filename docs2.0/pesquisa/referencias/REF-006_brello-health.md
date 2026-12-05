# Ficha de Referência `REF-006` — Brello Health

> **Código de Rastreabilidade:** `REF-006` | **Origens Internas:** `WPP-017`, `WPP-026` | **Data de Consolidação:** 05/12/2026 (base de pesquisa coletada em 28/11/2026)

---

## 1. Identificação e classificação

- **Nome oficial:** Brello Health (`brellohealth.com`) `[FATO]`.
- **Sede e geografia de operação:** Houston, Texas (EUA — endereço listado no BBB: 415 Westheimer Rd, Houston, TX; comunicado PR Newswire com dateline Houston). Opera exclusivamente nos Estados Unidos `[FATO]`. Presença no Brasil: **nenhuma** `[FATO]`.
- **Fundação e liderança:** Fundada em **2023**; CEO **Caulen Foster** (`PR Newswire`, 21/01/2026) `[FATO]`. Outros cofundadores, empresa-mãe e grupo médico associado: `[NÃO VERIFICADO]`.
- **Classificação no ecossistema RedePill:** **Benchmark de Modelo Assíncrono Puro + Garantia de Reembolso + Alerta de Anti-Padrões de Cobrança** (prioridade **Alta** por entusiasmo explícito do Renato em `WPP-017` e `WPP-026`) `[FATO]`.
- **Investimento e valuation:** `[NÃO VERIFICADO]` (nenhuma rodada, investidor ou valuation localizado em fontes abertas).

---

## 2. O que é

A **Brello Health** é uma marca americana D2C de telemedicina focada em **emagrecimento (GLP-1 manipulado: semaglutida e tirzepatida) e protocolos de "longevidade" manipulados** (NAD+, sermorelina, MICC, glutationa) dispensados por farmácias 503A `[FATO]`. Ficou destacada no grupo da RedePill (`WPP-017`, `WPP-026`) pelo modelo **100% assíncrono** — sem consulta por vídeo — acoplado à garantia de **reembolso total caso o médico não aprove a prescrição**, além de uma identidade visual pop/colorida (roxo + amarelo) distante da estética de luxo `[FATO]`.

---

## 3. Qual problema resolve

- **Barreira de preço dos GLP-1 de marca nos EUA:** oferece planos manipulados de semaglutida e tirzepatida por *"menos de US$ 6/dia (se aprovado)"* (US$ 133–166/mês em pacote trimestral), com remédio, seringas, app, comunidade e aulas incluídos `[FATO]`.
- **Fricção de agendamento e medo de pagar sem ser aprovado:** elimina a necessidade de marcar consultas presenciais ou por vídeo (aprovação relatada em depoimentos no mesmo dia ou em <24 h) e neutraliza o risco financeiro percebido com a promessa *"Not approved? You'll receive a full refund"* `[FATO]`.
- **Migração de pacientes já em uso de GLP-1:** cria mecanismo dedicado (`Brello Transfer Protection`) para quem troca de concorrente enviando foto dos frascos ou receita anterior `[FATO]`.

---

## 4. Como funciona (operação e jornada do usuário)

### Divergência crítica: print enviado pelo Renato (`WPP-026`) vs. site atual (28/11/2026) `[FATO — DIVERGÊNCIA]`
- **No print antigo (`WPP-026`):** Passo 1 era *"Submit your intake form"* → Passo 2 *"Provider review"* → Passo 3 *"Shipped"* → Passo 4 *"Ongoing support"*.
- **No site atual (`brellohealth.com`, 28/11/2026):** o fluxo foi invertido para **pagar antes da anamnese**:
  1. **Select Your Plan:** o paciente escolhe o plano e **conclui o checkout/pagamento primeiro** (`"Click 'See If You Qualify' and purchase your plan. After checkout, you'll complete an online intake form"`) `[FATO]`.
  2. **Preenchimento pós-checkout:** questionários clínicos completos (perguntas não públicas, bloqueadas atrás do pagamento `BLK-004`), upload de **documento de identidade** e, se já usa o tratamento, receita atual ou **foto nítida dos frascos** `[FATO]`.
  3. **Provider Review (Assíncrono):** um profissional revisa os dados e decide aprovar ou recusar. Nenhuma página lida menciona vídeo ou agendamento de consulta; o canal de contato é o *"Clinical Chat"* no portal e telefone de suporte clínico `[FATO / INFERÊNCIA]`.
  4. **Dispensação ou Reembolso:** se aprovado, o kit é manipulado e enviado; se reprovado, há reembolso total `[FATO]`.

### Cobrança prévia vs. indício de pré-autorização `[FATO / INFERÊNCIA — DIVERGÊNCIA]`
- Enquanto o site e reviews (`GLP1Files`) tratam o passo 1 como pagamento antecipado que *"cria lacunas de expectativa"*, um artigo da central de ajuda no Intercom (`motivos de recusa`) informa que pedidos incompletos são cancelados após uma **"7-day authorization period"**, quando o valor é **"liberado"** `[FATO]`. Isso gera forte **[INFERÊNCIA]** de que o cartão é **pré-autorizado** no checkout e capturado apenas após aprovação (tornando o "reembolso" um estorno de pré-autorização), embora a experiência percebida e as queixas no Trustpilot relatem cobranças efetivas indesejadas `[INFERÊNCIA / DIVERGÊNCIA]`.

---

## 5. Público atendido

- Consumidores americanos de classe média buscando acesso econômico a GLP-1 manipulado e compostos de bem-estar, com forte apelo ao **público feminino de meia-idade** (evidenciado por tom acolhedor, bundles como *Midlife Thrive* e campanha com a atriz Niecy Nash-Betts) `[FATO / INFERÊNCIA]`.
- **Base de clientes (autodeclarada e divergente):** site oficial exibe **"80.000+ membros ativos"** (`brellohealth.com`, 28/11/2026) `[AUTODECLARADO]`; artigo de baixa confiabilidade (`BriefGlance`) cita **70.000 membros** `[NÃO VERIFICADO — DIVERGÊNCIA]`.

---

## 6. Funcionalidades (separando comprovadas vs. comunicadas/inferidas)

### Funcionalidades Comprovadas `[FATO]`
- Fluxo 100% digital pós-checkout: intake clínico, verificação de identidade por documento e upload de receita atual ou foto dos frascos para continuidade de dose.
- Comunicação com equipe clínica via *"Clinical Chat"* (Message Center do portal) e telefone 1-888-BRELLO-1 com horário visível no topo do site.
- Política pública de motivos de recusa (questionário incompleto, histórico médico incompatível, documento ausente/ilegível, falha no prazo de autorização de 7 dias).
- `Brello Transfer Protection`: reembolso para pacientes migrando de outro provedor caso o profissional não mantenha a dose atual.
- Ecossistema de engajamento incluído no plano: app próprio, estúdio digital de bem-estar/fitness (**Brello Rise**, anunciado via PR Newswire em 21/01/2026), comunidade privada no Facebook e seringas/embalagem discreta.
- Programa de indicação (`"Refer a friend, get $25!"`, restrito a membros ativos) e pausa de plano.

### Funcionalidades Comunicadas / Inferidas `[COMUNICADA / INFERÊNCIA]`
- **Revisão puramente assíncrona:** inferida pela ausência total de menção a vídeo/consulta síncrona em todas as páginas lidas e pelos depoimentos de aprovação em <24 h (reviews de terceiros divergem se existe vídeo em algum estado — `[NÃO VERIFICADO]`).
- **Uso de Inteligência Artificial:** **nenhuma menção a IA** clínica em qualquer página lida `[FATO — AUSÊNCIA]`.
- **Prazo real de entrega (divergência):** Renato citou *"2 a 3 dias úteis"* (`WPP-017`), a home/FAQ prometem **3 a 5 dias úteis** após aprovação, mas a central de ajuda (Intercom) informa **5 a 7 dias úteis apenas para manipulação**, somando-se o envio posteriormente — inferindo prazo total real de **1 a 2 semanas** `[FATO — DIVERGÊNCIA / INFERÊNCIA]`.

---

## 7. Modelo operacional

- **Conectora asset-light (sem clínica própria declarada):** se autodefine explicitamente como intermediadora (*"Brello Health connects you with healthcare providers for wellness medications"*) `[FATO]`. As credenciais exatas dos prescritores (MD/NP) e o nome do grupo médico contratado não constam nas páginas acessadas `[NÃO VERIFICADO]`.
- **Farmácias de manipulação 503A terceiras:** medicamentos compostos por farmácias 503A nos EUA; fonte de baixa confiança (`BriefGlance`) cita a farmácia parceira AP Max / Southend Pharmacy `[NÃO VERIFICADO]`. Na Califórnia, os planos exigem 3 remessas mensais refrigeradas (vs. 2 remessas no plano de 6 meses em outros estados) `[FATO]`.
- **Opacidade legal no site:** a página `/terms` redireciona para a home, impedindo a leitura dos termos de uso e consentimento de telessaúde `[FATO]`.

---

## 8. Modelo de receita e preços públicos

- **Modelo de monetização:** assinatura **all-inclusive (remédio + revisão clínica + seringas + app/aulas/comunidade)** com **fidelidade mínima obrigatória de 3 meses** e **renovação automática a cada 11 semanas** (antes mesmo de completar 12 semanas) `[FATO]`.

### Tabela de preços públicos (`brellohealth.com/start-wellness`, 28/11/2026) `[FATO]`

| Plano / Produto | Equivalente Mensal | Cobrança a cada 11 semanas (Trimestral) | Preço Riscado (Mensal) |
|---|---:|---:|---:|
| **Semaglutida manipulada** | **US$ 133/mês** | **US$ 399** | US$ 198 |
| **Tirzepatida manipulada** | **US$ 166/mês** | **US$ 499** | US$ 247 |
| Glutationa | US$ 79/mês | US$ 239 | — |
| MICC | US$ 83/mês | US$ 249 | — |
| NAD+ | US$ 99/mês | US$ 297 | — |
| Sermorelina | US$ 116/mês | US$ 349 | — |
| Midlife Thrive (sermorelina + NAD+) | US$ 183/mês | US$ 549 | — |
| Empowered+ (GLP-1 + NAD+) | US$ 199–233/mês | US$ 598–698 | — |
| Vitality+ Longevity Stack | US$ 299–332/mês | US$ 897–997 | — |

### Regras críticas de cobrança, taxa e reembolso `[FATO]`
- **Taxa profissional de US$ 50:** devolvida integralmente se o paciente não for aprovado; **retida** caso o paciente cancele após a emissão da receita.
- **Fricção extrema para reembolso pós-receita:** cancelar pelo painel da conta **apenas interrompe renovações futuras**; para obter reembolso (menos US$ 50), o cliente é obrigado a **ligar por telefone até as 19h (horário central) do dia útil seguinte** ao aviso de prescrição emitida e antes do status *"Fulfillment Complete"*.
- **Problemas na entrega:** prazo máximo de **48 horas** para reportar.

---

## 9. Posicionamento de mercado e proposta de valor

- **Taglines e valores:** *"Begin your health journey with Brello"* / *"GLP-1 plans for less than $6/day* (if approved)"* / Valores: *"Education, Empathy, Empowerment"* / Visão: *"a world where wellness is attainable for all"* `[FATO]`.
- **Proposta de valor:** o acesso mais simples, caloroso e barato possível a GLP-1 e protocolos de longevidade nos EUA, reduzindo atrito clínico ao mínimo e apoiado em comunidade/aulas (`Brello Rise`) `[FATO / INFERÊNCIA]`.
- **Identidade visual (alta aderência estética à RedePill):** paleta vibrante e acessível — **roxo profundo (`#1F0159`)**, fundos **lavanda clara (`#F7F4FF`)** e gradiente lilás/rosa, botões-pílula **amarelo-limão (`#F7F7A8` / `#F9F8A2`)**, tipografia gratuita do Google Fonts (`DM Sans`, `Plus Jakarta Sans`, `Hanken Grotesk`) — estética "pop" de alto contraste sem aparência clínica fria ou de luxo `[FATO / INFERÊNCIA]`.

---

## 10. Estratégia de aquisição observável

- **Celebridade de identificação popular:** campanha com a atriz **Niecy Nash-Betts** (*"Fierce & Fabulous on Brello®"*; detalhe da campanha *"Coming Home"* em 17/11/2026 citado em fonte fraca `BriefGlance` `[NÃO VERIFICADO]`) `[FATO / NÃO VERIFICADO]`.
- **Preço-âncora fracionado por dia:** destaque imediato de *"less than $6/day*"* e preços riscados nos cards de produto `[FATO]`.
- **Prova social e PR de massa:** faixa numérica sob o hero (80k+ membros, Trustpilot 4,3), selos *"As seen in"* (*Good Housekeeping*, *People*, *KTLA 5*) e lançamento de marca via PR Newswire (`Brello Rise`) `[FATO]`.
- **Indicação monetária:** crédito de US$ 25 por amigo indicado `[FATO]`.

---

## 11. Diferenciais

1. **Estética pop, calorosa e acessível (roxo + amarelo-limão):** melhor referência visual do lote para uma marca popular não luxuosa (especialmente a vertical feminina da RedePill) `[FATO / INFERÊNCIA]`.
2. **Garantia clara de aprovação ("não aprovado = reembolso total") e cláusula "(if approved)" ubíqua** `[FATO]`.
3. **Fluxo otimizado para migração de pacientes (`Brello Transfer Protection` + upload de frasco/receita)** `[FATO]`.
4. **Comunidade no Facebook + aulas digitais (`Brello Rise`)** empacotadas a baixo custo marginal `[FATO]`.
5. **Preços competitivos em GLP-1 manipulado all-inclusive** (US$ 133–166/mês) `[FATO]`.

---

## 12. Pontos fortes

- **Tração comercial rápida em ~3 anos** (alegados 80.000+ membros ativos) `[AUTODECLARADO]`.
- **Alta velocidade de revisão clínica** (aprovações relatadas em <24 h) e processo em 4 etapas fácil de compreender `[FATO]`.
- **Base de avaliações majoritariamente positiva no Trustpilot** (4,3/5 em 4.650 reviews; 69% 5 estrelas) elogiando preço, conveniência e facilidade do app `[FATO]`.

---

## 13. Fragilidades e limitações

- **Nota `F` e status não acreditado no BBB** (observado em resumo de busca do BBB e citado por concorrente `PlexusDx` — tratado como `[PARCIALMENTE VERIFICADO]` por não abrir o perfil completo) `[PARCIALMENTE VERIFICADO]`.
- **Modelo de cobrança e cancelamento desenhado com alto atrito:** exigir pagamento antes da anamnese, fidelidade de 3 meses com renovação automática a cada 11 semanas, retenção de US$ 50 e cancelamento para reembolso **apenas por telefone** em janela de 1 dia útil gera enxurrada de queixas `[FATO]`.
- **Falta de contato médico gerando erros percebidos de dosagem:** clientes relatam doses cortadas pela metade sem explicação e médicos que *"nunca ligaram"* `[FATO]`.
- **Opacidade institucional:** `/terms` quebrado (redireciona para home), ausência de identificação do grupo médico/credenciais dos clínicos e ausência de critérios públicos de elegibilidade (IMC/idade/contraindicações ocultos atrás do pagamento) `[FATO]`.
- **Dependência total de manipulados 503A (GLP-1 e peptídeos):** máxima vulnerabilidade à ofensiva regulatória da FDA `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

| Canal | Métricas Verificadas (28/11/2026) | Padrões Recorrentes de Reclamação |
|---|---|---|
| **Trustpilot (`brellohealth.com`)** `[FATO]` | Nota **4,3 / 5,0** · **4.650 avaliações** (69% 5 estrelas; **14% 1 estrela**) | Cobrança sem entrega de produto utilizável; prescrição de **dose menor que a esperada/em uso** sem comunicação prévia; assinatura cancelada ou renovada sem aviso; médico que *"nunca ligou"*; atrasos e medicamento chegando com **temperatura comprometida**. A empresa responde quase todas com texto padrão e usuários reclamam de falta de retorno posterior. |
| **BBB (`Brello Health`)** `[PARCIALMENTE VERIFICADO]` | Nota **F** · Não acreditada (resumo de busca do BBB; perfil completo não aberto `BLK-003`) | Não detalhado no resumo de busca. |
| **Reddit** | `[NÃO VERIFICADO]` (`BLK-003`) | Bloqueio automático impede leitura. |

---

## 15. Tecnologias publicamente identificáveis

- **Front-end e design system:** site web com tipografia gratuita do Google Fonts (`DM Sans`, `Plus Jakarta Sans`, `Hanken Grotesk`), portal dedicado de telemedicina (`Telehealth Login`) e app próprio para acompanhamento + aulas (`Brello Rise`) `[FATO]`.
- **Suporte / Base de conhecimento:** hospedada no **Intercom** (`intercom.help/brello-health`) `[FATO]`.
- **Pagamentos:** indício de gateway com fluxo de **pré-autorização de 7 dias** (`"7-day authorization period"`) `[INFERÊNCIA]`.
- **IA:** nenhuma tecnologia de IA clínica declarada ou identificada `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Risco existencial FDA sobre GLP-1 manipulado 503A:** em 03/03/2026 a FDA enviou 30 cartas de advertência a empresas de telessaúde por marketing enganoso de GLP-1 manipulado (a lista de nomes não foi publicada na nota — se a Brello recebeu carta está `[NÃO VERIFICADO]`). A totalidade da oferta principal depende de compostos não aprovados pela FDA `[FATO]`.
- **Risco de *Corporate Practice of Medicine* (CPOM):** ilegal em >30 estados dos EUA operar medicina sem grupo médico independente; a estrutura legal da Brello não é transparente no site (`[NÃO VERIFICADO]`) `[FATO]`.
- **Riscos críticos de transposição para o Brasil (CFM / Anvisa / CDC):**
  1. **"Formulário puro sem consulta" (Res. CFM 2.314/2022 + CEM art. 37):** embora o art. 2º permita telemedicina assíncrona, a norma não declara que aprovar formulário sem interação configura "consulta médica" válida para prescrever (especialmente em 1ª consulta e controlados) — lacuna jurídica aberta (`LAC-003`) `[FATO]`.
  2. **Fidelidade de 3 meses + renovação em 11 semanas + cancelamento só por telefone:** alto risco de nulidade e autuação sob o **Código de Defesa do Consumidor (CDC)** `[INFERÊNCIA]`.
  3. **Celebridade promovendo uso de medicamento de prescrição (*"Fierce & Fabulous on Brello"*):** restrito pela Anvisa e Res. CFM 2.336/2023 `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Baixas barreiras tecnológicas e operacionais:** modelo puramente assíncrono sobre farmácias 503A terceiras, Intercom e comunidade no Facebook é altamente replicável — razão pela qual o mercado americano de GLP-1 manipulado é hipercompetitivo e compete por preço `[INFERÊNCIA]`.
- **Principal ativo:** base ativa acumulada (80k+ declarados) e reconhecimento de marca construído com preço agressivo e celebridade `[INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que COPIAR `[REC-020]`
1. **Promessa "Não aprovado = 100% de reembolso"** acompanhada de **pré-autorização no cartão** (ou estorno automático no Pix), capturando a cobrança apenas após validação médica — derruba objeção de compra e evita chargeback.
2. **Cláusula "(se aprovado pelo médico)"** em toda comunicação de tratamento e **lista pública de motivos de recusa** para educar o paciente e reduzir tickets de suporte.
3. **Upload de receita atual ou foto da embalagem/frasco** na anamnese: acelera triagem e funciona como ponte segura para migrar quem compra no mercado paralelo.
4. **Identidade visual acessível, pop e de alto contraste** (par roxo profundo + amarelo-limão com Google Fonts gratuitas) como forte referência para a linha feminina da RedePill.
5. **Comunidade + aulas digitais** como benefício retentivo de baixo custo marginal (sinergia direta com Fit Feed / Renato).

### O que EVITAR `[REC-021]`
1. **Cobrar antes da anamnese e ocultar critérios de elegibilidade:** no Brasil, o fluxo mais seguro e de maior conversão tende a ser *anamnese/elegibilidade → pré-autorização → avaliação médica → captura* (testável em A/B).
2. **Aprovação silenciosa sem contato médico ("médico que nunca ligou"):** gera alto risco no CFM (art. 37 CEM) e frustração clínica; exigir ao menos **chat médico assíncrono ativo** (ou vídeo curto na 1ª consulta até parecer jurídico formal `LAC-003`).
3. **Fidelidade obrigatória de 3 meses renovando em 11 semanas, taxa retida de US$ 50 e cancelamento por telefone:** receita pronta para nota F / colapso no Reclame Aqui e Procon.
4. **Celebridade anunciando estar "tomando o remédio"** e venda de compostos de "longevidade" sem evidência (NAD+, glutationa, sermorelina).

---

## 19. Aplicabilidade direta à RedePill

A **Brello Health** é o **teste de realidade indispensável para o sonho operacional do Renato** (`WPP-017`, `WPP-026`: *"o paciente só preenche formulários, não tem consulta e o médico aprova"*) `[FATO]`. A análise comprova duas verdades simultâneas para a RedePill:
1. **O mecanismo de confiança funciona:** pré-autorização + *"não aprovado = reembolso total"* + upload de receita/frasco + visual colorido acessível são ativos excelentes para o MVP `[REC-022]`.
2. **O atalho "pagar primeiro + formulário sem médico falar com o paciente" é armadilha no Brasil:** gera 14% de avaliações 1 estrela no Trustpilot, nota F no BBB, queixas de dose incorreta e **esbarra diretamente na zona cinzenta da Res. CFM 2.314/2022 e do CEM art. 37** (`LAC-003`). Para viabilizar escala médica sem risco ético nem reputacional, a RedePill deve combinar a **pré-autorização da Brello** com um **copiloto estruturado (nota SOAP) + interação real do médico (chat ativo ou vídeo curto na 1ª consulta)** `[REC-023]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Objetiva |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 3,5 | 0,875 | Referência central do desejo de fluxo assíncrono do fundador (`WPP-017`, `WPP-026`) e caso didático de riscos de atrito/cobrança. |
| Aplicabilidade à RedePill | 20% | 3,0 | 0,600 | Pré-autorização, garantia de reembolso, upload de frasco/receita e visual roxo+amarelo são úteis; modelo "sem consulta" e fidelidade 11 semanas não. |
| Aderência ao mercado brasileiro | 20% | 2,0 | 0,400 | Baseado em GLP-1/peptídeos manipulados 503A e prescrição por formulário puro; forte choque com CFM 2.314, CEM art. 37, Anvisa e CDC. |
| Qualidade da proposta de valor | 15% | 2,5 | 0,375 | Preço competitivo e promessa de reembolso são corroídos por cobrança prévia, fidelidade 3m/11s, taxa US$ 50, cancelamento por telefone e BBB F. |
| Força do modelo de negócio | 10% | 3,0 | 0,300 | Alegados 80k+ membros com baixo custo operacional, mas baixas barreiras de entrada, funding desconhecido e risco existencial FDA 503A. |
| Qualidade das evidências disponíveis | 10% | 3,0 | 0,300 | Site oficial, Intercom Help Center, PR Newswire e Trustpilot (4.650 reviews) lidos; porém `/terms` quebrado, sem dados financeiros e BBB parcial. |
| **NOTA FINAL PONDERADA** | **100%** | — | **2,85 / 5,00** | **Benchmark Tático (Copiar Garantia/Visual; Evitar Fluxo e Cobrança)** |

- **Grau de Confiança:** **Média** (UX, preços, política do Intercom e 4.650 reviews no Trustpilot verificados diretamente; porém termos legais inacessíveis, estrutura societária/funding desconhecidos e nota F no BBB apenas parcialmente verificada).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

- **Fatos confirmados (`[FATO]`):** fundação em 2023, CEO Caulen Foster e lançamento do *Brello Rise* (`PR Newswire`, 21/01/2026); UX, paleta/fontes, preços (US$ 133–332/mês em ciclos de 11 semanas), fidelidade 3 meses, taxa US$ 50, exigência de cancelamento por telefone para reembolso, `Brello Transfer Protection`, `"7-day authorization period"` e motivos de recusa (`brellohealth.com`, `/start-wellness`, `/faq`, `/about-us`, `intercom.help/brello-health`); redirecionamento de `/terms`; Trustpilot 4,3 em 4.650 avaliações (14% 1 estrela).
- **Divergências registradas:** **ordem do fluxo** (print antigo `WPP-026` anamnese primeiro vs. site atual pagar primeiro); **cobrança prévia vs. pré-autorização** (site/reviews citando cobrança antecipada vs. Intercom citando `"7-day authorization period"` com liberação do valor); **prazo de entrega** (2–3 dias úteis citado por Renato `WPP-017` vs. 3–5 dias úteis home/FAQ vs. 5–7 dias úteis de manipulação + envio no Intercom); **membros** (80.000+ no site vs. 70.000 em `BriefGlance`).
- **Itens parcialmente ou não verificados (`[PARCIALMENTE / NÃO VERIFICADO]`):** nota **F** no BBB (resumo de busca + concorrente `PlexusDx`, perfil completo não aberto `BLK-003`); cofundadores, funding, valuation, grupo médico e farmácia exata (AP Max / Southend); se recebeu uma das 30 cartas da FDA de 03/03/2026; se existe chamada de vídeo em algum estado; perguntas da anamnese pós-checkout (`BLK-004`); campanha *"Coming Home"* (`BriefGlance`); Reddit (`BLK-003`).
- **Fontes internas rastreadas:** `docs/referencias/pesquisa/03-assincrono-ia-brello-form-doctronic.md`, `docs/referencias/analise/03-assincrono-ia-brello-form-doctronic.md`, `WPP-017`, `WPP-026`.

---

## 22. Resumo Executivo da Ficha

A **Brello Health** (`2,85/5,00`, confiança **média**) demonstra simultaneamente o poder comercial e o limite ético-operacional do modelo assíncrono de baixo custo: sua promessa *"não aprovado = reembolso total"*, o mecanismo de pré-autorização, o upload de frascos/receitas para migração e a estética pop roxo+amarelo são ótimos ativos para a RedePill. Porém, cobrar antes da anamnese, operar aprovação silenciosa sem interação médica, impor fidelidade de 3 meses renovando em 11 semanas e exigir ligação telefônica para reembolso resultaram em **14% de avaliações 1 estrela no Trustpilot, indício de nota F no BBB e inviabilidade jurídica direta sob o CFM e o CDC no Brasil**.
