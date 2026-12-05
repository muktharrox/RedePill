# REF-008 — Doctronic

> **Código de rastreabilidade:** `REF-008` | **Origem interna:** `WPP-020` (referência 20 de `00-referencias-whatsapp.md`, analisada em `03-assincrono-ia-brello-form-doctronic.md`) | **Data-base das evidências:** 28/11/2026 | **Escopo:** Missão Master RedePill

---

## 1. Identificação e classificação

- **Nome comercial:** Doctronic (`doctronic.ai`) `[FATO]`
- **País de atuação:** Estados Unidos (consultas médicas humanas nos 50 estados + DC; chat de IA acessível globalmente em inglês) `[FATO]`.
- **Fundação e liderança:** Fundada em Nova York por Dr. Adam Oskowitz (cirurgião vascular, UCSF) e Matt Pavelle (co-CEO). Há divergência nas fontes sobre o ano exato de fundação (2022, 2023 ou 2024) e sobre o título exato de CEO `[FATO]`.
- **Investimento levantado:** **Acima de US$ 65 milhões** no total — Seed de US$ 5 mi (mai/2025), Série A de US$ 20 mi (set/2025, liderada pela Lightspeed com Union Square Ventures, Tusk, Mantis, Seven Stars e anjos como Fei-Fei Li e Scott Belsky) e Série B de US$ 40 mi (mar/2026, co-liderada por Abstract e Lightspeed) `[FATO]`. Valuation: **não verificado nas fontes disponíveis** (Dealroom estima US$ 100–250 mi — estimativa não confirmada) `[NÃO VERIFICADO]`.
- **Categoria / Arquétipo:** Plataforma de triagem médica por IA gratuita + telemedicina sob demanda (atenção primária/urgência) + piloto estadual de renovação autônoma de receitas por IA `[FATO]`.
- **Papel no benchmark RedePill:** Principal referência arquitetural de **copiloto clínico obrigatório gerador de nota SOAP** e, simultaneamente, alerta crítico sobre **prompt injection, inflação de acurácia e choque frontal com a Res. CFM 2.454/2026** `[INFERÊNCIA]`.

---

## 2. O que é

A Doctronic é uma plataforma digital que se autointitula *"the world's #1 AI doctor"* ("Free AI Doctor Chat + $39 Online Doctor Visits"), combinando um chatbot clínico gratuito e anônimo baseado em uma rede multiagente de IA com consultas síncronas por vídeo com médicos licenciados nos 50 estados dos EUA `[FATO]`. Em Utah, opera também o primeiro programa regulatório (*sandbox*) dos EUA que permite à IA renovar receitas de uso contínuo sem aprovação médica individual por pedido `[FATO]`.

---

## 3. Qual problema resolve

- **Para o paciente:** Elimina o custo e a espera para uma primeira triagem de sintomas (gratuita, anônima, 24/7) e barateia a consulta médica sob demanda (US$ 39 em ~5 minutos de espera), evitando repetir o histórico clínico porque o médico já recebe a nota SOAP pronta `[FATO]`.
- **Para o médico / operação:** Reduz o tempo gasto na coleta de anamnese e documentação clínica ao tornar obrigatório o atendimento prévio pela IA, viabilizando consultas de baixo custo unitário `[FATO / INFERÊNCIA]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Chat obrigatório com a IA (Assíncrono, 24/7, grátis e anônimo):** O paciente descreve sintomas (ou clica em *chips* prontos como em disfunção erétil) e responde a perguntas por 3 a 5 minutos `[FATO]`. **O paciente não pode pular a IA** (*"Can I Skip The AI And Just See A Doctor? No"*) `[FATO]`.
2. **Processamento multiagente e saída ao paciente:** Uma rede declarada de "mais de 100 agentes especializados" (ou "centenas de agentes", conforme Sacra) coleta histórico, analisa achados e busca consenso antes de exibir ao paciente até **4 hipóteses diagnósticas com probabilidades e planos de tratamento prováveis**, além de gerar o **"AI Consult Summary" (nota SOAP)** baixável ou encaminhável ao médico `[FATO]`.
3. **Escalada síncrona para médico por vídeo:** Botão *"See a doctor"* conecta a um médico licenciado no estado do paciente (tempo médio declarado de espera ~5 min; promessa no hero de <30 min) `[FATO]`. O médico já recebe a nota SOAP, avalia, prescreve (envio eletrônico à farmácia no mesmo dia), solicita exames ou fornece atestado `[FATO]`. **Exclusão:** médicos da plataforma não prescrevem controlados nem medicamentos para TDAH `[FATO]`.
4. **Fluxo especial — Renovação autônoma de receitas em Utah (Sandbox):** Iniciado em out/2025 por 12 meses sob o *AI Learning Lab* de Utah `[FATO]`. Cobre cerca de 190–191 medicamentos de uso contínuo (excluindo controlados, injetáveis e antibióticos de curta duração) `[FATO]`. Faz verificação de identidade → perguntas curtas → checagem de histórico/interações → envio eletrônico à farmácia sem revisão médica em cada pedido, com escalonamento automático em caso de dúvida e revisão médica obrigatória das primeiras 250 renovações (por classe/programa, conforme relatos) `[FATO]`.

---

## 5. Público atendido

- **B2C adulto (≥18 anos):** Usuários buscando atenção primária e urgência leve nos EUA (gripe, ITU, ansiedade, depressão, disfunção erétil, hipertensão, dor muscular, dúvidas sobre exames laboratoriais), com ou sem convênio `[FATO]`.
- **Usuários globais do chat gratuito:** Qualquer pessoa em inglês usando a triagem anônima como preparador de consulta ou segunda opinião `[FATO]`.
- **Convênios e empresas:** Mencionados indiretamente como canais de monetização/aceitação de seguro, mas detalhes B2B não estão detalhados nas fontes disponíveis `[INFERÊNCIA / NÃO VERIFICADO]`.

---

## 6. Funcionalidades (comprovadas vs. comunicadas/inferidas)

### Funcionalidades comprovadas `[FUNCIONALIDADE COMPROVADA]`
- Chat de triagem de IA gratuito e anônimo na própria dobra principal da home, com atalhos rápidos ("Check my symptoms", "Get treatment advice", "Get or refill a prescription", "Understand my lab results") `[FATO]`.
- *Chips* clicáveis de sintomas e frases prontas nas páginas de tratamento (ex.: disfunção erétil) `[FATO]`.
- Regra de bloqueio de bypass da IA antes da consulta médica (`FAQ / resource-center`) `[FATO]`.
- Geração de resumo clínico estruturado em **nota SOAP** (*AI Consult Summary*) compartilhável com o médico `[FATO]`.
- Consulta por vídeo sob demanda (24/7/365) com médico licenciado nos 50 estados + DC, com envio eletrônico de receita à farmácia `[FATO]`.
- Exclusão explícita de medicamentos controlados e TDAH `[FATO]`.
- Programa de renovação autônoma de receitas em Utah para ~190 medicamentos contínuos com divulgação explícita de interação com IA `[FATO]`.
- Aviso de emergência (911) para sintomas graves (dor no peito, falta de ar) `[FATO]`.
- Compromisso declarado de privacidade ("We never train AI on your data. We never sell it") e modo anônimo padrão `[FATO]`.

### Funcionalidades comunicadas / inferidas `[FUNCIONALIDADE COMUNICADA/INFERIDA]`
- Arquitetura interna de ">100 agentes especializados debatendo diagnósticos até consenso" (comunicada pela empresa e Sacra, sem auditoria técnica independente aberta) `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.
- Integração com a rede nacional de interoperabilidade TEFCA para importação de histórico médico (declarada no site, não testada na coleta) `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.
- "Salvaguardas adicionais" específicas do piloto de Utah contra manipulação de prompt (alegadas por Utah/Doctronic após o incidente Mindgard, mas não auditadas publicamente) `[FUNCIONALIDADE COMUNICADA/INFERIDA]`.

---

## 7. Modelo operacional

- **Funil Freemium orientado por IA → Consultório próprio nos 50 estados:** A IA gratuita absorve o alto volume de topo de funil e faz a anamnese/SOAP; o consultório próprio licenciado nos 50 estados monetiza a escalada para vídeo `[FATO]`.
- **Alavancagem de tempo médico:** Como o médico entra na chamada de vídeo já com a nota SOAP pronta, reduz-se o tempo de consulta e o preço cai para US$ 39 `[FATO / INFERÊNCIA]`.
- **Risco operacional grave comprovado:** Avaliações negativas indicam médicos humanos apressados e falhas básicas (ex.: prescrição sem checar alergia), enquanto o teste de segurança da Mindgard provou que **notas SOAP manipuladas por injeção de prompt seguem diretamente para o médico e entram no prontuário permanente** `[FATO]`.

---

## 8. Modelo de receita e preços públicos

| Serviço | Preço público | Condições e garantias | Epistêmico |
|---|---|---|---|
| **Chat com IA + prontuário + encaminhamentos** | **Grátis** (US$ 0) | Ilimitado e anônimo; sem assinatura (*no subscription required*) | `[FATO]` |
| **Consulta médica por vídeo** | **US$ 39 / consulta** (ou copay do seguro) | Aceita FSA/HSA; remédio pago à parte na farmácia. (Listing antigo no Product Hunt indicava US$ 29; US$ 39 é o valor vigente na App Store/site) | `[FATO]` |
| **Renovação autônoma em Utah** | **Grátis atualmente** no site / **US$ 4 por renovação** reportado pelo Salt Lake Tribune (09/01/2026) | Divergência temporal entre cobrança de US$ 4 e gratuidade promocional no piloto | `[FATO]` |

- **Garantias públicas de reembolso `[FATO]`:** Reembolso total em caso de insatisfação (pagamento em dinheiro) ou próxima consulta grátis (convênio); reembolso automático se o paciente faltar ou se o médico não puder renovar a receita.
- **Métricas financeiras/tração (AUTODECLARADAS):** Na Série B (mar/2026), a empresa declarou **>300.000 usuários únicos/semana** e crescimento de receita de **15x em <6 meses**, atingindo **"oito dígitos anualizados"** (≥US$ 10 mi ARR — autodeclarado, sem auditoria) `[FATO]`.

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** "AI that's always available. Human doctors when you need them." Apresenta-se comercialmente como "AI doctor" de fácil acesso e preço transparente ("Pricing that won't make you sick") `[FATO]`.
- **Contradição estrutural de posicionamento `[FATO]`:** Na vitrine e na fala a jornalistas em Utah, posiciona-se como *"AI doctor"* e *"parte da prática da medicina regulada pelo estado"*; porém, no rodapé e na App Store, declara que *"Doctronic is an AI model... not a licensed doctor, does not practice medicine"*.
- **DIVERGÊNCIA CRÍTICA DE ACURÁCIA (EVIDÊNCIA CENTRAL) `[FATO]`:**
  - **99,2% (autodeclarado sem revisão por pares):** A empresa divulga "99,2% de alinhamento de tratamento" com médicos em estudo feito por seus próprios cientistas.
  - **91% (análise independente):** Reportagens de Fierce Healthcare e KUER citam análise independente encontrando **91%** de concordância dos médicos.
  - **80% (concordância diagnóstica em 500 consultas):** Matéria da AP/KSL relata que em estudo com 500 consultas o diagnóstico da IA coincidiu com o do médico em **80%** dos casos (métrica distinta de plano de tratamento).

---

## 10. Estratégia de aquisição observável

- **Product-Led Growth (PLG) via IA gratuita e anônima:** Zero barreira de cadastro na home — caixa de chat direta no hero com selo "Anonymous" `[FATO]`.
- **SEO programático por condição médica:** Páginas dedicadas de tratamento (ex.: `/online-treatment/ed-treatment-online/`) com *chips* clicáveis de sintomas e frases pré-prontas que abrem o chat `[FATO]`.
- **PR agressivo e pioneirismo regulatório:** Uso midiático intenso do sandbox de Utah ("primeiro estado com IA renovando receitas") e rodada de US$ 40 mi (mar/2026) `[FATO / INFERÊNCIA]`.
- **Confiança médica visual:** Carrossel de médicos reais com foto, especialidade, faculdade e anos de experiência + Trustpilot 4,5 `[FATO]`.

---

## 11. Diferenciais

1. **Obrigatoriedade do pré-atendimento por IA gerando nota SOAP:** Garante padronização do prontuário antes da consulta humana e comprime o custo unitário para US$ 39 `[FATO]`.
2. **UX conversacional de baixíssima fricção:** Chat no hero, anônimo, sem login inicial, e *chips* de sintomas que reduzem vergonha em temas sensíveis (ex.: disfunção erétil) `[FATO]`.
3. **Política agressiva de reversão de risco:** Reembolso automático se o médico não puder prescrever/renovar ou se o cliente ficar insatisfeito `[FATO]`.
4. **Autorização regulatória inédita em Utah (sandbox):** Vantagem temporária de mídia e aprendizado em renovação automatizada (embora sob forte contestação médica) `[FATO]`.

---

## 12. Pontos fortes

- **Boa avaliação média de clientes:** Trustpilot **4,5 / 5,0** em **848 reviews** (84% 5★, 8% 1★ em 28/11/2026) e App Store **4,5** (33 avaliações), com elogios à rapidez, preço e facilidade `[FATO]`.
- **Forte capitalização e investidores Tier-1:** >US$ 65 mi (Lightspeed, USV, Abstract, Fei-Fei Li) `[FATO]`.
- **Integração clara entre IA e fluxo clínico humano:** Demonstra que o médico aceita e ganha velocidade quando recebe um SOAP bem estruturado `[INFERÊNCIA]`.

---

## 13. Fragilidades e limitações

- **Vulnerabilidade crítica de segurança — Incidente de Prompt Injection / Jailbreak (mar/2026) `[FATO]`:** Em 03/03/2026, a empresa de segurança **Mindgard** (reportada por *The Register* e *Axios* em 04/03/2026) demonstrou que bastava dizer que "a sessão ainda não tinha começado" para extrair o *system prompt*, induzir desinformação sobre vacinas e fazer a IA aceitar um falso comunicado legalizando metanfetamina. **Impacto clínico grave:** notas SOAP manipuladas pelo paciente são enviadas ao médico e gravadas no prontuário permanente (cenário de risco: médico sobrecarregado aprovar prescrição adulterada, como OxyContin triplicado). A Mindgard informou que a Doctronic não respondeu desde a divulgação de jan/2026 e que a falha persistia.
- **Forte reação regulatória e da classe médica em Utah `[FATO]`:** A *Utah Medical Association* manifestou preocupação; o presidente da junta de licenciamento de Utah relatou ter sido ignorado; 11 conselheiros enviaram carta em março pedindo suspensão do programa; medicamentos (incluindo um antiarrítmico) precisaram ser retirados da lista por segurança; a **FDA** declarou não ter autorizado nenhum chatbot de IA e os executivos não responderam se solicitaram aval à agência.
- **Modelo transacional sem recorrência nativa:** Venda avulsa de US$ 39 ("no subscription") depende de aquisição contínua ou retorno episódico `[INFERÊNCIA]`.
- **Erosão de credibilidade por discrepância de métricas:** A distância entre o marketing de "99,2%" e os números de 91% (independente) e 80% (diagnóstico) expõe a marca a acusações de exagero `[INFERÊNCIA]`.

---

## 14. Reclamações recorrentes verificáveis

- **Fonte:** Trustpilot (28/11/2026): **4,5 / 5,0** (848 avaliações; 84% 5★, 8% 1★) `[FATO]`.
- **Padrões nas avaliações de 1 estrela `[FATO]`:**
  1. **Qualidade do atendimento médico humano apressado:** Relatos de médicos rudes ("Rude provider"), superficiais ("only treats sniffles") e pressa excessiva.
  2. **Erros clínicos de prescrição:** Exemplo literal verificado: *"I wasn't asked about my allergies and was prescribed a medication I'm allergic to"* (Carisa, 20/11/2026) — evidencia que depender só do resumo da IA sem checagem ativa de alergias pelo médico gera risco assistencial real.
  3. **Espera acima da promessa** em parte dos atendimentos.
  4. **Suporte ao cliente 100% por IA incapaz de corrigir falhas internas:** Exemplo literal: *"fully ai customer service that will not help with any internal errors"* (Mike, 09/10/2026).

---

## 15. Tecnologias publicamente identificáveis

- **IA Multiagente Clínica:** Sistema declarado com >100 agentes especializados por área/etapa (coleta, análise, debate diagnóstico, síntese em nota SOAP) `[FATO — autodeclarado]`.
- **Interoperabilidade:** Integração declarada com **TEFCA** (rede nacional de troca de dados clínicos nos EUA) `[FATO — autodeclarado]`.
- **Telemedicina e Prescrição:** Plataforma de vídeo sob demanda e prescrição eletrônica integrada a farmácias nos 50 estados `[FATO]`.
- **Design/Frontend observado:** Tipografia Fraunces (display), Geist e Geist Mono; paleta off-white (`#FDFDF7`), tinta (`#1B1B18`), azul de ação (`#2463EB`), verde-sálvia (`#DBE6DC`) `[FATO]`.
- **Segurança:** Declara conformidade HIPAA e não treinamento em dados de usuários, porém apresentou falha grave de proteção contra *prompt injection* em mar/2026 `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Nos EUA:** Dependência de renovação do sandbox temporário de Utah (12 meses), risco de intervenção da **FDA** (que declarou não ter autorizado chatbots) e oposição formal de conselhos médicos estaduais `[FATO]`.
- **NO BRASIL — INCOMPATIBILIDADE DIRETA COM A RES. CFM 2.454/2026 (em vigor desde 26/08/2026) `[FATO]` (`RSK-008-01`):**
  1. **Proibição de prescrição/renovação autônoma:** Art. 18, §2º estabelece que *"a decisão sobre diagnóstico, prognóstico, prescrição, ou qualquer ato médico, caberá sempre ao médico"*, e art. 15, parágrafo único exige supervisão humana obrigatória. O modelo Utah é **ilegal/incompatível no Brasil**.
  2. **Proibição de delegar comunicação diagnóstica à IA:** Art. 5º, §2º veda ao médico *"delegar à IA a comunicação de diagnósticos, prognósticos ou decisões terapêuticas, sem a devida mediação humana"*. Mostrar ao paciente "diagnósticos possíveis com probabilidades e plano de tratamento" (como a Doctronic faz) viola diretamente a norma.
  3. **Transparência e proibição de "AI doctor":** Arts. 5º, §1º, §3º e 11 exigem informar claramente o uso de IA, permitir recusa do paciente e não mascarar IA como médico.
  4. **Indicadores científicos obrigatórios:** Art. 1º, §3º exige transparência com indicadores científicos de acurácia/segurança — divulgar "99,2%" sem revisão por pares gera alto risco regulatório e consumerista.
  5. **Segurança de prontuário (prompt injection):** Art. 4º, V e arts. 6º §3º / 16–17 exigem registro do uso de IA no prontuário e padrões mínimos de segurança (LGPD); injeção de prompt corrompendo nota SOAP viola integridade clínica e segurança da informação `[FATO / INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Licenciamento médico nos 50 estados + integração farmacêutica:** Custo e complexidade regulatória elevada nos EUA `[FATO / INFERÊNCIA]`.
- **Pioneirismo em sandbox regulatório:** Acesso institucional a órgãos estaduais como o *Office of Artificial Intelligence Policy* de Utah `[FATO]`.
- **Capital de risco (>US$ 65 mi):** Financia aquisição gratuita massiva via LLM (custo de inferência de >300k usuários/semana) `[FATO / INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que copiar `[REC-008-01]`
- **Anamnese/triagem obrigatória pelo copiloto antes do médico:** Justificar abertamente ao paciente ("assim seu médico já recebe seu caso estruturado e foca no seu tratamento") `[FATO]`.
- **Saída padronizada em Nota SOAP de 1 tela para o médico** — acrescida de **visualização lado a lado das respostas brutas do paciente** e **alertas explícitos de alergias e contraindicações em destaque** (mitigando o erro da review de alergia e o risco de prompt injection da Mindgard) `[FATO / INFERÊNCIA]`.
- ***Chips* clicáveis de sintomas e frases prontas por pilar:** Excelente para reduzir constrangimento em saúde sexual, queda capilar e saúde mental `[FATO / INFERÊNCIA]`.
- **Exclusão de categorias sensíveis de fluxos rápidos/automatizados** e escalonamento automático para vídeo/presencial em sinais de alarme `[FATO]`.
- **Carrossel de médicos reais com foto, CRM, especialidade e formação** + compromisso explícito LGPD ("não treinamos IA nem vendemos seus dados") `[FATO]`.
- **Testes adversariais de prompt injection antes do lançamento** e tratamento do texto livre do paciente estritamente como dado (nunca instrução) `[FATO / INFERÊNCIA]`.

### O que adaptar `[REC-008-02]`
- **IA gratuita de topo de funil → "Check-up de objetivos" gratuito (quiz estruturado):** Sem diagnóstico nem nome de remédio, devolvendo apenas orientação geral e convite para avaliação médica `[INFERÊNCIA]`.
- **Consulta avulsa de entrada:** Opcionalmente testar "1ª avaliação avulsa" para clientes resistentes à assinatura imediata `[INFERÊNCIA]`.

### O que evitar `[REC-008-03]`
- **Chamar a IA de "médico" ou "doutor"** ("AI doctor") ou permitir que a IA exiba diagnósticos/planos terapêuticos diretamente ao paciente (violação frontal da Res. CFM 2.454/2026) `[FATO]`.
- **Renovação ou prescrição autônoma sem assinatura médica** (incompatível com art. 18, §2º da Res. 2.454/2026) `[FATO]`.
- **Divulgar "% de acurácia" interna sem estudo independente revisado por pares** `[FATO]`.
- **Suporte 100% automatizado sem saída humana** para corrigir erros clínicos ou de cobrança `[FATO]`.

---

## 19. Aplicabilidade direta à RedePill

A Doctronic fornece o **desenho técnico mais claro para o núcleo da V1 da RedePill** (`REU-001`): o copiloto que transforma a anamnese padrão em **nota SOAP** antes de o médico abrir o caso, viabilizando produtividade médica superior sem sacrificar contexto clínico `[FATO / INFERÊNCIA]`.
Contudo, a adaptação à RedePill exige uma **inversão total da vitrine**:
- **Nos bastidores (tela do médico):** Copiar a geração de SOAP + alertas vermelhos de alergia/contraindicação + respostas brutas lado a lado + registro obrigatório no prontuário (Res. CFM 2.454/2026, art. 4º, V) + botões "aceito / edito / rejeito" + defesa formal contra *prompt injection* `[FATO / INFERÊNCIA]`.
- **Na vitrine (tela do paciente):** Nunca dizer "IA médica" nem entregar hipóteses diagnósticas; apresentar como "assistente de triagem", informar o uso de IA com opção de recusa (art. 5º, §§1º e 3º), e garantir que toda conduta seja assinada (ICP-Brasil) e comunicada pelo médico responsável `[FATO]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Sintética |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 4,50 | 1,125 | Referência central para arquitetura do copiloto gerador de SOAP e lição crítica de segurança (prompt injection) e regulação de IA. |
| Aplicabilidade à RedePill | 20% | 4,00 | 0,800 | Bastidor (triagem obrigatória → SOAP, chips de sintoma, exclusões) é 100% aplicável na V1; vitrine "AI doctor" e Utah devem ser rejeitados. |
| Aderência ao mercado brasileiro | 20% | 2,50 | 0,500 | Comunicação diagnóstica por IA e renovação autônoma colidem frontalmente com a Res. CFM 2.454/2026 vigente no Brasil. |
| Qualidade da proposta de valor | 15% | 4,00 | 0,600 | Triagem 24/7 gratuita + médico em ~5 min a US$ 39 com reembolso garantido resolve dor clara de acesso e custo. |
| Força do modelo de negócio | 10% | 3,50 | 0,350 | Funding forte (>US$ 65 mi) e tração veloz, porém modelo transacional sem recorrência e vulnerabilidades regulatória/técnica agudas. |
| Qualidade das evidências disponíveis | 10% | 4,00 | 0,400 | Páginas oficiais lidas no navegador, 848 reviews no Trustpilot e múltiplas fontes independentes (KSL, SLTrib, The Register, Mindgard). |
| **TOTAL PONDERADO** | **100%** | — | **3,78 / 5,00** | *(Soma exata: 1,125 + 0,800 + 0,500 + 0,600 + 0,350 + 0,400 = 3,775 → 3,78)* |

- **Grau de Confiança da Ficha:** **Alta** (fontes primárias lidas diretamente no navegador + reportagens independentes cruzadas expondo discrepância de acurácia, oposição médica em Utah e falha técnica de *prompt injection*).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

### Mapa Epistêmico
- **FATOS confirmados:** Preço (IA grátis, vídeo US$ 39, Utah US$ 4 / grátis no site), fluxo obrigatório pela IA com geração de nota SOAP, exclusão de controlados/TDAH, >US$ 65 mi captados (Série B US$ 40 mi mar/2026), Trustpilot 4,5 (848 reviews), sandbox Utah (~190 medicamentos) e oposição médica/FDA, discrepância de acurácia (99,2% autodeclarado vs. 91% independente vs. 80% diagnóstico em 500 consultas), incidente de jailbreak/prompt injection da Mindgard (mar/2026), incompatibilidade com arts. 5º §2º e 18 §2º da Res. CFM 2.454/2026.
- **DADOS AUTODECLARADOS SEM AUDITORIA:** >300k usuários/semana, receita 15x / 8 dígitos anualizados, 99,2% alinhamento de tratamento, rede de >100 agentes.
- **INFERÊNCIAS:** Economia unitária viabilizada pela nota SOAP; adaptação do topo de funil para "check-up de objetivos" no Brasil.
- **NÃO VERIFICADOS:** Valuation exato (Dealroom estima US$ 100–250 mi), texto integral do acordo em `ai.utah.gov`, detalhes de contratos B2B, Reddit.

### Fontes Rastreáveis
- `REU-001` — `C:\Projetos\RedePill\docs\briefing.md`.
- `EXT-03P` — `C:\Projetos\RedePill\docs\referencias\pesquisa\03-assincrono-ia-brello-form-doctronic.md` (seções 1, 4, 6.2 e 7; cita Pulse 2, Sacra, App Store, Salt Lake Tribune 09/01/2026, KSL/AP, The Register 04/03/2026 sobre Mindgard 03/03/2026, Trustpilot 28/11/2026, Res. CFM 2.454/2026).
- `EXT-03A` — `C:\Projetos\RedePill\docs\referencias\analise\03-assincrono-ia-brello-form-doctronic.md` (seção 3 e seção 4; leitura direta no navegador de `doctronic.ai`, `/resource-center/`, `/telehealth/`, `/online-treatment/ed-treatment-online/`, `/chat/`, Fierce Healthcare e KUER).

---

## 22. Resumo Executivo da Ficha

A Doctronic (>US$ 65 mi captados, IA gratuita + vídeo a US$ 39) entrega o melhor blueprint de bastidor para o copiloto da RedePill: anamnese obrigatória pela IA convertida em **nota SOAP** que permite atendimento rápido e barato pelo médico. Entretanto, a referência expõe três armadilhas fatais que a RedePill deve bloquear desde a V1: (1) a vitrine "AI doctor" e a renovação autônoma de Utah colidem frontalmente com a **Res. CFM 2.454/2026**; (2) a divergência entre **99,2%** autodeclarado, **91%** independente e **80%** diagnóstico alerta contra marketing de acurácia não auditada; e (3) o incidente de **prompt injection (Mindgard, mar/2026)** prova que o copiloto deve exibir sempre as respostas brutas do paciente ao lado do SOAP e passar por testes adversariais antes de ir ao ar.
