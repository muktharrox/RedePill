# Análise de referências: longevidade e membership (KINSYN, Hone Health, Soul8, Voy)

> Coleta em **28/11/2026**. Todas as páginas estavam com campanha de **Black Friday** no ar, então alguns preços são promocionais.
> **Método:** WebFetch, HTML/CSS bruto baixado com `curl` (as cores e as fontes vêm dos tokens CSS de cada site) e uma captura de tela da home de cada site no Chrome.
> **Legenda:** **[VISTO]** = está na página citada. **[INFERÊNCIA]** = leitura minha, não está escrito no site.
> **Limitações:**
> - O WebFetch do Voy devolveu HTTP 429 (limite de requisições) duas vezes. As páginas do Voy foram lidas por `curl`, com intervalo entre os pedidos.
> - Os quizzes de entrada (KINSYN `/pre-checkout/kinsyn-intro`, Hone `start.honehealth.com`, Voy `/n/weight-loss/quiz`) são apps em JavaScript. As perguntas não apareceram no HTML e **não foram analisadas**.
> - Os palpites `/faq` e `/pages/how-it-works` da KINSYN deram 404. As URLs certas (`/faq`, `/how-it-works`) saíram do menu do site.

---

## Resumo comparativo

| | **KINSYN** (EUA) | **Hone Health** (EUA) | **Soul8** (SP, Brasil) | **Voy** (Reino Unido) |
|---|---|---|---|---|
| Modelo | E-commerce de Rx + suplementos com IA e provider | Clínica online: exame → consulta → protocolo → reteste | Clínica/academia presencial de alto padrão | Telemedicina por linha de tratamento (ex-MANUAL) |
| Porta de entrada | Quiz ou compra direta do produto | Exame de **US$ 65** (consulta incluída) | Formulário de aplicação + WhatsApp | Quiz de elegibilidade (peso) / exame em casa (TRT) / consulta paga (menopausa) |
| Consulta | Revisão por provider (assíncrona, "em 1 dia útil") + consultas agendadas | Vídeo 1:1 | Presencial + virtual, 7 a 8 por ano | Assíncrona (peso), vídeo (TRT, menopausa) |
| Preço visível | Por produto: US$ 49/mês (promo) | Mensalidade de US$ 25 ou US$ 155 + remédio | **R$ 6.250/mês** | Remédio + acompanhamento: TRT a partir de £ 99/mês; menopausa a partir de £ 79/mês |
| Membership | "No membership fees" (o KINSYN+ vem junto com o produto) | Explícita, com 4 níveis | Única, por aplicação | Embutida no plano de tratamento |
| Relevância para o RedePill | Média (transparência da IA, selo de farmácia) | **Alta** (escada de preço, "exame + consulta" como entrada) | Baixa para copiar, alta como contraste | **Altíssima** (mesmo público, mesmas linhas, preço por linha) |

---

## 1. KINSYN: https://kinsyn.com/

### 1.1 Objetivo, conceito e posicionamento
- **[VISTO]** Título da página: "KINSYN | Personalized Longevity Care For The Whole Human". Sobretítulo "Personalized Longevity", H1 **"Live Better. Longer."** Meta description: "Expert physicians, diagnostics and care built around the whole human. Co-founded by Chris Hemsworth. Here's to living forever-ish." (https://kinsyn.com/)
- **[VISTO]** Missão: "put expert clinicians, real diagnostics and care for the whole human in the hands of everyone who wants to live better, longer" (https://kinsyn.com/about).
- **[VISTO]** O Chris Hemsworth aparece como "Co-Founder, Member". Na /about, um texto em primeira pessoa conta que ele queria levar a outras pessoas o cuidado "whole human" que recebeu dos próprios médicos (https://kinsyn.com/about).
- **[INFERÊNCIA]** O público é amplo: adulto americano com renda, interessado em GLP-1, peptídeos, NAD+ e suplementos. A celebridade carrega a marca. Na prática o site funciona como uma **loja de produtos (Rx + suplementos)** com camada clínica, e não como uma clínica com loja.

### 1.2 Design
- **Paleta [VISTO, tokens CSS em `usePostHog-tI3qUsbZ.css`]:**
  - Fundos: `--color-site-bg #fbfaf9`, `--color-bone #edece8`, `--color-bone-secondary #f1f0ee`
  - Texto: `--color-coal #222`, `--color-mudstone #5c554c`, `--color-secondary-text #6c6a66`
  - Navegação e CTA primário: `--color-steele-grey #2d4457`, `--color-steele-grey-dark #1b3143`
  - Destaque: `--color-sea-mint #e6ffab` (faixa de promoção, verde-limão claro)
  - Neutros quentes: `--color-beige #a5906f`, `--color-sand #c1b7a2`, `--color-rain-cloud #c0c8d0`, `--color-cta #c3bab1`
  - **Resumo:** neutro quente (off-white e areia) com azul-aço e um único acento lima.
- **Tipografia [VISTO]:** `--font-primary` = "Helvetica Neue LT Pro" / "Neue Haas Grotesk Text". `--font-secondary` = "Helvetica Neue LT Pro **Ex**" (estendida), usada nos títulos em CAIXA ALTA ("LIVE BETTER. LONGER.", "EXPLORE BLACK FRIDAY OFFERS"). Visto na captura de tela da home.
- **Imagem [VISTO na captura]:**
  - Hero: o Hemsworth em estúdio claro, atrás de uma mesa de embalagens brancas minimalistas.
  - Produtos: fotos com fundo transparente e uma segunda imagem no hover.
  - Cards dos injetáveis: frascos de vidro com o selo circular "U.S. State Licensed Pharmacy".
  - Rodapé: vídeo de corredor.
- **Componentes marcantes [VISTO]:**
  1. **Barra de confiança com 5 ícones** logo abaixo do hero: "Compounded Products Made by US State Licensed Pharmacies", "Backed by Leading Longevity Experts", "Clinical Support Team Available 24/7", "One Platform for Your Whole-Body Health", "Shipping Within the US Only".
  2. Card de produto com etiqueta de categoria, selo da farmácia e preço riscado ("$199 $49/mo.").
  3. Na página de produto, bloco com quatro garantias: "US-Based, State-Licensed Pharmacy", "Provider Reviewed In One Business Day", "No Membership Fees. Ever.", "Prescription Required" (https://kinsyn.com/weight-management/product/tirzepatide-injectable).
  4. Seção de segurança com 6 cartões: "STATE LICENSED AND REGULATED FACILITIES", "PRESCRIPTION REQUIRED, ALWAYS" etc. (mesma URL).
- **Tom de voz [VISTO]:** caloroso, com humor leve ("Here's to living forever-ish", "Curious about living forever-ish?"), mas cheio de ressalvas legais. Exemplo de copy: "Biologically, forever's not possible yet. But care built around the whole human, your history, your biology, and the people you want to be here for, can help you get the most out of every single day." (https://kinsyn.com/)

### 1.3 Layout e arquitetura de informação
- **Seções da home, em ordem [VISTO em https://kinsyn.com/]:**
  1. Faixa de promoção (Black Friday)
  2. Hero com o Hemsworth, CTAs "Get Started" e "Shop Longevity"
  3. Barra de confiança
  4. Grade de ofertas: painel de biomarcadores, Tirzepatide, Sermorelin, NAD+, Semaglutide, Glutathione
  5. "This Role Is Personal" (o Hemsworth), CTA "Explore Hemsworth's Picks"
  6. Bestsellers
  7. Suplementos
  8. Medical Advisory Board ("Led By Expert Physicians")
  9. Destaque para a creatina (US$ 17/mês)
  10. Grade de suplementos
  11. 8 depoimentos "Verified purchase"
  12. Disclaimers e rodapé
- **Navegação [VISTO]:** Popular (Hemsworth's Picks, NAD+, Tirzepatide, Creatine, Metabolic Daily) · Health Pillars (Longevity, Weight Management, Skin and Hair, Lab Tests, Supplements) · About · Support. Ícones de conta e carrinho.
- **CTAs [VISTO]:** "Get Started" (vai para o quiz), "Shop Longevity", "Explore Hemsworth's Picks", "Shop Supplements", "Meet Our Experts".
- **Prova social [VISTO]:**
  - Depoimentos com nota de rodapé: "All reviews displayed on this page were submitted by friends, family members, employees, or other individuals who have a personal relationship with our company" (https://kinsyn.com/how-it-works).
  - Selo LegitScript "Certified".
  - Conselho médico com nomes de Stanford e Harvard, com a ressalva de que o conselho "do[es] not evaluate or treat individual members".
- **FAQ [VISTO em https://kinsyn.com/faq]:** página de "Help and support" com busca. Cobre: o que é a KINSYN, por que o processo demora (revisão médica), o que acontece depois do cadastro, quem são os profissionais (médicos e nurse practitioners licenciados nos EUA), envio, devolução ("All sales are final"), seguro (não aceita), pagamento, modificação e cancelamento do Subscribe & Save, refil e prazo de 72 h, disponibilidade por estado, como aplicar o injetável (vídeo).

### 1.4 Regras de negócio
- **Funil [VISTO em https://kinsyn.com/how-it-works]:** "There's No One Right Way to Start". São três portas:
  1. **Shop Directly**: escolher o produto e depois "connect with a healthcare provider"
  2. **Get Product Suggestions**: quiz
  3. **Hemsworth's Picks**: curadoria da celebridade
  - Depois vêm os passos "Start Your Intake → Connect Your Health Data → Order or Add Your Lab Tests → Meet with a licensed provider".
- **Coleta da anamnese [VISTO em https://kinsyn.com/faq]:**
  - Primeiro um "short health quiz" com sintomas, histórico e dados cadastrais. Esse passo é obrigatório.
  - Depois, opcionalmente, upload de prontuário, integração com registros de hospitais dos EUA, wearables e exames.
- **IA [VISTO em https://kinsyn.com/how-it-works]:** "KINSYN's AI reads that picture to suggest products and next steps". Disclaimer explícito: "KINSYN's AI suggests. It does not diagnose, treat, or create your protocol. For prescription products, a licensed provider reviews your health history and decides whether a treatment is appropriate". Outra nota: "AI aids clinician review. It does not diagnose, prescribe, or determine treatment."
- **Consulta:**
  - **[VISTO]** "Provider Reviewed In One Business Day" (página do tirzepatide).
  - **[VISTO]** A política de cancelamento cita uma "initial telehealth fee of $35", que não é reembolsada depois da revisão médica, e uma multa de US$ 25 por no-show em consulta agendada (https://kinsyn.com/cancellation-policy).
  - **[INFERÊNCIA]** O padrão é a revisão assíncrona do intake, com consulta síncrona quando necessário.
- **Exames [VISTO em https://kinsyn.com/labs/product/core-labs]:** "Comprehensive Biomarker Panel":
  - 63 biomarcadores em 12 categorias, entre eles ApoB, Lp(a), hs-CRP, insulina, TSH, vitamina D, B12, ferritina, SHBG, cortisol e IGF-1.
  - Coleta em laboratório parceiro ou por flebotomista em casa.
  - Preço: US$ 279, com promoção a US$ 99.
  - Ressalva: "Measurement alone does not improve health, and results are not a diagnosis."
- **Preço e membership [VISTO]:** preço por produto ao mês. Exemplos em promoção: tirzepatida de US$ 199 por US$ 49/mês, semaglutida de US$ 149 por US$ 49, metformina US$ 39, creatina US$ 17. O **KINSYN+** vem incluído em "every prescription or subscribe & save":
  - prontuário unificado
  - sugestões personalizadas
  - Care Team 24/7
  - "No membership fees"
  - "Easy to cancel anytime"
- **Cancelamento [VISTO em https://kinsyn.com/faq e https://kinsyn.com/cancellation-policy]:**
  - Cancela pelo painel. Vale no fim do ciclo.
  - Precisa cancelar **72 h antes** da data do refil, porque o refil já em processamento é cobrado.
  - Não há devolução de medicamento.
  - A política tem trechos entre colchetes, com cara de template não finalizado, por exemplo "[For cancellations made with more than 7 days' notice, a prorated refund…]".
- **Equipe [VISTO]:** Care Team com médicos e nurse practitioners licenciados. Atendimento 24/7 por chat, ligação e **WhatsApp** (https://kinsyn.com/faq). O conselho consultivo é separado do atendimento.
- **Entrega [VISTO]:** só nos EUA. Fármacos manipulados em farmácias 503A. Sem assinatura na entrega. Refil a cada ~30 dias.
- **Disclaimers [VISTO]:** "Compounded medications are not FDA approved…"; elegibilidade decidida pelo provider ("Not everyone will qualify"); "Selecting a preference does not guarantee that you will receive a prescription".

### 1.5 O que o RedePill deve copiar, adaptar e evitar
- **Copiar:**
  - **O disclaimer da IA em linguagem simples:** "a IA sugere, o médico decide". Isso resolve de frente o risco jurídico 2 do briefing (chat com IA "como se fosse humano"). Sugestão de copy: "Nosso assistente organiza suas respostas. Quem decide é sempre um médico com CRM."
  - **A barra de confiança com 5 ícones** logo abaixo do hero. Versão RedePill: "Médico com CRM", "Receita digital válida", "Farmácia regularizada", "Suporte no WhatsApp", "Cancele quando quiser".
  - **"Selecionar um tratamento não garante a receita".** É honesto e reduz chargeback e reclamação.
  - **Suporte por WhatsApp em destaque.** No Brasil isso pesa mais do que nos EUA.
- **Adaptar:**
  - As "três portas de entrada" (comprar direto, quiz, curadoria do founder) podem virar duas: quiz por objetivo e "Escolhas do Renato". O Renato é o rosto da marca, como o Hemsworth.
  - **[CUIDADO]** Médico-influenciador indicando produto esbarra nas regras de publicidade médica do CFM. Levar para a advogada.
  - Lembrete de refil com antecedência ("você será avisado antes da próxima cobrança") é bom para retenção e para o Procon.
- **Evitar:**
  - **Estética de luxo neutro:** off-white, areia, Helvetica estendida, embalagem branca minimalista. É exatamente o "visual de luxo" que o briefing descarta.
  - **Loja de produtos como home.** Uma grade de injetáveis com preço riscado vende o remédio, não o cuidado. No Brasil, isso aumenta o risco regulatório da publicidade de medicamento de prescrição.
  - **Depoimentos de amigos e funcionários**, mesmo com nota de rodapé. Isso derruba a credibilidade.
  - **Política de cancelamento com texto de template.** Termos inacabados no ar passam descuido.

---

## 2. Hone Health: https://honehealth.com/

### 2.1 Objetivo, conceito e posicionamento
- **[VISTO]** H1: **"Your Labs, Docs, Meds in one place. Organized around who you want to become."** Manifesto: "We believe health is a form of self-authorship". Meta description: "telehealth clinic that helps people improve healthspan through advanced biomarker testing, clinician-guided care, and personalized protocols" (https://honehealth.com/).
- **[VISTO]** Quatro pilares no topo: "75–300 health markers", "Physician-led concierge care", "Detect and treat 1000+ conditions", **"Get started for $65"**.
- **[INFERÊNCIA]** O público é homem e mulher de 35 a 60 anos, com foco forte em testosterona e menopausa (o menu se divide em Men e Women). O discurso é "otimizado, não normal". Um depoimento diz: "I stopped listening to what my doctor described as 'normal' and now strive for 'optimal'". É a mesma dor do briefing ("tua testosterona deu 500, está normal").

### 2.2 Design
- **Paleta [VISTO, tokens em `main.min.css`]:**
  - Fundos: `--color-surface-primary #fff`, `--color-surface-secondary #f2f2f2`, `--color-surface-inverse #000`, `--color-surface-deep #03091b`
  - **Acento: `--color-surface-accent #f2ff00`** (amarelo neon, botão "Get Started")
  - Seções amarelas: `--color-surface-brand #f3ef81`, `--color-surface-brand-subtle #fff7af`
  - Outros: `--color-surface-ember #ff5150` (vermelho, "fora da faixa"), `--color-surface-info #0581e0`, `--color-surface-status-in-range #95d575`, `--color-surface-status-optimal #79b9f3`
  - **Leitura:** a paleta do dashboard (vermelho = fora, verde = na faixa, azul = ótimo) é um sistema de status de exame.
- **Tipografia [VISTO]:** `--ff-serif: "Ashcroft"`, uma serifa editorial usada em quase todos os títulos (195 ocorrências). `--ff-sans: "Friedel Pro"`. Também "ABC Diatype".
- **Imagem [VISTO na captura]:**
  - Hero em **vídeo** com retratos cinematográficos em close (rosto de perfil, céu de pôr do sol).
  - Título em branco com as palavras "Labs, Docs, Meds" em amarelo neon.
  - **Mockup animado de dashboard:** "Biological Age 43 years / 8 years younger", "Out of range 10/10", "ApoB 155 mg/dL", recomendações "Testosterone Injection", "Peptides".
  - **[VISTO na página de oferta masculina]** "Imagery features synthetic performers (or models)" (https://buy.honehealth.com/mens-opt/hp-rebrand).
- **Componentes marcantes [VISTO]:**
  - Botões em pílula. CTA em amarelo neon sobre fundo branco.
  - Tabela "Compare Plans" com quatro colunas.
  - Carrossel de depoimentos, cada um ligado ao produto que a pessoa usou.
  - Lista "Design the life you want" com metas clicáveis: "Have more confidence", "Build more muscle", "Enjoy sex again", "Sleep better"…
  - Bloco de números "Results you can measure".
  - Bloco de privacidade: "Your health is personal. So is your data."
- **Tom de voz [VISTO]:** aspiracional e autoral ("Design your health", "Your health, by design", "Become"). Os depoimentos são curtos e concretos: "I sleep eight hours, now I wake up feeling like it." / "My partner was feeling like my roommate, now it's like we just started dating." (https://honehealth.com/)

### 2.3 Layout e arquitetura de informação
- **Seções da home, em ordem [VISTO em https://honehealth.com/]:**
  1. Hero (Men's Health / Women's Health)
  2. Manifesto e 4 pilares
  3. Dashboard animado
  4. "Design your health": 4 passos (Baseline, Blueprint, Build, Become), primeiro resumidos e depois detalhados
  5. 7 depoimentos
  6. Médicos ("Built with the world's top doctors")
  7. Compare Plans
  8. "Design the life you want"
  9. Números de impacto
  10. Privacidade
  11. Embaixadores
  12. CTA final "Your health, by design"
  - **[VISTO]** No meio da home ficou um widget de desenvolvedor exposto ("Export", "Download HTML", monitor de "Particles 8,000"). É um bug publicado.
- **Navegação [VISTO]:**
  - Men: Increase Testosterone, Lose Weight, Live Longer, Sexual Function, Thyroid, Appearance, Heart, Supplements
  - Women: Menopause, Lose Weight, Live Longer, Sexual Function, Thyroid, Appearance, Heart, Supplements
  - Hone Black · About · The Edge (blog com "Editorial Standards" e "Medical Review Process")
  - "Get Started" (vai para `start.honehealth.com`) e "Sign In"
- **Prova social [VISTO]:** "25 Million health markers measured", "200k patients treated", "719k tests sold", "2500 labs or in-home care available", "4.8 stars on Trustpilot (12k reviews)". Selos LegitScript e HIPAA. Embaixadores famosos (Nikki & Brie Garcia, Brooke Burke, Brendan Fallis).
- **FAQ [VISTO em https://honehealth.com/how-it-works/]:** cobre seguro (não aceita, preço fechado, recibo para FSA/HSA) e o que o exame mede. A home não tem FAQ.

### 2.4 Regras de negócio
- **Funil [VISTO]:**
  - Home → escolha Men ou Women → página de oferta (por exemplo https://buy.honehealth.com/mens-opt/hp-rebrand).
  - Na oferta: headline "Boost your testosterone and restore energy, strength, and libido", quiz, comparação de preço ("Average TRT $40–100/mo" contra "Hone $28/mo"), checkout.
  - A comparação tem nota de rodapé: "base medication cost; does not include monthly membership or initial testing fees."
- **Produto de entrada [VISTO, mesma URL]:** "Men's HRT Initial Testing Assessment" de **US$ 150 por US$ 65** (Black Friday), frete grátis. Inclui:
  - exame com 70+ marcadores em mais de 2.000 laboratórios
  - **consulta médica 1:1 por vídeo incluída**
  - plano de tratamento personalizado
- **Os 4 passos [VISTO em https://honehealth.com/how-it-works/]:**
  1. **Baseline:** exame de sangue, 70+ marcadores, 12 categorias. DEXA, ressonância e DNA são cobrados à parte.
  2. **Blueprint:** consulta 1:1 por vídeo, ou leitura dos resultados no portal.
  3. **Build:** protocolo com medicamento e/ou suplemento.
  4. **Become:** reteste a cada 3 a 6 meses e mensagens ilimitadas com a equipe. Copy: "This isn't a subscription that runs on autopilot."
- **Planos [VISTO em https://honehealth.com/ e https://honehealth.com/how-it-works/]:**

| Plano | Preço | Inclui |
|---|---|---|
| Hone ("Meet your baseline") | US$ 65 para começar | 1 exame (75+ marcadores), 1 consulta, "No medication, no subscription" |
| Basic ("Watch yourself change") | US$ 25/mês + remédio | 2 exames por ano (150+ marcadores), consulta avulsa (30 min por "nominal fee"), parte dos remédios, 20% off em suplementos |
| Premium ("Design what happens next") | US$ 155/mês + remédio | 4 exames por ano (300+ marcadores), 4 consultas, todos os remédios, 20% off |
| Hone Black ("Nothing left to chance") | A partir de US$ 1.250/mês, cobrança anual (https://honehealth.com/black/) | 500+ marcadores trimestrais, consulta inicial de 90 min com 2 médicos, mais 5 consultas de 45 min por ano, concierge |

- **Remédio [VISTO em https://honehealth.com/mens/testosterone-replacement-therapy/]:** cobrado à parte do plano. Cipionato de testosterona a partir de US$ 28/mês, creme US$ 60, troches US$ 60, anastrozol US$ 22, clomifeno a partir de US$ 38, enclomifeno a partir de US$ 42. A mesma página diz que o teste pode ser feito "at home or at a lab". Já a oferta só fala em laboratório, uma pequena inconsistência.
- **Cancelamento [VISTO, mesma URL]:** "No commitment; you can cancel anytime". O plano é mensal.
- **Equipe [VISTO]:** médicos "board-certified" em vídeo, mais uma "care team" por mensagem. **[VISTO]** "Hone-affiliated medical practices are independently owned and operated by licensed physicians who use the Hone platform", ou seja, a Hone é plataforma e as clínicas são entidades separadas.
- **Entrega [VISTO]:** remédios e suplementos "sent directly to your door".

### 2.5 O que o RedePill deve copiar, adaptar e evitar
- **Copiar:**
  - **Uma oferta de entrada barata e sem assinatura.** O equivalente seria "Primeira avaliação: anamnese + análise do seu exame + consulta" por um valor único. Isso tira o medo da mensalidade e resolve a discussão de preço do briefing (R$ 90 × R$ 150): **entrada baixa, recorrência depois**.
  - **Escada de planos com nomes que contam uma história** ("Meet your baseline", "Watch yourself change", "Design what happens next"). O RedePill pode ter Avaliação → Essencial → Completo (com nutri e personal na fase 2) e deixar o plano superior do briefing visível desde o início, mesmo como "em breve".
  - **"Remédio cobrado à parte"** explicado com clareza. Combina com o perfil do briefing, em que o paciente "compra só o fármaco principal".
  - **Status de exame em cores** (fora da faixa / na faixa / ótimo). É simples, visual e funciona bem para o público popular. É também o lugar natural do copiloto: o relatório do médico vira, numa versão para o paciente, um painel com sinais coloridos.
  - **Metas em linguagem do paciente** ("Enjoy sex again", "Sleep better") como porta de entrada, em vez de nome de remédio. Isso também é mais seguro diante da regulação de publicidade.
- **Adaptar:**
  - **O discurso "ótimo, não normal".** É poderoso e conversa com a dor do briefing, mas no Brasil tem risco ético. Promessa de "otimizar" testosterona em quem tem resultado normal esbarra em CFM e SBEM. Sugestão: "seus sintomas importam, não só o número do exame". Validar com a advogada.
  - **Recibo para reembolso.** O equivalente brasileiro é a nota fiscal da consulta para o IR e para reembolso do plano. É um argumento de venda barato.
- **Evitar:**
  - **Serifa editorial, vídeo cinematográfico e "self-authorship".** É sofisticado demais para o público do RedePill.
  - **Números grandes sem contexto** ("1000+ conditions") e a comparação de preço que só funciona por causa da nota de rodapé. No Brasil, o CDC e o Procon tratam isso como publicidade enganosa.
  - **Widget de desenvolvedor esquecido no ar.** É um lembrete para o MVP: revisão visual antes de publicar.
  - **Um 4º plano "by invitation".** Não faz sentido para o RedePill.

---

## 3. Soul8 (Brasil): https://soul8.com/

### 3.1 Objetivo, conceito e posicionamento
- **[VISTO]** Título: "Soul8 | Membership de saúde, performance e longevidade". H1 **"Performance e Longevidade"**. Meta: "Programa exclusivo que integra treino, medicina, nutrição e tecnologia para o máximo da sua saúde e longevidade." (https://soul8.com/)
- **[VISTO]** Posicionamento: "Muito mais que uma academia", "o Centro de Performance do Futuro", "Aclamada como a clínica de longevidade mais inovadora do país" (citando GQ Fitness, Forbes Life e Veja Negócios), "E oferecemos algo que ninguém do Brasil executa igual". Fica em espaço físico na **R. Funchal, 418, Vila Olímpia, São Paulo**.
- **[INFERÊNCIA]** O público é a classe A paulistana, de 45 a 70 anos (os depoimentos citam 50 e 68 anos). É o **oposto** do público do RedePill. A Soul8 serve como contraste e como teto de preço do mercado brasileiro.

### 3.2 Design
- **Paleta [VISTO, tokens em `/assets/styles-CkaRSbWg.css`]:**
  - Fundo escuro: `--background #070708` / `#0a0705`, `--card #0c0d0f` / `#110c09`
  - Texto: `--foreground #fcfaf6` (creme), `--muted-foreground #ddd6cd`
  - **Dourado:** `--gold` e `--primary #e8aa4e`, `--gold-soft #edc889`
  - Borda: `#544b41d9`
- **Tipografia [VISTO]:** `--font-serif "Cormorant Garamond"` nos títulos, com palavra em *itálico dourado* ("Performance e *Longevidade*", visto na captura). `--font-sans "Inter"`. `--font-list "Roobert"`.
- **Imagem [VISTO]:** hero escuro só com tipografia (sem foto) e indicação "SCROLL". Galeria do espaço físico, por exemplo "Treino com vista para o horizonte de São Paulo" (texto alternativo). Seção "Antes / Depois" na página de emagrecimento.
- **Componentes marcantes [VISTO]:**
  1. **Tabela "Soul8 × Centro de performance comum"** com checklist de diferenciais.
  2. **Simulador de resultado** em https://soul8.com/emagrecimento: "Arraste o controle abaixo e coloque seu peso inicial: 95 kg → Em 10 semanas, os Membros da Soul8 com o mesmo peso corporal perderam: 11.4 kg de gordura".
  3. **Formulário de aplicação em etapas (1/7)**, no estilo Typeform. A primeira pergunta é "Você tem fácil acesso à Vila Olímpia, SP?". O texto avisa: "Preencha em 30 segundos, nossa equipe entra em contato pelo WhatsApp".
  4. **Linha do tempo "O que esperar nos primeiros 30 dias"** (Dia 1, Dia 14, Dia 21, Dia 30+) em https://soul8.com/alta-performance.
- **Tom de voz [VISTO]:** exclusivo e superlativo. "Vagas limitadas por trimestre", "Ambiente luxuoso, privativo", "membros que buscam o extraordinário", "Não existe milagre. Existe método." (depoimento).
- **[VISTO]** O site foi feito no **Lovable**: tem o selo "Edit with Lovable" e a meta `twitter:description` traz um prompt de build ("Creates a landing page with a fixed navbar…").

### 3.3 Layout e arquitetura de informação
- **Seções da home, em ordem [VISTO em https://soul8.com/]:**
  1. Hero
  2. "Como funciona" em 4 passos
  3. Comparativo com academia comum + CTA "Agende um bate-papo" ("Sem compromisso")
  4. Card do plano com preço
  5. "Algo que ninguém do Brasil executa igual"
  6. Formulário de aplicação
  7. Imprensa
  8. 9 depoimentos
  9. "Muito mais que uma academia" (4 pilares)
  10. "Por que Soul8"
  11. Espaço físico
  12. "Resultados que se sentem"
  13. Equipe (10 nomes)
  14. "Cuidado mensurável" (números)
  15. CTA final
- **Navegação [VISTO]:** âncoras (Método, Como funciona, Espaço, Resultados), três landings por objetivo (/emagrecimento, /alta-performance, /saude-longevidade) e o CTA "Aplicar".
- **CTAs [VISTO]:** "Aplicar para Membership →", "Agende um bate-papo →", "Comece sua transformação →", "Seja membro".
- **Prova social [VISTO]:**
  - imprensa (GQ, Forbes, Veja)
  - depoimentos com resultado numérico ("20 kg em 3 meses", "Aos 68 anos… eliminei 9 kg de gordura")
  - números em https://soul8.com/emagrecimento: "+500 corpos transformados", "+2.000 kg de gordura corporal reduzidos", **"99,9% de objetivos alcançados"**
- **FAQ:** **[VISTO]** não há FAQ em nenhuma das 4 páginas.

### 3.4 Regras de negócio
- **Funil [VISTO]:** aplicação (7 perguntas) → contato pelo WhatsApp → "bate-papo" → admissão. "Aplicação por trimestre", "Vagas limitadas".
- **Passos [VISTO em https://soul8.com/]:**
  1. "Mapeamento em +15 exames": painel genético, metabolômica, escaneamento 3D, VO2max, lactato, força segmentar
  2. Plano da equipe multidisciplinar
  3. "Acompanhamento contínuo 24/7": wearable e "huddles diários da equipe revisando 10+ biomarcadores"
  4. Reavaliações comparando com a linha de base e com pares da mesma idade
- **Preço [VISTO]:** **R$ 6.250/mês**, "Presencial + Virtual · Vila Olímpia". O mesmo preço vale para o "Soul8 Longevity Weight Program" (https://soul8.com/emagrecimento). Há também um bloco "GLP1 + SOUL 8 — Tratamento completo para emagrecimento", sem preço próprio.
- **O que o plano inclui [VISTO em https://soul8.com/]:**
  - equipe com médico, nutricionista, preparador e especialista em sono
  - reunião diária da equipe
  - metabolômica, genética e microbiota
  - exames laboratoriais trimestrais
  - Whoop ou anel inteligente
  - VO2max, escaneamento 3D, composição corporal e calorimetria
  - app com plano atualizado toda semana
  - espaço premium
  - concierge e enfermeira dedicados
  - consultas médicas "7 a 8x ao ano"
  - personal trainer 1:1 e "sessões de recovery ilimitadas"
- **Inconsistências [VISTO]:** a home fala em "200+ biomarcadores" e "5+ especialidades". As landings falam em "+1.000 biomarcadores" e "+20 especialistas" (https://soul8.com/alta-performance, https://soul8.com/saude-longevidade).
- **Equipe [VISTO]:** CEO, Head do Board Médico (Dr. Tulio E. F. Pfiffer), neurologista, ginecologista, medicina integrativa, diretores de performance e nutrição, sono (PhD) e fisioterapia. **[VISTO]** O mesmo Dr. Tulio Pfiffer aparece como chefe do board médico e como autor de depoimento ("emagreci 20 kg").
- **Cancelamento, entrega de medicamento e disclaimers:** **[VISTO]** nada disso está nas páginas. Os links "Política de privacidade" e "Termos" apontam para `#`, ou seja, estão vazios.

### 3.5 O que o RedePill deve copiar, adaptar e evitar
- **Copiar:**
  - **Uma landing por objetivo** (emagrecimento, performance, longevidade), cada uma com promessa e prova próprias. Para o RedePill: /emagrecimento, /testosterona, /menopausa, /sono, /libido, /cabelo.
  - **A linha do tempo "o que esperar nos primeiros 30 dias"** (Dia 1, Dia 7, Dia 14, Dia 30). Ela gerencia a expectativa e é barata de fazer.
  - **Contato pelo WhatsApp** depois do formulário. No Brasil isso converte melhor.
- **Adaptar:**
  - **O simulador de peso.** É um componente ótimo de engajamento, mas a Soul8 usa como promessa de resultado ("membros com o mesmo peso perderam 11.4 kg"). No RedePill, o simulador deve mostrar **IMC e elegibilidade**, como faz o Voy (seção 4), e não prever quilos.
  - **O formulário de 7 perguntas, uma por tela**, é um bom formato para a anamnese padrão do RedePill, só que sem o filtro elitista.
- **Evitar (e este é o ponto principal):**
  - **Tudo o que é luxo:** fundo preto, dourado, serifa Garamond, "vagas limitadas", "ambiente luxuoso", "aplicação por trimestre". É o contrário do briefing (acessível, colorido, não luxo).
  - **Promessas não verificáveis** ("99,9% de objetivos alcançados", "a plataforma de saúde mais avançada da América Latina", "ninguém do Brasil executa igual") e **depoimento de resultado de saúde** (inclusive de câncer). No Brasil isso tende a esbarrar no Código de Defesa do Consumidor e nas regras do CFM sobre publicidade médica, e **deve ir para a advogada**.
  - **Médico do board dando depoimento como paciente.** É conflito de interesse visível.
  - **Termos e privacidade vazios.** Para dado de saúde (LGPD, dado sensível), isso não pode acontecer no RedePill.
  - **[INFERÊNCIA]** Para o pitch: **R$ 6.250/mês é cerca de 40 a 70 vezes a mensalidade do RedePill** (R$ 90 a R$ 150). O argumento do briefing ("1/4 de uma consulta") fica ainda mais forte contra esse teto: "o acompanhamento que a clínica de luxo cobra R$ 6 mil, por uma fração".

---

## 4. Voy: https://www.joinvoy.com/

### 4.1 Objetivo, conceito e posicionamento
- **[VISTO]** Título: "Your Proactive Companion for Healthy Living | Voy". H1 **"Today can be life changing"**, subtítulo "Whatever better looks like to you, we'll make it happen". O hero leva a duas portas: "Women's health" e "Men's health" (https://www.joinvoy.com/).
- **[VISTO]** **"MANUAL is now Voy Men — We've changed our name to Voy, but our mission and commitment to you remain exactly the same."** Também há as URLs `/trt/optimale-is-now-voy` e `/hair-loss/manual-is-now-voy` no sitemap (https://www.joinvoy.com/sitemap.xml). Ou seja, o Voy reúne a antiga MANUAL (Reino Unido, saúde masculina) e a Optimale (TRT).
  - **[INFERÊNCIA, verificar]** O briefing cita a "**Manual (BR)**". A MANUAL que virou Voy é a **britânica** (um link interno ainda aponta para `trt.manual.co`). Vale confirmar se a Manual citada na reunião é a brasileira, que seria outra empresa, para não misturar os dados de uma e de outra.
- **[VISTO]** Escala e regulação: "More than 1.5 million patients", "Rated 4.7 on Trustpilot", "4.9 Satisfaction score", "Regulated by the MHRA, CQC". Farmácia própria: "Voy Pharmacy", com o farmacêutico responsável e o número de registro GPhC no rodapé.
- **[INFERÊNCIA]** O público é amplo e de massa no Reino Unido, homem e mulher de 30 a 60 anos. Das 4 referências, é a **mais parecida com o RedePill**: mesmas linhas (peso, testosterona, menopausa, cabelo, sexual), marca guarda-chuva com submarcas "Voy Men" e "Voy Women", e preço de massa.

### 4.2 Design
- **Paleta [VISTO, tokens em `joinvoy.shared.25ac50cd6.css`]:**
  - `--green-primary #19301e` (verde-floresta escuro, a cor da marca; botão "Accept All" e textos), `--green-darker #122215`, `--green-light #67796b`
  - Fundos: `--stone-light #f4f1e7`, `--stone-dark #e4e1d8`, `#f7f5ef`
  - **[VISTO, cores frequentes no CSS, papel inferido]** Acentos pastel: pêssego `#f7ad8a` e `#ffa87c`, lilás `#dad8fa`, rosé `#dfcacf`, lima `#bed86b` e `#ebf0c8`, azul-acinzentado `#adbec4`, petróleo `#0b3b3c`.
  - **[INFERÊNCIA]** Cada linha de tratamento parece ter uma cor pastel própria sobre a base verde e creme.
- **Tipografia [VISTO]:** "Season Mix" (serifa display de traço leve, usada nos títulos grandes, como "Today can be life changing" e "Women's health" na captura) e "NB International Pro" (sans) no texto.
- **Imagem [VISTO na captura e no texto]:**
  - Hero em vídeo com tipografia branca.
  - Faixa preta da Black Friday com fitas "EXCLUSIVE" nos cantos.
  - Fotos de pessoas reais ao ar livre.
  - Antes e depois com "Day 1 / Month 12" e quilos perdidos (https://www.joinvoy.com/weight-loss/how-it-works).
  - **[VISTO no Instagram, via WebFetch]** O @joinvoy tem cerca de 33 mil seguidores. O conteúdo é sobretudo Reels com pessoas sorrindo, texto sobreposto e formato meme. Há reposts de "Holly Willoughby Together". Bio: "Real support for women & men" (https://www.instagram.com/joinvoy/).
- **Componentes marcantes [VISTO]:**
  1. **Marquee de confiança** logo abaixo do hero: Trustpilot, MHRA/CQC, 1,5 milhão de pacientes, nota de satisfação (captura).
  2. **Calculadora de IMC** com campo de etnia e a explicação "People from Asian, Black or Middle Eastern ethnic backgrounds have a higher chance of developing health problems at a lower BMI" (https://www.joinvoy.com/weight-loss/how-it-works). Calculadora TDEE no menu.
  3. **Tabela de preço do Mounjaro por dose × duração do plano** (https://www.joinvoy.com/weight-loss/medications/mounjaro).
  4. **Tabela "Your care, compared"** (Voy × "Other clinics"), linha a linha: consulta, plano, entrega, exames, WhatsApp ilimitado (https://www.joinvoy.com/menopause/pricing).
  5. **Cartões de estatística de resultado:** "21.5%" de perda de peso em 12 meses, "296%" de aumento de testosterona total, "97% … felt that their overall health had improved".
  6. **Assistente de IA com nome**: "24/7 support powered by our AI, Joy" (https://www.joinvoy.com/).
- **Tom de voz [VISTO]:** humano, acolhedor, sem jargão. "Thoughtful healthcare that feels personal, not clinical", "Get help from humans who get it", "Don't just lose weight. Keep it off.", "No pressure, no rush. Move forward at your own pace." Na menopausa, o texto valida a experiência da paciente: "Many women come to us after feeling dismissed or told their symptoms are 'normal'."

### 4.3 Layout e arquitetura de informação
- **Seções da home, em ordem [VISTO em https://www.joinvoy.com/]:**
  1. Faixa de promoção
  2. Hero com duas portas (Women / Men)
  3. Marquee de confiança
  4. "Women's health" (Weight Loss, Menopause, Hair Loss)
  5. Aviso "MANUAL is now Voy Men"
  6. "Men's health" (Testosterone, Weight Loss, Hair Loss)
  7. "Changing lives through proven outcomes" (estatísticas)
  8. "Thoughtful healthcare…" com 5 pilares: Treatment, Care, App, Support (IA Joy), Diagnostics
  9. Depoimentos ("Their words, not ours")
  10. Do Health (app de prevenção cofundado com o Dr. Rangan Chatterjee)
  11. Liderança médica (CMO e diretores, com bio)
  12. CTA final "Make today life changing"
  13. Contato
  14. Rodapé regulatório
- **Navegação [VISTO]:**
  - Menu "What we treat" dividido em Men e Women. Cada linha tem um mega-menu próprio: Overview, Treatments, How it works / Pricing, Results, Experts, Guides, calculadoras, Log in, Help Centre.
  - A menopausa roda em subdomínio próprio (`menopause.joinvoy.com`).
  - O FAQ fica num Zendesk (`joinvoy.zendesk.com`).
- **CTAs [VISTO]:** "Start assessment", "Am I eligible?", "Find my care", "Begin my consultation", "Find out more". **[INFERÊNCIA]** Quase todos os CTAs falam em elegibilidade ou avaliação, não em "comprar".
- **Prova social [VISTO]:** Trustpilot 4,7/5 (22.600 avaliações na página de TRT, 29.842 na de peso), antes e depois com nome e idade (Stephen, 53; James, 39), estatísticas de resultado, "In collaboration with leading educational and research institutions".
- **FAQ [VISTO]:** cada página de tratamento tem o próprio FAQ (custo inicial, custo do tratamento, segurança, como funciona o remédio, cancelamento). Há ainda a Help Centre no Zendesk.

### 4.4 Regras de negócio (por linha)

**Emagrecimento [VISTO em https://www.joinvoy.com/weight-loss/how-it-works e https://www.joinvoy.com/weight-loss/medications/mounjaro]**
- **Funil assíncrono:**
  1. "Tell us about yourself": quiz com saúde, estilo de vida e histórico, revisado por "our team of prescribers" para checar elegibilidade
  2. Remédio entregue em casa
  3. Equipe clínica especializada
  4. App para acompanhar progresso, ajustar dose e gerenciar pedidos
- **Preço:**
  - Mounjaro de **£ 189 a £ 359 por mês**, conforme a dose (2,5 a 15 mg) e a duração do plano (12, 6 ou 3 meses, ou mensal). "Your dose usually increases monthly, so the price will rise with your dose".
  - Outras opções a partir de £ 43 a £ 134 (Wegovy, comprimido, orlistat, glucomanano).
- **O que inclui:** 1 caneta por mês (4 doses), agulhas, coletor de perfurocortantes, folheto, entrega no dia útil seguinte, um **"rescue pack"** com remédio para náusea e diarreia no primeiro pedido, app (peso, lembrete de injeção, dose, comunidade) e suporte clínico por telefone e chat.
- **Cancelamento:** o plano mensal cancela até 1 dia antes do próximo pedido. Nos planos de 3, 6 e 12 meses, o cancelamento é livre no último mês. Antes disso, "an early cancellation fee may apply".
- **Garantia [VISTO em https://www.joinvoy.com/pages/money-back-guarantee]:**
  - Quem não perder 10% do peso em 6 meses recebe reembolso **proporcional**. Exemplo: quem perdeu 8% recebe 20% de volta.
  - Condições: seguir o plano, não ter usado remédio para emagrecer nos 12 meses anteriores, enviar foto de corpo inteiro e peso entre o dia 180 e o dia 210, um reembolso por cliente.

**Testosterona (TRT) [VISTO em https://www.joinvoy.com/trt/how-it-works]**
1. **Exame em casa por picada no dedo:** £ 33,95. Mede testosterona total e livre. Resultado em 2 a 5 dias, laboratório com certificação UKAS.
2. **Exame venoso completo para confirmar:** £ 49,95 (só o kit), £ 79,95 (kit + coleta em clínica parceira, Goodbody ou Superdrug) ou £ 119,95 (kit + enfermeira em casa). Inclui fígado, rim e PSA, para checar se o tratamento é seguro.
3. **Consulta por vídeo com médico especialista:** "Free if your results confirm low testosterone".
4. **Tratamento:** oral £ 99/mês, injetável £ 99 a £ 169/mês, tópico £ 129 a £ 169/mês. Inclui:
   - medicamento
   - exames de monitoramento
   - consultas de retorno
   - cartas médicas (inclusive para viajar com o remédio)
   - encaminhamentos
   - suporte
   - frete
   - "There are no hidden costs"
5. **Monitoramento:** check-in na 5ª semana. Exames no 3º, 6º e 12º mês, depois a cada 6 meses, todos incluídos.
- Comparativo "Voy × Other clinics" e FAQ de segurança com efeitos colaterais citados (retenção de líquido, acne, ginecomastia).

**Menopausa [VISTO em https://www.joinvoy.com/menopause/pricing]**
- "Complete care, no hidden costs. Midlife care from £79/month". Três passos:
  1. Consulta online de 45 min: **£ 99 (preço de referência £ 145)**
  2. Plano de tratamento a partir de £ 79/mês
  3. "Unlimited ongoing support & monitoring"
- O plano roda em **ciclos de 3 meses, cobrados mensalmente**, com os 3 meses de remédio enviados de uma vez e frete grátis. Inclui:
  - check-in por vídeo de 15 min na 6ª semana
  - consulta de 30 min na 12ª semana
  - exame hormonal se o médico indicar
  - **WhatsApp ilimitado com a equipe clínica**
- "Cancel subscription after 3 months". "You'll only be billed if you choose to start the plan". "There is no pressure to commit to treatment before your appointment."
- Faixas de preço: tratamento vaginal £ 40 a £ 60, não hormonal £ 89 a £ 109.

**Transversal [VISTO]**
- **Indicação:** "Refer a friend — Share your code to both save 50%" (menu da menopausa, https://www.joinvoy.com/). É o mesmo mecanismo citado no briefing.
- **IA:** a "Joy" se apresenta como IA ("powered by our AI").
- **Equipe:** CMO (Dr. Earim Chaudry), diretor médico de saúde masculina (Dr. Jeff Foster, clínico geral do NHS que participou da diretriz britânica de deficiência de testosterona), páginas individuais dos médicos de menopausa ("BMS accredited doctors").
- **Disclaimers e regulação:**
  - "18+, UK only", "Subject to clinical eligibility checks"
  - "Our services are not intended for use in a medical emergency. If you need urgent medical attention, please call 111 or 999"
  - farmacêutico responsável e registro GPhC no rodapé
  - página "Patient safety"

### 4.5 O que o RedePill deve copiar, adaptar e evitar
- **Copiar (quase tudo vale):**
  - **A arquitetura "marca guarda-chuva + Men/Women + linhas de tratamento".** É exatamente a decisão do briefing (mesma plataforma, comunicação diferente) e funciona melhor que a da Hims, que o Helio achou confusa. A home só tem 2 portas. Cada linha tem "Overview / Tratamentos / Como funciona e preço / Resultados / Especialistas / Guias".
  - **Preço por linha, com "o que está incluso" listado item a item e "no hidden costs".** Para o público popular, transparência de preço é o argumento principal.
  - **A tabela "Seu cuidado, comparado"** (RedePill × consulta particular), com a linha "Consulta: R$ 600 a R$ 1.500 contra incluso". É o argumento do briefing ("1/4 da consulta") em formato visual e verificável.
  - **Funil por exame na linha de testosterona** (triagem barata → exame completo → consulta grátis se confirmar → tratamento). Ele resolve o problema "o médico do plano não prescreve" **com segurança clínica** e também filtra quem só quer anabolizante para estética (risco jurídico 3 do briefing).
  - **Calculadora de IMC/elegibilidade** como isca de entrada na linha de emagrecimento.
  - **O "kit de início"** do emagrecimento (remédio para enjoo, coletor, folheto). É um detalhe de cuidado que diferencia e reduz abandono.
  - **Indicação "os dois ganham 50%".**
  - **IA com nome e identificada como IA** ("Joy"). É o modelo certo para o copiloto voltado ao paciente.
  - **Rodapé regulatório** (responsável técnico, registro, "não use em emergência: ligue 192/SAMU"). No Brasil, o RedePill deve trazer diretor técnico médico com CRM e farmacêutico responsável quando houver marketplace.
- **Adaptar:**
  - **A paleta verde-escuro + creme + pastéis por linha** é uma base boa, mas ainda sóbria. O RedePill pode usar a mesma lógica (uma cor por linha de tratamento) com cores **mais saturadas e alegres**, no estilo Fit Feed e Growth, e tipografia sans mais pesada no lugar da serifa leve.
  - **A garantia de dinheiro de volta** é um gatilho forte, mas depende de prometer um resultado. No Brasil, prometer resultado de tratamento é sensível para o CFM. Uma alternativa mais segura é a da Brello: "se o médico não aprovar, devolvemos 100%".
  - **Ciclos de 3 meses cobrados por mês, com fidelidade mínima.** Ajuda o caixa e a adesão clínica (TRT e menopausa precisam de tempo), mas no Brasil é preciso deixar a multa clara (CDC). Testar contra o "cancele quando quiser".
  - **Preço que sobe com a dose (GLP-1):** é honesto, mas assusta. Para o RedePill, a mensalidade cobre o acompanhamento e o remédio entra à parte ou pelo marketplace (fase 2).
- **Evitar:**
  - **Estatísticas de resultado com remédio de marca** ("296% de aumento de testosterona", antes e depois com quilos). No Reino Unido isso passa pelo regulador. No Brasil, a publicidade de medicamento de prescrição ao público leigo e o uso de antes e depois por médicos têm regras próprias. Validar com a advogada antes de usar qualquer número de resultado.
  - **Fragmentar a experiência:** menopausa em subdomínio, FAQ no Zendesk, app separado (Do Health). Parece consequência de aquisições. No MVP do RedePill, tudo deve ficar num lugar só.

---

## 5. Síntese para o RedePill

### 5.1 Padrões que se repetem nas 4 referências
1. **Entrada por "avaliação", não por "compra":** quiz de elegibilidade (KINSYN, Voy), exame de entrada (Hone, Voy TRT) ou aplicação (Soul8). **[INFERÊNCIA]** Isso protege juridicamente e qualifica o lead.
2. **Selos e responsáveis em destaque:** LegitScript (KINSYN, Hone), MHRA, CQC e GPhC (Voy), conselho médico com nome e foto (todas). No Brasil, o equivalente é CRM do diretor técnico, CNPJ, registro e farmácia regularizada.
3. **Reteste e acompanhamento como justificativa da recorrência:** "This isn't a subscription that runs on autopilot" (Hone), monitoramento no 3º, 6º e 12º mês incluído (Voy). **[INFERÊNCIA]** A mensalidade do RedePill precisa de um entregável visível todo mês (check-in, ajuste, exame, mensagem), senão vira "pagar por receita".
4. **WhatsApp como canal clínico:** KINSYN (suporte 24/7), Voy (menopausa ilimitado), Soul8 (contato comercial).
5. **IA declarada:** KINSYN ("AI suggests, provider decides") e Voy ("our AI, Joy"). Nenhuma finge ser humana.

### 5.2 Decisões que estas referências ajudam a tomar
| Pergunta em aberto no briefing | O que as referências sugerem |
|---|---|
| Preço R$ 90, R$ 120 ou R$ 150 | Separar **entrada** (avaliação com consulta, valor único) de **mensalidade** (acompanhamento). Hone: US$ 65 de entrada, depois US$ 25 ou US$ 155/mês + remédio. Voy: £ 99 de consulta, depois £ 79/mês |
| O que entra no plano básico | Item a item, com "sem custos escondidos" (Voy): consulta, check-in em data fixa, reavaliação, chat/WhatsApp, receita, carta médica |
| Formato da consulta | Varia por linha: emagrecimento assíncrono (Voy), TRT e menopausa por vídeo (Voy, Hone). **Depende do parecer jurídico** (Res. CFM 2.314/2022) |
| Comunicação homem × mulher | Uma marca com submarcas (Voy Men / Voy Women) e um tom específico para a menopausa ("you'll feel listened to") |
| Visual | Usar a lógica do Voy (uma cor por linha) e da Hone (status de exame em cores), com **paleta mais saturada** e sans pesada. Rejeitar o neutro-luxo da KINSYN e o preto-dourado da Soul8 |

### 5.3 Pontos para levar à advogada (vindos desta análise)
- Uso de depoimento, antes e depois e estatística de resultado em site de telemedicina (Voy, Soul8 e Hone fazem isso).
- Garantia de "dinheiro de volta se não perder X%". Isso conta como promessa de resultado?
- Médico-fundador ou influenciador recomendando produto ("Hemsworth's Picks" → "Escolhas do Renato").
- Fidelidade mínima de 3 meses com multa (Voy) diante do CDC.
- Exigências de rodapé regulatório para telemedicina e farmácia no Brasil (equivalente ao bloco GPhC do Voy).

### 5.4 Fontes consultadas
- KINSYN: https://kinsyn.com/ · https://kinsyn.com/how-it-works · https://kinsyn.com/about · https://kinsyn.com/faq · https://kinsyn.com/cancellation-policy · https://kinsyn.com/labs/product/core-labs · https://kinsyn.com/weight-management/product/tirzepatide-injectable · CSS https://kinsyn.com/dist/assets/usePostHog-tI3qUsbZ.css
- Hone: https://honehealth.com/ · https://honehealth.com/how-it-works/ · https://honehealth.com/black/ · https://honehealth.com/mens/testosterone-replacement-therapy/ · https://buy.honehealth.com/mens-opt/hp-rebrand · CSS https://honehealth.com/wp-content/themes/HoneHealth_new/static/css/main.min.css
- Soul8: https://soul8.com/ · https://soul8.com/emagrecimento · https://soul8.com/alta-performance · https://soul8.com/saude-longevidade · CSS https://soul8.com/assets/styles-CkaRSbWg.css
- Voy: https://www.joinvoy.com/ · https://www.joinvoy.com/trt/how-it-works · https://www.joinvoy.com/weight-loss/how-it-works · https://www.joinvoy.com/weight-loss/medications/mounjaro · https://www.joinvoy.com/menopause/pricing · https://www.joinvoy.com/pages/money-back-guarantee · https://www.joinvoy.com/sitemap.xml · https://www.instagram.com/joinvoy/ · CSS https://cdn.prod.website-files.com/68fb58dee9b721a422eb1fa3/css/joinvoy.shared.25ac50cd6.css
- **Não acessados ou não analisados:** os quizzes em JavaScript (KINSYN `/quiz/introduction` e `/pre-checkout/kinsyn-intro`, Hone `start.honehealth.com/metis/landing`, Voy `/n/weight-loss/quiz`) e as legendas dos posts do Instagram do Voy (só os textos alternativos ficaram visíveis).
