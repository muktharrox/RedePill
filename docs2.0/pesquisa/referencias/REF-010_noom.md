# REF-010 — Noom

> **Código de rastreabilidade:** `REF-010` | **Origem interna:** Pesquisas de wearables e evolução software → medicação → hardware (`04-wearables-noom-naturalcycles-impulso-veryfit-blife.md`) | **Data-base das evidências:** 28/11/2026 | **Escopo:** Missão Master RedePill

---

## 1. Identificação e classificação

- **Nome comercial:** Noom (`noom.com`, `noom.com/med/`) `[FATO]`
- **País de atuação:** Estados Unidos (Noom Microdose disponível em 45 estados; presença global histórica no app comportamental) `[FATO]`.
- **Fundação e liderança:** Fundada em 2008 por Saeju Jeong (CEO por 16 anos; passou a presidente executivo do conselho em 2023) e Artem Petakov (ex-engenheiro do Google). CEO atual: Geoff Cook (assumiu em jul/2023) `[FATO]`.
- **Investimento levantado:** **Mais de US$ 650 milhões** acumulados, incluindo Série F de US$ 540 milhões (mai/2021) a valuation de cerca de **US$ 3,66 bilhões** (investidores: Silver Lake, Sequoia, Temasek, Oak HC/FT, Serena Ventures) `[FATO]`.
- **Receita e escala:** US$ 400 mi reportados (2020) e US$ 600 mi (2021) `[FATO]`. Cerca de **US$ 1 bilhão de ARR** e **~1,5 milhão de assinantes pagantes** no fim de 2023 são **estimativas da Sacra, não divulgadas pela empresa** `[FATO — ESTIMATIVA DE TERCEIRO]`. Apresentação interna (out/2025, via busca) declara EBITDA e fluxo de caixa livre positivos, sem cifras em dólar `[FATO — PARCIALMENTE VERIFICADO]`.
- **Categoria / Arquétipo:** Plataforma de saúde digital comportamental que evoluiu para telemedicina com GLP-1 (Noom Med) e, 18 anos após a fundação, lançou wearable próprio B2B terceirizado (Noom Band) `[FATO]`.
- **Papel no benchmark RedePill:** Referência-chave de **sequenciamento estratégico (software → medicação → hardware de terceiro com algoritmo próprio)**, arquitetura visual multi-linha e tática de **desbloqueio de wearable por marco de engajamento** `[INFERÊNCIA]`.

---

## 2. O que é

A Noom é uma empresa de saúde digital focada em emagrecimento, saúde metabólica e envelhecimento saudável (*"consumer-led digital health company that empowers people to live better longer"*), estruturada em quatro pilares: Psicologia (TCC), Tecnologia (registro alimentar por IA, assistente de IA "Welli", *AI Body Scan*), Medicação (GLP-1, menopausa/HRT) e Coaching `[FATO]`. Em 16/11/2026, anunciou a **Noom Band**, uma pulseira sem tela produzida em parceria com a **Sensor Bio** para distribuição exclusivamente B2B a partir do início de 2027 `[FATO]`.

---

## 3. Qual problema resolve

- **Para o consumidor (B2C):** Combate a baixa adesão e o efeito sanfona em emagrecimento — tanto no programa comportamental quanto no uso de GLP-1 — unindo suporte comportamental/coaching, microdosagem acessível (com menor relato de efeitos colaterais segundo posicionamento da marca) e acompanhamento clínico contínuo `[FATO]`.
- **Para pagadores (empregadores e planos de saúde B2B):** Resolve a baixa penetração de dispositivos conectados (menos de 10% dos membros Noom conectam wearables próprios) e o custo elevado de GLP-1, oferecendo monitoramento contínuo sem custo inicial de hardware e contratos orientados a desfecho (*outcomes-based payments*) `[FATO]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Entrada e qualificação (Noom Med):** Jornada em 4 passos — questionário de elegibilidade (*"See if you're eligible"*) → avaliação por clínico online → prescrição e envio do medicamento (promessa de envio em 7 dias se prescrito) → cuidado contínuo com clínico ilimitado, coaching 1:1 e app `[FATO]`.
2. **Acompanhamento cotidiano no app:** Registro de alimentação assistido por IA, orientações comportamentais baseadas em TCC, interação com a assistente de IA **"Welli"** e acompanhamento clínico por mensagens 24h (no Noom Microdose) `[FATO]`.
3. **Camada de wearable (Noom Band — lançamento previsto início de 2027):**
   - Disponível **exclusivamente** via programas B2B (*Noom Health* para empregadores e planos de saúde), sem versão de varejo `[FATO]`.
   - Entregue sem custo inicial ao pagador e também utilizada como **incentivo de engajamento desbloqueado após marcos iniciais** do programa `[FATO]`.
   - A **Sensor Bio** (Austin, EUA; antiga Biostrap) fornece a pulseira sem tela e os dados fisiológicos brutos (FC, HRV, SpO2, sono e atividade); a **Noom controla a interpretação** dos sinais e sua conversão em intervenções comportamentais/clínicas `[FATO]`.
   - Será combinada com medidor de pressão arterial no modelo **ACCESS do CMS** (peso, pressão e HbA1c) `[FATO]`.

---

## 5. Público atendido

- **B2C:** Consumidores em busca de perda de peso (comportamental ou GLP-1/Microdose), manejo da menopausa/HRT e longevidade ("Proactive Health", dez/2025: microdose + exames em casa) `[FATO]`.
- **B2B2C:** Empregadores, planos de saúde e sistemas de saúde ("5 dos 20 maiores planos de saúde" e "6,5 milhões+ vidas", segundo estimativa/perfil Sacra) `[FATO]`.

---

## 6. Funcionalidades (comprovadas vs. comunicadas/inferidas)

### Funcionalidades comprovadas `[FUNCIONALIDADE COMPROVADA]`
- Programa comportamental baseado em psicologia (TCC) e coaching 1:1 `[FATO]`.
- Plataforma de telemedicina **Noom Med** com catálogo de 12 medicamentos (Microdose GLP-1Rx, Wegovy, Ozempic, Zepbound, Mounjaro, metformina, liraglutida genérica etc.), mensagens 24h com médicos e entrega domiciliar `[FATO]`.
- Recursos de IA no app: assistente **"Welli"**, registro alimentar por IA e *AI Body Scan* `[FATO]`.
- Integração com wearables de terceiros (Oura, Whoop, Fitbit) `[FATO]`.
- Programa **Proactive Health** (longevidade: microdose + biomarcadores em casa, dez/2025) `[FATO — imprensa via busca]`.

### Funcionalidades comunicadas / inferidas `[FUNCIONALIDADE COMUNICADA/INFERIDA]`
- **Noom Band** (anunciada em 16/11/2026 para entrega em 2027): pulseira sem tela da Sensor Bio medindo FC, HRV, SpO2, sono e atividade, ainda não entregue ao mercado na data da pesquisa `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.
- Exploração "em estágio inicial" de um anel inteligente (citado em busca da Fierce Healthcare, página bloqueada 403) `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.
- Combinação da band com aparelho de pressão no programa CMS ACCESS `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.

---

## 7. Modelo operacional

- **Sequência histórica exemplar (18 anos antes do hardware):** App/pesquisa comportamental (2008) → Telemedicina GLP-1 (Noom Med 2023; GLP-1Rx set/2024; Microdose ago/2025) → Hardware próprio terceirizado (Noom Band nov/2026, entrega 2027) `[FATO]`.
- **Arquitetura *asset-light* de hardware:** Não projeta nem fabrica hardware do zero; compra plataforma de prateleira da **Sensor Bio** (sensores validados) e retém a propriedade intelectual na **camada de interpretação e intervenção** `[FATO]`.
- **Reestruturação para o mix GLP-1:** A rápida migração da receita para GLP-1 (atingindo **US$ 100 mi de run-rate em 4 meses**; o CEO citou 70% da receita em podcast de nov/2026, enquanto outro material de out/2025 citou 60% somando Med + comportamento — **divergência não reconciliada**) foi acompanhada por demissões para buscar eficiência operacional `[FATO]`.

---

## 8. Modelo de receita e preços públicos

| Frente | Preço público | Detalhes | Epistêmico |
|---|---|---|---|
| **Noom Comportamental (D2C)** | **US$ 70/mês a US$ 209/ano** | Assinatura direta ao consumidor (Sacra) | `[FATO]` |
| **Noom Med (Ozempic/Zepbound etc.)** | **A partir de US$ 39 + custo do medicamento** | Site `/med/`; elegível FSA/HSA | `[FATO]` |
| **Noom Microdose GLP-1** | **US$ 99 para começar → US$ 199/mês** *(ou a partir de US$ 79 sem seguro em `/med/`; URL do release citava US$ 119)* | Inclui medicamento (se prescrito), coaching 1:1, mensagens 24h com médico e entrega (45 estados) | `[FATO]` |
| **Noom Band (B2B2C)** | **Sem preço de varejo / US$ 0 inicial ao pagador** | Embutida nos contratos B2B (*Noom Health*) com **pagamentos baseados em resultados** (*outcomes-based payments*) | `[FATO]` |

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** Evoluiu de "app de dieta baseado em psicologia" para ecossistema completo de saúde metabólica e longevidade ("Noom is more than medication") `[FATO]`.
- **Arquitetura de marca multi-linha:** Usa **cores distintas por linha dentro da mesma marca** — laranja (`#FF472F`) para comportamento e verde-petróleo (`#05727A`, *lagoon*) com areia (`#D3C9B4`) para medicação (`Noom Med`), além de mudança de tom (coloquial → clínico-regulado) `[FATO]`.
- **DADOS DE IMPACTO DO WEARABLE (AUTODECLARADOS SEM REVISÃO POR PARES) `[FATO]`:**
  - Menos de **10%** dos membros do Noom usam dispositivos conectados próprios.
  - Em análise interna de **144 mil membros** do Noom Med em uso de GLP-1, quem conectou um wearable teve **34% mais chance de perder 9 kg (20 lb) até o 4º mês** — **estudo interno da própria empresa, sem revisão por pares**.
  - Membros com GLP-1 usando a band dormiram cerca de **90 minutos a mais por semana** após 2 meses (também dado interno não revisado por pares).
  - Página `/med/` cita ainda *"37% more weight loss"* com Noom vs. remédio isolado e *"até 20% do peso"* (marketing interno).

---

## 10. Estratégia de aquisição observável

- **Funil de elegibilidade + provas numéricas no hero** ("envio em 7 dias se prescrito", "9 em 10 médicos recomendam", selo FSA/HSA e LegitScript) `[FATO]`.
- **Entrada de baixo custo inicial (isca de preço):** US$ 79–99 no primeiro mês do Microdose ou US$ 39 + remédio para destravar conversão D2C `[FATO]`.
- **Venda B2B por risco compartilhado (*outcomes-based*):** Oferecer o wearable gratuitamente ao pagador reduz a objeção de CAPEX inicial e alinha a venda a resultados mensuráveis `[FATO / INFERÊNCIA]`.

---

## 11. Diferenciais

1. **Divisão inteligente de valor em hardware ("Sensor Bio entrega o dado, Noom controla a interpretação"):** Evita anos de P&D em hardware sem abrir mão da inteligência clínica/comportamental `[FATO]`.
2. **Desbloqueio de wearable por marco de engajamento:** Transforma hardware em recompensa de retenção e mitiga fraude de assinatura curta `[FATO / INFERÊNCIA]`.
3. **Sistema de marca flexível (cor por vertical):** Permite abrigar bem-estar popular e prescrição médica sob o mesmo guarda-chuva sem criar duas marcas separadas `[FATO / INFERÊNCIA]`.
4. **Base massiva de dados reais para justificar investimentos (144 mil usuários de GLP-1):** Permite testar hipóteses com dados de terceiros (Apple/Oura/Fitbit) antes de investir em hardware próprio `[FATO]`.

---

## 12. Pontos fortes

- **Escala comercial e capacidade de pivô comprovada:** Levantou >US$ 650 mi, construiu milhões de usuários e rapidamente escalou GLP-1 a US$ 100 mi de run-rate em 4 meses `[FATO]`.
- **Caminho validado de monetização B2B2C:** Acesso a grandes planos de saúde, empregadores e programa CMS ACCESS `[FATO]`.
- **Disciplina de sequenciamento:** Só entrou em wearable próprio com escala massiva e evidência interna de lacuna (<10% conectados) `[FATO]`.

---

## 13. Fragilidades e limitações

- **Passivo reputacional severo por práticas de cobrança/cancelamento:** Acordo coletivo de **US$ 62 milhões** (fev/2022) por renovação automática e cancelamento difícil `[FATO]`.
- **Risco de adoção do hardware próprio:** Crítica especializada (*The 5K Runner*) questiona se usuários preferirão usar uma pulseira desconhecida em vez de Oura/Whoop/Apple Watch, além de a ausência de tela impedir uso para treinos estruturados `[FATO]`.
- **Exposição jurídica em GLP-1 manipulado e privacidade:** Contestação vencida pela Eli Lilly sobre alegações de dosagem de GLP-1 (FiercePharma, via busca) e questionamentos da *Privacy International* sobre compartilhamento de dados com Facebook (2021 e 2023) `[FATO]`.
- **Transição turbulenta de modelo:** Demissões associadas à migração de receita para GLP-1 `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

- **Ação coletiva de cancelamento e renovação automática (fev/2022) `[FATO]`:** Acordo de **US$ 62 milhões** (US$ 56 mi em dinheiro + US$ 6 mi em créditos) cobrindo assinantes entre 12/05/2016 e 06/10/2020; a Noom negou irregularidades, mas obrigou-se a incluir botão claro de "cancelar" na conta.
- **BBB:** Alerta ao consumidor registrado em ago/2020 `[FATO]`. Nota e contagem atual no BBB e Trustpilot: **não verificadas nas fontes disponíveis** (fontes conflitantes de baixa qualidade descartadas) `[NÃO VERIFICADO]`.
- **Privacidade:** Relatórios da *Privacy International* (2021 e 2023) apontando compartilhamento de dados de usuários, inclusive com o Facebook `[FATO]`.
- **Disputa farmacêutica:** Contestação da Eli Lilly contra alegações de dosagem de GLP-1 do Noom (FiercePharma via busca; data não confirmada) `[FATO — PARCIALMENTE VERIFICADO]`.

---

## 15. Tecnologias publicamente identificáveis

- **Hardware parceiro (Noom Band):** Pulseira sem tela fornecida pela **Sensor Bio** (ex-Biostrap), com sensores de FC, HRV, SpO2, sono e atividade `[FATO]`.
- **IA proprietária no app:** Assistente **"Welli"**, registro de comida por visão/IA e *AI Body Scan* `[FATO]`.
- **Integrações de terceiros:** Conectividade com Oura, Whoop e Fitbit `[FATO]`.
- **Frontend / Design observado:** Site renderizado em JavaScript (home e release vieram vazios no WebFetch); tipografia Wagram, Brown LL e Selecta; tokens CSS distintos por produto (`#FF472F` vs. `#05727A`); certificação LegitScript `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Dependência de fornecedor de hardware (Sensor Bio):** Concentração de fornecimento de sensores validados em um parceiro externo `[INFERÊNCIA]`.
- **Risco regulatório de GLP-1 manipulado nos EUA:** Pressão de fabricantes de marca (Eli Lilly) e FDA sobre alegações de dosagem/equivalência `[FATO]`.
- **Riscos específicos ao transpor para o Brasil (`RSK-010-01`):**
  1. **Anvisa — NT 12/2024:** A Noom Band mede **SpO2**; no Brasil, qualquer dispositivo que meça oximetria exige regularização na Anvisa antes da comercialização, mesmo rotulado como "bem-estar" `[FATO]`.
  2. **Publicidade de medicamentos e eficácia (ANVISA / CFM / CONAR):** Exibir vitrine com catálogo de 12 fármacos controlados/tarjados ou prometer "37% mais perda de peso" / "34% mais chance" sem estudo revisado por pares viola regras brasileiras de publicidade médica e farmacêutica `[FATO / INFERÊNCIA]`.
  3. **CDC (cancelamento):** Repetir fricções de renovação automática no Brasil gera alto volume de Reclame Aqui, Procon e ações judiciais `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Escala de dados comportamentais e clínicos acumulada desde 2008:** >144 mil usuários apenas no recorte GLP-1 permitem validar ROI clínico junto a pagadores `[FATO / INFERÊNCIA]`.
- **Contratos B2B com grandes planos de saúde (5 dos 20 maiores nos EUA) e CMS ACCESS** `[FATO]`.
- **Marca consolidada e balanço (>US$ 650 mi levantados)** `[FATO]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que copiar `[REC-010-01]`
- **Divisão "terceiro fornece o sensor, nós controlamos a interpretação":** Na Fase 3, a RedePill não deve projetar hardware próprio; deve ser dona do algoritmo, do score e do resumo clínico para o médico `[FATO / INFERÊNCIA]`.
- **Arquitetura de cor por vertical dentro da mesma marca:** Usar cores distintas para separar a linha masculina e a linha feminina (ex.: duas identidades de cor sob a mesma plataforma), sem duplicar estrutura tecnológica `[FATO / INFERÊNCIA]`.
- **Fluxo de medicação em 4 passos** ("veja se você é elegível" → clínico → receita → acompanhamento) `[FATO]`.
- **Medir impacto de wearables antes de comprar estoque:** Na Fase 2 (Apple Health/Google Fit), replicar a análise interna do Noom para comprovar se usuários conectados retêm mais ou têm melhores desfechos `[INFERÊNCIA]`.

### O que adaptar `[REC-010-02]`
- **Desbloqueio do wearable por marco de engajamento:** No B2C brasileiro da Fase 3, liberar a pulseira apenas após o **3º mês pago** ou o **1º retorno médico**, evitando que usuários assinem 1 mês só para receber o aparelho e cancelar `[INFERÊNCIA]`.

### O que evitar `[REC-010-03]`
- **Cancelamento difícil e renovação automática opaca (lição dos US$ 62 mi):** Botão de cancelar visível e 1-clique no app desde o dia 1 `[FATO]`.
- **Catálogo explícito de 12 medicamentos na vitrine e promessas sem revisão por pares ("37% mais", "34% mais"):** Vender pelo **objetivo do paciente** (energia, emagrecer, sono, libido, cabelo) e nunca prometer resultado clínico não auditado `[FATO / INFERÊNCIA]`.
- **Compartilhamento descuidado de dados de saúde com trackers de mídia (Facebook):** Conformidade estrita à LGPD para dados sensíveis de saúde `[FATO / INFERÊNCIA]`.

---

## 19. Aplicabilidade direta à RedePill

O Noom é o **principal mapa de evolução multi-fase** para a RedePill (`REU-001`):
- **Na V1 (dez/2026):** Ensina a usar **uma única plataforma com cores/tons distintos** para separar a linha masculina e a feminina, e a estruturar um fluxo limpo de 4 passos com botão de cancelamento transparente (evitando o erro de US$ 62 mi) `[INFERÊNCIA]`.
- **Na Fase 2:** Ensina a **adiar hardware próprio** e integrar wearables existentes (Apple Health / Health Connect) para medir internamente se usuários conectados apresentam menor churn e melhores resultados — substituindo o gatilho arbitrário de "1.000 a 3.000 usuários" do briefing por um **gatilho orientado a dados** `[FATO / INFERÊNCIA]`.
- **Na Fase 3:** Valida o modelo de pulseira sem tela terceirizada (foco na camada de interpretação/copiloto) entregue mediante **desbloqueio por marco** ou em pacotes B2B2C (academias/empresas) `[FATO / INFERÊNCIA]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Sintética |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 4,50 | 1,125 | Melhor referência de sequenciamento software → GLP-1 → wearable terceirizado com controle de algoritmo e desbloqueio por marco. |
| Aplicabilidade à RedePill | 20% | 4,00 | 0,800 | Alta aplicabilidade na arquitetura de fases, cor por linha (M/F), medição pré-hardware e proteção contra churn no envio de band. |
| Aderência ao mercado brasileiro | 20% | 3,00 | 0,600 | Playbook de engajamento é aderente, mas catálogo explícito de 12 fármacos, SpO2 sem Anvisa e B2B outcomes-based não se transpõem direto. |
| Qualidade da proposta de valor | 15% | 4,00 | 0,600 | Integração de psicologia/TCC + GLP-1 + coaching + IA + biometria cria retenção superior à venda avulsa de receita. |
| Força do modelo de negócio | 10% | 4,00 | 0,400 | Escala de ~US$ 1 bi ARR estimado e pivô rápido para GLP-1, embora afetado por demissões, acordo de US$ 62 mi e disputas com Lilly. |
| Qualidade das evidências disponíveis | 10% | 3,50 | 0,350 | Boas fontes sobre histórico, acordo coletivo e Noom Band; porém home/release JS vazios, receita estimada e 34% wearable sem peer review. |
| **TOTAL PONDERADO** | **100%** | — | **3,88 / 5,00** | *(Soma exata: 1,125 + 0,800 + 0,600 + 0,600 + 0,400 + 0,350 = 3,875 → 3,88)* |

- **Grau de Confiança da Ficha:** **Média** (fatos históricos, preços de `/med/`, acordo de US$ 62 mi e especificações de imprensa da Noom Band confirmados; receitas atuais são estimativas Sacra, páginas JS vieram vazias, mix GLP-1 diverge entre 60% e 70% e o dado de 34% wearable não tem revisão por pares).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

### Mapa Epistêmico
- **FATOS confirmados:** Fundação em 2008, >US$ 650 mi captados (Série F US$ 540 mi / US$ 3,66 bi em 2021), lançamento de Noom Med (2023), Microdose (04/08/2025, US$ 99→US$ 199/mês; `/med/` a partir de US$ 79 ou US$ 39 + remédio), anúncio da Noom Band (16/11/2026) com Sensor Bio só para B2B em 2027 sem preço de varejo, acordo coletivo de US$ 62 mi (02/2022), relatório Privacy International (2021/2023), paleta/CSS de `/about-us/` e `/med/`.
- **DADOS AUTODECLARADOS / SEM AUDITORIA:** **34% mais chance de perder 9 kg (20 lb) até o mês 4** (144 mil membros GLP-1 com wearable, <10% conectados), **+90 min/semana de sono**, "37% mais perda de peso", US$ 100 mi run-rate GLP-1 em 4 meses, divergência 70% vs. 60% da receita, EBITDA/FCF positivos (out/2025).
- **ESTIMATIVAS DE TERCEIROS:** ~US$ 1 bi ARR e ~1,5M assinantes em 2023 (Sacra).
- **INFERÊNCIAS:** Adaptação da cor por vertical para linhas M/F da RedePill; adaptação do desbloqueio por marco para o 3º mês no B2C brasileiro.
- **NÃO VERIFICADOS:** Receita atual exata de 2025/2026, nota/volume atual no BBB e Trustpilot, texto da página oficial do release da Noom Band (vazia por JS), data exata das demissões e da disputa Eli Lilly.

### Fontes Rastreáveis
- `REU-001` — `C:\Projetos\RedePill\docs\briefing.md`.
- `EXT-04P` — `C:\Projetos\RedePill\docs\referencias\pesquisa\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 1, 7 e 8; cita Wikipedia, Sacra, Business Wire, Noom press release 04/08/2025, The 5K Runner 17/11/2026, Digital Health News 18/11/2026, Kelley Drye, FiercePharma, NT 12/2024 Anvisa).
- `EXT-04A` — `C:\Projetos\RedePill\docs\referencias\analise\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 1 e 6; leitura de `noom.com/about-us/` e `noom.com/med/`).

---

## 22. Resumo Executivo da Ficha

O Noom (18 anos de software comportamental antes de anunciar a **Noom Band** em nov/2026) comprova duas regras de ouro para a RedePill: **não fabricar hardware** (comprar sensor validado de terceiro como a Sensor Bio e concentrar a propriedade intelectual na interpretação) e **só investir em wearable após comprovar ganho de retenção/desfecho com integrações de terceiros** — ainda que seu número de **34% mais chance de perder 9 kg** com wearable seja uma análise interna sem revisão por pares. Para a V1 e fases seguintes, a RedePill deve copiar o sistema de cores distintas por linha dentro da mesma marca e adaptar o **desbloqueio da pulseira por marco** (ex.: 3º mês pago), evitando rigorosamente práticas de cancelamento opaco (que custaram US$ 62 mi ao Noom) e vitrines explícitas de fármacos vedadas no Brasil.
