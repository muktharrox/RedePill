# 03. Modelo assíncrono, funil por quiz e IA médica: Brello, Form Health e Doctronic

> Análise das referências 15, 16 e 20 de [00-referencias-whatsapp.md](../00-referencias-whatsapp.md), lidas em 28/11/2026.
> **Convenção:** **[Fato]** é o que está na fonte citada. **[Inferência]** é leitura minha, a validar. Quando a fonte não traz um dado, isso aparece como "não informado".

## Status de acesso às fontes

| # | Referência | Acesso | Observação |
|---|---|---|---|
| 16 | Brello Health | OK | Home, /start-wellness (planos), /faq e /about-us pelo WebFetch. Cores e fontes lidas do CSS pelo navegador. Central de ajuda (Intercom) lida artigo por artigo. A página de termos (/terms) redireciona para a home, então **termos de uso e consentimento de telessaúde não foram lidos** |
| 15 | Form Health | **Parcial** | Home, /how-it-works e /faqs pelo WebFetch. O quiz (/quiz) é um app JavaScript que carrega um iframe (`join.formhealth.co/flow/onboarding`). **Só a 1ª tela foi mapeada.** Para passar dela é preciso digitar nome e sobrenome e enviar o formulário, o que eu não fiz sem autorização. Uma leitura da configuração do fluxo pela API do site foi bloqueada pelo classificador de permissões e não foi contornada |
| 20 | Doctronic | OK (pelo navegador) | O WebFetch recebe HTTP 403. Li no navegador a home, /resource-center (FAQ completa), /telehealth, /online-treatment/ed-treatment-online e a tela inicial do /chat. **Não iniciei uma conversa com a IA** |

---

## Os 3 achados mais úteis para o RedePill

1. **O assíncrono da Brello funciona porque o médico só diz "sim" ou "não" e a promessa de reembolso tira o risco do paciente.** O paciente escolhe o plano, paga e só depois preenche a anamnese. Também envia documento de identidade e, se já usa o remédio, a receita ou a foto dos frascos. Um profissional revisa e aprova ou recusa. Se recusa, devolve 100%. Não aparece vídeo em nenhuma página, e os depoimentos falam em aprovação "no mesmo dia" e "em menos de 24 horas". Há indício de que o cartão é só pré-autorizado: um pedido incompleto é cancelado e o valor é "liberado" após 7 dias. É o fluxo mais próximo da meta de 1 médico para 1.500 a 2.000 pacientes. Fontes: [home](https://www.brellohealth.com/), [central de ajuda](https://intercom.help/brello-health/en/articles/11570744-understanding-your-approval-process-what-happens-next), [motivos de recusa](https://intercom.help/brello-health/en/articles/11570977-why-your-order-was-not-approved-possible-reasons).
2. **A Doctronic é o modelo mais claro do "copiloto": a IA faz a anamnese e entrega ao médico uma nota SOAP.** O paciente **não pode pular a IA** ("Can I Skip The AI And Just See A Doctor? No"). A conversa vira um resumo estruturado (nota SOAP: Subjetivo, Objetivo, Avaliação, Plano), e o médico já entra na consulta com o caso preparado. É isso que dá fila média de ~5 min e consulta a US$ 39. **Mas a Doctronic mostra ao paciente "diagnósticos possíveis com probabilidades e planos de tratamento".** No Brasil isso esbarra na Res. CFM 2.454/2026, que proíbe delegar à IA a comunicação de diagnóstico ou de decisão terapêutica. O RedePill deve copiar o bastidor (IA prepara e o médico decide), não a vitrine ("AI doctor"). Fontes: [resource center](https://www.doctronic.ai/resource-center/), [CFM](https://portal.cfm.org.br/noticias/cfm-normatiza-uso-da-ia-na-medicina).
3. **Elegibilidade explícita e precoce filtra o funil e protege o médico.** A Form Health publica a regra: 18 anos ou mais, IMC ≥ 30 (ou ≥ 27 com comorbidade ligada ao peso) e consulta com o médico de família nos últimos 12 meses. A 1ª tela do quiz pede nome e a **motivação principal** (5 opções em botões-pílula), antes de qualquer dado clínico. A anamnese padrão do RedePill pode seguir essa lógica: objetivo primeiro, depois critérios de exclusão por pilar, com recusa educada e encaminhamento logo cedo, e só no fim os dados que o médico precisa. Fontes: [FAQ](https://www.formhealth.co/faqs), [quiz](https://join.formhealth.co/flow/onboarding).

---

## 1. Brello Health

URL principal: https://www.brellohealth.com/ (todas as citações desta seção vêm daqui, salvo indicação)

### 1.1 Objetivo e conceito
- **[Fato]** "Brello Health connects you with healthcare providers for wellness medications" ([about-us](https://www.brellohealth.com/about-us)). A Brello se posiciona como **conectora**, não como clínica. O título da home é "Begin your health journey with Brello". A oferta principal é "GLP-1 plans for less than $6/day* (if approved)".
- **[Fato]** O portfólio é de **manipulados** de farmácia 503A dos EUA: tirzepatida, semaglutida, NAD+, sermorelina, MICC e glutationa, além de combos de "longevidade" ([/start-wellness](https://www.brellohealth.com/start-wellness)).
- **[Fato]** A campanha atual usa uma celebridade: "Niecy Nash-Betts is Fierce & Fabulous on Brello®".
- **[Fato]** Os valores são "Education, Empathy, Empowerment". A visão é "a world where wellness is attainable for all" ([about-us](https://www.brellohealth.com/about-us)).
- **[Inferência]** É o modelo "Hims & Hers do GLP-1 manipulado", com foco em público feminino de meia-idade e classe média nos EUA. O tom e o público combinam com a linha feminina do RedePill (mulher de 47 anos na perimenopausa).

### 1.2 Design
- **Paleta [Fato, lida do CSS no navegador]:**
  - Roxo profundo `#1F0159` / `#1F0A59` / `#1C0255` (marca, títulos, botão "Telehealth Login")
  - Lavanda clara `#F7F4FF` / `#F2EDFF` (fundos de seção)
  - Hero em gradiente lilás/rosa (visto em screenshot)
  - Amarelo-limão `#F7F7A8` / `#F9F8A2` (botões de CTA, como "Choose Your Plan →" e "Explore Medications", e a faixa do topo)
  - Creme `#FEFBF4` (texto sobre fundo escuro e fundos)
  - Texto `#333333`; roxos acinzentados `#6E6090`, `#584777` e `#7A6E96` (texto secundário)
  - Verde `#00B67A` (é o do widget Trustpilot, não da marca)
- **Tipografia [Fato]:** **DM Sans** no corpo, **Plus Jakarta Sans** nos títulos (H1 com 40px) e **Hanken Grotesk** em elementos de apoio. Todas são sans-serif geométricas gratuitas do Google Fonts.
- **Imagens [Fato]:** foto de celebridade no hero, com fundo de estúdio lilás. Há cards de produto com frasco/caneta e depoimentos com nome e inicial ("Yvonne M.", "Rachel C.").
- **Tom de voz [Fato]:** caloroso, de "família" e "jornada". Exemplos: "Take the First Step →", "This health journey is yours, but you don't have to walk it alone", "We care about your journey". Todo benefício vem com "(if approved)".
- **Componentes marcantes [Fato]:** faixa de horário de atendimento no topo; logo minúsculo em serifa ("brello"); botão-pílula amarelo; faixa de números abaixo do hero (80.000+ membros, 3 a 5 dias úteis de envio, Trustpilot 4,3); cards de remédio com preço riscado; processo em 4 passos numerados (01 a 04).
- **[Inferência]** É a referência visual mais próxima da direção do RedePill (colorida, acessível, não luxo). O par roxo profundo + amarelo-limão tem alto contraste e é "pop" sem parecer farmácia. Serve de referência para a linha feminina.

### 1.3 Layout e arquitetura de informação (home, em ordem)
1. Faixa de aviso (horário de atendimento e telefone 1-888-BRELLO-1)
2. Menu: My Account · Explore Medications · Explore Bundles · Resources · Contact Us · About Us · **Telehealth Login** · **Explore Medications/Let's Get Started**
3. Hero com celebridade + "GLP-1 plans for less than $6/day*" + CTA "Choose Your Plan →"
4. Números: 80.000+ membros ativos, envio em 3 a 5 dias úteis (se aprovado), Trustpilot 4,3 com 4.000+ avaliações
5. "As seen in": Good Housekeeping, People, KTLA 5 e outros
6. Benefícios da plataforma: app, farmácia 503A nos EUA, 100% online, preço transparente, comunidade no Facebook, aulas de fitness
7. "Our Wellness Medications" (6 cards com preço)
8. "Longevity Protocols" (3 combos)
9. "Straightforward 100% online process" (4 passos)
10. Depoimentos ("Why 80,000 active members chose Brello for a fresh start")
11. "What makes Brello different": "Included in every plan (if approved)"
12. "Refer a friend, get $25!"
13. FAQ
- **CTAs [Fato]:** "Choose Your Plan →", "Explore Plans", "See If You Qualify", "Take the First Step →", "Start your health journey", "Let's Get Started".

### 1.4 Regras de negócio

**Fluxo (como está no site hoje) [Fato]** ([home](https://www.brellohealth.com/), [/start-wellness](https://www.brellohealth.com/start-wellness)):
1. **Select Your Plan:** "Click 'See If You Qualify' and purchase your plan. After checkout, you'll complete an online intake form."
2. **Provider Review:** "A healthcare provider will review your information to determine if the plan is appropriate for you."
3. **Ships to Your Door:** "If Approved, your kit ships to your doorstep. Not approved? You'll receive a full refund."
4. **Ongoing Support:** "You can always reach out if you need guidance or support."

> **Diferença em relação ao print do Renato:** no print, o passo 1 era "Submit your intake form". No site atual, o passo 1 é **escolher e pagar o plano**, e a anamnese vem depois do checkout. A garantia "não aprovado = reembolso total" continua.

**O que o paciente envia para a revisão [Fato]** ([como ser aprovado](https://intercom.help/brello-health/en/articles/11570828-how-to-get-approved-by-a-healthcare-provider), [processo de aprovação](https://intercom.help/brello-health/en/articles/11570744-understanding-your-approval-process-what-happens-next)):
- questionários clínicos completos ("health history, current needs, and goals");
- documento de identidade, para verificar quem é o paciente;
- se já faz o tratamento: a receita atual ou "a clear photo of the vials".

**As perguntas da anamnese não estão públicas.** Elas ficam depois do checkout. A BMI mínima, a idade e as contraindicações também não aparecem em nenhuma página lida.

**Por que um pedido é recusado [Fato]** ([motivos de recusa](https://intercom.help/brello-health/en/articles/11570977-why-your-order-was-not-approved-possible-reasons)):
- questionário incompleto;
- histórico médico ("not the right fit for you due to your medical history");
- documento ausente ou ilegível;
- pagamento não concluído dentro da "7-day authorization period" (o valor é liberado).

**Revisão síncrona ou assíncrona?**
- **[Fato]** Nenhuma página lida menciona vídeo, telefone ou horário de consulta. O canal com o profissional é o "Clinical Chat", no Message Center do portal, e um telefone de suporte clínico ([contato com o profissional](https://intercom.help/brello-health/en/articles/11570917-how-to-reach-out-to-the-healthcare-provider)). Os depoimentos dizem "approved me within the same day" e "I was approved in under 24 hours".
- **[Fato]** As páginas lidas não citam o grupo médico, as credenciais dos profissionais (MD/NP) nem o prazo da revisão.
- **[Inferência]** Tudo indica revisão **assíncrona** (o profissional lê o formulário e aprova), o que confirma a descrição do Renato. A garantia de reembolso é o que torna aceitável pagar antes de ser avaliado.
- **[Inferência]** A "7-day authorization period" sugere que o cartão é pré-autorizado no checkout e só cobrado de fato depois. Se for isso, o "reembolso total" é, na prática, um estorno de pré-autorização.

**Papel da IA [Fato]:** não há menção a IA em nenhuma página lida.

**Preços [Fato]** ([/start-wellness](https://www.brellohealth.com/start-wellness)). Valores mensais equivalentes; a cobrança é a cada 11 semanas:

| Plano | Mensal | Cobrança a cada 11 semanas |
|---|---|---|
| Semaglutida manipulada | US$ 133 | US$ 399 |
| Tirzepatida manipulada | US$ 166 | US$ 499 |
| Glutationa | US$ 79 | US$ 239 |
| MICC | US$ 83 | US$ 249 |
| NAD+ | US$ 99 | US$ 297 |
| Sermorelina | US$ 116 | US$ 349 |
| Midlife Thrive (sermorelina + NAD+) | US$ 183 | US$ 549 |
| Empowered+ (GLP-1 + NAD+) | US$ 199 a 233 | US$ 598 a 698 |
| Vitality+ Longevity Stack | US$ 299 a 332 | US$ 897 a 997 |

- **[Fato]** O plano **inclui o remédio**, as seringas, as aulas (Brello Rise), o app, a comunidade privada no Facebook e embalagem discreta.
- **[Fato]** "All plans require a 3-month minimum commitment and automatically renew every 11 weeks [...] until cancelled."
- **[Fato]** Há uma "$50 professional service fee", devolvida se não houver aprovação e retida em cancelamentos depois da receita emitida.

**Entrega [Fato]:**
- A home e o FAQ falam em 3 a 5 dias úteis depois da aprovação ([FAQ](https://www.brellohealth.com/faq)).
- A central de ajuda fala em **5 a 7 dias úteis para manipular**, e o envio vem depois disso ([processo de aprovação](https://intercom.help/brello-health/en/articles/11570744-understanding-your-approval-process-what-happens-next)).
- O plano de 6 meses chega em 2 remessas. A Califórnia recebe em 3 remessas mensais, com envio refrigerado.
- **[Inferência]** Os "2 a 3 dias úteis" citados pelo Renato não aparecem no site. O prazo real, somando manipulação e envio, tende a ficar entre 1 e 2 semanas.

**Reembolso e cancelamento [Fato]** ([FAQ](https://www.brellohealth.com/faq)):
- Paciente não aprovado: reembolso total, inclusive dos US$ 50.
- Renovação não aprovada: reembolso total da renovação.
- Cancelamento depois da receita: devolve o total menos US$ 50, se o pedido chegar até 19h (horário central dos EUA) do dia útil seguinte ao aviso de receita emitida e antes de "Fulfillment Complete".
- Problema na entrega: avisar em até 48h.
- O plano pode ser pausado. Na volta, o profissional decide a dose de reinício.
- "Brello Transfer Protection": quem migra de outra empresa recebe reembolso se o profissional não mantiver a dose atual.

**Ressalvas legais [Fato]:** "Compounded drug products are not FDA-approved, and the FDA does not evaluate their safety, effectiveness, or quality." Há também os avisos "informational purposes only" e "valid prescription required", e o "(if approved)" em toda promessa.

**Prova social [Fato]:** 80.000+ membros ativos, Trustpilot 4,3 (4.000+ avaliações), imprensa, celebridade e indicação com crédito de US$ 25 (só para membros ativos).

### 1.5 O que o RedePill deve copiar, adaptar e evitar

**Copiar**
- **"Não aprovado = dinheiro de volta"** como argumento central. Isso elimina o risco percebido de pagar antes de ver o médico.
- **Pré-autorização no cartão** (ou Pix devolvido automaticamente), com captura só depois da aprovação médica. **[Inferência]** No Brasil, isso reduz chargeback e reclamações no Reclame Aqui.
- **"Se aprovado" em toda promessa** de tratamento. Isso deixa claro que a decisão é do médico.
- **Lista de motivos de recusa** publicada, para baixar o suporte e a frustração.
- **Upload da receita atual ou foto do frasco** para quem já faz o tratamento. Isso acelera a revisão e é a porta de entrada de quem hoje compra no mercado paralelo.
- **Comunidade + aulas** como valor agregado barato. Combina com o Fit Feed e com o Renato como rosto da marca.
- **Faixa de números logo abaixo do hero** e o passo a passo em 4 etapas numeradas.

**Adaptar**
- **A ordem pagar → anamnese.** **[Inferência]** No Brasil, a ordem "anamnese → pré-aprovação pelo copiloto → pagamento → revisão médica" tende a converter melhor e evita estornos. Vale testar as duas (teste A/B).
- **A revisão assíncrona.** O art. 2º da Res. CFM 2.314/2022 permite telemedicina "off-line (assíncrona)" ([CFM](https://portal.cfm.org.br/noticias/apos-amplo-debate-cfm-regulamenta-pratica-da-telemedicina-no-brasil/)). **Mas ainda não está respondido se um formulário sem contato síncrono vale como teleconsulta para prescrever, sobretudo controlados.** É a pergunta 1 da seção 11 do briefing, e precisa de parecer da advogada antes de virar fluxo. Alternativa segura: começar com revisão assíncrona e **chat assíncrono obrigatório** do médico com o paciente (como o "Clinical Chat" da Brello), com vídeo quando o médico pedir.
- **Plano com remédio incluso.** O RedePill não deve vender o remédio na V1 (riscos de rebate e de vínculo com farmácia: pergunta 5 da seção 11). A mensalidade cobre consulta e acompanhamento. O remédio vai para a farmácia que o paciente escolher.

**Evitar**
- **Fidelidade mínima de 3 meses com renovação automática a cada 11 semanas.** **[Inferência]** No Brasil, isso tende a gerar reclamação e questionamento pelo Código de Defesa do Consumidor. É melhor mensal, cancelável no app.
- **Celebridade "tomando" o remédio no anúncio.** **[Inferência]** A publicidade de medicamento de prescrição ao público é restrita pela ANVISA, e a publicidade médica tem regras do CFM. Validar com a advogada antes de qualquer campanha com influenciador associada a remédio.
- **Vender manipulado "de longevidade" (NAD+, sermorelina, glutationa)** sem evidência forte. Isso posiciona a marca em "wellness" de baixa evidência e aumenta o risco regulatório.

---

## 2. Form Health

URLs: https://www.formhealth.co/ , /start-quiz, /quiz, /how-it-works, /faqs (as citações desta seção vêm delas, salvo indicação)

### 2.1 Objetivo e conceito
- **[Fato]** "Online Medical Weight Loss Clinic". O título da home é "Work 1:1 with an expert Care Team". O cuidado é liderado por médico certificado pelo American Board of Obesity Medicine (ABOM) ou endocrinologista, com nutricionista e outros profissionais de saúde ([home](https://www.formhealth.co/)).
- **[Fato]** O posicionamento é clínico: "The leader in integrated obesity and cardiometabolic care". O remédio é só uma parte do plano ("FDA-approved weight loss medication may be prescribed if appropriate").
- **[Fato]** A empresa tem um lado B2B forte: empregadores, planos de saúde e consultores ("Form is the only solution that combines expert obesity and cardiometabolic care with every GLP-1 Rx acquisition pathway").
- **[Inferência]** É o oposto da Brello: consulta síncrona, plano de saúde, remédio aprovado pelo FDA e foco em desfecho clínico. Para o RedePill, é referência de **funil e de credibilidade**, não de modelo de custo.

### 2.2 Design
- **Paleta [Fato, CSS]:** laranja da marca `#FE4700` (logo, botões, destaques), quase-preto quente `#1C1716` (texto), fundos creme `#FFF6E2` / `#FFFCF6` e cinzas claros `#F9F9F9` / `#D6D6D6`.
- **Tipografia [Fato]:** **Archia** nos títulos (é paga) e **DM Sans** no corpo e nos botões do quiz.
- **Imagens [Fato, screenshot]:** ilustração plana de uma família diversa caminhando, com cards de dado flutuando ("16% average weight loss at 18 months", "↓2.8 Mean Hemoglobin A1c").
- **Tom [Fato]:** clínico e acolhedor, com desfecho em número: "Patients lose an average of 16% of their body weight at 18 months". Depoimento: "I lost 45 pounds in six months, but it's more than that."
- **Componentes do quiz [Fato, CSS]:** opções em **botão-pílula** (raio de 32px, borda `#1C1716`, fundo branco, DM Sans bold 16px). O botão "Next" fica cinza `#BBB9B9` até haver resposta. Título "Welcome!" em Archia bold 24px. Coluna estreita e centralizada, sem distração.
- **Selos [Fato]:** HIPAA, SOC 2 Type II, LegitScript e Trustpilot.

### 2.3 Layout e arquitetura de informação
- **Home, em ordem [Fato]:** hero com CTA "Get Started" → números de desfecho (16% e 2,8 de A1c) → bloco para empregadores → "The leader in integrated obesity and cardiometabolic care" (atendimento individual, plano personalizado, app) → convênios aceitos ("covered by national health insurance plans, including Medicare") → depoimentos → bloco para organizações → rodapé. A home **não mostra preço nem FAQ**.
- **/how-it-works [Fato]:** 4 etapas: Get Started (cadastro, app e agendamento das primeiras consultas por vídeo) → Develop Your Plan (1ª consulta por vídeo e plano) → Make Progress (consultas regulares + mensagens) → Achieve Your Healthier Future.
- **/start-quiz [Fato]:** "Take our 3 minute quiz to see if Form Health is right for you." / "Answer a few simple questions to begin your health journey." CTA: "Take the Quiz".
- **Rodapé jurídico [Fato]:** "All medical services are provided by Form Health Associates (MA) P.C., [...] Healthy Life Physicians Group [...] for Form Health Inc." Há links para Informed Consent, California Patients e Florida Patients.

### 2.4 Regras de negócio

**Quiz de elegibilidade: o que foi visto [Fato]** ([quiz](https://join.formhealth.co/flow/onboarding), carregado em iframe por https://www.formhealth.co/quiz)

Tela 1, "Welcome!":
- Aviso: "For the best experience, we suggest using a personal device. Work devices and network restrictions can sometimes block parts of Form Health from working properly."
- Campos: **First name** e **Last name**
- Pergunta: **"What is your top motivation for joining Form Health?"** (escolha única)
  1. I want to lose weight and keep it off
  2. I have already lost weight, and want to maintain the weight loss
  3. I want support on my chronic health conditions (eg diabetes, prediabetes, high blood pressure, cholesterol)
  4. I want better support around lifestyle and behavior changes
  5. I want to be proactive about my long-term health
- Botão: **Next** (desativado até haver resposta)

**As telas seguintes não foram vistas.** Para avançar seria preciso digitar um nome e enviar o formulário (ver o status de acesso).

**Critérios de elegibilidade publicados [Fato]** ([FAQ](https://www.formhealth.co/faqs)):
- "You must be 18 years of age or older."
- "You must have a BMI of 30+ or 27+ with weight-related health risks" (exemplos: diabetes tipo 2, colesterol alto, hipertensão).
- "You must have a Primary Care Physician and have visited them within the last 12 months."
- Algumas condições médicas são incompatíveis com o programa e são revistas na inscrição (a lista não é publicada).
- Depois da inscrição, o paciente assina uma autorização para a Form obter o prontuário do médico de família (segundo a página de FAQ encontrada por busca em https://www.formhealth.co/faq).

**[Inferência] Sequência provável do quiz**, deduzida dos critérios acima e **não observada**: data de nascimento, estado de residência, altura e peso (com cálculo de IMC), comorbidades, médico de família, convênio, e-mail e telefone. A URL `flow-api/client/Formhealth/deployment/...` sugere que o quiz é feito numa ferramenta de formulários com lógica condicional (estilo Formsort), e não programado à mão.

**Consulta [Fato]:** síncrona. "Monthly video visits with your Form clinician and Registered Dietitian", com chat no app entre as consultas. Não há modalidade assíncrona.

**Papel da IA [Fato]:** não há menção a IA nas páginas lidas.

**Preço [Fato]:** convênio (inclusive Medicare), com coparticipação; ou plano particular de **US$ 299/mês**, que cobre consultas, nutricionista, mensagens ilimitadas e o app. **Exames e remédios são cobrados à parte.** O valor pode ser pago com HSA/FSA.

**Entrega [Fato]:** a Form não entrega remédio. A receita vai para a farmácia, e o custo depende do convênio.

**Cancelamento [Fato]:** "You can cancel your Form Health membership at any time", com "transition plan". O FAQ não fala de reembolso.

**Ressalvas [Fato]:** "Form only prescribes FDA-approved medications." / "Safe use of weight loss medication requires regular medical monitoring, so active participation in our program is essential."

### 2.5 O que o RedePill deve copiar, adaptar e evitar

**Copiar**
- **Abrir o quiz pela motivação, não pela doença.** É acolhedor, segmenta desde a 1ª tela e já alimenta o copiloto com o objetivo do paciente. No RedePill, as opções podem ser os pilares em linguagem de paciente, por exemplo "Quero mais energia e disposição", "Quero emagrecer", "Quero dormir melhor", "Quero melhorar o desempenho sexual" e "Meu cabelo está caindo".
- **Critérios de elegibilidade claros e publicados no FAQ** (idade, IMC, exclusões). Isso reduz recusas depois do pagamento.
- **"Quiz de 3 minutos"** como promessa de esforço baixo, com uma pergunta por tela, botões-pílula grandes, "Next" desativado até responder e coluna estreita, que funciona bem no celular.
- **Desfecho em número no hero** (o "16% em 18 meses" da Form). O RedePill só pode fazer isso quando tiver dados próprios. **[Inferência]** A publicidade médica no Brasil restringe promessa de resultado, então isso precisa de validação jurídica.
- **Rodapé com a pessoa jurídica médica responsável**, que no Brasil seria a clínica com CRM, diretor técnico e RQE ou CRM do responsável.

**Adaptar**
- **Pedir nome na 1ª tela.** Criar vínculo cedo é bom, mas no Brasil o e-mail ou o WhatsApp precisa vir cedo para recuperar quem abandona. **[Inferência]** Sugestão: motivação → 3 ou 4 perguntas de elegibilidade → WhatsApp ("para te mandar o resultado") → restante da anamnese.
- **"Consulta presencial com médico de família nos últimos 12 meses".** No RedePill, isso pode virar "exames de sangue dos últimos 6 a 12 meses" (upload). É obrigatório para TRT e para GLP-1. **[Inferência]** Também conversa com a regra da Res. CFM 2.314/2022 de consulta presencial a cada 180 dias para doenças crônicas (art. 6º, § 2º, segundo o [parecer do CDD](https://cdd.org.br/wp-content/uploads/2025/09/Paper-Justificativa-180-dias.pdf)). Validar se e como essa regra se aplica a cada pilar.

**Evitar**
- **Esconder o preço** até o fim. A Form pode fazer isso porque vende via convênio. O público do RedePill compara preço; o valor deve aparecer na home ("R$ X/mês, cerca de 1/4 de uma consulta").
- **Consulta mensal obrigatória por vídeo.** Isso não fecha a conta de 1 médico para 1.500 a 2.000 pacientes.

---

## 3. Doctronic

URLs: https://www.doctronic.ai/ , /resource-center/, /telehealth/, /online-treatment/ed-treatment-online/, /chat/ (lidas pelo navegador; as citações vêm delas, salvo indicação)

### 3.1 Objetivo e conceito
- **[Fato]** O título da página é "Free AI Doctor Chat + $39 Online Doctor Visits". O hero diz "Hi, I'm Doctronic" e "Describe your symptoms and I'll provide a treatment plan, based on peer-reviewed medical research."
- **[Fato]** O conceito: "AI that's always available. Human doctors when you need them." A Doctronic se apresenta como "the world's #1 AI doctor" ([resource center](https://www.doctronic.ai/resource-center/)).
- **[Fato]** É atenção primária e urgência: gripe, ansiedade, depressão, infecção urinária, **disfunção erétil**, infecção dentária, hipertensão, dor muscular.
- **[Fato]** A Doctronic opera o 1º programa dos EUA em que a IA **renova receitas sem aprovação médica de cada pedido**, dentro do sandbox regulatório de Utah (ver 3.4).
- **[Inferência]** A IA gratuita é o funil de aquisição. A consulta de US$ 39 é a monetização, junto com convênios e empresas. A IA também é o que torna o médico barato, porque ele recebe o caso pronto.

### 3.2 Design
- **Paleta [Fato, CSS]:**
  - Off-white quente `#FDFDF7` / `#F5F5F0` (fundo)
  - Tinta quase preta `#1B1B18` (texto)
  - **Azul de ação** `#2463EB` (botão "Start chat", ícone de envio) e hover `#1D4FD7`
  - Verde-sálvia `#DBE6DC` (chips de sintoma, destaques)
  - Preto `#0B0B0A` (botão "Sign up" e "Try Doctronic For Free")
  - Cinzas `#E4E4DC` e `#797972`
- **Tipografia [Fato]:** **Fraunces** (serifa) nos títulos (H1 com 48px), **Geist** no corpo e **Geist Mono** em detalhes.
- **Imagens [Fato]:** quase nenhuma foto. Há uma mancha verde desfocada (blob) atrás da caixa de chat e um logo em forma de flor/estrela azul-turquesa. Os médicos aparecem com foto, especialidade, faculdade e anos de experiência ("Dr. Jeffrey Jones, MD / Emergency medicine / [...] 22 years of exp").
- **Tom [Fato]:** conversacional, em 1ª pessoa ("Hi, I'm Doctronic"), com humor ("Pricing that won't make you sick"; "Bank vault-private. Fort Knox-private. Nuclear codes-private.").
- **Componentes marcantes [Fato]:**
  - **Caixa de chat no lugar do hero** ("What brings you in?" / "Describe symptom or ask any health questions...") com selo "Anonymous" e botão "Start chat →".
  - Abaixo da caixa: "Free. Anonymous. Built by doctors." e "HIPAA & Private".
  - Nas páginas de tratamento, **chips de sintoma clicáveis** ("I am experiencing: Trouble getting an erection · Trouble keeping an erection · Reduced firmness · Low sex drive · Fewer morning erections · Other symptoms").
  - Tela do /chat: "Chat for free", aviso logo abaixo do campo ("Doctronic is AI and does not replace a licensed physician") e atalhos ("Check my symptoms", "Get treatment advice", "Get or refill a prescription", "Understand my lab results").
  - Tabela de preços com "FREE" em quase tudo e "$39/VISIT" no fim.

### 3.3 Layout e arquitetura de informação (home, em ordem) [Fato]
1. Hero = chat ("Hi, I'm Doctronic")
2. Selo "Available in all 50 states + DC" e Trustpilot "Excellent 4.5 out of 5"
3. "Urgent and Primary care that does it all": "Our doctors already know your history, your symptoms, and what you need. Less time explaining. More time getting better."
4. "Video visits with real doctors for $39/visit": ASAP or Schedule Ahead · Doctors who know you · Always Available 24/7/365
5. Citação de médico + carrossel de médicos com currículo
6. "Pricing that won't make you sick": 24/7 medical care FREE · Specialist referrals FREE · Lifelong health record FREE · Unlimited questions FREE · Prescription renewals from $0 · Video visit $39 · FSA + HSA accepted
7. Histórias de usuários por caso de uso (preparar consulta, segunda opinião, doença crônica)
8. "Get treated online today" + cards de tratamento, cada um com uma frase pronta ("I'd like treatment for erectile dysfunction." → Start chat)
9. Blog (GLP-1, ginecologia, verificador de sintomas)
10. Rodapé com disclaimer e "I will first do no harm [...]"

### 3.4 Regras de negócio

**Fluxo [Fato]** ([resource center](https://www.doctronic.ai/resource-center/), [página de disfunção erétil](https://www.doctronic.ai/online-treatment/ed-treatment-online/)):
1. Chat grátis e anônimo com a IA ("This will feel a lot like talking to a nurse or anyone doing your intake process"). No fim: "possible diagnoses with probabilities and likely treatment plans".
2. A IA gera o **"AI Consult Summary"**, que pode ser baixado e levado ao médico do paciente ou compartilhado automaticamente com o médico da Doctronic.
3. Botão "See a doctor" → consulta por **vídeo** com médico licenciado no estado do paciente. Espera média de "about 5 minutes". O hero promete "under 30 minutes".
4. O médico diagnostica, prescreve, pede exames, dá atestado e faz o retorno. A receita vai eletronicamente para a farmácia escolhida pelo paciente, para retirada no mesmo dia.

**Regras importantes [Fato]:**
- **"Can I Skip The AI And Just See A Doctor? No, because the AI chat is what makes your telehealth doctor visit so accurate and efficient."**
- Os médicos **não prescrevem controlados nem remédios para TDAH**.
- Idade mínima: 18 anos. A IA funciona no mundo todo, em inglês. A consulta humana é só nos EUA.
- Por trás da IA há "more than 100 specialized AI agents [...] one gathers your history, another analyzes findings, and others debate possible diagnoses". Cada atendimento gera uma **nota SOAP**.
- Médicos "design, review, and continuously update the medical guidelines that power our AI". A empresa afirma concordância de mais de 99% entre os planos da IA e os de médicos.
- Privacidade: "We never train AI on your data. We never sell it." O modo anônimo é o padrão, e quem cria conta ganha histórico.
- Prontuário: integração com a rede nacional de troca de dados de saúde dos EUA (TEFCA) para importar o histórico do paciente.

**Preço e garantias [Fato]:**
- IA grátis e ilimitada. Vídeo a US$ 39 sem convênio, ou a coparticipação do convênio. Sem assinatura ("no subscription required"). O remédio é pago à parte, na farmácia.
- Paciente insatisfeito: reembolso total se pagou em dinheiro, ou próxima consulta grátis se usou convênio. Faltou à consulta: reembolso automático. Receita que o médico não pode renovar: reembolso automático da consulta.

**Renovação de receita por IA em Utah [Fato]** ([resource center](https://www.doctronic.ai/resource-center/)):
- É um programa aprovado no fim de 2025 pelo "AI Learning Lab" de Utah, o sandbox regulatório do Office of Artificial Intelligence Policy.
- Cerca de 190 remédios de uso contínuo (pressão, colesterol, diabetes, anticoncepcional, alergia, saúde mental). **Controlados, injetáveis e antibióticos de curta duração ficam de fora.**
- Fluxo: verificação de identidade → perguntas clínicas curtas → checagem de histórico de receitas e de interações → receita eletrônica enviada à farmácia. "A human physician does not need to approve each individual renewal". Há escalonamento automático para médico em caso de dúvida.
- Transparência: "Before beginning the refill process, you will see a clear disclosure explaining that you are interacting with an AI system".
- Preço no site: "currently free in Utah".
- **[Fato, imprensa encontrada por busca e não lida na íntegra]** A Fierce Healthcare e a KUER relatam que os médicos revisariam as primeiras 250 renovações de cada classe de remédio, que houve cobrança de US$ 4 por renovação em algum momento, que a empresa captou US$ 65 mi e que uma análise independente encontrou **91%** de concordância dos médicos, contra os 99% divulgados pela empresa ([Fierce Healthcare](https://www.fiercehealthcare.com/ai-and-machine-learning/deep-dive-doctronics-ai-prescription-refill-pilot-program-utah), [KUER](https://www.kuer.org/health/2026-10-22/utah-ai-prescription-pilot-doctronics), [Utah Commerce](https://commerce.utah.gov/2026/01/06/news-release-utah-and-doctronic-announce-groundbreaking-partnership-for-ai-prescription-medication-renewals/)). Os sócios-fundadores citados são Matt Pavelle e Adam Oskowitz, MD.

**Como a IA é apresentada: a contradição [Fato]:**
- **Vitrine:** "Hi, I'm Doctronic", "AI doctor", "world's #1 AI doctor", "I'm a personal and private AI doctor" ([telehealth](https://www.doctronic.ai/telehealth/)).
- **Rodapé:** "Doctronic is an AI model trained on medical data, not a licensed doctor, does not practice medicine, and does not provide medical advice or patient care. Always discuss Doctronic's output with a doctor."
- **No chat:** "Doctronic is AI and does not replace a licensed physician."
- **[Inferência]** O marketing chama a IA de médico, e o jurídico nega que ela seja médico. O paciente sabe que é IA (não há engano sobre "humano versus máquina"), mas a palavra "doctor" infla a autoridade dela.

**Emergência [Fato]:** "If you're experiencing severe symptoms such as chest pain or trouble breathing, call 911".

### 3.5 O que o RedePill deve copiar, adaptar e evitar

**Copiar**
- **IA obrigatória antes do médico**, preparando o caso. É exatamente o copiloto do RedePill, e é o que viabiliza 1 médico para 1.500 a 2.000 pacientes. Copiar também a justificativa ao paciente ("assim seu médico já chega sabendo de tudo").
- **Saída em nota SOAP** para o médico: Subjetivo (queixa e objetivo), Objetivo (peso, altura, IMC, PA informada, exames enviados), Avaliação (hipóteses e **alertas de contraindicação**), Plano (sugestões que o médico aceita, edita ou recusa). Isso também é o registro no prontuário que a Res. 2.454 exige.
- **Escalonamento automático** quando há dúvida ou risco, e **exclusão de categorias** (controlados, injetáveis) do fluxo automatizado.
- **Chips de sintoma clicáveis** e frases prontas por pilar ("Quero tratar disfunção erétil"). Isso reduz o esforço de quem tem vergonha de escrever.
- **Médicos com rosto e currículo** na home (CRM, especialidade, faculdade, anos de experiência).
- **Garantias claras:** faltou porque o médico atrasou = reembolso; o médico não pôde prescrever = reembolso.
- **Privacidade explícita:** "não treinamos IA com seus dados, não vendemos seus dados". No Brasil, isso deve estar alinhado à LGPD (dado de saúde é dado sensível).

**Adaptar**
- **IA gratuita como topo de funil.** **[Inferência]** No Brasil, um "tire suas dúvidas de saúde grátis" atrai volume, mas tem custo de IA e risco regulatório. Uma versão mais segura para o RedePill: um **"check-up de objetivos" grátis** (o quiz/anamnese), que devolve ao paciente orientação geral e o próximo passo ("um médico pode avaliar se você é candidato a X"), **sem diagnóstico nem nome de remédio**.
- **Preço avulso de US$ 39.** O RedePill é por assinatura, mas uma "1ª avaliação" avulsa pode servir de porta de entrada para quem não quer assinar logo.

**Evitar**
- **Chamar a IA de "médico" ou "doutor"** ("Hi, I'm Doctronic, an AI doctor"). Pela Res. CFM 2.454/2026, a IA é só apoio, o médico tem a palavra final, o paciente deve ser informado do uso de IA e pode recusá-lo, e é vedado delegar à IA a comunicação de diagnóstico, prognóstico ou decisão terapêutica ([CFM](https://portal.cfm.org.br/noticias/cfm-normatiza-uso-da-ia-na-medicina), [Migalhas](https://www.migalhas.com.br/depeso/451297/principais-direitos-e-obrigacoes-estabelecidos-pela-resolucao-do-cfm)). Nome sugerido: "assistente de saúde" ou "assistente de triagem", com o aviso "seu médico responsável revisa tudo".
- **Mostrar ao paciente "diagnósticos com probabilidades e plano de tratamento"** gerados pela IA. No RedePill, isso fica **só na tela do médico**. O paciente recebe a conduta do médico, comunicada pelo médico.
- **Renovação ou prescrição autônoma por IA.** Utah precisou de um sandbox estadual com dispensa de lei. Não há equivalente no Brasil, e a Res. 2.454 vai na direção contrária. Qualquer automação de renovação no RedePill deve terminar com o **médico assinando**, com o copiloto só pré-preenchendo.
- **Números de acurácia sem estudo independente** ("99%"). A imprensa já mostrou 91% em análise independente. Isso gera risco de publicidade enganosa e de credibilidade.

---

## 4. Síntese para o RedePill: anamnese padrão + copiloto

### 4.1 Comparação rápida

| | Brello | Form Health | Doctronic | RedePill (proposta) |
|---|---|---|---|---|
| Entrada | Escolher plano e pagar | Quiz de 3 min | Chat com IA | Quiz/anamnese de objetivos |
| Anamnese | Formulário depois do checkout | Quiz + 1ª consulta | Conversa com IA | Formulário padrão com lógica por pilar |
| IA | Não mencionada | Não mencionada | IA no centro ("AI doctor") | Copiloto **só para o médico**, com aviso ao paciente |
| Médico | Revisão assíncrona: aprova ou recusa | Vídeo mensal (síncrono) | Vídeo sob demanda (~5 min) | Revisão assíncrona + chat; vídeo se o médico pedir (**depende do parecer jurídico**) |
| Preço | US$ 79 a 332/mês, com remédio | US$ 299/mês + remédio e exames | IA grátis + US$ 39/consulta | R$ 90 a 150/mês, sem remédio |
| Garantia | Não aprovado = reembolso total | Cancela quando quiser | Insatisfeito = reembolso | Não aprovado = reembolso/estorno |

### 4.2 Estrutura sugerida da anamnese padrão [Inferência]
Montada a partir do que as três mostram. As perguntas clínicas finais precisam vir do médico de referência (briefing, seção 5).

1. **Motivação** (1 tela, como na Form): objetivo principal por pilar.
2. **Elegibilidade básica:** idade (18 anos ou mais), UF, sexo biológico e gestação/amamentação (exclusão para vários pilares).
3. **Contato:** WhatsApp/e-mail, com consentimento LGPD específico para dado de saúde.
4. **Medidas:** peso e altura (IMC calculado na hora), PA se souber.
5. **Bloco do pilar**, com regras de exclusão claras e mensagem de encaminhamento:
   - Emagrecimento: IMC (o mesmo corte da Form, ≥ 30 ou ≥ 27 com comorbidade, a validar com o médico), histórico de pancreatite, tireoide, transtorno alimentar.
   - TRT/menopausa: exames hormonais recentes (upload), sintomas, histórico de câncer hormônio-dependente, trombose.
   - Sono e saúde mental: escalas padronizadas (PHQ-9, GAD-7, a validar) e **rastreio de risco de suicídio, que leva a encaminhamento imediato**.
   - Saúde sexual: uso de nitratos, cardiopatia.
   - Queda capilar: padrão da queda, desejo de ter filhos.
6. **Medicamentos atuais e alergias**, com **upload da receita ou foto da embalagem** (como na Brello). É a porta para quem hoje compra no mercado paralelo.
7. **Exames recentes** (upload).
8. **Sinais de alarme** (dor no peito, falta de ar, ideação suicida): interrompem o fluxo e mostram orientação de emergência (como na Doctronic).
9. **Identidade:** documento com foto (como na Brello). Ajuda contra fraude e na prescrição de controlados.
10. **Consentimentos:** termo de consentimento de telemedicina (Res. 2.314), aviso de uso de IA com opção de recusar (Res. 2.454) e LGPD.

### 4.3 Regras do copiloto [Inferência, a validar com a advogada]
- **Recebe:** as respostas da anamnese. **Entrega ao médico:** uma nota SOAP de 1 tela, alertas de contraindicação em vermelho e sugestões de conduta marcadas como "sugestão da IA".
- **O médico aprova, edita ou recusa.** A prescrição sai assinada pelo médico (ICP-Brasil), e o uso de IA fica registrado no prontuário.
- **O paciente nunca vê** a hipótese diagnóstica gerada pela IA. Ele vê "seu caso está com o Dr. Fulano, CRM X". A conduta é comunicada pelo médico, por chat ou vídeo.
- **Ficam fora do fluxo rápido** (exigem contato síncrono ou presencial): controlados e casos com alerta. Isso segue a lógica de exclusões da Doctronic e responde às perguntas 3 e 4 da seção 11 do briefing.
- **Governança:** a Res. 2.454 exige governança interna e, quando aplicável, uma Comissão de IA e Telemedicina ligada à diretoria técnica. Isso entra no custo e no organograma da V1.

### 4.4 Risco regulatório no Brasil (resumo)
- **Assíncrono:** permitido em tese pelo art. 2º da Res. CFM 2.314/2022 ("em tempo real on-line (síncrona) ou off-line (assíncrona)"). **Ainda falta resposta jurídica** sobre se uma prescrição pode sair só de formulário + revisão, sem nenhum contato síncrono, por pilar e por lista de controle da ANVISA ([CFM, 2.314](https://portal.cfm.org.br/noticias/apos-amplo-debate-cfm-regulamenta-pratica-da-telemedicina-no-brasil/)).
- **Doença crônica:** a 2.314 prevê consulta presencial a cada 180 dias no máximo para acompanhamento longo (art. 6º, § 2º, segundo o [parecer do CDD](https://cdd.org.br/wp-content/uploads/2025/09/Paper-Justificativa-180-dias.pdf), que contesta a regra). Isso afeta diretamente TRT, GLP-1 e antidepressivos. **Validar com a advogada.**
- **IA:** a Res. CFM 2.454/2026 está em vigor desde 26/08/2026. Ela torna inviável a "IA que finge ser médico" e a "IA que diagnostica para o paciente". O formato "assistente de IA + médico responsável" é compatível ([CFM](https://portal.cfm.org.br/noticias/cfm-normatiza-uso-da-ia-na-medicina)). Ver também [05-brasil-mercado-regulacao.md](05-brasil-mercado-regulacao.md).
- **Publicidade:** celebridade associada a remédio (Brello) e "AI doctor" com números de acurácia (Doctronic) são os dois padrões de comunicação com mais risco no Brasil. **[Inferência]** Levar à advogada junto com as regras de publicidade médica do CFM e as da ANVISA sobre remédios de prescrição.
