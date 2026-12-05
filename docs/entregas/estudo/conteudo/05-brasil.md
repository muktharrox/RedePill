# 5. Brasil: mercado e regras
> O que os concorrentes brasileiros cobram, o que a lei brasileira proíbe e o que isso muda nos modelos que vêm de fora?

## Em uma página
Este capítulo junta três coisas: o mapa de concorrentes e preços no Brasil, as normas do CFM e da Anvisa que valem para telemedicina por assinatura, e os dois artigos e os contatos jurídicos que circularam no grupo dos sócios.
A conclusão principal: no Brasil, quem desenha o produto é a regra, não a referência estrangeira. A plataforma é estabelecimento médico, a IA tem de aparecer como IA, a farmácia não pode pagar comissão sobre a receita e a publicidade não pode prometer resultado nem oferecer consulta grátis.
O mercado tem entrada muito barata (consulta de R$ 69 a R$ 89, Manual a partir de R$ 55) e ninguém vende saúde hormonal por assinatura com preço público. O espaço existe, mas é o mais regulado do setor.
A maior fraqueza dos grandes é cobrança e renovação automática. Essa é a brecha de posicionamento mais barata para o RedePill.
Tudo aqui é leitura de norma feita pela pesquisa, não parecer jurídico. Cada regra precisa passar pela advogada antes de virar regra de produto (pesquisa 05).

## Os números que importam
| Número | O que significa | Fonte |
|---|---|---|
| R$ 2.316 | Renda domiciliar por pessoa no Brasil em 2025 (valor nominal). R$ 150 por mês pesa 6,5% disso; R$ 90 pesa 3,9% | (pesquisa 05, IBGE; compilado 2.2) |
| 39,2% | Parte da receita da Hims & Hers gasta em marketing em 2025 (US$ 919,3 mi de US$ 2.347,6 mi), confirmada no balanço entregue à SEC | (pesquisa 05) |
| 32% | Parte das 2.136 reclamações da Manual no Reclame Aqui (abril a setembro de 2026) que é cobrança indevida, quase sempre renovação automática. Dado de matéria paga pela empresa, não verificado | (pesquisa 05; compilado 5.5) |
| 180 dias | Prazo máximo entre consultas presenciais em doença crônica ou acompanhamento longo, pela Res. CFM 2.314/2022 | (pesquisa 05; compilado 7.1) |
| R$ 55 a R$ 89 | Piso de entrada do mercado: Manual a partir de R$ 55 no 1º pedido do plano trimestral, Medleve R$ 69, Omens R$ 79 a R$ 89 por consulta | (pesquisa 05; compilado 4.2) |
| 39 milhões | Vínculos em planos de saúde empresariais (de 53,1 mi no total, set/2026). Tamanho do canal "a empresa paga, o funcionário usa". Número de reportagem, com inconsistência frente a agosto | (pesquisa 05; compilado 2.2) |

## Item: Diretor técnico e registro no CRM antes do MVP
**Quem faz:** exigência do CFM para toda empresa de telemedicina; o Parecer CFM 15/2026 tratou o tema diretamente.
**O que é:** a plataforma que faz ato médico é, para o CFM, um "estabelecimento médico virtual". Precisa de sede no Brasil, inscrição no CRM do estado da sede e um médico como diretor técnico inscrito nesse CRM. O nome e o CRM dele vão no site e em toda peça de publicidade.
**Por que funciona:**
- Resolve uma das 8 perguntas jurídicas do briefing sem custo de parecer: o texto responde "sim, precisa" (pesquisa 05; compilado 7.8).
- O diretor técnico responde por segurança da informação, prontuário, sigilo e, pela Res. 2.336, pela publicidade da empresa. É a peça que segura LGPD, IA e marketing ao mesmo tempo (pesquisa 05).
**Por que pode não funcionar:**
- É custo fixo antes da primeira venda. O briefing tratava a V1 como "sem firula" (compilado 7.2).
- A Res. CFM 2.147/2016, que traz as regras de diretoria clínica, não foi lida pela pesquisa. As obrigações exatas ainda estão abertas (pesquisa 05).
**No Brasil:** nos EUA a Hims opera sob regras de estado e da FDA. Aqui a plataforma em si é fiscalizada pelo CRM, e a falta de sede física não a livra da Comissão de Ética Médica (pesquisa 05).
**Veredito para o RedePill:** ADOTAR. Sem isso não há lançamento legal; contratar o diretor técnico junto com a abertura da empresa.
**Fonte:** pesquisa 05, seções 6.4 e 7, item 1; compilado 7.1 e 7.8.

## Item: IA declarada: "a IA prepara, o médico decide"
**Quem faz:** exigência da Res. CFM 2.454/2026, em vigor desde 26/08/2026. A Clínica Inteligente já usa ressalvas no mesmo espírito ("a tecnologia não substitui o profissional").
**O que é:** a IA do RedePill organiza a anamnese (o questionário de saúde) e resume o caso, mas aparece para o paciente como IA. O paciente é avisado, pode recusar, e o uso de IA fica registrado no prontuário. Diagnóstico, conduta e receita saem sempre do médico.
**Por que funciona:**
- É o que a norma exige: IA só como apoio (arts. 4º e 18), aviso ao paciente e direito de recusa (art. 5º e art. 11), registro no prontuário (art. 4º, V) e vedação de a IA comunicar diagnóstico ou decisão terapêutica sem mediação humana (art. 5º, §2º) (pesquisa 05).
- Vira argumento de venda e de confiança. A Forbes diz que startups que se anteciparam à norma encurtaram o ciclo de venda com hospitais; isso vale também para empresas e academias (análise 05).
- Abre uma métrica de produto: a concordância entre médico e copiloto, como a Doctronic mede (91% de concordância, número que a Forbes cita sem fonte) (análise 05).
**Por que pode não funcionar:**
- O copiloto provavelmente é "médio risco" e exige avaliação de risco documentada e monitoramento. Se ele sugerir a receita pronta e o médico só clicar "aprovar" para 2.000 pacientes, pode ser lido como alto risco ou supervisão de fachada (análise 05).
- Se o copiloto for sistema próprio, a empresa precisa de uma Comissão de IA e Telemedicina ligada à diretoria técnica (art. 14). Isso entra no custo da V1 (pesquisa 05).
- O produto precisa de um caminho sem IA para quem recusa, em que o médico lê a anamnese crua (análise 05).
- A Anvisa proibiu a plataforma da Voy em 26/06/2026 por entender que o questionário que recomenda remédio era software médico sem registro, e recuou em 05/08/2026. O copiloto do RedePill fica mais perto de "software de apoio à decisão" que o questionário da Voy (compilado 7.10).
**No Brasil:** a ideia da reunião de o paciente "achar que fala com o médico" colide com os arts. 5º e 11 e fica inviável (pesquisa 05). Modelos de fora que mostram diagnóstico ao paciente, como a Doctronic, não podem ser copiados na parte que o paciente vê (README).
**Veredito para o RedePill:** ADOTAR. É obrigação legal e também a frase de marca mais segura que o RedePill pode usar.
**Fonte:** pesquisa 05, seção 3; análise 05, seções 2.3 e 4.3; compilado 7.2 e 7.10.

## Item: Comissão da farmácia sobre a receita
**Quem faz:** o briefing previa um marketplace de farmácias com rebate de "30% ou mais". A Eles divide a mensalidade entre médico e farmácia parceira e nega ser marketplace. A Impulso+ oferece desconto em farmácia como benefício ao assinante.
**O que é:** a plataforma ganha um percentual da farmácia ou da manipulação que vende o remédio prescrito pelo médico da própria plataforma.
**Por que funciona:**
- É uma segunda receita sem custo de aquisição: o paciente já vai comprar o remédio, e Manual, Eles e Elas mostram que ele aceita comprar tudo num lugar só (pesquisa 05).
**Por que pode não funcionar:**
- O Código de Ética Médica veda ao médico o exercício mercantilista (art. 58), a vantagem por paciente encaminhado (art. 59), a interação ou dependência de farmácia (art. 68) e a vantagem pela prescrição (art. 69) (pesquisa 05).
- O Parecer CRM-PA 07/2026 diz que telemedicina associada a farmácia colide com os arts. 58 e 69, e que receita com logo de farmácia pode configurar vantagem. É parecer de um CRM estadual e não tratou de plataforma que recebe comissão, mas é o indício mais claro que existe (pesquisa 05).
**No Brasil:** o que funciona na Hims (venda integrada de consulta e remédio) esbarra no Código de Ética. Mesmo o modelo da Eles vai para a advogada (compilado 4.6).
**Veredito para o RedePill:** EVITAR na V1. Receita aberta, o paciente escolhe a farmácia, a plataforma ganha só a mensalidade; desconto como benefício, sem percentual, só depois de parecer.
**Fonte:** pesquisa 05, seção 6.3 e seção 7, item 4; compilado 4.6 e 7.5.

## Item: Consulta assíncrona por questionário, como a Manual
**Quem faz:** Manual (questionário com foto e médico que avalia depois, sem vídeo). A Voy Brasil faz o mesmo com endocrinologista em até 1 dia útil.
**O que é:** o paciente preenche a anamnese, o médico revisa em outro momento e decide se prescreve. Não há conversa ao vivo.
**Por que funciona:**
- A Res. CFM 2.314/2022 permite telemedicina assíncrona e não exige vídeo nem duração mínima (pesquisa 05; compilado 7.1).
- É o que permite a conta de 1 médico para 1.500 a 2.000 pacientes do briefing.
**Por que pode não funcionar:**
- A norma não diz se "formulário preenchido + aprovação do médico" vale como consulta para prescrever. Não há parecer do CFM sobre isso (compilado 7.1).
- Em doença crônica, a consulta presencial com o médico assistente tem de acontecer a cada 180 dias, no máximo (art. 6º, §2º). É o ponto mais sensível para TRT, GLP-1 e saúde mental por assinatura, e esse custo ainda não está na mensalidade (pesquisa 05; compilado 4.5).
- A 1ª consulta pode ser virtual, mas deve ter seguimento presencial (art. 6º, §3º) (pesquisa 05).
**No Brasil:** se o "médico assistente" puder ser outro médico (do plano de saúde do paciente ou de uma rede parceira), o modelo cabe na assinatura. Se não, o plano básico muda. É pergunta direta para a advogada (compilado 7.12, pergunta 3).
**Veredito para o RedePill:** TESTAR, pilar por pilar e só depois do parecer. Cabelo e vida sexual são os candidatos naturais; crônicos levam o presencial de 180 dias no desenho desde o início.
**Fonte:** pesquisa 05, seções 5.1, 6.4 e 7, item 3; compilado 4.5 e 7.1.

## Item: Testosterona só com exame e sem discurso fitness
**Quem faz:** nenhum player brasileiro vende reposição de testosterona (TRT) por mensalidade com preço público. Fora, a Hims passou a oferecer testosterona com exame de sangue em casa (pesquisa 05).
**O que é:** a linha "Energia e hormônios" do RedePill entra só com diagnóstico laboratorial de deficiência, e toda a comunicação fala de saúde hormonal, não de estética nem de desempenho.
**Por que funciona:**
- O espaço está vazio: a busca só achou consulta avulsa de endocrinologia, de R$ 179,90 a R$ 500 (pesquisa 05).
- A Res. CFM 2.333/2023 não proíbe a TRT clínica: admite reposição com deficiência comprovada (arts. 1º e 2º) (pesquisa 05).
- Exigir exame filtra quem busca anabolizante e protege o médico (compilado 7.3).
**Por que pode não funcionar:**
- O art. 3º veda testosterona sem comprovação diagnóstica, uso estético, uso para desempenho, hormônios vendidos como "bioidênticos" ou "nano", SARMs, e cursos, eventos e publicidade que estimulem esses usos (pesquisa 05).
- O público fitness do Renato é justamente o do mercado negro. O conteúdo dele entra na vedação do inciso VI (pesquisa 05).
- Na linha feminina, a Res. CFM 1.999/2012 veda hormônio para retardar o envelhecimento: "anti-idade" fica fora do texto (pesquisa 05).
**No Brasil:** o produto é saúde hormonal, não "cutting e bulking". Oxandrolona e afins ficam fora do catálogo, e o questionário bloqueia quem pede ganho de massa (pesquisa 05).
**Veredito para o RedePill:** ADAPTAR. Entrar no espaço vazio, mas com exame obrigatório, filtro na anamnese e comunicação revisada pelo diretor técnico.
**Fonte:** pesquisa 05, seções 5.1, 6.1 e 7, item 2; compilado 7.3.

## Item: Receita digital de controlados em plataforma integrada ao SNCR
**Quem faz:** exigência da Anvisa pela RDC 1.000/2025, em vigor desde 13/02/2026.
**O que é:** remédios controlados podem ter receita eletrônica, mas só se emitida em plataforma integrada ao SNCR (Sistema Nacional de Controle de Receituários), com assinatura ICP-Brasil (certificado digital oficial). Foto, PDF assinado depois ou assinatura do gov.br não valem (compilado 7.6).
**Por que funciona:**
- Permite operar a maior parte dos pilares 100% online, com receita válida em qualquer farmácia (compilado 7.6).
- A tabela da Portaria 344/98 dá a ordem de entrada dos pilares: testosterona é C5 (receita de controle especial em 2 vias), antidepressivos como fluoxetina são C1, zolpidem é B1 (notificação azul) (compilado 7.7).
**Por que pode não funcionar:**
- Para as notificações azul e amarela, o médico ainda pede a numeração à vigilância sanitária local. Isso dificulta uma operação digital no país todo (compilado 7.6).
- Continua aberto se controlado pode sair de teleconsulta assíncrona (compilado 7.6).
- Canetas de GLP-1 têm receita retida desde 23/06/2025, válida por até 90 dias; a regra para tirzepatida manipulada não teve resultado confirmado. O texto integral da RDC não foi lido (pesquisa 05; compilado 7.6).
**No Brasil:** Sono e mente, um dos pilares de lançamento, é o que pede a infraestrutura mais pesada se usar zolpidem ou antidepressivo (compilado 7.7).
**Veredito para o RedePill:** ADAPTAR. Contratar prescritor já integrado ao SNCR e lançar o pilar de sono com condutas que não dependam de notificação azul até a advogada responder.
**Fonte:** compilado 7.6 e 7.7; pesquisa 05, seção 6.4.

## Item: Mensalidade que cobra o acompanhamento, sem o remédio
**Quem faz:** é o desenho do briefing (avaliação de R$ 79 e depois R$ 150 por mês, provisório). Voy Brasil (a partir de R$ 349) e B-Life (12x de R$ 150) também cobram sem incluir remédio.
**O que é:** a mensalidade paga médico, chat, ajuste de dose, retorno e renovação de receita. O remédio é comprado à parte.
**Por que funciona:**
- Evita depender da farmácia (ver o item da comissão) e deixa a receita aberta (compilado 4.6).
- Em escada (avaliação barata, mensal, anual em 12 vezes), acomoda as posições dos sócios: o compilado sugere, por exemplo, mensal de R$ 150 e anual em 12x de R$ 120, ou mensal de R$ 119 a R$ 129. As fontes sustentam a estrutura, não os valores (compilado 4.5).
- A B-Life vende R$ 1.800 por ano em 12x de R$ 150: garante 12 meses de receita e mostra um número menor (compilado 4.5; README).
**Por que pode não funcionar:**
- Na vitrine, o paciente compara com Manual a partir de R$ 55 e Eles a partir de R$ 80, que **incluem** remédio e entrega. Sem explicar o que a mensalidade cobre, o RedePill parece caro (pesquisa 05).
- R$ 150 pesa 6,5% da renda média por pessoa. Remédio e exames ainda entram por fora (compilado 2.2).
- O argumento "1/4 da consulta" usa consulta de R$ 700 a R$ 1.500. As fontes acharam R$ 179,90 a R$ 500 no presencial e R$ 150 em teleconsulta (compilado 2.2).
- O risco é o paciente "pegar a receita e cancelar" (análise 05).
**No Brasil:** a Exame mostra que interesse em saúde não é disposição de pagar todo mês por anos. Só segura quem entrega algo visível todo mês: retorno com data, exame de controle, renovação dentro do plano (análise 05; compilado 5.4).
**Veredito para o RedePill:** ADAPTAR. Manter o modelo, mas mostrar o custo total com o remédio estimado e a "data do próximo retorno" na tela; trocar a âncora de preço por uma fonte brasileira.
**Fonte:** pesquisa 05, seções 2.2 e 5.3; análise 05, seção 3.4; compilado 2.2, 4.2 e 4.5.

## Item: Cobrança transparente como bandeira
**Quem faz:** ninguém no Brasil se posiciona assim. O contraexemplo é a Manual: 32% das queixas são cobrança indevida por renovação automática (dado de matéria paga, não verificado).
**O que é:** preço, ciclo e data de renovação na tela antes do cartão, cobrança só depois da aprovação do médico, aviso por WhatsApp 3 dias antes de cada renovação e cancelamento em 1 clique no app (compilado 5.5).
**Por que funciona:**
- É a maior fraqueza dos grandes, aqui e fora: a Hims foi processada pela FTC, Califórnia e Utah em 29/07/2026 por cobrança e cancelamento escondido (alegações, a empresa nega); o Noom fez acordo de US$ 62 mi pelo mesmo motivo (compilado 5.5).
- As queixas do setor são de cobrança, cancelamento, entrega e falta de humano, quase nunca da medicina (compilado 5.5).
- A Manual mantém o selo RA1000 com milhares de queixas porque resolve. Dá para copiar a meta de resposta rápida (compilado 5.5).
**Por que pode não funcionar:**
- Cancelamento fácil reduz receita no curto prazo. Fidelidade com multa, plano anual com renovação automática e arrependimento de 7 dias dependem do Código de Defesa do Consumidor e de parecer (compilado 7.12, pergunta 20).
**No Brasil:** o Reclame Aqui é vitrine pública. Abrir o perfil no lançamento e responder em menos de 24 h vira marketing (compilado 5.5).
**Veredito para o RedePill:** ADOTAR. Custa pouco e ataca o ponto fraco do maior concorrente.
**Fonte:** pesquisa 05, seção 5.3; compilado 5.5; README, seção 2.

## Item: Entrada paga e barata no lugar da "primeira consulta grátis"
**Quem faz:** Omens (R$ 79 a R$ 89) e Medleve (R$ 69) cobram por consulta. Fora, a Hone cobra US$ 65 por exame com consulta.
**O que é:** uma avaliação de entrada com preço fixo e baixo, abatida na primeira mensalidade, com a promessa "se o médico não aprovar, devolvemos 100%".
**Por que funciona:**
- A Res. CFM 2.336/2023 veda anunciar "serviço médico gratuito", e a regra vale para empresa de qualquer ramo que contrate médico (art. 11, §4º, c). "Primeira consulta grátis" fica proibida (pesquisa 05).
- A mesma norma permite divulgar preço, forma de pagamento e desconto em campanha (art. 9º) (pesquisa 05).
- Cobrar filtra curiosos e quem busca anabolizante (README).
**Por que pode não funcionar:**
- A avaliação de R$ 79 do briefing tem o mesmo preço da consulta avulsa da Omens. O paciente pode fazer a avaliação e não assinar.
- Se "devolvemos 100%" conta como serviço gratuito pela Res. 2.336 é pergunta aberta (compilado 7.12, pergunta 17).
- Desconto não pode ser vinculado a venda casada nem a premiação (art. 9º, VIII) (pesquisa 05).
**No Brasil:** a garantia por resultado da Voy (devolve se não perder 10% do peso) é promessa de resultado, vedada pelo art. 11. Só a garantia por aprovação médica é candidata (compilado 5.4).
**Veredito para o RedePill:** ADOTAR a entrada paga; a garantia de devolução vai junto só depois do aval da advogada.
**Fonte:** pesquisa 05, seção 6.2; compilado 4.5, 5.3 e 5.4.

## Item: Marketing pelo rosto do fundador, sem promessa de resultado
**Quem faz:** o plano do briefing usa o alcance orgânico do Renato. Fora, a Joi + Blokes diz ter crescido com fundadores na mídia (receita autodeclarada) e a KINSYN põe o Chris Hemsworth sempre ao lado de um diretor médico.
**O que é:** o Renato e influenciadores levam a marca, mas cada peça segue a Res. 2.336: sem promessa, com médico identificado e revisada pelo diretor técnico.
**Por que funciona:**
- Marketing é o maior custo do setor: a Hims gasta 39,2% da receita nele (pesquisa 05). Alcance orgânico reduz o CAC (custo de aquisição de cliente).
**Por que pode não funcionar:**
- A Res. 2.336 veda garantir ou insinuar resultado, imagem sedutora que induza garantia e antes e depois fora do formato educativo (com casos bons, ruins e complicações, sem edição) (pesquisa 05).
- Conteúdo fitness sobre hormônio cai na vedação da Res. 2.333 (art. 3º, VI) (pesquisa 05).
- A norma obriga médicos e, "no que couber", empresas. Até onde alcança um fundador que não é médico está em aberto; o médico que aparece na peça responde no CRM (pesquisa 05).
- Programa de indicação com desconto, como o da Manual, precisa de aval: a regra atual da Manual tem duas versões nas fontes (R$ 150 de crédito ou 50% de desconto) (pesquisa 05).
**No Brasil:** frases que funcionam fora ("99,9% de objetivos alcançados" da Soul8, "a IA te receita", a imagem por IA de "como você vai ficar") viram risco aqui. Peça com IA segue a publicidade médica (Res. 2.454, art. 7º, §3º) (compilado 5.3).
**Veredito para o RedePill:** ADAPTAR. Usar o Renato, mas com um guia de "pode e não pode" de uma página antes do 1º post e nenhum anúncio que cite remédio, dose ou "shape".
**Fonte:** pesquisa 05, seções 6.1, 6.2 e 7, item 6; compilado 5.1 e 5.3.

## Item: Dado de saúde fora dos pixels de anúncio
**Quem faz:** é a lição do processo da FTC contra a Hims (uma das acusações é ter enviado listas de clientes e eventos ligados a condições de saúde para plataformas de anúncio) e do caso Noom apontado pela Privacy International em 2021.
**O que é:** o pixel (código de rastreamento de anúncio) de Meta, Google ou TikTok fica só nas páginas institucionais. Nenhum evento de conversão leva condição de saúde, remédio ou resposta da anamnese (compilado 5.1).
**Por que funciona:**
- Dado de saúde é dado sensível pela LGPD, e as resoluções do CFM remetem a ela (compilado 7.9).
- A Res. 2.454 veda ao médico usar IA que não garanta segurança mínima a dados sensíveis (art. 6º, §3º) (pesquisa 05).
- Em empresas, dado agregado protege o funcionário: a Impulso+ só mostra ao gestor grupos de 10 pessoas ou mais (compilado 4.6).
**Por que pode não funcionar:**
- Sem eventos detalhados, a mídia paga otimiza pior e o CAC sobe.
- A base legal e o formato do consentimento para dado de saúde não foram pesquisados (compilado 7.9).
**No Brasil:** o processo da FTC é lei americana e serve só de alerta; a régua aqui é LGPD mais CFM (compilado 7.9).
**Veredito para o RedePill:** ADOTAR. A regra é simples de pôr no código desde o 1º dia e cara de corrigir depois.
**Fonte:** compilado 5.1, 4.6 e 7.9; pesquisa 05, seção 3.2.

## Item: Canal de empresas e academias
**Quem faz:** Impulso+ cobra da empresa R$ 599 por vida na ativação e de R$ 59 a R$ 139 por vida por mês, com mínimo de 30 vidas. A Wellhub começou vendendo ao consumidor e só escalou como benefício corporativo (dado sem fonte no artigo).
**O que é:** a empresa ou a academia paga, o funcionário ou aluno usa. O briefing cita academias como Cellfit e Pratique.
**Por que funciona:**
- São cerca de 39 milhões de vínculos em planos empresariais: a distribuição barata que o B2C não tem (análise 05).
- A Exame argumenta que no B2C o CAC, o cancelamento e a sensibilidade a preço pesam mais (pesquisa 05).
- Governança de IA documentada vira argumento comercial na venda para empresas (análise 05).
**Por que pode não funcionar:**
- Pagar a academia por paciente captado pode tocar o art. 59 do Código de Ética (compilado 4.6).
- No B2B2C, a receita depende de o contrato ser renovado e de o funcionário usar (análise 05).
**No Brasil:** o gestor não pode ver dado individual de saúde, só agregado (compilado 4.6).
**Veredito para o RedePill:** TESTAR. Um piloto com uma academia e preço por vida, sem comissão por paciente até o parecer.
**Fonte:** análise 05, seção 3.4; compilado 4.6 e 5.1; pesquisa 05, seção 2.2.

## O que este capítulo ensina ao RedePill
1. **A estrutura médica vem antes do site.** Abrir a empresa já com diretor técnico, inscrição no CRM e responsável técnico; nome e CRM dele no rodapé e em todo perfil.
2. **A IA é declarada e o médico assina.** Escrever o aviso de IA e o direito de recusa no termo de uso, criar o fluxo sem IA, registrar o uso no prontuário e medir a concordância médico e copiloto desde o 1º atendimento.
3. **Receita aberta, sem comissão.** Tirar o rebate de farmácia da V1 e só voltar ao tema com parecer escrito sobre os arts. 58, 59, 68 e 69.
4. **Preço explicado, cobrança limpa.** Mostrar o que a mensalidade cobre e o custo total com remédio estimado; cobrar só depois da aprovação, avisar antes de renovar e cancelar em 1 clique.
5. **Levar à advogada uma pauta fechada.** Prioridade: regra dos 180 dias, consulta por questionário, controlados em assíncrono, garantia de devolução, indicação e afiliados, e o alcance da publicidade sobre o Renato (lista de 25 perguntas no compilado 7.12).

## Perguntas em aberto
1. Quem é o "concorrente brasileiro de R$ 150 por mês"? A pesquisa não o achou; as candidatas são a B-Life (12x R$ 150) e o crédito de indicação da Manual. Falta o link do Renato.
2. A advogada indicada é a Marina de Andrade (LVS Advocacia, SC) ou a "Fernanda" do briefing, e ela já atende plataformas digitais e trabalha com a Res. 2.454? O portfólio dela parece anterior à norma.
3. Quais são os 7 pontos do reel da Konder Bornhausen? O vídeo exige login; os 7 pontos dos arquivos são síntese feita a partir da própria resolução, não a lista do escritório.
