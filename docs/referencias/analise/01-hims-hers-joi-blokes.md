# Análise de referências 01: Hims & Hers e Joi + Blokes

> Coleta feita em 28/11/2026. Os preços estão em dólar e valem para os EUA nessa data. Alguns vêm de promoção de Black Friday.
> **Convenção:** **[visto]** marca o que estava escrito ou aparecia na página citada. **[inferência]** marca a leitura do analista. Paleta e tipografia vêm dos estilos computados das páginas, pelo navegador. Os hex são conversões dos valores `rgb()` encontrados.

## Como as páginas foram acessadas (limitações)

- **hims.com e forhers.com:** o WebFetch e o `curl` receberam **HTTP 403**, porque a Cloudflare bloqueia robôs. Li as páginas no Chrome: a verificação da Cloudflare passou sozinha, sem nenhuma interação minha. Extraí o texto renderizado e os estilos computados.
- **`https://www.hims.com/how-it-works`** redireciona para `/weight-loss`. A Hims não tem mais uma página "como funciona" geral. As regras do funil vieram da central de ajuda (`support.hims.com`), lida pela API pública do Zendesk.
- **joiandblokes.com:** o WebFetch funcionou. Completei com o navegador para ver o visual e a loja.
- **Linktree (ChooseJoi e getblokes):** li pelo WebFetch. O conteúdo não traz cores nem fontes.
- **Não verifiquei:** o quiz completo da Hims depois da 1ª tela, o checkout e os preços da linha de menopausa da Hers, que não aparecem na página de categoria. Não respondi nenhum quiz.

---

## 1. Hims & Hers

### 1.1 Objetivo, conceito e posicionamento

- **[visto]** A Hims se define como "Men's Telehealth for Hair, ED, Weight Loss & Mental Health" (título da home, https://www.hims.com/).
- **[visto]** A tagline da home Hims é "Your best starts here". A da Hers é "The care you've always deserved" (https://www.forhers.com/).
- **[visto]** O app aparece como "All-new app, all you need. AI-powered, expert-led care. All in one seamless conversation." (home Hims e Hers). O aviso que acompanha: "AI responses in the Hims app are AI generated and do not constitute medical advice" (https://www.hims.com/weight-loss).
- **[visto]** Na definição da central de ajuda, é um "Telehealth service" que cobre saúde sexual, mental, cabelo, pele, perda de peso, testosterona, perimenopausa/menopausa e exames (https://support.hims.com/hc/en-us/articles/360032844051-How-does-this-work).
- **[visto]** As duas marcas pertencem à mesma empresa: "© 2026 Hims & Hers Health, Inc." e "HIMS, HERS, H, and HIMS & HERS are trademarks of Hims, Inc." (rodapé, https://www.hims.com/weight-loss). O rodapé da Hims tem o link "visit forhers.com".
- **[inferência]** O conceito é a **conveniência sem constrangimento**: 100% online, sem plano de saúde, envio discreto, sem fila de farmácia. Hoje o carro-chefe comercial é **GLP-1 (emagrecimento)**, que abre as duas homes. Depois vem uma vitrine de "otimização": Peptides+, exames de 130+ biomarcadores e idade biológica.

### 1.2 Design

**Paleta [visto, estilos computados]**

| Uso | Hims | Hers |
|---|---|---|
| Fundo neutro | `#F5F0E8` (bege), `#F8F4EF` (off-white), `#F0E5D2` (areia) | `#F2F9F3` e `#F5FAF6` (verde quase branco) |
| Texto | preto a 88% (`rgba(0,0,0,.88)`), marrom-escuro `#43211B` | azul-petróleo `#0C3041` |
| Escuros e botões | `#1B3745`, `#0A2633` (botão "Get started" de testosterona), `#334F5D` | `#0C3041` |
| Acentos | amarelo `#ECD880` / `#F0DF8B`, laranja `#FFC671` (faixa de weight loss), azul `#5C8CB5`, roxo nos gradientes de saúde mental | lima `#C5ED82` (faixas), verde-sálvia `#B4CDC4` |
| Faixa de anúncio no topo | verde-lima/amarela ("Peptides+ is here") | verde-lima |

- **[inferência]** As duas marcas usam **o mesmo template** e trocam a paleta. A Hims vai para tons quentes (marrom, bege, âmbar) e a Hers para verdes e lima. As homes têm a mesma estrutura, quase seção por seção.

**Tipografia [visto]:** uma família só, **CareSans**, proprietária e sem serifa humanista, em todo o site, mais "Roboto Mono" em detalhes pequenos. Os títulos são grandes, de peso regular, com **duas cores na mesma frase**: "Your best **starts here**", "Your weight loss **breakthrough is here**" (screenshots da home).

**Imagem [visto nos screenshots]:**
- Fotos de produto como objeto-herói: pílula Wegovy gigante, caneta, frasco âmbar de peptídeo com a marca, sobre gradientes quentes ou verdes.
- Retratos de pessoas reais, diversas, sorrindo, em close. Na página de testosterona aparecem homens de corpo atlético, sem cara de fisiculturista.
- Antes/depois de cabelo com marcação de mês ("Month 0 / Month 6").
- Saúde mental usa **ilustração abstrata** (círculos e ondas em gradiente roxo) e ícones de linha, sem fotos de pessoas tristes.
- Na Hers/menopausa, o herói é uma mulher de uns 50 anos surfando, cabelo grisalho, rindo (https://www.forhers.com/menopause).

**Tom de voz e exemplos de copy [visto]:**
- Hims (masculino, direto, com humor sexual): "Play on hard mode", "Be the guy who never skips the encore", "Let's get to the hard facts", "Get your edge back with testosterone treatment", "Test your T, boost your levels, optimize your output." (https://www.hims.com/, https://www.hims.com/erectile-dysfunction, https://www.hims.com/testosterone)
- Hims nos cards de categoria, com verbo de benefício: "Have better sex", "Regrow hair", "Boost testosterone", "Get a health check".
- Hers (acolhedor, validação emocional): "The symptoms are real, so is the solution", "You deserve to feel like you again", "It's not just hot flashes", "Losing your hair can feel like losing your identity", "What have you done for you lately?" (https://www.forhers.com/menopause, /mental-health, /hair-loss)
- Saúde mental (Hims): "Feel better soon.", "Let the pros make a plan.", "No phone calls, no waiting, no insurance providers—we're here whenever you're ready." (https://www.hims.com/mental-health)

**Componentes marcantes [visto]:**
- Grade de entrada da home: 2 cards grandes (emagrecimento e Peptides+) e 4 cards pequenos com objeto 3D e seta.
- Carrossel de produtos com selo ("New", "Most popular", "Works in days", "No needles", "Doubles free T"), princípio ativo, "From $X/mo" e link "Important safety information" em cada card.
- Tabela comparativa entre opções de tratamento (TRT injetável x enclomifeno: como age, como se toma, efeito na fertilidade, eficácia) em https://www.hims.com/testosterone.
- Mini-quiz embutido na página ("How would you like to enhance your sex life? Get hard / Last longer / Satisfy my partner / All of these"; na Hers, "What are your hair goals?").
- Checador de sintomas de 10 passos ("Could it be low T? Check your symptoms"), com o aviso: "not a medical assessment, and your responses will not be shared with a medical provider".
- Seção "Test 130+ biomarkers", com a lista de marcadores por sistema, e "Biological Age" na Hers.
- Seção de médicos com nome, cargo e foto ("Head of Weight Loss", "Chief Medical Officer, Hers").
- Captura de e-mail com material gratuito ("Unlock the free Guide to Protein for Weight Loss"; na Hers, "Balancing Your Hormones guide").
- Pop-up de entrada: "Do you have a treatment in mind already? GLP-1 pills / GLP-1 injections / I'd like a provider recommendation".

### 1.3 Layout e arquitetura de informação

**Home Hims, em ordem [visto, https://www.hims.com/]:**
1. Faixa de anúncio ("Peptides+ is here. Check it out")
2. Herói "Your best starts here" com a grade de 6 cards de categoria
3. Bloco de GLP-1 ("Lose up to 25% body weight with Wegovy") e a linha de GLP-1 com preços
4. App ("All-new app, all you need")
5. Saúde sexual ("Play on hard mode"), com produtos, mini-quiz e 4 depoimentos com idade
6. Testosterona ("Testosterone, built for you"), com produtos e o programa em 3 passos (medir, tratar, otimizar)
7. Peptides+, com produtos e "Find a fit for every focus"
8. Exames ("Get your labs. Go for your optimal."), com 130+ biomarcadores e rastreio de 50+ tipos de câncer
9. Equipe médica ("The best care by the best in medicine")
10. Captura de e-mail (guia gratuito)
11. Rodapé

A home Hers segue a mesma ordem. Cabelo entra no lugar de sexo e testosterona, e os médicos são outros (https://www.forhers.com/).

**Navegação [visto]:**
- No topo, só logo, "Log in" e menu hambúrguer.
- O menu da Hims lista: Weight Loss, Testosterone, Peptides+, Sexual Health, Hair Regrowth, Labs, Mental Health, Skin, Everyday Health, e depois "Top treatments".
- Dentro de uma categoria, o topo vira submenu próprio, como em Weight Loss: Treatment, Membership, Hims App, The Science, FAQs (https://www.hims.com/weight-loss).

**Rodapé [visto, https://www.hims.com/testosterone]:**
- Colunas Learn, Tools e Popular.
- Calculadoras de IMC, de "Low Testosterone", de calorias, de proteína e de água.
- Links para os medicamentos genéricos mais buscados.
- Selo LegitScript, "Telehealth Consent & Open Payments" e "Consumer Health Data Privacy Policy".

**CTAs [visto]:** "Get started", "See if I'm eligible", "See if treatment is right for me", "Find your Rx match", "Try a free assessment", "Begin free consult", "Start my labs". Quase sempre aparecem em par: primário escuro e secundário de contorno ("Get started" + "See if I'm eligible").

**Separação homem/mulher [visto]:** são **dois domínios e duas marcas** (hims.com e forhers.com), com o mesmo template, a mesma equipe médica compartilhada e a mesma central de ajuda. A ligação entre eles é só o link no rodapé.

**Prova social [visto]:**
- Depoimentos com nome e idade, com o aviso "Paid testimonial. Results have not been independently verified".
- Antes/depois por mês de uso.
- Estatística própria: "Over 90% of customer's hair loss improved or stabilized", baseada em dados autodeclarados de 2.846 clientes (https://www.forhers.com/hair-loss).
- Pesquisa de satisfação com 733 clientes (https://www.hims.com/erectile-dysfunction).
- Médicos com nome e cargo.

**FAQ [visto]:** fica no fim de cada página de categoria, com 4 a 12 perguntas. Exemplos: "Is insurance required?", "Do you take FSA and HSA?", "What if I'm already on a GLP-1 and want to switch to Hims?", "Why am I required to collect a blood sample?", "If eligible, how much does testosterone treatment cost?".

### 1.4 Regras de negócio

**Funil [visto]:**
- **Passo 1, intake.** "To begin, you will need to fill out an online intake form [...]. Depending on the state where you live, your consultation may be conducted asynchronously [...] In some states, a video visit with a healthcare provider is required" (https://support.hims.com/hc/en-us/articles/360032844051-How-does-this-work).
- **Passos 2 e 3.** O fluxo de disfunção erétil em 3 passos: "Take a free, online assessment" → "Connect with a provider" → "Get meds delivered. If prescribed, your treatment ships discreetly to your door, for free" (https://www.hims.com/erectile-dysfunction).
- **Menopausa (Hers), em 4 passos.** Online intake → Provider evaluation → Personalized plan → Ongoing support, com "unlimited online access to provider messaging, regular check-ins, and treatment adjustments" (https://www.forhers.com/menopause).
- **Quiz.** Uma pergunta por tela, com cards grandes de opção. A 1ª tela de emagrecimento pergunta "What's your weight loss goal?" (1–15 lbs / 16–50 / 51+ / Not sure). O aviso de privacidade: "Responses prior to account creation will not be used as part of your medical assessment" (https://www.hims.com/g/i/wm).

**Testosterona: regras mais duras [visto]:**
- Exige exame: "Labs and Rx required". O kit é coletado em casa (Tasso) e processado em laboratório CLIA (https://www.hims.com/testosterone).
- Exige **vídeo ao vivo**: "Some of our testosterone medications are controlled substances, so we require a live, face-to-face video visit [...] before any prescription can be written and any time your prescription changes". A 1ª consulta dura uns **20 min**, os retornos uns **10 min**, e "no phone or message-only visit option" (https://support.hims.com/hc/en-us/articles/57423128905883).
- O programa tem três etapas: medir (exame em casa), tratar (plano e dose com base no exame) e otimizar (exames **duas vezes por ano**).

**Preços e planos visíveis [visto]:** são **três lógicas de cobrança convivendo**.

| Linha | Assinatura de cuidado | Remédio |
|---|---|---|
| Emagrecimento | "Hims Weight Loss Membership": **$39 no 1º mês, depois $149/mês** | GLP-1 de $149/mês (Wegovy Pill) até $299/mês (Zepbound); Mounjaro a $1.899/mês |
| Testosterona e Peptides+ | **Care+, $49/mês** | TRT injetável manipulado desde $79/mês; Testosterone Rx+ (enclomifeno) desde $49/mês; Kyzatrex desde $179/mês; cipionato genérico desde $159/mês; peptídeos de $99 a $149/mês |
| Sexo, cabelo e saúde mental | não aparece uma assinatura de cuidado separada; o preço é por produto e plano | disfunção erétil a partir de $22/mês (genérico de Viagra); cabelo a partir de $15/mês; psiquiatria a partir de $49/mês |

- A frase que se repete: "Membership is billed separately and **does not include or guarantee a prescription**. Medication is not available without a membership" (https://www.hims.com/weight-loss).
- O Care+ inclui: "Provider diagnosis and prescription, 24/7 access to doctors and nurses, 2 lab tests per year, ongoing check-ins and dose adjustments, free and discreet shipping, monthly newsletter, exclusive community" (https://www.hims.com/testosterone).
- A assinatura de emagrecimento inclui: plano personalizado, mensagens 24/7, comunidade privada, descontos de parceiros (HelloFresh, MyFitnessPal, Ladder) e **balança inteligente** da Hims.
- Plano de saúde não é exigido. Aceitam FSA/HSA, que são contas de saúde americanas.

**Assinatura, cancelamento e reembolso [visto]:**
- Remédio com receita **exige assinatura** (https://support.hims.com/hc/en-us/articles/25010275531931).
- É preciso cancelar **até 48 h antes** do próximo pedido, pelo app ou pelo site (https://support.hims.com/hc/en-us/articles/360000962263).
- Cancelar o Care+ cancela os remédios ligados a ele. Cancelar só o remédio mantém o Care+ ativo e cobrado (https://support.hims.com/hc/en-us/articles/48319574248603).
- Reembolso: "we can't guarantee a refund once the pharmacy has processed your order" (https://support.hims.com/hc/en-us/articles/360031526911).
- Devolução: "we are unable to accommodate returns" (https://support.hims.com/hc/en-us/articles/13663699248283).

**Frete [visto]:**
- O site promete "Free and discreet shipping" (páginas de disfunção erétil e testosterona). A central de ajuda fala em "a standard fee of $5 for shipping" e não oferece envio expresso (https://support.hims.com/hc/en-us/articles/360032845651).
- **[inferência]** O frete é grátis em alguns planos e pago em outros. É uma inconsistência visível para o cliente.

**Elegibilidade [visto]:**
- Atende os 50 estados, mas "specific treatments may be limited to certain states" (https://support.hims.com/hc/en-us/articles/9586237484571).
- Tem operação no Reino Unido, Canadá, Austrália e Alemanha, com domínios próprios.

**Disclaimers legais [visto]:**
- São muito densos: notas de rodapé com †, §, ‡, * e ** em quase todo card.
- Exemplos: "Compounded drug products are not approved or evaluated for safety, effectiveness, or quality by the FDA", uso off-label explicado, "Individual results may vary", "Stopping treatment may result in weight regain", "Paid testimonial" e avisos de marca registrada (Novo Nordisk, Eli Lilly).

### 1.5 O que o RedePill deve copiar, adaptar e evitar

**Copiar**
1. **Separar "acompanhamento médico" de "remédio" e dizer isso na copy.** A frase "a assinatura não inclui nem garante prescrição" protege juridicamente e evita o cliente que se sente enganado quando o médico não prescreve. Encaixa no modelo do briefing: a mensalidade paga o médico e o copiloto, e o remédio é comprado na farmácia.
2. **Funil curto, uma pergunta por tela,** com o aviso de que as respostas antes do cadastro não entram no prontuário. Na prática, o quiz de marketing fica separado da anamnese médica, o que ajuda na LGPD e no CFM.
3. **Regra mais dura para hormônio.** Testosterona exige exame antes e consulta ao vivo. O RedePill pode fazer o mesmo por linha: assíncrono para cabelo e libido, vídeo para TRT e controlados. **[inferência]** A testosterona no Brasil está na lista C5 da Portaria 344/98 (receita de controle especial). Confirmar com a advogada (briefing, seção 11, itens 3 e 4).
4. **Cards de categoria com verbo de benefício** ("Recupere o cabelo", "Melhore a libido", "Teste sua testosterona"). É simples e fala com o público popular.
5. **Ferramentas grátis como isca de tráfego:** calculadora de IMC, "será que é testosterona baixa?", guia em PDF por e-mail. Funcionam com o conteúdo do Renato e com SEO.
6. **Equipe médica com nome, foto e registro.** No Brasil, mostrar o CRM e o diretor técnico médico, que provavelmente é obrigatório **[inferência]**.

**Adaptar**
1. **Uma assinatura só, não três.** A Hims tem "Membership", "Care+" e preço por produto. Isso explica o "achei o site deles confuso" do Helio. O RedePill deve ter um plano base com preço único e o que inclui em 4 ou 5 itens.
2. **Tom masculino.** O humor sexual da Hims ("hard mode", "never skips the encore") funciona com o público fitness, mas no Brasil esbarra nas regras de publicidade médica do CFM **[inferência, validar]**. Dá para manter a energia ("recupere sua disposição") sem trocadilho sexual.
3. **Tom feminino.** O "the symptoms are real" da Hers é ótimo para a mulher de 47 anos na perimenopausa do briefing. Adaptar: "Não é frescura. É hormônio."
4. **Mesmo template e paleta por público** é um bom atalho: um design system com dois temas de cor. A Hims usa tons sóbrios (bege e marrom), e o RedePill pode usar cores mais saturadas, na linha Fit Feed.
5. **Benefícios extras da assinatura** (descontos em parceiros, comunidade) viram, no Brasil, parcerias com academias e suplementos (Growth). É fase 2.

**Evitar**
1. **A home como vitrine de 15 SKUs com preço e nota de rodapé.** Ela fica pesada e confusa. O RedePill na V1 deve vender **o serviço** (médico + plano), não produtos.
2. **Inconsistências de política** (frete grátis x $5) e reembolso negado depois que a farmácia processa. Publicar uma regra única e clara.
3. **Visual "laboratório premium"** (bege, frasco âmbar, peptídeo, idade biológica, rastreio de câncer). Fala com quem quer longevidade de luxo, o contrário do "não luxo" do briefing.
4. **Depoimento pago com antes/depois.** No Brasil, a publicidade médica tem regras próprias (Res. CFM 2.336/2023) **[inferência, validar com a advogada]**.

---

## 2. Joi + Blokes

### 2.1 Objetivo, conceito e posicionamento

- **[visto]** A tagline é "You, but better." Subtítulo: "Hormone, weight loss, and longevity care for women and men." O título da página: "Personalized hormone & longevity care" (https://joiandblokes.com/).
- **[visto]** A missão: "We don't wait for you to get sick. Joi for women, Blokes for men — two brands, one standard of care."
- **[visto]** As duas submarcas têm promessa própria: "Joi — for her. Care that puts you first." e "Blokes — for him. Feel stronger. Live better."
- **[visto]** Outra frase de posicionamento: "Concierge care. Without the price tag."
- **[visto]** Os fundadores aparecem na seção de missão: Katy Whalen (Joi) e Josh Whalen (Blokes).
- **[visto]** Bio do Linktree da Joi: "Meet your new bff, Joi." (https://linktr.ee/ChooseJoi). Linktree da Blokes: "Modern Men's Health" (https://linktr.ee/getblokes).
- **[inferência]** O posicionamento é **hormônio e longevidade guiados por exame**: o exame é o produto de entrada e a prova de seriedade. Mira um público de renda mais alta que a Hims: peptídeos, rapamicina, NAD+, "Smart Supplements" personalizados por biomarcador.

### 2.2 Design

**Paleta [visto, estilos computados, https://joiandblokes.com/]**

| Uso | Cor |
|---|---|
| Texto principal | quase preto `#12100E` / `#101010` |
| Fundos | branco, `#F7F7F7`, creme `#F0EEEA` |
| Acento | **amarelo-limão neon `#E2FF00`**, na faixa de promoção e nos selos de desconto ("65% OFF") |
| Apoio | lavanda `#E9ECFB`, azul-marinho `#252B50` |
| Loja masculina | fundo **preto** com cards escuros e selos neon (https://joiandblokes.com/shop?gender=men) |

**Tipografia [visto]:**
- Uma sans grotesca de peso regular (400), em tamanhos enormes: o "You, but better." mede 136 px e os títulos "Joi — for her." e "Blokes — for him." medem 80 px.
- A fonte vem ofuscada pelo Next.js, com os nomes "body" e "display". A pilha cita "Schibsted Grotesk". Para detalhes há uma fonte monoespaçada ("STEP 1", "01 / 03").

**Imagem [visto nos screenshots]:**
- Fotografia editorial de retrato em close, com pele real e luz baixa. O herói mostra um homem e uma mulher lado a lado.
- A seção Joi traz um close de boca com cápsula transparente. A seção Blokes traz céu nublado azulado.
- Produtos em *mockup* clínico neutro: frasco branco com rótulo minimalista, bisnaga lilás, tubo de coleta de sangue.
- **[inferência]** A estética é editorial de moda e cosmético premium, no estilo Aesop/Glossier.

**Tom de voz [visto]:** é curto, confiante e informal.
- "You, but better."
- "Real people. Real results."
- "One price. Everything included."
- "Labs — if you want them."
- "Read before you start. (Or, you know, after.)" (loja)
- "Concierge care. Without the price tag."

**Componentes marcantes [visto]:**
- Alternador **Women | Men** fixo no topo.
- Linha de 6 "pílulas" de categoria sobre o herói, com miniatura de produto e seta: Hormone health, Weight loss, Lab tests, Longevity, Sexual health, Supplements.
- Etapas numeradas "01 / 03".
- Selo "LAB REQUIRED" nos cards de produto.
- Preço riscado com selo de desconto.
- Carrinho de compras: é um modelo de e-commerce, com "Checkout · $0 today".
- Barra de confiança: "4.5 out of 5 on Trustpilot", "95K served".

### 2.3 Layout e arquitetura de informação

**Home, em ordem [visto, https://joiandblokes.com/]:**
1. Faixa neon "Black Friday + Cyber Monday | Save Up to 65%"
2. Herói "You, but better." com Trustpilot, "95K served" e 6 categorias
3. "How it works" em 3 passos
4. "Joi — for her." com o carrossel de produtos femininos
5. "Blokes — for him." com o carrossel masculino
6. "Concierge care. Without the price tag." (passos 01–03 e "Want labs first? Choose a panel")
7. "Labs — if you want them." com os painéis
8. "Real people. Real results." com os depoimentos
9. Logos de imprensa (Men's Health, Esquire, Vogue, Forbes, goop e outros), lidos pelo WebFetch
10. "One price. Everything included." (assinatura de $0 e 4 profissionais)
11. Pesquisa ("We're not just following the science. We're advancing it."), com 2 estudos com a BYU
12. Missão e fundadores
13. FAQ ("Questions")
14. CTA final "Find your treatment." com "More energy. More confidence. More life."

**Navegação [visto]:** logo, Women, Men, conta, busca e carrinho. A loja filtra por gênero (`/shop?gender=men|women`) e por categoria (Hormone Health, Lab Tests, Longevity, Sexual Health, Supplements, Weight Loss). Na loja masculina vi 32 produtos.

**Separação homem/mulher [visto]:** **um domínio só**, com duas submarcas em seções e URLs próprias (`/shop/women/...`, `/shop/men/...`) e um Linktree para cada uma. Alguns produtos são comuns às duas (GLP-1, Sermorelin, NAD+, exames).

**Linktree, como funil de redes sociais [visto]:**
- **Joi:** começa pela campanha de Black Friday ("Allow us to reintroduce ourselves"), segue com produtos em destaque com preço (creme GHK-Cu $199, BHRT $59, Smart Supplements $149) e depois "Start Here" (exames), exame em casa, longevidade, libido, skincare, "(Peri) Menopause Care", "Schedule A Consultation" e login do portal.
- **Blokes:** exame em casa, exames diagnósticos, suplementos, TRT, "The Mood" (libido), um artigo do Journal sobre sono, agendamento e portal. Também cita um podcast: "We Didn't Know It Was Hormones".
- Todos os links levam a etiqueta `?rs=Referral&rn=ig`, que rastreia a origem Instagram.

**Prova social [visto]:**
- Trustpilot 4,5 (1.436 avaliações) e "95K served".
- Logos de imprensa.
- Depoimentos que elogiam a **ausência de pressão para comprar**, como Jason K. e JJW (https://joiandblokes.com/shop/men/hormone-health/testosterone-replacement-therapy/).
- Estudos observacionais próprios com a BYU, por exemplo 332 mulheres: 89,7% relatam melhora na qualidade de vida e 84,3% mais energia. O site admite: retrospectivo, autodeclarado, sem grupo controle (https://joiandblokes.com/shop/women/hormone-health/hrt).

**FAQ da home [visto]:** plano de saúde, necessidade de exames, assinatura, quem são os clínicos, estados atendidos, de onde vem o remédio, cancelamento.

### 2.4 Regras de negócio

**Funil [visto]:**
- Home: "Answer a few questions online, with no appointment needed. Labs are optional" → "A clinician licensed in your state reviews your intake and writes your plan" → "Treatment ships to your door, and your care team stays with you from there".
- HRT feminina: "Take the 2-minute quiz" → recomendações → "Meet with a hormone-trained clinician **if needed**" → entrega (https://joiandblokes.com/shop/women/hormone-health/hrt).

**Síncrono ou assíncrono [visto]:**
- Na maioria dos casos é **assíncrono** (avaliação online).
- **Testosterona, para homem e para mulher, exige exame e consulta síncrona.** A consulta dura uns **30 min**. Exame e consulta se repetem em 6 semanas e depois a cada 6 meses (páginas de TRT e HRT).

**Exames e biomarcadores [visto]:**
- Complete Hormone Panel, com 56 biomarcadores: de $149 por **$52** na promoção.
- Advanced Panel, com 71 biomarcadores: de $399 por $140.
- Comprehensive Panel: de $699 por $245.
- Kit de coleta em casa (dispositivo no braço): a partir de $138.
- Teste de microbioma: $249, com 30 min de consulta com coach.
- Resultado em 7 a 14 dias. "You keep your lab results" (página de TRT).
- **[inferência]** O exame barato é o **produto de entrada (tripwire)**, a única cobrança antes da aprovação médica.

**Preços e planos [visto]:**
- **Assinatura de $0: "You only pay for treatment"** (home).
- TRT masculina:
  - $52 no dia (exame).
  - Depois, plano de 3 meses a $149/mês ($447), de 6 meses a $129/mês ($774) ou anual a $99/mês ($1.188).
  - Os planos incluem remédio, 2 exames e 2 consultas por ano.
  - Na loja, durante a promoção: "$119/mo first 90 days".
- Testosterona feminina: $99/mês, cobrada por trimestre ($297).
- Estrogênio a partir de $49/mês; progesterona a partir de $34/mês.
- GLP-1 a partir de $129/mês.

**Cancelamento e reembolso [visto]:**
- "Cancel anytime, no further charges". O cancelamento vale no fim do período pago, e períodos parciais não são reembolsados.
- Remédio já enviado e exame comprado não têm reembolso.
- **Se o clínico não indicar tratamento, o cliente é reembolsado** (FAQ da home).

**Frete [visto]:**
- Grátis para estrogênio e progesterona (página de HRT).
- A landing de Black Friday lista "free shipping" (https://joiandblokes.com/bfcm-a).
- Envio só dentro dos EUA.

**Elegibilidade [visto]:**
- A maioria dos tratamentos não está disponível no Mississippi.
- Testosterona só em 34 estados. A página lista 16 estados excluídos.
- Exame com preço diferente em NY e NJ.
- O site diz que TRT é "never for athletic, cosmetic, or performance use" e só vale para testosterona baixa confirmada em exame.

**Disclaimers [visto]:**
- "Compounded medications are not FDA-approved."
- "Product images are illustrative."
- "Lab results are not a diagnosis."
- "Not every request is approved."
- "Some materials may be AI-generated or enhanced, or may feature models rather than patients" (página de HRT).
- Promoção:
  - A trava de preço vale só para cliente novo.
  - A trava cai se o plano for cancelado.
  - A "GLP-1 Care Warranty" exige perder 15% do peso em 6 meses (https://joiandblokes.com/bfcm-a).
- **[visto]** A landing de Black Friday se contradiz: trava o preço "by Nov 30", mas o FAQ diz que os preços valem "through Jan 31".

### 2.5 O que o RedePill deve copiar, adaptar e evitar

**Copiar**
1. **Um domínio com duas portas (Ele | Ela)** e alternador fixo no topo. É mais barato e mais rápido que dois sites para lançar em dezembro, e atende o "mesma plataforma, comunicação diferente" do briefing. Os Linktrees separados por submarca servem de modelo para os perfis de Instagram.
2. **"Se o médico não indicar tratamento, você recebe seu dinheiro de volta."** É a garantia que derruba a objeção "vou pagar e não vou receber receita". A Brello usa a mesma lógica (veja `00-referencias-whatsapp.md`, item 16).
3. **Exame como porta de entrada para hormônio,** com selo "EXAME OBRIGATÓRIO" no card. Transmite seriedade e se alinha ao risco jurídico de anabolizante (briefing, seção 11.3). A frase "never for athletic, cosmetic, or performance use" é quase a regra da Res. CFM 2.333/2023. O RedePill vai precisar de algo equivalente e muito claro.
4. **Copy curta e confiante** ("Você, só que melhor." / "Um preço. Tudo incluído.") e o FAQ sobre plano de saúde ("não precisa de convênio").
5. **Prova social de "sem empurrar produto".** Para o público popular desconfiado, "o médico não me empurrou nada" vale mais que antes/depois.

**Adaptar**
1. **Plano com desconto por permanência** (trimestral, semestral, anual) para reduzir churn e financiar o CAC. O RedePill pode ter mensal R$ X e anual com desconto **[inferência]**.
2. **Neon `#E2FF00`** é um ótimo acento fitness e popular (lembra Growth e academia). Usar em fundo claro e colorido, não no preto editorial.
3. **Estudos próprios** viram, no RedePill, dados agregados do copiloto ("X% relataram melhora no sono em 90 dias") depois de tracionar, sempre com metodologia explícita.

**Evitar**
1. **"Assinatura $0, pague só o tratamento".** Esse modelo depende de lucrar com a venda do remédio, e no Brasil isso esbarra no Código de Ética Médica e no problema do rebate (briefing, seção 11.5). Para a V1, o modelo da Hims (pagar pelo cuidado médico) é mais seguro **[inferência, validar]**.
2. **Catálogo de longevidade sem base forte:** rapamicina, VIP, NAD+, oxitocina "the love drug", suplementos "personalizados por biomarcador". Afasta o público popular, aumenta o risco regulatório e dilui o foco.
3. **Estética escura, editorial e luxuosa:** loja preta, retrato com pouca luz, tipografia gigante fina. É o oposto do "acessível, colorido, não luxo".
4. **Promoção agressiva com regras contraditórias** (65% off, prazos conflitantes, garantia de GLP-1 condicionada a 15% de perda de peso). Fere a confiança e, no Brasil, o CDC **[inferência]**.

---

## 3. Comparativo rápido

| Tema | Hims & Hers | Joi + Blokes | Sugestão RedePill |
|---|---|---|---|
| Homem/mulher | 2 domínios, 2 marcas, mesmo template | 1 domínio, 2 submarcas, alternador | 1 domínio, 2 temas de cor, alternador Ele/Ela |
| Cobrança | Assinatura de cuidado + remédio separado (3 esquemas) | Assinatura de $0, paga o tratamento (com remédio incluído) | 1 assinatura de cuidado médico; remédio fora (V1) |
| Consulta | Assíncrona por padrão; vídeo onde o estado exige e sempre para testosterona controlada | Assíncrona; síncrona de ~30 min para testosterona | Assíncrona com copiloto; vídeo para hormônio e controlados (validar com a advogada) |
| Exame | Kit em casa, 2 por ano no Care+ | Painel de $52 como entrada, retestes com 6 semanas e a cada 6 meses | Exame obrigatório para TRT, com laboratório parceiro (fase 2) |
| Garantia | Sem reembolso depois de a farmácia processar | Reembolso se o médico não indicar | Reembolso se o médico não indicar |
| Visual | Tons quentes/verdes sóbrios, fotos de produto, CareSans | Editorial preto/branco + neon | Colorido e acessível; neon só como acento |
| Tom | Ele: humor sexual; Ela: acolhimento | Curto, confiante, "concierge" | Ele: direto e motivador, sem trocadilho; Ela: "não é frescura" |
