# REF-013 — Veryfit / IDO (Shenzhen DO Intelligent Technology)

> **Código de rastreabilidade:** `REF-013` | **Origem interna:** Pesquisas de fornecimento ODM/white-label de wearables para a Fase 3 (`04-wearables-noom-naturalcycles-impulso-veryfit-blife.md`) | **Data-base das evidências:** 28/11/2026 | **Escopo:** Missão Master RedePill

---

## 1. Identificação e classificação

- **Nome comercial / Fabricante:** **Shenzhen DO Intelligent Technology Co., Ltd.** (`深圳市爱都科技有限公司`), conhecida comercialmente como **IDO** (`idoocn.com`), proprietária das marcas **VERYFIT** e **IDOOSMART** e desenvolvedora do aplicativo VeryFit / VeryFitPro `[FATO]`.
- **País e sede:** China — Guole Tech Park, Longhua, Shenzhen `[FATO]`.
- **Fundação e porte:** Fundada em **2014** `[FATO]`. Declara **mais de 1.300 funcionários** (cerca de 300 em P&D; outra página menciona >200 engenheiros e investimento de 10% da receita em P&D) e base fabril de >10.000 m² com sala limpa classe 10.000 `[FATO]`. **Inconsistência interna observada:** o próprio site apresenta números contraditórios de capacidade produtiva (1 milhão vs. 1,7 milhão de peças/mês; 12 vs. 16 linhas de produção; >12 milhões de peças/ano) `[FATO]`.
- **Fundadores e investimento:** **Não verificados nas fontes disponíveis** `[NÃO VERIFICADO]`.
- **Produto-foco analisado:** **Veryfit Pulse Band** (`idoocn.com/item/PulseBand.html`) — pulseira sem tela (*screenless*) `[FATO]`.
- **Categoria / Arquétipo:** Fabricante industrial chinês (OEM/ODM) de wearables de consumo e software companion `[FATO]`.
- **Papel no benchmark RedePill:** Candidato potencial de fornecimento white-label para a **Fase 3 (wearable próprio)** via importadora do sócio Renato (`REU-001`), servindo também de estudo de caso para **lacunas técnicas (HRV/temperatura) e barreiras regulatórias Anvisa/Anatel/LGPD no Brasil** `[INFERÊNCIA]`.

---

## 2. O que é

A IDO (Veryfit) é uma fabricante chinesa consolidada de pulseiras inteligentes e smartwatches de consumo que desenvolve hardware, firmware e o app proprietário VeryFit, oferecendo suporte de marca, embalagem e customização de firmware para clientes B2B `[FATO]`. O modelo **Veryfit Pulse Band** é sua pulseira sem tela voltada a monitoramento 24h de sono, atividade física e bem-estar básico, com autonomia de 20 a 25 dias `[FATO]`.

---

## 3. Qual problema resolve

- **Para empresas digitais de saúde / marcas entrantes (B2B):** Permite lançar um wearable *screenless* com marca própria (*white-label* / ODM) em escala industrial sem investir anos e milhões em engenharia eletrônica, molde fabril e manufatura `[FATO / INFERÊNCIA]`.
- **Para o usuário final (posicionamento do produto):** Entrega monitoramento contínuo de sono, frequência cardíaca e 152 esportes sem distrações de tela e com recarga apenas a cada 3 semanas (`"Screen-Free Truly Free"`) `[FATO]`.

---

## 4. Como funciona (operação e jornada do usuário)

1. **Operação do hardware (Veryfit Pulse Band):** Pulseira de 17,5 g em case plástico com fita de nylon trançado e velcro, equipada com **apenas dois módulos sensores** — acelerômetro/giroscópio de 6 eixos e sensor óptico PPG de frequência cardíaca `[FATO]`. Conecta-se via **Bluetooth 6.0 (BLE)** a iOS 13+ e Android 8+, oferecendo controle por gestos (girar o braço para atender chamadas, tirar foto, trocar música) e rastreamento offline (*Apple Find My* e *Android Find Hub*) `[FATO]`.
2. **Operação B2B / White-label (provável):** O site oficial menciona suporte a patentes, materiais de marketing, design de embalagem, apoio produtivo e equipe de firmware que *"modifica e atualiza o firmware conforme a necessidade do cliente"* `[FATO]`. Um perfil de terceiros no Global Sources (página abriu vazia — **não confirmado em fonte primária**) indica aceitação de logo na pulseira/caixa/manual e fornecimento de **SDK/API** para desenvolvimento de app próprio `[FATO — PARCIALMENTE VERIFICADO / NÃO CONFIRMADO]`.

---

## 5. Público atendido

- **Clientes diretos (B2B):** Marcas de eletrônicos de consumo, varejistas, importadores e startups de wellness/fitness que buscam hardware pronto (ODM) com customização de marca e embalagem `[FATO / INFERÊNCIA]`.
- **Usuários finais (via marcas parceiras e app VeryFit):** Consumidores sensíveis a preço em busca de rastreamento básico de sono, passos e atividade física `[INFERÊNCIA]`.

---

## 6. Funcionalidades (comprovadas vs. comunicadas/inferidas)

### Funcionalidades comprovadas (especificações oficiais do Pulse Band) `[FUNCIONALIDADE COMPROVADA]`
- **Sem tela** (*screenless*), controle por gestos, dimensões 41,2 × 27 × 10,6 mm, peso 17,5 g (case plástico + nylon com velcro), 6 cores `[FATO]`.
- **Sensores embarcados:** Acelerômetro/giroscópio de 6 eixos + sensor óptico PPG de FC `[FATO]`.
- **Métricas declaradas:** Frequência cardíaca (24h automática + manual), **oxigênio no sangue (SpO2)**, **estresse**, sono, passos, calorias, distância, tempo de atividade `[FATO]`.
- **Alertas:** FC alta/baixa, SpO2 baixo, estresse alto e sedentarismo `[FATO]`.
- **Bateria e conectividade:** 200 mAh com autonomia de **20 a 25 dias** (carga magnética ≤2h), **BLE 6.0**, iOS 13+, Android 8+, *Apple Find My* e *Android Find Hub* `[FATO]`.
- **Esportes e resistência:** 152 modos esportivos (detecção automática de corrida e pedal), resistência à água **3ATM** `[FATO]`.
- **AUSÊNCIAS CRÍTICAS COMPROVADAS NA FICHA TÉCNICA:** O produto **NÃO declara HRV (variabilidade da frequência cardíaca), NÃO declara sensor de temperatura da pele, NÃO possui ECG e NÃO mede pressão arterial** `[FATO]`.

### Funcionalidades comunicadas / inferidas `[FUNCIONALIDADE COMUNICADA/INFERIDA]`
- **SDK/API para app próprio, OEM em pulseira/caixa/manual e certificações CE/RoHS/FCC/BSCI:** Aparecem apenas no resumo de busca do perfil na Global Sources (página abriu vazia); o site oficial **não menciona SDK/API** e cita apenas ISO 9001 e "certificados reconhecidos internacionalmente" sem listar nenhum `[NÃO VERIFICADO]`.
- **Precisão de passos >95%:** Declarada pela empresa na página de P&D (`idoocn.com/rd.html`), sem validação independente `[FATO — AUTODECLARADO]`.
- **Resistência à água para natação:** A página lista "pool swimming", porém **3ATM** tecnicamente atende apenas respingos e chuva, não natação séria `[FATO / INFERÊNCIA]`.

---

## 7. Modelo operacional

- **Manufatura verticalizada ODM/OEM em Shenzhen:** Combina fábrica de grande porte (>12 milhões de peças/ano declaradas), time de firmware próprio e algoritmos de consumo (passos, sono, FC) `[FATO]`.
- **Cadeia de importação para o Brasil (modelo aplicável à RedePill):** Exigiria negociação FOB na China, frete/tributos de importação (desembarque), **homologação Anatel via OCD em nome da PJ brasileira**, definição de RMA/trocas locais e integração de SDK diretamente ao backend da RedePill (sem trânsito de dados na nuvem chinesa da IDO) `[INFERÊNCIA]`.

---

## 8. Modelo de receita e preços públicos

- **Preço de atacado (FOB) do Veryfit Pulse Band:** **Não público / Não verificado nas fontes disponíveis** `[NÃO VERIFICADO]`.
- **Referências genéricas de mercado ODM (NÃO são cotação oficial da IDO — provenientes de Alibaba Seller Blog 2026 e histórico antigo Global Sources) `[FATO — REFERÊNCIA GENÉRICA]`:**
  - Pulseiras com FC: **US$ 15 a US$ 30/unidade** em lotes de 1.000 unidades; **US$ 10 a US$ 20/unidade** acima de 5.000 unidades.
  - MOQ típico de ODM (modelo pronto com logo): **100 a 3.000 unidades** (um modelo antigo da própria IDO, ID107HR Plus de 2017, exigia MOQ de 1.000 un.), com 15 a 30 dias de produção.
  - Estimativas genéricas de certificações internacionais (fonte interessada Alibaba): FCC US$ 3–10 mil; CE US$ 5–20 mil; Bluetooth BQB US$ 5–15 mil; ISO 13485/FDA US$ 10–50 mil.
  - **Custos desembarcados no Brasil (impostos, frete, OCD/Anatel, garantia/RMA):** **Não verificados nas fontes disponíveis** `[NÃO VERIFICADO]`.

---

## 9. Posicionamento de mercado e proposta de valor

- **Posicionamento:** Fornecedor industrial chinês de volume focado em custo-benefício, longa bateria e personalização rápida de marcas de consumo ("Enjoy Time, Health and Smart Living") `[FATO]`.
- **Valor de marca zero para o B2C brasileiro:** O copy em inglês traduzido é genérico e o design institucional não agrega diferenciação; **todo o valor estratégico reside exclusivamente na capacidade industrial e no custo do hardware** `[FATO / INFERÊNCIA]`.

---

## 10. Estratégia de aquisição observável

- **Presença em diretórios B2B globais (Global Sources) e site institucional em inglês (`idoocn.com`)** com contato direto (`info@idoocn.com`) para importadores e marcas OEM/ODM `[FATO]`.
- **Distribuição indireta via marcas terceiras e ecossistema VeryFit:** Fornece o hardware e o aplicativo padrão (VeryFit / VeryFitPro na App Store) usados por diversas marcas de entrada `[FATO]`.

---

## 11. Diferenciais

1. **Escala industrial real e longevidade fabril (desde 2014):** >1.300 funcionários e capacidade milionária dão previsibilidade de fornecimento muito superior a pequenos intermediários chineses `[FATO]`.
2. **Formato *screenless* alinhado à tendência global com excelente bateria (20–25 dias):** Reduz atrito de uso diário, defeitos de tela e custos de suporte `[FATO / INFERÊNCIA]`.
3. **Time interno de firmware modificável:** Declara modificar e atualizar firmware conforme necessidade do cliente — crítico caso seja necessário desabilitar SpO2 ou expor intervalos RR brutos `[FATO / INFERÊNCIA]`.
4. **Recursos modernos de consumo inclusos:** BLE 6.0, *Apple Find My* e *Android Find Hub* `[FATO]`.

---

## 12. Pontos fortes

- **Autonomia de bateria de destaque (20 a 25 dias)** em dispositivo leve (17,5 g) `[FATO]`.
- **Custo-base competitivo típico de ODM em Shenzhen** (embora preço exato exija cotação formal) `[INFERÊNCIA]`.
- **Estrutura fabril com P&D próprio (200–300 engenheiros declarados)** capaz de customizar embalagem, marca e firmware `[FATO]`.

---

## 13. Fragilidades e limitações

- **LACUNA CLÍNICA 1 — Ausência de HRV declarado `[FATO]`:** HRV é o principal biomarcador de recuperação, estresse fisiológico e qualidade do sono usado por Noom, Whoop, Oura, Impulso+ e B-Life Care. Sem confirmar se o SDK exporta intervalos RR crus do PPG, o dado perde grande parte do valor clínico para o copiloto médico.
- **LACUNA CLÍNICA 2 — Ausência de sensor de temperatura da pele `[FATO]`:** Inviabiliza o monitoramento de ciclo, ondas de calor e variação térmica noturna — **desqualificando o modelo padrão para a linha feminina/perimenopausa da RedePill** (sinal central na Natural Cycles).
- **Zero validação clínica ou certificação médica declarada:** Métricas de estresse e SpO2 são estimativas algorítmicas de consumo `[FATO]`.
- **Resistência à água limitada (3ATM):** Insuficiente para natação frequente ou treinos aquáticos `[FATO / INFERÊNCIA]`.
- **Baixa transparência pública:** Sem lista explícita de certificações (CE/FCC/Anatel), sem documentação pública de SDK/API, sem preços e com números fabris contraditórios no site oficial `[FATO]`.

---

## 14. Reclamações recorrentes verificáveis

- **Pulse Band e IDO diretamente:** **Nenhuma avaliação específica do Veryfit Pulse Band ou reclamação direta contra a IDO localizada nas fontes disponíveis** `[NÃO VERIFICADO]`.
- **Indício indireto de categoria (outro aparelho usando o app VeryFit):** Resenha de smartwatch distinto (*Fitpolo IDW208P*, `review-rating.com`) aponta que leituras de SpO2 e FC podem oscilar em exercício intenso e que fases do sono são estimativas — trata-se de limitação típica de bandas ópticas econômicas, **não de achado comprovado sobre o Pulse Band** `[FATO — REFERÊNCIA INDIRETA]`.

---

## 15. Tecnologias publicamente identificáveis

- **Hardware:** PPG de frequência cardíaca, acelerômetro/giroscópio de 6 eixos, bateria 200 mAh com carga magnética, transceptor **Bluetooth Low Energy 6.0 (BLE 6.0)** `[FATO]`.
- **Serviços de localização:** Integração com *Apple Find My* e *Android Find Hub* `[FATO]`.
- **Software/Ecossistema:** App próprio **VeryFit / VeryFitPro** (iOS/Android) e suposto **SDK/API** para apps terceiros (este último citado apenas em resumo de busca Global Sources — **não confirmado**) `[FATO / NÃO VERIFICADO]`.

---

## 16. Dependências críticas e riscos regulatórios

### 16.1 Risco Sanitário — ANVISA (`RSK-013-01`) `[FATO]`
- **Nota Técnica 12/2024 da Anvisa (23/02/2024):** Determina categoricamente que **oximetria (SpO2)** (além de PA, ECG, glicemia e ritmo irregular) é parâmetro tipicamente médico; portanto, **qualquer wearable que meça SpO2 é classificado como dispositivo médico e exige regularização prévia na Anvisa antes da venda no Brasil — "independentemente da indicação do fabricante para uso exclusivo em atividades de bem-estar"**. Comercializar sem regularização constitui infração sanitária (Lei 6.437/1977).
- **Apenas FC, frequência respiratória, sono e passos** ficam fora do escopo da Anvisa pela NT 12/2024 `[FATO]`.
- **Q&A da RDC 657/2022 (Perguntas 20 e 55):** Caso o dado biométrico do wearable seja apresentado ao médico da RedePill para embasar diagnóstico ou prescrição, há risco adicional de enquadramento do software como SaMD — exigindo estudos clínicos randomizados pré-mercado `[FATO]`.
- **Mitigação técnica obrigatória:** Exigir da IDO a **desativação/remoção de SpO2 no firmware e no app** (ou parecer regulatório/regularização prévia na Anvisa) `[INFERÊNCIA]`.

### 16.2 Risco de Telecomunicações — ANATEL (`RSK-013-02`) `[FATO]`
- **Resolução Anatel 715/2019 (alterada pela Res. 780/2025):** Dispositivos Bluetooth classificam-se como **Transceptores de Radiação Restrita** e exigem **homologação obrigatória** antes da comercialização no Brasil (com identificação de homologação no produto, art. 63).
- **Requerente obrigatório (art. 20, §1º):** O pedido via OCD (organismo designado) deve ser protocolado por **pessoa física residente ou pessoa jurídica constituída no Brasil** — a homologação deve sair em nome da empresa brasileira que comercializará o produto (ou importadora parceira, com atenção à titularidade).
- **Custos e prazos atuais da Anatel:** **Não verificados nas fontes disponíveis** (cotar diretamente com um OCD) `[NÃO VERIFICADO]`.

### 16.3 Risco de Privacidade — LGPD (`RSK-013-03`) `[INFERÊNCIA]`
- Dados biométricos contínuos são **dados pessoais sensíveis de saúde** sob a LGPD. Utilizar o app padrão VeryFit ou qualquer SDK que trafegue dados por servidores na China sem base legal, contrato de transferência internacional e isolamento arquitetural gera risco jurídico e reputacional severo. O contrato ODM deve garantir envio direto celular → backend RedePill **sem passagem pela nuvem da IDO**.

---

## 17. Barreiras de entrada

- **Do ponto de vista do fornecedor (IDO):** Escala produtiva (>10.000 m²), P&D dedicado e base de firmwares acumulada desde 2014 `[FATO]`.
- **Do ponto de vista do comprador (RedePill):** Barreiras reais no Brasil não estão na compra na China, mas no **trio regulatório-operacional**: homologação Anatel, conformidade Anvisa (NT 12/2024), capital imobilizado em MOQ/estoque (1.000–3.000 un.) e logística reversa/garantia (RMA) no Brasil `[INFERÊNCIA]`.

---

## 18. Oportunidades de adaptação (o que copiar / o que evitar)

### O que aproveitar / exigir na cotação (Fase 3) `[REC-013-01]`
- **Formato *screenless* com bateria de 20–25 dias e pulseira (não anel):** Elimina queixas recorrentes de erro de tamanho e trocas (observadas no Reclame Aqui do anel brasileiro Halo, que teve 42,7% de intenção de recompra) `[FATO / INFERÊNCIA]`.
- **Checklist obrigatório de cotação via importadora do Renato (`info@idoocn.com`):**
  1. Preço FOB e MOQ (1.000 / 3.000 / 5.000 un.) + cálculo completo de custo desembarcado no Brasil.
  2. Existência e documentação em inglês do **SDK iOS/Android**, confirmando se exporta **dado cru (intervalos RR/HRV, PPG, acelerômetro)** ou só métricas fechadas.
  3. Garantia contratual de **zero tráfego de dados na nuvem da IDO** (LGPD).
  4. Disponibilidade de **variante com sensor de temperatura da pele** (obrigatório para linha feminina/perimenopausa) e opção de **desligar SpO2 no firmware** (Anvisa NT 12/2024).
  5. Relatórios de rádio/testes disponíveis (CE, FCC, RoHS) para acelerar homologação **Anatel** via OCD.
  6. Política de defeitos (RMA), garantia e estoque de pulseiras de reposição.

### O que evitar `[REC-013-02]`
- **Importar o modelo padrão "como está" com SpO2 ativo e sem HRV/temperatura:** Exporia a RedePill à infração sanitária da Anvisa (NT 12/2024) e entregaria hardware insuficiente para a linha feminina e para o copiloto clínico `[FATO / INFERÊNCIA]`.
- **Usar o app genérico VeryFit com logo trocado (estilo QRing/Colmi):** Gera dependência da nuvem chinesa (risco LGPD) e destrói percepção de valor (como demonstrado pela suspeita de white-label genérico no Halo Ring) `[FATO / INFERÊNCIA]`.
- **Comprar lote/MOQ antes de validar demanda na Fase 2 (integrações Apple Health / Health Connect):** O gatilho de 1.000–3.000 usuários do briefing é pequeno frente ao custo fixo de Anatel + estoque + RMA `[INFERÊNCIA]`.

---

## 19. Aplicabilidade direta à RedePill

A Veryfit/IDO tem **zero aplicabilidade na V1** (dez/2026) e aplicabilidade **estritamente condicional na Fase 3** (`REU-001`):
- **Viabilidade industrial:** Confirma que existe fabricante chinês real de grande porte produzindo pulseiras *screenless* de longa duração que podem ser importadas pela estrutura do Renato `[FATO]`.
- **Restrições decisivas hoje:** O Veryfit Pulse Band **padrão não atende integralmente a RedePill** por três razões objetivas: (1) **não declara HRV**; (2) **não possui sensor de temperatura** (inviabilizando a linha feminina/perimenopausa); e (3) **mede SpO2**, o que ativa exigência de regularização na **Anvisa (NT 12/2024)** além da homologação obrigatória na **Anatel (Res. 715/2019)** `[FATO]`.
- **Decisão recomendada (`DEC-013-01`):** Não comprometer capital com a IDO agora; primeiro executar Fase 2 (integração com wearables de terceiros) e usar o checklist de 6 perguntas para cotar **simultaneamente** a IDO e pelo menos 1–2 outros fornecedores ODM com suporte nativo a **HRV + temperatura + SDK local + remoção de SpO2** `[INFERÊNCIA]`.

---

## 20. Matriz de Pontuação Ponderada (0 a 5)

| Critério | Peso | Nota (0–5) | Pontuação Ponderada | Justificativa Sintética |
|---|---:|---:|---:|---|
| Relevância estratégica | 25% | 3,50 | 0,875 | Relevante para avaliar viabilidade de fornecimento ODM na Fase 3 e mapear barreiras técnicas/regulatórias, mas irrelevante para a V1. |
| Aplicabilidade à RedePill | 20% | 3,00 | 0,600 | Formato screenless e bateria de 20–25 dias são ótimos, porém ausência de HRV e temperatura limita severamente o uso clínico e feminino. |
| Aderência ao mercado brasileiro | 20% | 2,50 | 0,500 | Sem homologação Anatel pronta, mede SpO2 (bloqueio Anvisa NT 12/2024) e risco LGPD caso utilize nuvem chinesa. |
| Qualidade da proposta de valor | 15% | 3,00 | 0,450 | Hardware de consumo robusto em bateria e escala, mas commodity sem validação clínica e com lacunas de sensores essenciais. |
| Força do modelo de negócio | 10% | 3,50 | 0,350 | Fabricante real fundado em 2014 com >1.300 funcionários, mas números fabris contraditórios no site e pouca transparência B2B. |
| Qualidade das evidências disponíveis | 10% | 2,00 | 0,200 | Specs confirmadas no site, mas preço FOB, MOQ, certificações e SDK/API não são verificados em fonte primária; zero reviews do modelo. |
| **TOTAL PONDERADO** | **100%** | — | **2,98 / 5,00** | *(Soma exata: 0,875 + 0,600 + 0,500 + 0,450 + 0,350 + 0,200 = 2,975 → 2,98)* |

- **Grau de Confiança da Ficha:** **Baixa** (especificações técnicas do Pulse Band confirmadas no site oficial, mas preço FOB, MOQ, certificações específicas e SDK/API não foram confirmados em fonte primária — Global Sources abriu vazio —, há contradições internas de capacidade fabril e inexistem reviews do Pulse Band).

---

## 21. Classificação Epistêmica e Fontes Rastreáveis

### Mapa Epistêmico
- **FATOS confirmados:** Razão social (`Shenzhen DO Intelligent Technology Co., Ltd.`), fundação 2014, >1.300 funcionários (contradições internas de capacidade no próprio site), specs do Veryfit Pulse Band (PPG + 6 eixos, FC, SpO2, estresse, sono, 200 mAh / 20–25 dias, BLE 6.0, 3ATM, 17,5 g; **sem HRV, temperatura, ECG ou PA**), regras integrais da **NT 12/2024 da Anvisa** (SpO2 exige regularização mesmo como bem-estar), **Q&A RDC 657/2022** (perguntas 20 e 55) e **Res. Anatel 715/2019** (alterada pela Res. 780/2025 — requerente brasileiro/OCD para Bluetooth).
- **DADOS AUTODECLARADOS / REFERÊNCIAS GENÉRICAS:** Precisão de passos >95% (`idoocn.com/rd.html`); faixas genéricas Alibaba de US$ 15–30 FOB em 1.000 un. e custos de certificação (não são preços da IDO).
- **INFERÊNCIAS:** Risco LGPD com nuvem chinesa; necessidade de desligar SpO2 no firmware e exigir sensor de temperatura; adiamento de compra até validação da Fase 2.
- **NÃO VERIFICADOS:** Preço FOB real e MOQ da IDO para o Pulse Band, existência/documentação de SDK/API (Global Sources abriu vazio), lista de certificações específicas (CE/FCC/RoHS), fundadores/investimento da IDO, custos e prazos atuais de OCD/Anatel e taxas Anvisa, reviews do Pulse Band.

### Fontes Rastreáveis
- `REU-001` — `C:\Projetos\RedePill\docs\briefing.md`.
- `EXT-04P` — `C:\Projetos\RedePill\docs\referencias\pesquisa\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 4, 6.2, 6.3, 8 e 9; cita `idoocn.com`, `/item/PulseBand.html`, `/rd.html`, App Store VeryFitPro, Global Sources via busca, Alibaba Seller Blog 2026, NT 12/2024 Anvisa PDF oficial, Q&A RDC 657/2022 PDF oficial, Res. Anatel 715/2019).
- `EXT-04A` — `C:\Projetos\RedePill\docs\referencias\analise\04-wearables-noom-naturalcycles-impulso-veryfit-blife.md` (seções 0, 4 e 6; análise técnica, CSS e checklist de cotação ODM).

---

## 22. Resumo Executivo da Ficha

A IDO / Veryfit (fabricante chinesa fundada em 2014, >1.300 funcionários) valida a viabilidade industrial de pulseiras *screenless* de longa bateria (20–25 dias) para a Fase 3 da RedePill, mas o **Veryfit Pulse Band padrão não serve como está**: **não declara HRV nem temperatura da pele** (inviabilizando recuperação clínica e a linha feminina/perimenopausa) e **mede SpO2**, o que dispara exigência de regularização na **Anvisa (NT 12/2024)** mesmo sob rótulo de "bem-estar". Além disso, preço FOB, MOQ e SDK/API não são públicos e qualquer importação exige **homologação Anatel (Res. 715/2019)** em nome da empresa brasileira e blindagem **LGPD** contra servidores chineses. A recomendação é adiar qualquer compra de hardware para após a Fase 2 e cotar a IDO em concorrência com outros ODMs exigindo HRV, temperatura, SDK local e remoção de SpO2 no firmware.
