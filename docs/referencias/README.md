# Referências do RedePill: índice e síntese

Gerado em 28/11/2026 a partir das referências enviadas pelo João e pelo Renato no grupo "Nimbus + Renato - Iniciativas".
Os números e as regras de cada arquivo trazem a URL de origem. O que está marcado como "não verificado" ou "inferência" precisa ser confirmado.

## Arquivos

| Grupo | Análise (Opus): design, layout, conceito, regras de negócio | Pesquisa (Sonnet): mercado, números, regulação |
|---|---|---|
| Lista bruta do WhatsApp | [00-referencias-whatsapp.md](00-referencias-whatsapp.md) | |
| 1. Hims & Hers, Joi + Blokes | [analise/01](analise/01-hims-hers-joi-blokes.md) | [pesquisa/01](pesquisa/01-hims-hers-joi-blokes.md) |
| 2. Longevidade: KINSYN, Hone, Soul8, Voy | [analise/02](analise/02-longevidade-kinsyn-hone-soul8-voy.md) | [pesquisa/02](pesquisa/02-longevidade-kinsyn-hone-soul8-voy.md) |
| 3. Assíncrono e IA: Brello, Form Health, Doctronic | [analise/03](analise/03-assincrono-ia-brello-form-doctronic.md) | [pesquisa/03](pesquisa/03-assincrono-ia-brello-form-doctronic.md) |
| 4. Wearables: Noom, Natural Cycles, Impulso+, Veryfit, B-Life | [analise/04](analise/04-wearables-noom-naturalcycles-impulso-veryfit-blife.md) | [pesquisa/04](pesquisa/04-wearables-noom-naturalcycles-impulso-veryfit-blife.md) |
| 5. Brasil, mercado e regulação | [analise/05](analise/05-brasil-mercado-regulacao.md) | [pesquisa/05](pesquisa/05-brasil-mercado-regulacao.md) |

**Documento consolidado:** [../compilado-negocio.md](../compilado-negocio.md) reúne tudo o que estes arquivos trazem de útil para o negócio, separado por objetivo, público, regras de negócio, monetização, marketing, produto, jurídico, operação, concorrência, riscos e indicadores. Comece por ele.

**Acervo visual:** [layouts/](layouts/) tem uma pasta por empresa, com capturas de página inteira, imagens soltas e um `_indice.md` (ordem das seções, paleta, fontes e componentes). É material de terceiros, só para referência de layout.

## Síntese: o que muda no RedePill

### 1. Regulação (levar à advogada antes do MVP)
- **IA na medicina:** a Res. CFM 2.454/2026 está em vigor desde 26/08/2026. A IA só pode ser apoio ao médico, o paciente precisa ser informado e pode recusar, e o uso fica registrado no prontuário. A IA não pode comunicar diagnóstico nem conduta, e a decisão de prescrever é sempre do médico. Com isso, a IA que se passa pelo médico fica inviável. Fontes: analise/05 e pesquisa/03.
- **Telemedicina:** a Res. CFM 2.314/2022 permite atendimento assíncrono e não exige vídeo nem duração mínima. Porém, não diz que "formulário + aprovação" conta como consulta. Em doença crônica, o paciente precisa de consulta presencial a cada 180 dias. A empresa precisa de inscrição no CRM, de um médico como responsável técnico e de assinatura ICP-Brasil nas receitas.
- **Testosterona (Res. CFM 2.333):** só pode ser prescrita com deficiência comprovada, e é proibido anunciar para estética ou performance. Hims e Joi + Blokes exigem exame e consulta por vídeo para TRT.
- **Controlados:** a receita eletrônica azul ou amarela só vale em plataforma integrada ao SNCR da Anvisa (RDC 1.000/2025). Testosterona é da lista C5, e zolpidem é B1.
- **Comissão de farmácia e pagamento por paciente:** o Código de Ética Médica (arts. 58, 59, 68 e 69) atinge esses modelos. Precisa de parecer jurídico.
- **Precedente:** a Anvisa proibiu a plataforma da Manual/Voy em 26/06/2026 e revogou a proibição em 05/08/2026. É o caso mais próximo do risco do copiloto.

### 2. Modelo de negócio
- **A mensalidade cobra o acompanhamento médico, não o remédio.** É o modelo Hims, com um plano só e o preço do remédio separado.
- **Entrada barata antes da assinatura.** A Hone cobra US$ 65 por exame + consulta, e a Joi + Blokes, US$ 52 por um exame. Isso ajuda a decidir entre R$ 90 e R$ 150 e já filtra quem busca anabolizante para fins estéticos.
- **Garantia de "não aprovado, dinheiro de volta"**, como fazem a Brello e a Joi + Blokes.
- **Cancelamento em 1 clique e aviso antes de cada renovação.** Cobrança é a principal queixa contra Hims (processos na FTC em 2026) e Manual (32% das reclamações no Reclame Aqui).
- **Marketing é o maior custo:** a Hims gastou 39% da receita em marketing em 2025, número confirmado no balanço entregue à SEC. Parcerias com empresas e academias são o canal mais barato.
- **Dados de saúde:** nenhum dado de saúde deve ir para os pixels de Meta, Google ou TikTok. Esse é um dos motivos do processo da FTC contra a Hims.

### 3. Produto
- **Copiloto, no modelo Doctronic:** a IA gera uma nota estruturada (SOAP) para o médico. O RedePill deve copiar o que acontece nos bastidores e não o que a Doctronic mostra ao paciente, porque ela apresenta diagnósticos e isso é vedado no Brasil.
- **Proposta de anamnese padrão em 10 blocos:** está nas seções 4.2 e 4.3 de [analise/03](analise/03-assincrono-ia-brello-form-doctronic.md).
- **Ele/Ela:** um domínio com um botão para alternar entre as linhas, no modelo Joi + Blokes, sai mais barato que dois sites, como faz a Hims.
- **A IA deve aparecer declarada como IA**, no padrão "a IA sugere, o médico decide" da KINSYN e da Joy, a IA do Voy.

### 4. Design
- Todas as referências de longevidade são escuras e premium (Soul8, Joi + Blokes, Clínica Inteligente, Impulso+). O RedePill tem espaço para se diferenciar com um visual acessível e colorido.
- A Hims usa um template só e troca a paleta por gênero. O Voy tem uma tabela que compara o preço com clínicas tradicionais, o que deixa visível o argumento de "1/4 da consulta".
- Paletas em hex e fontes de cada site estão nos arquivos `analise/`.

### 5. Wearable (fase 3)
- Ninguém fabrica o próprio aparelho ou vende o aparelho solto. A Noom usa uma pulseira pronta da Sensor Bio. A Natural Cycles inclui a pulseira no plano anual.
- A Impulso+ (Brasil) já tem pulseira, IA e painel médico (R$ 1.499 de adesão + R$ 129/mês), mas não prescreve. Provavelmente é o "app do Fábio Gurgel".
- Uma pulseira que mede SpO2 vira dispositivo médico na Anvisa (Nota Técnica 12/2024). A Veryfit mede SpO2 e não mede temperatura, o que deixa de fora a linha feminina.

## Correções ao briefing
- **"Manual (BR)":** é a Manual britânica, que opera no Brasil desde 2019. Aqui usa as marcas Manual (queda de cabelo, a partir de R$ 55) e Voy (emagrecimento, a partir de R$ 349 por mês).
- **Anel Halo:** custa R$ 447,90, não "menos de R$ 300". A ligação com influenciadoras de Jurerê não foi verificada.
- **Counsel Health:** a compra pela Oura por US$ 625 mi está confirmada (10/11/2026). A proporção de 1 médico para 25 mil pacientes é alegação da própria empresa.
- **Artigos da Forbes e da Exame:** são do mesmo autor e são textos de opinião. A Forbes erra a regra do CFM sobre a Comissão de IA.

## Perguntas para o Renato
1. O "app do Fábio Gurgel" é a Impulso+?
2. A advogada é Marina de Andrade (LVS Advocacia, OAB/SC) ou a Fernanda citada no briefing?
3. Qual é o concorrente brasileiro de R$ 150/mês? As candidatas são a B-Life (R$ 1.800/ano, ou 12x R$ 150) e o crédito de indicação da Manual.

## Lacunas
- Os quizzes completos de Form Health, KINSYN, Hone e Voy não foram lidos, porque carregam por JavaScript ou exigem enviar formulário.
- Os 7 pontos do reel da Konder Bornhausen não foram vistos, porque o Instagram exige login. Os 7 pontos nos arquivos são uma síntese feita a partir da resolução.
- Reddit, Crunchbase e Reclame Aqui bloquearam o acesso. Os números do Reclame Aqui da Manual/Voy vêm de matéria paga pela empresa.
