# Análise 04: app + wearable (Noom, Natural Cycles, Impulso+, Veryfit Pulse Band, B-Life Care)

> Pesquisa feita em 28/11/2026, com WebFetch, busca na web e leitura do HTML/CSS bruto (curl) para extrair paleta e fontes.
> **Convenção:** **[Visto]** = estava na página citada. **[Imprensa]** = veio de matéria de terceiros, não do site oficial. **[Inferência]** = conclusão minha, não confirmada.
> Os hex foram tirados dos tokens CSS dos sites (variáveis `--color-*`, presets do WordPress, tema do Squarespace). Isso mostra quais cores estão definidas, não o peso visual de cada uma na tela.

---

## 0. Resumo para quem tem 2 minutos

| | Noom | Natural Cycles | Impulso+ (BR) | Veryfit Pulse Band (IDOO) | B-Life Care (BR) |
|---|---|---|---|---|---|
| O que é | Mudança de comportamento + GLP-1 (Noom Med) | Contracepção sem hormônio, autorizada pela FDA | Pulseira + app com IA + Painel Médico | Pulseira chinesa sem tela (fornecedor) | Programa de saúde por objetivo: médico + enfermeira + IA |
| Wearable | **Noom Band**, pulseira sem tela feita **pela Sensor Bio** (hardware de prateleira) | **NC° Band 1/2** (pulseira) e **NC° Ring** (anel) | **Impulso Band**, sem tela | É o próprio produto | **Não tem**. Integra HealthKit, Google Fit, Oura e Whoop |
| Como cobra o hardware | **Grátis** para empregador/plano de saúde (B2B) em 2027. Sem varejo | **Incluso no plano anual** (US$ 149/ano). Avulso: US$ 99 a 130 | **Embutido no plano**: R$ 1.499 de entrada + R$ 129/mês | Venda B2B (OEM). Preço não publicado | n/a |
| Sequência | App em 2008 → GLP-1 → wearable em 2026 | App + termômetro em 2013 → integra Oura/Apple Watch → band própria em 2025 → anel em 2026 | Já nasceu com hardware + B2C/B2B/clínica | n/a | Só software + exames |
| Lição para o RedePill | Não fabrique: compre pronto e controle o algoritmo | Hardware como **brinde do plano anual** (retenção) | **Benchmark/concorrente direto da fase 3, no Brasil** | Fornecedor viável, mas **sem HRV nem temperatura** | **Preço de R$ 150/mês** e integração antes do hardware |

---

## 1. Noom

### 1.1 Objetivo e posicionamento
- **[Visto]** A marca se apresenta como uma "consumer-led digital health company that empowers people to live better longer". A missão é "Empower everyone, everywhere to live better longer". O método tem quatro pilares: Psychology (TCC), Technology (registro de comida por IA, a assistente de IA "Welli" e "AI Body Scan"), Medication (GLP-1, menopausa/HRT) e Coaching. Fonte: https://www.noom.com/about-us/
- **[Visto]** A pesquisa começou em 2008, com os fundadores Saeju Jeong e Artem Petakov. Os depoimentos separam "Noom Weight Member" de "Noom Med Member". Fonte: https://www.noom.com/about-us/
- **[Visto]** O menu tem três frentes: "For Weight Loss", "For Healthy Aging" e "For Organizations" (empregadores, planos de saúde, sistemas de saúde). Fonte: https://www.noom.com/about-us/

### 1.2 Design
- **Paleta [Visto, tokens CSS em https://www.noom.com/about-us/ e https://www.noom.com/med/]:**
  - Laranja da marca `#FF472F` ("noom-orange"), além de `#FB513B` (tarocco) e `#FF8962` (grapefruit)
  - Fundos claros quentes: `#F6F4EE` (off-white), `#F8F6ED` (tofu), `#F1EEE0` (sesame), `#FFEFCC`
  - Texto: `#191717` (noom-black) e `#313131`
  - **Noom Med usa outra cor-guia:** `#05727A` (lagoon, um verde-petróleo) com `#D3C9B4` (sand). Essas são as cores mais frequentes no HTML de /med/.
  - Paleta de apoio grande e "comestível" (kale `#316700`, mint `#C8E3B1`, plum `#671D48`, blossom `#F2AACD`, sky `#B4E0D8`)
- **Tipografia [Visto, arquivos de fonte no HTML]:** Wagram (display, com uma variante Mono Slab), Brown LL (sans) e Selecta.
- **Imagens [Visto, descrição das imagens]:** ilustração flat, telas do app, máscaras circulares em fotos e uma mulher numa gangorra. Fonte: https://www.noom.com/about-us/
- **Tom e copy [Visto]:** coloquial e motivacional ("Noom makes it easy, fun, and rewarding to make your health a habit", "Hi, we're Noom"). No Noom Med o tom fica mais clínico e regulado: "Weight-loss medication, the right way, with Noom", "See if you're eligible". Fontes: https://www.noom.com/about-us/ e https://www.noom.com/med/
- **[Inferência]** A Noom dá **uma cor por linha de produto** (laranja para comportamento, petróleo para medicação) dentro da mesma marca. Esse padrão serve para separar as linhas masculina e feminina do RedePill sem criar duas marcas.

### 1.3 Layout e arquitetura de informação
- **About us, em ordem [Visto]:** hero "Hi, we're Noom" + "Get started" → introdução sobre ciência comportamental → "How does Noom work?" (os 4 pilares) → missão → "Our mission in action" (5 depoimentos rotulados por produto) → liderança (13 executivos com foto) → fundadores → CTAs para carreiras, imprensa e pesquisa → rodapé com selo LegitScript. Fonte: https://www.noom.com/about-us/
- **Noom Med, em ordem [Visto]:** hero com 3 provas ("GLP-1s shipped in 7 days if prescribed", "37% more weight loss" com Noom em relação a só o remédio, "9 em 10 médicos recomendam...") + "See if you're eligible" + selo FSA/HSA → catálogo de 12 medicamentos (Microdose GLP-1Rx, Wegovy, Ozempic, Zepbound, Mounjaro, metformina, liraglutida genérica etc.) → "Noom is more than medication" → **Como funciona em 4 passos** (questionário → clínico online → prescrição e entrega → cuidado contínuo com clínico ilimitado) → ciência ("até 20% do peso") → 10 depoimentos (16 a 70 lb) → blog → fechamento "Your best you starts today" → FAQ. Fonte: https://www.noom.com/med/
- **Preço [Visto]:** "Microdose a partir de US$ 79 sem seguro" e Ozempic/Zepbound "a partir de US$ 39 + custo do medicamento". Fonte: https://www.noom.com/med/
- **Não foi possível ler:** a home https://www.noom.com/ veio vazia (página renderizada por JS). A página do anúncio do Noom Band (https://www.noom.com/?p=26034716) também veio vazia, e a Fierce Healthcare respondeu 403.

### 1.4 Regras de negócio do wearable (Noom Band)
- **[Imprensa]** Foi anunciada no HLTH USA 2026 (Las Vegas, 16/11/2026). É uma pulseira **sem tela**, que mede **frequência cardíaca, HRV, SpO2, sono e atividade**. Fontes: https://the5krunner.com/2026/11/17/quick-read-noom-band/ e https://www.digitalhealthnews.com/noom-launches-noom-band-to-expand-its-metabolic-health-platform
- **[Imprensa] Hardware de terceiro:** é feita com a **Sensor Bio** (Austin, EUA), que fornece sensores e dado bruto. A **Noom controla a interpretação** e como o sinal vira intervenção. O the5krunner descreve como "an off-the-shelf Sensor Bio band". Fontes: as mesmas acima.
- **[Imprensa] Modelo de receita:** só **B2B**. Vai **grátis ("no additional upfront cost")** para empregadores e planos de saúde clientes do Noom Health a partir de 2027. Não tem versão de varejo nem preço ao consumidor. O CEO Geoff Cook diz: "We are getting outcomes-based payments" (a Noom recebe por desfecho). Fonte: https://www.digitalhealthnews.com/noom-launches-noom-band-to-expand-its-metabolic-health-platform
- **[Imprensa] Desbloqueio por marco:** o membro pode ganhar a pulseira **depois de cumprir marcos iniciais** do programa, como incentivo de engajamento. Fonte: https://www.digitalhealthnews.com/noom-launches-noom-band-to-expand-its-metabolic-health-platform
- **[Imprensa] A justificativa:** **menos de 10%** dos membros usam algum wearable conectado. Numa análise de 144 mil membros do Noom Med com GLP-1, quem usava wearable teve **34% mais chance de perder 20 lb até o 4º mês**. Com a Noom Band, a média de sono subiu **90 min/semana** em 2 meses. São dados internos, sem revisão por pares. Fontes: https://www.digitalhealthnews.com/noom-launches-noom-band-to-expand-its-metabolic-health-platform e https://the5krunner.com/2026/11/17/quick-read-noom-band/
- **[Imprensa] Próximo passo:** começam com a pulseira e estudam um anel. Também vão combinar a band com medidor de pressão no modelo ACCESS do CMS (peso, pressão, A1C). Fontes: resultado de busca citando https://www.fiercehealthcare.com/health-tech/hlth26-noom-expands-metabolic-health-strategy-new-wearable-noom-band (página bloqueada, 403) e https://www.digitalhealthnews.com/noom-launches-noom-band-to-expand-its-metabolic-health-platform
- **Sequência software → hardware [Visto + Imprensa]:** pesquisa e app desde 2008 → medicação GLP-1 (Noom Med) → wearable próprio em 2026, distribuído em 2027. Confirma a observação do Renato.
- **Crítica de terceiros [Imprensa]:** o the5krunner questiona se o funcionário vai preferir uma pulseira desconhecida a uma Oura ou Whoop. Também lembra que a band não serve para treino estruturado, porque não tem tela. Fonte: https://the5krunner.com/2026/11/17/quick-read-noom-band/

### 1.5 Copiar, adaptar, evitar
- **Copiar:** a divisão "a Sensor Bio fornece o sensor, nós controlamos a interpretação". O RedePill não precisa projetar hardware. Precisa ser dono do algoritmo, do score e do relatório para o médico.
- **Copiar:** a página de medicação em 4 passos com "veja se você é elegível". Mapeia direto para anamnese → médico → receita → acompanhamento.
- **Adaptar:** o **desbloqueio da pulseira por marco** (por exemplo, no 3º mês pago ou depois do 1º retorno). No B2C brasileiro, isso protege contra quem assina 1 mês, recebe o aparelho e cancela.
- **Adaptar:** o argumento "quem usa wearable perde mais peso". O RedePill pode medir isso internamente já na fase 2, com integração Apple/Google, antes de comprar qualquer estoque.
- **Evitar:** o catálogo de 12 medicamentos e uma paleta com mais de 50 cores. Para o público popular, a escolha de remédio é do médico. Mostre o **objetivo** (emagrecer, energia, libido), não a lista de fármacos. A propaganda de medicamento também tem limite regulatório no Brasil.
- **Evitar:** números de eficácia sem fonte ("37% mais"). No Brasil isso esbarra no CFM e no CONAR. Ver o briefing, seção 11.

---

## 2. Natural Cycles

### 2.1 Objetivo e posicionamento
- **[Visto]** "Birth control that's powered by your body": contracepção **sem hormônio**, baseada na temperatura, cadastrada como **dispositivo médico na FDA desde 2018**. Hoje tem três modos: Contracepção, Gravidez e Perimenopausa. Fonte: https://www.naturalcycles.com
- **[Visto]** Bio do Instagram: "The only FDA-cleared birth control app 💜 + so much more". São 604 mil seguidores, e os destaques incluem "NC° Ring", "NC° Band 2", "NC° Band", "Perimenopause", "ŌURA" e "Postpartum". Fonte: https://www.instagram.com/naturalcycles
- **[Imprensa]** Fundada em 2013 pelos físicos Elina Berglund Scherwitzl e Raoul Scherwitzl. Fonte: https://iotm2mcouncil.org/iot-library/news/connected-health-news/band-replaces-natural-cycles-thermometer/

### 2.2 Design
- **Paleta [Visto, CSS em https://www.naturalcycles.com/assets/]:**
  - Primária: **`#72035D`** (ameixa/magenta escuro, a cor mais frequente), com `#560246` e `#310629` (ameixa quase preta)
  - Acentos: `#FFCBFF` (rosa claro), `#B881AE` (malva), `#F8F2F7`
  - Neutros: `#F7F6F2`, `#F3EEEE`, `#E2D4D4`, texto `#1A1A1A` e `#5F5F5F`
  - Azul de link/UI: `#204CC5` e `#3C6DF0`
- **Tipografia [Visto, CSS]:** **Otterco Display** (títulos) e **Open Sauce One** (texto).
- **Imagens:** **[Visto]** muitas imagens saíram como placeholders SVG no texto extraído. Os nomes de ícone confirmam o roxo escuro (`birth-control-dark-purple.svg`).
- **Tom e copy [Visto]:** curto, acolhedor e com base em evidência. Exemplos: "Your biology meets our science.", "Questions? We've got you.", "Meet the wearable that's changing birth control", "Takes the day shift and the night shift", "Worn like a bracelet. Designed for the NC° app." A usuária é chamada de "Cycler" (identidade de comunidade). Fontes: https://www.naturalcycles.com e https://www.naturalcycles.com/devices/nc-band-2
- **[Inferência]** É uma marca feminina **sem rosa-bebê**: ameixa profundo com rosa claro de acento. Isso transmite seriedade médica sem perder o calor. É uma referência boa para a linha feminina (perimenopausa).

### 2.3 Layout e arquitetura de informação
- **Home, em ordem [Visto]:** hero com 4 provas (FDA desde 2018, 4.8 na App Store, mais de 6 milhões de usuárias, 30 estudos revisados por pares) → ciência (98% no uso perfeito) + "Read the clinical evidence" → **tabela de eficácia** comparando DIU, NC°, pílula e camisinha (com fonte citada) → "with no side effects" → depoimento de ginecologista (Dra. Karen Tang) → **pré-venda do NC° Band 2** ("Explore") → logos de wearables compatíveis → "How Natural Cycles° works" (noite, manhã, tarde) → recursos → 3 produtos (contracepção, gravidez, perimenopausa) → conselho médico (4 especialistas) → "Trusted by 6+ million women" + 4 depoimentos → FAQ → "Chat with our team" → rodapé legal (FDA, 18+, não protege contra IST). Fonte: https://www.naturalcycles.com
- **Página do NC° Band 2, em ordem [Visto]:** hero ("Meet the wearable designed for women", selo FSA/HSA) → 3 atributos (Screenless, Lightweight, Up to 21-day battery) → "Worn like a bracelet..." com selo "Doctor recommended" → uso noite/dia/app → specs → FAQ. A primeira pergunta é "Do I need to buy a wearable?" e a resposta é **não**: funciona com Oura, Garmin, WHOOP e Apple Watch. Fonte: https://www.naturalcycles.com/devices/nc-band-2
- **Prova social [Visto]:** a prova é médico-regulatória (FDA, estudos, conselho médico, ginecologista), seguida por volume (6M+) e depois por depoimentos. Fonte: https://www.naturalcycles.com
- **Não foi possível ler:** https://linkin.bio/naturalcycles/ trouxe só o título (página em JS). No Instagram não apareceram as legendas dos posts. A central de ajuda (help.naturalcycles.com) e a Wareable responderam 403.

### 2.4 Regras de negócio do wearable
- **[Visto] Assinatura obrigatória.** Por tempo limitado, o **plano anual vem com 20% de desconto e o NC° Band 2 grátis** (só para novos usuários nos EUA). O NC° Band 2 começa a ser enviado em dezembro de 2026 e o NC° Band 1 tem pronta entrega. É elegível para FSA/HSA. Fontes: https://www.naturalcycles.com e https://www.naturalcycles.com/devices/nc-band-2
- **[Imprensa] Preços:** plano anual de **US$ 149/ano** com o Band 2 incluso até 31/12, mais 1 mês grátis. Quem já é membro compra **só a pulseira por US$ 99**. Fonte: https://idevice.com/natural-cycles-nc-band-2-comes-free-with-a-149-yearly-plan.md. No lançamento do NC° Band 1, a pulseira foi "avaliada em US$ 130" e vinha inclusa no plano anual de US$ 150, "sem taxa extra de assinatura". Fonte: https://iotm2mcouncil.org/iot-library/news/connected-health-news/band-replaces-natural-cycles-thermometer/. A página de parceria da Oura e a App Store americana indicam **US$ 21,99/mês ou US$ 149,99/ano** (busca citando https://go.ouraring.com/naturalcycles/ e https://apps.apple.com/us/app/-/id765535549; as páginas não foram abertas, então o dado vem do resumo da busca).
- **O que mede:**
  - **NC° Band 2 [Visto]:** temperatura, frequência cardíaca, movimento e sono. Bateria de até 21 dias. Fonte: https://www.naturalcycles.com/devices/nc-band-2
  - **[Imprensa]** 9,9 g, 4 mm de espessura, resistente a 50 m, pulseira padrão de 12 mm. O Band 1 era só para sono. Fonte: https://idevice.com/natural-cycles-nc-band-2-comes-free-with-a-149-yearly-plan.md
  - **NC° Ring [Imprensa]:** lançado em 17/11/2026 no Reino Unido, Europa, Canadá e Austrália (nos EUA, não). Pesa a partir de 1,9 g, tem até 14 dias de bateria e **mede só a temperatura noturna**, **sem sensor óptico de frequência cardíaca**, de propósito. Vem incluso no plano anual até 31/12/2026. Fonte: resumo da busca com https://technode.global/?p=998012 e https://www.t3.com/home-living/wellness/natural-cycles-has-launched-its-first-ever-smart-ring-and-its-designed-specifically-for-women (as páginas de release que tentei abrir responderam 403)
- **Como o dado vira decisão [Visto]:** a pulseira mede a temperatura à noite, o algoritmo detecta a variação e, de manhã, o app mostra "fértil ou não" (os "Red Days"). **Não há médico no loop.** O produto é o algoritmo regulado. Fonte: https://www.naturalcycles.com
- **B2C ou B2B:** 100% B2C nas páginas vistas, com reembolso via FSA/HSA nos EUA. **[Visto]**
- **Sequência software → hardware [Visto + Imprensa]:** app + termômetro oral (2013) → FDA (2018) → integração com Oura, Apple Watch, Garmin e Whoop → pulseira própria (NC° Band 1, 2025) para **substituir o termômetro** → Band 2 e anel (nov/2026). A fundadora diz: "Because temperature is central to our science, we've always envisioned creating a wearable designed for our users." Fonte: https://iotm2mcouncil.org/iot-library/news/connected-health-news/band-replaces-natural-cycles-thermometer/
- **[Inferência]** A NC só fez hardware quando **um sinal específico (temperatura) era o coração do produto** e os wearables de terceiros eram caros demais para a usuária. Ela continuou apoiando os parceiros (Oura e cia.) mesmo depois de lançar o próprio aparelho.

### 2.5 Copiar, adaptar, evitar
- **Copiar:** "**Do I need to buy a wearable? No.**" O wearable próprio é opcional e o app aceita o relógio que a pessoa já tem. Isso derruba a objeção de preço.
- **Copiar:** a pulseira **"grátis" no plano anual**. Ela troca o custo de aquisição por compromisso de 12 meses e reduz churn. É o modelo mais limpo para a fase 3 do RedePill.
- **Copiar:** a hierarquia de prova (regulatória → ciência → médicos com rosto → volume → depoimento). Para o RedePill: CRM do diretor técnico, médicos parceiros com foto e CRM, e depois os números.
- **Adaptar:** a **paleta ameixa + rosa claro** como ponto de partida para a linha feminina, deixando mais colorida e popular (Fit Feed).
- **Adaptar:** a lição do anel **sem sensor óptico**. O hardware deve medir **só o que o produto precisa**. Para a linha feminina (perimenopausa, ondas de calor, sono), **temperatura de pele** é o sinal-chave. Isso muda a escolha de fornecedor (ver Veryfit, seção 4).
- **Evitar:** o hardware como motivo do produto. A NC tinha 6 milhões de usuárias e FDA antes de fazer pulseira própria. Isso confirma a decisão do RedePill de esperar 1.000 a 3.000 usuários.
- **Evitar:** a tabela comparativa de eficácia contra concorrentes. No Brasil, comparar medicamentos e tratamentos em publicidade médica é arriscado.

---

## 3. Impulso+ (Brasil)

> **É a referência mais próxima do que o RedePill quer ser na fase 3, e é brasileira.** Ela já tem hardware, IA, painel médico, B2B e parceria com farmácia.

### 3.1 Objetivo e posicionamento
- **[Visto]** O hero diz "Do dado à ação." e "A vida é maior do que qualquer indicador." A assinatura é "Viva Mais". O ciclo de valor é **Dado → Interpretação → Consciência → Escolha → Ação**. A marca tem três públicos: **Para você** ("Mais vida nos dias que você tem."), **Para empresas** ("Melhores condições para uma performance sustentável.") e **Para clínicas** ("Seu paciente vive. A Band registra. Você acompanha."). Fonte: https://impulsomais.app/
- **[Visto]** No manifesto, a tecnologia aparece como apoio: "nunca substituir a pessoa, mas apoiá-la". Outras frases: "Assumir o controle da saúde não é controlar a vida." e "Não buscamos perfeição. Buscamos evolução." Fonte: https://impulsomais.app/manifesto
- **[Visto]** Razão social: Impulso Mais Performance Corporativa Ltda, CNPJ 63.666.995/0001-44, Av. Brig. Faria Lima, 1.982, São Paulo. Atende Brasil, Portugal e Espanha. Fonte: https://impulsomais.app/
- **[Visto]** Entre os logos de clientes empresariais está a **"Alliance"** (junto com G4 Educação, Basseto Grupo, Medvale e Wekoos AI). Fonte: https://impulsomais.app/empresas
- **[Inferência forte]** As faixas do Score de Saúde se chamam **Branca, Azul, Roxa, Marrom e Preta**, que são as **faixas do jiu-jitsu**, e estão até nos tokens CSS (`--color-belt-roxa` etc.). Com a Alliance entre os clientes, **é muito provável que a Impulso+ seja o "App do Fábio Gurgel (Alliance Jiu-Jitsu)"** do briefing (seção 8): "dois apps, um B2C com pulseira e um corporativo". Os fundadores não aparecem no site nem na busca, então vale confirmar com o Renato.

### 3.2 Design
- **Paleta [Visto, tokens CSS em https://impulsomais.app/_next/static/chunks/44dd_lgigs5tt.css]:**
  - Base escura: **`#0D1116`** (obsidian, que também é o `theme-color`), `#161B27` (carbon), `#1F2533` (graphite), `#0E1F2F` (ink)
  - Cor de ação: **`#0A72D0`** (pulse), `#35A8FF` (pulse-bright) e `#0863B6` (hover). Há uma variante verde-água (`#3FAE94`, `#0B5A4B`), provavelmente do tema clínico.
  - Painel Médico: `#0E6E5C` (pm-verde) e `#E4F1ED`
  - Fundos claros: `#FBFAF7` (paper), `#F3F2EE` (mist), `#F5F5F7` (porcelain)
  - Semânticas: ok `#22C55E`, warn `#F5A524`, alert `#EF4444`. Há também um roxo do app, `#6A2A8C`.
  - Faixas: branca `#E9EAEE`, azul `#3B7BF6`, roxa `#8B5CF6`, marrom `#8A5A3B`, preta `#111216`
- **Tipografia [Visto, CSS]:** **Author** (display), **Montserrat** e **JetBrains Mono** (números e dados).
- **Imagens [Visto]:** pulseira de nylon trançado preta com placa de aço e o logo "I+". Cores da Band: preto, marrom, laranja e bege. Fontes: https://impulsomais.app/ e https://impulsomais.app/band
- **Tom e copy [Visto]:** poético e contido, com frases curtas, contrastes e "você". Ele protege a marca juridicamente o tempo todo: "não diagnostica", "informação de bem-estar", "a pessoa acima do indicador". A página da Band traz **revisão médica assinada** (Thiago Delneri, CRM-SP 275054, 23/11/2026) e seção de **fontes**. Fonte: https://impulsomais.app/band
- **[Inferência]** O visual é escuro, tech e "premium esportivo" (lembra a Whoop). É **o oposto do que o RedePill quer** (colorido, popular). Isso abre espaço de diferenciação.

### 3.3 Layout e arquitetura de informação
- **Home, em ordem [Visto]:** menu (Para você / Empresas / Clínicas / A Band / Manifesto / Guia / Novidades + Entrar / Criar conta + WhatsApp) → hero "Do dado à ação." + "Ler o manifesto" → 3 cards de público → ciclo de 5 etapas → "Tudo começa no pulso." + "Conheça a Impulso Band" → Guia (3 artigos) → rodapé. O carrinho lateral avisa que "a Band já vem com o plano". Fonte: https://impulsomais.app/
- **[Inferência]** O CTA principal do hero é "Ler o manifesto", não "Assinar". Isso é fraco para conversão em público popular.
- **Página da Band [Visto]:** o que acompanha + **testes de laboratório próprios** (set/2026, 5 a 8 pessoas: frequência cardíaca a até 5 bpm de uma cinta com ECG, sono a menos de 10 min do Apple Watch, passos com até 3% de diferença), com o aviso de que "não é estudo clínico" → o que mede e o que não mede → Band + app → o que vem no plano → para quem → como começar → FAQ → fontes → revisão médica → CTA "Ver o plano". Fonte: https://impulsomais.app/band
- **Empresas [Visto]:** hero "O time que rende é o time que está bem." (diagnóstico grátis, NR-1, implantação em 4 semanas, LGPD) → privacidade ("A empresa enxerga o time. A saúde é da pessoa.") → demo do painel do gestor (dados ilustrativos) → colaborador → estatísticas → implantação em 4 semanas → resultados em fases → **preço + calculadora de "folha em jogo"** → benefício Raia/Drogasil → logos → formulário "Agendar diagnóstico gratuito" → FAQ. Fonte: https://impulsomais.app/empresas
- **Clínicas / Painel Médico [Visto]:** hero sobre a consulta que começa "no minuto zero" + demo de 30 min → **economia de tempo** (cerca de 35% de cuidado clínico numa consulta de 20 min, contra cerca de 90% com o Painel) → fontes de dado → lista de pacientes **ordenada por prioridade** → linha do tempo D+1/D+30/D+90 → cerca de 34 logos de clínicas → compliance (cita a **Resolução CFM 2.454/2026** e a LGPD) → preço sob consulta → kit → formulário. Fonte: https://clinica.impulsomais.app

### 3.4 Regras de negócio
- **B2C [Visto]:** "Um plano. Tudo dentro." O plano custa **R$ 1.499 no cartão (12x de R$ 124,92) ou R$ 1.349 no Pix**, mais **R$ 129/mês**, sem fidelidade. A 1ª mensalidade vem 1 mês depois da compra. Inclui Band, app, Score, C.E.S.A.R., comunidade (ranking, feed, grupos) e **2 teleconsultas/ano por CPF**. As demais consultas são pagas, com desconto. A Band "**não é vendida solta**" e chega por SEDEX. Fontes: https://loja.impulsomais.app e https://impulsomais.app/band
- **[Inferência]** O pagamento de entrada é, na prática, **a venda do hardware**, mesmo que o site não use essa palavra. Comodato não é mencionado. O custo do 1º ano fica em cerca de R$ 1.349 + 11 × R$ 129 ≈ **R$ 2.770**, bem acima do teto de R$ 150/mês do RedePill.
- **B2B por vida [Visto]:** ativação de **R$ 599/vida** (uma vez) e mensalidade **variável pelo Score do time**: Branca R$ 139, Azul R$ 119, Roxa R$ 99, Marrom R$ 79, Preta R$ 59 por vida. O mês de baseline custa R$ 99. Mínimo de 30 vidas, aviso de 60 dias para cancelar. A empresa vê só a **faixa e o engajamento** de cada pessoa. Os dados de saúde chegam **agregados, em grupos de 10 ou mais**. Fonte: https://impulsomais.app/empresas
- **[Inferência]** O preço **cai quando o time melhora**. É precificação por desfecho invertida (a empresa paga menos se a saúde melhora), e funciona como argumento de venda.
- **Clínicas [Visto]:** "Kit Painel Médico" a partir de **10 licenças** (cada licença é uma Band), em plano mensal, com pacientes vinculados ilimitados. Quem tem smartwatch próprio conecta pelo "Impulso+ Connect" (Apple Watch, Garmin, Samsung). O preço só sai depois da demo. Fonte: https://clinica.impulsomais.app
- **O que mede [Visto]:** sono (duração e horários, com fases estimadas), frequência cardíaca, HRV, passos, calorias, SpO2 e **pressão arterial "inferida"**, as duas últimas como "informação de bem-estar". **Não acompanha o ciclo menstrual.** Bateria de até 7 dias. A Band não tem tela. Fonte: https://impulsomais.app/band
- **Como o dado chega ao médico [Visto]:** com consentimento, o médico vê no **Painel Médico** sono, frequência cardíaca, HRV, atividade, dieta, estresse (SRQ-20), exames (PDF tabulado contra referência) e o **resumo do C.E.S.A.R.**. Os pacientes aparecem em lista por prioridade, com alertas de tendência ("glicose subindo", "pressão noturna instável"). A IA faz o rascunho e o médico decide: "nenhuma decisão é comunicada sem validação profissional". Fontes: https://clinica.impulsomais.app e https://impulsomais.app/band
- **C.E.S.A.R. [Visto]:** copiloto que monta plano de ação diário, **traduz PDF de exame** e responde por texto, voz ou imagem. "Não diagnostica." Fonte: https://impulsomais.app/band
- **Parceria de farmácia [Visto]:** com a **Droga Raia/Drogasil**: aferições grátis (pressão, glicemia, bioimpedância, oximetria), até 50% em procedimentos e até 60% em genéricos de uso contínuo. Fontes: https://loja.impulsomais.app e https://clinica.impulsomais.app
- **Sequência:** **[Inferência]** a empresa já nasceu com hardware, sem fase só de software visível. O CNPJ 63.666.995 parece recente.
- **Fornecedor da Band [Inferência, não confirmada]:** nylon trançado, sem tela, placa de aço e foco em sono, frequência cardíaca e SpO2 são características parecidas com as da Veryfit Pulse Band (seção 4). Mas a bateria declarada (7 dias, contra 20 a 25) e as cores são diferentes. Pode ser outro white-label chinês. **Não há evidência** de qual é o fornecedor.
- **Não foi possível ler:** https://www.instagram.com/impulsomais.app trouxe só o título. A busca não achou fundadores.

### 3.5 Copiar, adaptar, evitar
- **Copiar:** o **Painel Médico com lista por prioridade + resumo de IA + "o médico decide"**. É exatamente o "copiloto médico" do RedePill. Também resolve a meta de 1 médico para 1.500 a 2.000 pacientes: o médico só olha quem subiu na fila.
- **Copiar:** a **blindagem jurídica na copy**: "não diagnostica", "informação de bem-estar", revisão médica assinada com CRM e data, seção de fontes, citação explícita da resolução do CFM. Vale levar a Resolução **CFM 2.454/2026** para a advogada (ver briefing, seção 11).
- **Copiar:** o modelo de privacidade B2B (faixa individual + dado de saúde agregado em grupos de 10 ou mais). Pronto para o canal de academias e empresas do RedePill.
- **Adaptar:** a **parceria com Raia/Drogasil como benefício** (desconto + aferição) em vez de rebate. Gera valor para o assinante **sem** o risco ético do "médico/plataforma lucra com a venda" (briefing, seção 11, item 5). O modelo jurídico precisa ser validado.
- **Adaptar:** o "Impulso+ Connect" (use o relógio que você já tem). Isso é a fase 2 do RedePill, antes do hardware.
- **Adaptar:** a gamificação por faixa. No RedePill, troque jiu-jitsu por algo do universo fitness/academia (níveis de "treino" ou de "shape") e use em ranking e comunidade.
- **Evitar:** R$ 1.349 a 1.499 de entrada. Para o público classe média/popular é barreira alta. O RedePill deve **diluir o hardware no plano anual** (modelo NC) ou desbloquear por marco (modelo Noom).
- **Evitar:** o visual escuro e "premium" e o CTA "Ler o manifesto" no hero. O CTA principal do RedePill deve ser "Fazer minha avaliação" ou "Ver se sou elegível".
- **Evitar:** "pressão arterial inferida" por PPG de pulseira barata, mesmo como "bem-estar". O médico vai ver esse número no painel e pode tomar decisão com dado sem validade clínica. É risco clínico e jurídico.
- **Atenção competitiva:** a Impulso+ **não prescreve tratamento hormonal, GLP-1 nem saúde sexual** nas páginas vistas. O foco é wellness, performance corporativa e clínica parceira. O RedePill é **prescrição + assinatura**. Os produtos se cruzam no B2B (academias e empresas) e no wearable.

---

## 4. Veryfit Pulse Band (IDO / Shenzhen DO Intelligent Technology)

### 4.1 Objetivo e posicionamento
- **[Visto]** "Screen-Free Truly Free", "Offline Finding | Gesture Control | 152 Sports Modes", "Your Personal Health Coach — Gives you a personalized improvement plan". É uma pulseira de consumo sem tela, voltada a sono e atividade. Fonte: https://www.idoocn.com/item/PulseBand.html
- **[Visto]** Fabricante: **Shenzhen DO Intelligent Technology Co., Ltd** (IDO, 深圳市爱都科技有限公司), fundada em 2014, com mais de 1.300 funcionários (cerca de 300 em P&D), fábrica de mais de 10.000 m² com sala limpa classe 10.000 e capacidade **acima de 12 milhões de peças por ano**. Os números de linhas e de capacidade mensal se contradizem dentro do próprio site. Cita ISO 9001. Contato: info@idoocn.com, Guole Tech Park, Longhua, Shenzhen. Fontes: https://www.idoocn.com/ e https://www.idoocn.com/app.html
- **[Imprensa/marcas]** É dona das marcas VERYFIT e IDOOSMART, e é a vendedora do app VeryFit na App Store. Fontes: https://trademarks.justia.com/owners/shenzhen-do-intelligent-technology-co-ltd-3588472 e https://apps.apple.com/app/id1516248105

### 4.2 Design
- **Paleta [Visto, CSS em https://www.idoocn.com/item/css/PulseBand.css]:** neutros `#1A1A1A`, `#8A8A8A`, `#F3F1EC` e acentos discretos (`#C9A57A`, `#3F6B45`, `#F0B8C0`). Cores do produto: Misty White, Sand Khaki, Charcoal Grey, Soft Pink, Poseidon Blue e Mountain Green.
- **Tipografia [Visto]:** HarmonyOS Sans SC, PingFang SC e Alibaba (fontes chinesas de sistema).
- **Copy [Visto]:** inglês traduzido e genérico ("Enjoy Time, Health and Smart Living", "What you know it knows too").
- **[Inferência]** Não há nada de marca para aproveitar. O valor está só no hardware.

### 4.3 Especificações [Visto, https://www.idoocn.com/item/PulseBand.html]
| Item | Valor |
|---|---|
| Sensores | **Acelerômetro/giroscópio de 6 eixos + PPG de frequência cardíaca** (só esses dois) |
| Mede | Frequência cardíaca (24h automática + medição manual), **SpO2**, **estresse**, sono, passos, calorias, distância, tempo de atividade |
| Alertas | Frequência cardíaca alta/baixa, SpO2 baixo, estresse alto, sedentarismo |
| **Não declara** | **HRV, temperatura, ECG, pressão arterial** |
| Tela | Nenhuma. Controle por gesto (girar o braço para atender ligação, tirar foto, trocar música) |
| Bateria | 200 mAh, **20 a 25 dias**, carga magnética em até 2h |
| Conectividade | BLE 6.0. iOS 13+, Android 8+. Apple Find My e Android Find Hub |
| Água | 3ATM (respingo e chuva, **não** natação séria, apesar de listar "pool swimming") |
| Físico | 41,2 × 27 × 10,6 mm, 17,5 g. Case plástico, pulseira de nylon trançado com velcro |
| Esportes | 152 modos, com detecção automática de corrida e pedal |

### 4.4 Regras de negócio (como fornecedor white-label)
- **[Visto]** O site oficial **não fala** em OEM/ODM, SDK, API, MOQ, preço nem certificações específicas. Fala genericamente em "suporte a patentes, design de embalagem, materiais de marketing e análise de dados para ajudar clientes a criar marcas". Fonte: https://www.idoocn.com/
- **[Imprensa, só pelo resumo da busca; a página veio vazia]** O perfil na Global Sources diz que aceitam **logo OEM na pulseira, na caixa e no manual**, **customização de app** e que "customers can develop their app based on our provided **SDK/API**". Cita ISO 9001, CE, RoHS, FCC e BSCI. Fonte: https://i-do.manufacturer.globalsources.com/company-profile_6008852626046.htm (não consegui abrir para confirmar)
- **[Inferência]** O modelo provável é: o RedePill compra o hardware com a marca dele, integra o SDK no próprio app (ou usa o VeryFit com outra marca) e **o dado nunca passa pela nuvem do fabricante**. Isso tem que estar no contrato por causa da LGPD (dado de saúde é sensível) e porque os servidores do app genérico ficam na China.

### 4.5 Avaliação como fornecedor
**A favor:**
- Fábrica grande e antiga (2014), com escala para o MOQ de uma startup.
- Sem tela e com bateria longa (20 a 25 dias), o que reduz suporte e reclamação. É o mesmo formato da Noom Band e da NC° Band ("screenless" virou padrão da categoria).
- O SDK/API declarado na Global Sources é condição para o RedePill ser dono do dado.

**Contra:**
- **Sem HRV declarado.** HRV é o sinal de recuperação, estresse e sono que Noom, Impulso+ e B-Life usam. É preciso perguntar se o PPG exporta intervalos RR crus pelo SDK.
- **Sem temperatura.** Isso inviabiliza qualquer recurso de ciclo ou perimenopausa (ondas de calor, variação noturna) na **linha feminina**. É o sinal que sustenta a Natural Cycles inteira.
- **Sem validação clínica nem registro na ANVISA.** O "estresse" e o "SpO2" são algoritmos de bem-estar. Para entrar num painel médico, precisam ser rotulados como "não diagnóstico" (como faz a Impulso+).
- 3ATM é pouco para o público que nada ou faz crossfit.

**Perguntas para a cotação (via importadora do Renato):**
1. Preço FOB e MOQ com logo, para 1.000, 3.000 e 5.000 unidades.
2. Existe SDK iOS/Android com documentação em inglês? Ele exporta **dado cru** (RR/HRV, PPG, acelerômetro) ou só métricas prontas?
3. O dado pode ir direto do celular para o backend do RedePill, **sem passar por nuvem da IDO**? Quais são os termos de privacidade?
4. Há variante com **sensor de temperatura de pele** (para a linha feminina)? Há anel no portfólio? O site não lista anel.
5. Certificados disponíveis (CE, FCC, RoHS, relatório de acurácia) e quanto tempo leva uma **homologação ANATEL**, obrigatória para equipamento Bluetooth vendido no Brasil.
6. Garantia, taxa de defeito (RMA) e reposição de pulseira.

---

## 5. B-Life Care (Brasil)

### 5.1 Objetivo e posicionamento
- **[Visto]** "Sua saúde finalmente descomplicada." É um programa de saúde **por objetivo** (energia, peso, estresse, massa muscular, prevenção), conduzido por **médico + enfermeira + a IA "Be"**, todo pelo app. Parte de três dores: médicos que não conversam entre si, exames esquecidos e wearables com "muitos dados e pouca interpretação". Fontes: https://www.blife.care/brasil e https://www.blife.care/
- **[Visto]** Equipe com CRM: Dr. Rafael Pereira (CMO, CRM-RJ, ex-Alice Saúde), Dra. Luiza Simões (diretora clínica, CRM-SP, atua no Brasil e em Portugal), Dr. Gustavo Nobre (cofundador da Health Ventures), Dr. Marcelo Kalichsztein (Clínica São Vicente), Marina Amaral (Chief Wellness Officer) e Renata Sassaki (enfermeira). Todo plano passa por um comitê clínico. Fonte: https://www.blife.care/
- **[Visto]** Parceiros citados: European Longevity Hub, São Vicente Rede D'Or, Genova, Nordic Laboratories e True Diagnostics. Instagram: @blifecare_br. Fonte: https://www.blife.care/
- **[Imprensa]** Na App Store, o app "B-Life" (antes "B-Long", desenvolvedora Mares Encantadas LDA, de Portugal) "ajuda a acompanhar tratamentos, consultas e programas" e mostra o histórico de biomarcadores. Fonte: https://apps.apple.com/br/app/b-long/id6474238310
- **[Inferência]** A operação parece ter origem portuguesa, de clínica de longevidade, e estar sendo adaptada para o Brasil (`/brasil`, lista de espera, acesso por convite).

### 5.2 Design
- **Paleta [Visto, tema do Squarespace em https://www.blife.care/brasil, HSL convertido para hex]:**
  - Escuro: **`#04251D`** (verde-floresta quase preto, cor de texto e fundo)
  - Acento: **`#DAFF0A`** (verde-limão neon, `--accent-hsl: 69,100%,52%`)
  - Acento claro: `#BCE7DA` (verde-menta), acento escuro `#BDC0AB` (sálvia)
  - Fundo off-white quente: cerca de `#FFFCFA`. Pontos de coral `#FF8A80`.
- **Tipografia [Visto, HTML]:** **Nunito Sans** (texto), **DM Sans** e **DM Mono** (dados e rótulos).
- **Tom e copy [Visto]:** direto e simples, "começar pelo seu objetivo", "saúde que cabe no bolso". A Be "ajuda a aplicar o plano no dia a dia". Fontes: https://www.blife.care/brasil e https://www.blife.care/
- **[Inferência]** Verde-escuro + limão neon é uma combinação **jovem, de saúde e performance, sem cara de luxo**. É a referência visual mais próxima do "colorido acessível" do briefing entre as cinco analisadas.

### 5.3 Layout e arquitetura de informação
- **Ordem [Visto]:** hero + lista de espera → "Ficou simples começar pelo seu objetivo" → **Como funciona em 5 passos** (objetivo → pedido de exames → conecta dispositivos → consulta online → plano de 6 meses) → plano de cuidado em 4 etapas (entender, cruzar dados, mostrar o foco, construir o plano) → "Conheça a Be" → **idade biológica** → pilares (HealthID, Consultas, Plano, Enfermeira, App, Be) → complementos pagos → especialistas → lista de espera → manifesto, parceiros e FAQ → rodapé. Fontes: https://www.blife.care/brasil e https://www.blife.care/
- **CTA único [Visto]:** "Entrar na lista de espera", repetido. Quem é chamado faz uma conversa de 30 minutos com o time. Fonte: https://www.blife.care/
- **Prova social [Visto]:** só **autoridade** (CRM, Fiocruz, Harvard, Rede D'Or). Não há depoimentos nem números de usuários. Fonte: https://www.blife.care/

### 5.4 Regras de negócio
- **Preço [Visto]:** "**R$ 1.800 por ano, em até 12 vezes de R$ 150.**" Isso equivale a **R$ 150/mês**, um ano em dois ciclos de 6 meses. Fonte: https://www.blife.care/brasil (texto no HTML)
- **[Inferência]** É candidata forte a ser o "**concorrente brasileiro a R$ 150/mês**" citado no briefing (seção 8). Vale confirmar com o Renato.
- **O que inclui [Visto]:** **2 consultas médicas por ano** (online, a cada 6 meses), pedido de exames por objetivo (feitos **pelo plano de saúde do usuário**, em casa ou em laboratório), plano de 6 meses (nutrição, atividade, suplementação, sono, estresse), enfermeira, app, IA Be e HealthID. Fonte: https://www.blife.care/
- **Complementos pagos [Visto]:** especialistas (nutrição, cardio, endócrino, medicina do esporte), pacote de performance (treino, testes, composição corporal) e exames avançados, de imagem e genéticos. Fonte: https://www.blife.care/
- **Wearable [Visto]:** **não tem próprio**. Integra Apple HealthKit e Google Fit de forma nativa e importa exportações de Oura e Whoop (sono, frequência cardíaca de repouso, HRV, atividade). Fonte: https://www.blife.care/
- **Como o dado chega ao médico [Visto]:** a plataforma junta exames, biomarcadores e wearables no HealthID. O médico analisa em consulta online e monta o plano, e a enfermeira e a Be acompanham. A interface do profissional não é mostrada. Fonte: https://www.blife.care/
- **B2C [Visto]:** sim. Não há menção a empresas ou clínicas.
- **[Inferência]** A B-Life é de **prevenção e longevidade**, sem foco em prescrição de tratamento (hormônio, GLP-1, sexual). O tíquete é igual ao do RedePill, mas a entrega é menor em frequência médica (2 consultas/ano) e maior em exames e acompanhamento de enfermagem.

### 5.5 Copiar, adaptar, evitar
- **Copiar:** **"o exame é feito pelo seu plano de saúde"**. Isso derruba o custo de exame para o usuário e para a empresa. No RedePill, o médico pede o exame (testosterona, estradiol, glicemia, perfil lipídico) e o paciente colhe pelo plano ou pelo SUS. Vale levar para a anamnese.
- **Copiar:** a **integração com HealthKit e Google Fit** como "wearable" da fase 2. Custo quase zero e sem estoque, como o briefing prevê.
- **Copiar:** a paleta **verde-escuro + limão neon** e as fontes Nunito Sans + DM Mono como ponto de partida para a Malu. É acessível, fitness e não luxo.
- **Adaptar:** o ciclo de **6 meses com reteste** como estrutura de retenção. No RedePill: "seu protocolo de 90 dias" com exame de controle, o que conversa com TRT e GLP-1, que pedem acompanhamento laboratorial.
- **Adaptar:** o preço anual parcelado (R$ 1.800 em 12x de R$ 150). Ele trava 12 meses de receita no cartão, mas mostra "R$ 150" como número de vitrine. É uma resposta ao debate de preço do briefing (seção 6).
- **Evitar:** a **lista de espera como único CTA**. O RedePill precisa de conversão imediata no lançamento de dezembro.
- **Evitar:** a prova social só de autoridade, sem depoimento. O público popular confia mais em gente parecida com ele (antes e depois, influenciador fitness) do que em "Harvard".
- **Evitar:** o termo "idade biológica" sem metodologia explicada. É promessa difícil de sustentar e chama atenção do CFM e do CONAR.

---

## 6. Síntese para o RedePill (fase 3: wearable)

### 6.1 Padrões que se repetem nas cinco referências [Visto]
1. **Pulseira sem tela** é o formato dominante (Noom Band, NC° Band 2, Impulso Band, Veryfit Pulse Band). Ela é barata, tem bateria longa e não compete com o relógio da pessoa.
2. **O hardware não é vendido como produto. Ele vem dentro do plano.** A Noom dá de graça no B2B. A NC inclui no plano anual. A Impulso+ diz que "não é vendida solta". Só a Impulso+ cobra uma entrada alta.
3. **Ninguém obriga a usar o aparelho próprio.** Todos aceitam Oura, Apple Watch, Garmin etc. (NC, Impulso+ Connect, B-Life).
4. **O valor está na interpretação**: score, IA e resumo para o médico. O sensor é commodity (a Noom usa Sensor Bio).
5. **A IA tem nome próprio**: Welli (Noom), C.E.S.A.R. (Impulso+), Be (B-Life). Todas vêm com a ressalva "não diagnostica, o profissional decide".

### 6.2 Recomendação de sequência [Inferência]
| Fase | O que fazer | Referência |
|---|---|---|
| V1 (dez/2026) | Sem wearable. Anamnese + copiloto + consulta + receita. O exame é pedido pelo médico e feito pelo plano de saúde do paciente | B-Life |
| Fase 2 | Integração com HealthKit e Google Fit (sono, frequência cardíaca de repouso, HRV, passos) entrando no relatório do copiloto. **Medir internamente** se quem conecta tem melhor adesão ou resultado | B-Life, Noom (34%), Impulso+ Connect |
| Fase 3 (1.000 a 3.000 usuários) | Pulseira white-label sem tela, **inclusa no plano anual** e/ou **desbloqueada no 3º mês pago**. Painel médico com fila por prioridade | NC, Noom, Impulso+ |
| Fase 3, linha feminina | Exigir **sensor de temperatura** do fornecedor, ou integrar anéis que já medem temperatura | Natural Cycles |
| B2B2C (academias e empresas) | Preço por vida, privacidade em agregado de 10 ou mais pessoas, painel do gestor | Impulso+ |

### 6.3 Riscos para levar à advogada (complementa o briefing, seção 11)
- **Resolução CFM 2.454/2026**, citada pela Impulso+ (https://clinica.impulsomais.app) para IA como suporte à decisão clínica. Confirmar o que ela exige do copiloto do RedePill.
- **ANATEL**: homologação obrigatória para a pulseira Bluetooth importada.
- **ANVISA**: se a pulseira for apresentada como monitoramento de saúde para o médico decidir, pode virar dispositivo médico. A Impulso+ evita isso com o rótulo "informação de bem-estar, não diagnostica".
- **LGPD**: o dado do wearable não pode passar pela nuvem do fabricante chinês sem base legal e contrato.
- **Parceria de farmácia como benefício de desconto** (modelo Raia/Drogasil da Impulso+) em vez de comissão por prescrição.

---

## 7. Registro de falhas de coleta
| URL | Resultado |
|---|---|
| https://www.noom.com/ | Página vazia (JS) |
| https://www.noom.com/?p=26034716 (release do Noom Band) | Página vazia. Usei imprensa |
| https://www.fiercehealthcare.com/health-tech/hlth26-noom-expands-metabolic-health-strategy-new-wearable-noom-band | 403. Só o trecho da busca |
| https://linkin.bio/naturalcycles/ | Só o título (JS) |
| https://www.instagram.com/naturalcycles | Bio, seguidores e destaques. Sem legendas |
| https://www.instagram.com/impulsomais.app | Só o título |
| https://help.naturalcycles.com/... e https://www.wareable.com/... | 403 |
| https://www.plataformamedia.com/... (release do NC° Ring) | 403. Só o trecho da busca |
| https://i-do.manufacturer.globalsources.com/... (perfil OEM da IDO) | Página vazia. Os dados de OEM/SDK vieram **só** do resumo da busca e não foram confirmados |
