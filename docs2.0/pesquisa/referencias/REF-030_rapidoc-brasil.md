# Ficha de Referência `REF-030` — Rapidoc Brasil

> **Código de Rastreabilidade:** `REF-030` | **Origens Internas:** `docs2.0/whatsup/extraido/chat.md` (`L205–207`, envio de Renato Curia em 29/11/2026) | **Fonte Externa:** `EXT-010` (`rapidocbrasil.com.br` e fontes secundárias verificadas em 05/12/2026) | **Data de Consolidação:** 05/12/2026

---

## 1. Identificação e classificação

- **Nome oficial / Marca:** Rapidoc Brasil (`rapidocbrasil.com.br`) `[FATO]`. Razão social exata e CNPJ: `[NÃO VERIFICADO]`.
- **Domínio principal:** `https://rapidocbrasil.com.br/` `[FATO]`.
- **Sede e geografia de operação:** Operação nacional no Brasil, com expansão internacional anunciada para os Estados Unidos sob a marca *Rapidoc USA* `[FATO]`. Endereço jurídico da matriz e estrutura societária: `[NÃO VERIFICADO]`.
- **Fundação e fundadores:** `[NÃO VERIFICADO]` nas fontes públicas consultadas.
- **Classificação no ecossistema RedePill:** **Infraestrutura B2B e Telemedicina White Label (Acelerador Potencial de Piloto / Onda 0)** — Prioridade **Alta** `[FATO / INFERÊNCIA]`.
- **Contexto interno de entrada:** Enviada por Renato em 29/11/2026 (`L205–207`): *"Acho bacana dar uma olhada nas soluções que eles oferecem"* `[FATO]`.

---

## 2. O que é

A **Rapidoc Brasil** é uma healthtech brasileira de infraestrutura de telessaúde que opera predominantemente nos modelos **B2B** e **White Label** `[FATO]`. Diferentemente de fornecedores que entregam apenas software de videochamada ou prontuário eletrônico, a Rapidoc fornece uma operação "chave na mão" (*turnkey*): tecnologia personalizada com a marca do parceiro (aplicativo, portal e domínio) integrada a um corpo clínico gerenciado pela própria Rapidoc, oferecendo pronto-atendimento 24/7, especialidades médicas, psicologia, psiquiatria (incluindo adequação à NR-1), nutrição, triagem por IA e cabines físicas de telemedicina `[FATO]`.

---

## 3. Qual problema resolve

- **Barreira de tempo e custo para lançar telemedicina própria:** elimina a necessidade de empresas não hospitalares (corretoras, clubes de benefícios, operadoras, sindicatos, RHs e novas marcas de saúde digital) construírem do zero tecnologia, escala de plantão médico 24/7, governança clínica e conformidade LGPD `[FATO / INFERÊNCIA]`.
- **Escassez e custo de acesso ambulatorial rápido no Brasil:** reduz filas e custos de pronto-socorro para demandas de baixa e média complexidade com atendimento digital imediato `[FATO]`.
- **Pressão regulatória trabalhista (NR-1 / Saúde Mental):** endereça a exigência atualizada de gestão de riscos psicossociais nas empresas brasileiras por meio de pacotes integrados de psicologia e psiquiatria `[FATO / INFERÊNCIA]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Contratação B2B / Setup White Label:** a empresa contratante (ex.: corretora, clube de benefícios ou marca D2C) fecha contrato comercial conforme volume de vidas e escopo de especialidades, recebendo portal/app customizado com sua identidade visual ou integração de acesso `[FATO]`.
2. **Ativação do beneficiário:** o usuário final acessa a plataforma sob a marca do parceiro (web, aplicativo ou cabine física de telemedicina, quando contratada) `[FATO]`.
3. **Triagem e direcionamento:** o paciente passa por triagem digital — incluindo ferramentas de pré-avaliação baseadas em IA (como o recurso *Vital Scan*, comunicado pela plataforma) — antes ou durante o encaminhamento `[FATO / COMUNICADA]`.
4. **Teleconsulta e conduta:** realiza atendimento por vídeo em pronto-atendimento 24/7 com clínico geral ou consulta agendada com especialistas, psicólogos ou nutricionistas gerenciados pela retaguarda da Rapidoc, recebendo receitas e orientações digitais `[FATO]`.
5. **Suporte ao usuário final:** conta com suporte humanizado 24h (incluindo canais via WhatsApp e e-mail) para destravar agendamentos e dúvidas operacionais `[FATO]`.

---

## 5. Público atendido

- **Clientes contratantes (B2B direto):** operadoras de saúde, corretoras de seguros, seguradoras, cartões de desconto/benefícios, sindicatos, clínicas e departamentos de RH corporativo `[FATO]`.
- **Usuários finais (B2B2C):** colaboradores de empresas, associados de clubes de benefícios e clientes de marcas parceiras em todo o território brasileiro, além de expansão para o mercado norte-americano (*Rapidoc USA*) `[FATO]`.

---

## 6. Funcionalidades (separando comprovadas vs. comunicadas/inferidas)

### Funcionalidades Comprovadas `[FATO]`
- Plataforma **White Label** customizável (logotipo, paleta de cores e domínio próprio do parceiro em portal/aplicativo).
- Operação clínica terceirizada com pronto-atendimento 24/7 (clínico geral) e rede de especialidades médicas, psicologia, psiquiatria e nutrição.
- Oferta corporativa de saúde mental alinhada às demandas da **NR-1**.
- Suporte operacional 24h ao beneficiário (incluindo WhatsApp).
- Conformidade declarada com a **LGPD** e oferta de cabines físicas de telemedicina.
- Expansão internacional sob a frente *Rapidoc USA*.

### Funcionalidades Comunicadas / Inferidas `[COMUNICADA / INFERÊNCIA]`
- **Triagem com IA / *Vital Scan*:** comunicado pela empresa como ferramenta preventiva de leitura de sinais vitais/triagem via IA; acurácia clínica, validação regulatória (Anvisa/SaMD) e taxa de uso real `[COMUNICADA / NÃO VERIFICADO]`.
- **Acesso via API/SDK completo para fluxos D2C customizados (ex.: funis proprietários de terapia hormonal ou wearables):** disponibilidade técnica, documentação de API e flexibilidade de customização do prontuário `[INFERÊNCIA / NÃO VERIFICADO]`.
- **Prescrição controlada especial (ex.: testosterona / Portaria 344/98 Lista C5) ou protocolos de medicina do esporte/longevidade dentro da rede médica padrão:** escopo clínico real da rede médica terceirizada para protocolos específicos da RedePill `[NÃO VERIFICADO]`.

---

## 7. Modelo operacional

- **Arquitetura *Telehealth-as-a-Service* (TaaS):** a Rapidoc concentra o ativo pesado (software + gestão de escala médica + credenciamento de especialistas + compliance regulatório/LGPD + suporte 24h) e distribui via canais B2B parceiros que detêm a distribuição e a marca frente ao consumidor `[FATO]`.
- **Alavancagem de escala clínica:** ao compartilhar a mesma fila de plantonistas e especialistas entre dezenas ou centenas de clientes B2B, dilui o custo ocioso da hora médica — dinâmica central para viabilizar telemedicina de baixo custo unitário por vida `[INFERÊNCIA]`.

---

## 8. Modelo de receita e preços públicos

- **Modelo de receita:** contratos B2B recorrentes, tipicamente estruturados por **taxa mensal por vida ativa (PMPM — *per member per month*)** e/ou pacotes escalonados conforme volume de beneficiários, segmento (RH, corretora, clube) e cobertura de especialidades `[FATO / INFERÊNCIA]`.
- **Preços públicos:** a Rapidoc **não divulga tabela de preços aberta** no site; exige cotação comercial personalizada `[FATO]`.
- **Custo de implantação (setup white label), mínimos mensais de vidas e taxas por consulta especialista:** `[NÃO VERIFICADO]`.

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** "sua empresa de saúde digital pronta para operar com a sua marca" — infraestrutura completa de telemedicina B2B/White Label com foco em agilidade de go-to-market, abrangência clínica (24/7 + especialidades + NR-1) e segurança jurídica/LGPD `[FATO]`.
- **Proposta de valor:** transformar telemedicina de um projeto complexo de tecnologia + operação hospitalar em um serviço plugável, previsível e escalável sob a identidade do parceiro `[FATO / INFERÊNCIA]`.

---

## 10. Estratégia de aquisição observável

- **Vendas consultivas B2B (Inbound + Outbound):** captação de leads comerciais no site via formulários segmentados por perfil (RH, corretoras, operadoras, clínicas) `[FATO]`.
- **Marketing de conteúdo e imprensa especializada:** matérias em portais de negócios/saúde (ex.: veículos do Grupo Globo) e presença em YouTube explicando o modelo white label e tendências como NR-1 `[FATO]`.
- **Parcerias de canal (distribuidores/revendedores):** crescimento alavancado por parceiros que revendem a solução sob marcas próprias no mercado de benefícios `[FATO / INFERÊNCIA]`.

---

## 11. Diferenciais

1. **Solução verdadeiramente ponta a ponta (tecnologia + corpo médico):** evita que o parceiro precise contratar software de um fornecedor e montar escala médica separada `[FATO]`.
2. **Amplitude de portfólio B2B:** cobre desde pronto-atendimento 24/7 até psicologia/psiquiatria (NR-1), triagem por IA e cabines físicas `[FATO]`.
3. **White label completo:** preserva a marca e o relacionamento comercial nas mãos do contratante `[FATO]`.
4. **Internacionalização (*Rapidoc USA*):** sinaliza maturidade operacional acima da média de white labels locais puramente artesanais `[FATO / INFERÊNCIA]`.

---

## 12. Pontos fortes

- **Time-to-market ultrarrápido** para parceiros que precisam colocar telemedicina no ar em semanas, não meses `[INFERÊNCIA]`.
- **Conformidade operacional estruturada (LGPD + gestão de CRM/escala médica)** já testada em múltiplas carteiras B2B `[FATO / INFERÊNCIA]`.
- **Menor risco de diluição de marca** para o contratante frente a modelos de afiliação pura `[INFERÊNCIA]`.

---

## 13. Fragilidades e limitações

- **Foco em telemedicina generalista / de massa (B2B benefícios), não em medicina integrativa/longevidade/hormonal D2C:** a rede médica generalista de alto giro raramente segue protocolos proprietários de medicina do esporte, TRT, menopausa especializada ou emagrecimento longitudinal sem negociação customizada `[INFERÊNCIA]`.
- **Dependência estrutural de terceiro no núcleo do negócio (risco de comoditização e *lock-in*):** se a experiência clínica e o prontuário ficarem integralmente dentro de um white label padrão, a RedePill perde diferenciação de produto (UX/dados/protocolos) e fica vulnerável a reajustes comerciais `[INFERÊNCIA]`.
- **Opacidade comercial pública:** ausência de tabela transparente de preços, SLAs de espera e escopo de prescrição controlada exige due diligence direta `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

| Canal | Situação Verificada (05/12/2026) | Análise |
|---|---|---|
| **Reclame Aqui** | Volume de reclamações diretas à marca "Rapidoc" baixo/pulverizado nas buscas públicas `[FATO]` | Por operar em regime **White Label B2B**, a maior parte das fricções de usuários finais é absorvida pelos canais das empresas parceiras (cartões de benefícios/corretoras) ou resolvida via suporte 24h via WhatsApp, reduzindo visibilidade pública de eventuais gargalos de fila ou qualidade médica `[INFERÊNCIA]`. |
| **App Stores / Trustpilot** | Métricas consolidadas e notas específicas não localizadas de forma auditável `[NÃO VERIFICADO]` | Aplicativos white label fragmentam avaliações entre múltiplos apps de clientes distintos `[INFERÊNCIA]`. |

---

## 15. Tecnologias publicamente identificáveis

- **Web e aplicativos mobile White Label** personalizáveis por tenant/parceiro `[FATO]`.
- **Infraestrutura de teleconsulta por vídeo** 24/7 e prontuário digital sob diretrizes LGPD `[FATO]`.
- **Triagem digital / *Vital Scan* (IA):** recurso anunciado de leitura preventiva baseada em inteligência artificial (stack técnica/fornecedor subjacente `[NÃO VERIFICADO]`).
- **Hardware auxiliar:** cabines físicas de telemedicina para pontos presenciais `[FATO]`.

---

## 16. Dependências críticas e riscos regulatórios

- **Limites jurídicos de responsabilidade técnica e publicidade (CFM / Anvisa — `RSK-010`):** mesmo usando uma infraestrutura white label na Onda 0, a marca frontal (RedePill) precisa validar com advogado médico (pauta já sinalizada no WhatsApp em 03/12, `L457–476`) quem responde como **Pessoa Jurídica prestadora de serviços médicos** e **Diretor Técnico Médico** perante o CRM (Res. CFM 2.314/2022 e 2.336/2023), sob risco de exercício irregular de intermediação ou publicidade indevida `[INFERÊNCIA]`.
- **Restrição clínica para substâncias controladas (Portaria SVS/MS 344/98 e Res. CFM 2.333/2023):** plataformas de telemedicina B2B de massa frequentemente bloqueiam prescrição de hormônios anabólicos/controlados ou terapias off-label por política interna de risco; é obrigatório validar se a Rapidoc aceita protocolos específicos de medicina do esporte, menopausa e emagrecimento `[HIP-030]`.
- **Propriedade e portabilidade de dados clínicos (LGPD art. 11 e 18):** contratar white label sem cláusula explícita de portabilidade de prontuário e integração via API cria alto custo de migração quando a RedePill passar para operação própria `[INFERÊNCIA]`.

---

## 17. Barreiras de entrada

- **Gestão operacional de corpo médico 24/7** com previsibilidade de SLA e controle de qualidade clínica em escala nacional `[FATO / INFERÊNCIA]`.
- **Certificação de segurança da informação, conformidade LGPD e histórico de contratos B2B** com grandes corretoras e operadoras `[INFERÊNCIA]`.
- **Capital de giro e escala mínima de vidas** para diluir custo fixo de plantonistas `[INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que COPIAR / APROVEITAR `[REC-030]`
1. **Uso tático como acelerador de Onda 0 (piloto rápido) ou retaguarda de pronto-atendimento 24/7 (add-on):** avaliar contrato comercial com a Rapidoc para cobrir atendimento clínico geral 24/7 (benefício de alto valor percebido no plano de entrada R$ 99,90) ou para destravar o piloto enquanto a PJ médica e o Diretor Técnico próprios da RedePill são formalizados.
2. **Suporte humanizado 24h via WhatsApp** como camada de resolução rápida para o paciente.
3. **Empacotamento futuro B2B (NR-1 / saúde mental e bem-estar corporativo)** quando a marca RedePill tiver maturidade para vender pacotes empresariais.

### O que EVITAR `[REC-031]`
1. **Terceirizar 100% do core clínico diferenciado (hormonal, emagrecimento metabólico, longevidade e menopausa) para uma fila generalista de baixo custo:** isso destruiria o MOAT exigido por Renato (`L419`) e igualaria a RedePill a qualquer cartão de desconto de R$ 19,90/mês.
2. **Ficar preso a um app white label fechado sem API nem propriedade da jornada de UX:** o produto digital (intake, acompanhamento contínuo, marca feminina/masculina) precisa ser proprietário.
3. **Assinar contrato sem validação prévia de advogado médico** sobre Diretor Técnico, faturamento (ISS vs. intermediação) e portabilidade de prontuários.

---

## 19. Aplicabilidade direta à RedePill

A **Rapidoc Brasil** resolve uma dor operacional imediata da RedePill no estágio pré-lançamento (`Onda 0` / `FABLE-11`): **como ir ao ar rápido sem esperar meses para contratar, escalar e gerir um corpo clínico 24/7 completo** `[INFERÊNCIA]`. O encaixe ideal **não** é usar a Rapidoc como substituta integral da clínica especializada da RedePill (que exige médicos alinhados a protocolos de medicina do esporte, saúde sexual, emagrecimento e menopausa), mas sim **em um modelo híbrido opcional**:
- **Hipótese A (Retaguarda de Pronto-Atendimento 24/7 como bônus de valor percebido):** acoplar pronto-atendimento 24/7 da Rapidoc via API/link dentro dos planos mensais (R$ 99,90–199,90, propostos em `L552`) a custo marginal baixo por vida, mantendo os protocolos *core* (longevidade, hormonal, emagrecimento, menopausa) com corpo médico próprio selecionado `[HIP-031]`.
- **Hipótese B (Ponte regulatória temporária de 90 dias):** testar se a Rapidoc permite operar o piloto inicial sob sua infraestrutura clínica/CRM enquanto a RedePill finaliza constituição societária e credenciamento próprio — sujeito à validação jurídica expressa já agendada por João Henrique (`L588`) `[HIP-032]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Objetiva |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 4,5 | 1,125 | Pode destravar o piloto (Onda 0) e viabilizar PA 24/7 como diferencial de valor nos planos mensais sem capex pesado inicial. |
| Aplicabilidade à RedePill | 20% | 4,0 | 0,800 | Alta aplicabilidade como retaguarda híbrida ou ponte inicial, limitada para protocolos especializados (TRT/longevidade) sem customização. |
| Aderência ao mercado brasileiro | 20% | 5,0 | 1,000 | Operação 100% estruturada para o Brasil, com LGPD, NR-1, suporte em WhatsApp e rede médica nacional com CRM. |
| Qualidade da proposta de valor | 15% | 4,0 | 0,600 | Solução *turnkey* completa (tecnologia + médicos + suporte), embora posicionada como infraestrutura B2B generalista. |
| Força do modelo de negócio | 10% | 4,0 | 0,400 | Receita recorrente B2B com diluição de escala clínica e expansão internacional (*Rapidoc USA*). |
| Qualidade das evidências disponíveis | 10% | 3,5 | 0,350 | Informações consistentes no site oficial e imprensa, porém preços B2B, SLAs, documentação técnica e métricas de satisfação não são públicos. |
| **NOTA FINAL PONDERADA** | **100%** | — | **4,28 / 5,00** | **Acelerador Tático de Infraestrutura Clínica (Avaliar em Modelo Híbrido)** |

- **Grau de Confiança:** **Média** (funcionalidades e modelo B2B white label confirmados em fontes oficiais e imprensa; preços unitários por vida, limites de prescrição especializada e condições contratuais dependem de proposta comercial direta).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

- **Fatos confirmados (`[FATO]`):** posicionamento B2B e White Label com tecnologia própria + corpo médico 24/7 + especialidades + psicologia/psiquiatria (NR-1) + suporte humanizado 24h via WhatsApp + conformidade LGPD + cabines físicas + expansão *Rapidoc USA* (`rapidocbrasil.com.br`, cobertura imprensa Grupo Globo, portais parceiros); ausência de tabela pública de preços; envio e comentário de Renato em 29/11/2026 (`chat.md`, `L205–207`).
- **Itens comunicados / não verificados (`[COMUNICADA / NÃO VERIFICADO]`):** validação clínica/Anvisa do *Vital Scan*; preço PMPM e mínimo contratual de vidas; existência de API aberta para prontuário; autorização interna para prescrição de controlados/TRT; razão social/CNPJ e notas consolidadas em Reclame Aqui/App Stores.
- **Inferências e hipóteses (`[INFERÊNCIA / HIP-XXX]`):** viabilidade de uso híbrido (PA 24/7 terceirizado + especialistas próprios — `HIP-031`), uso como ponte jurídica temporária na Onda 0 (`HIP-032`), riscos de *lock-in* e perda de MOAT caso todo o core clínico seja terceirizado.
- **Fontes rastreadas:** `docs2.0/whatsup/extraido/chat.md` (`L205–207`, `L457–476`, `L552`, `L588`), `EXT-010` (`rapidocbrasil.com.br` e buscas web verificadas em 05/12/2026).

---

## 22. Resumo Executivo da Ficha

A **Rapidoc Brasil** (`4,28/5,00`, confiança **média**) oferece infraestrutura brasileira ponta a ponta de telemedicina **White Label** (app/portal com marca própria + corpo médico 24/7 + especialidades + NR-1 + LGPD), representando um acelerador real para a RedePill encurtar a Onda 0 ou embutir pronto-atendimento 24/7 como bônus de alto valor percebido nos planos de R$ 99,90–199,90. Entretanto, terceirizar o núcleo clínico diferenciado (hormonal, emagrecimento metabólico, menopausa e longevidade) para uma fila B2B generalista destruiria o MOAT da marca e criaria *lock-in*. A recomendação acionável é **cotar a Rapidoc exclusivamente como retaguarda híbrida de PA 24/7 (via API) ou ponte temporária de 90 dias, condicionada à auditoria jurídica de responsabilidade técnica (CRM/CFM) e portabilidade de dados**.
