# RedePill: briefing da reunião de alinhamento

> Fonte: transcrição em [reuniao.md](reuniao.md). A transcrição troca os nomes dos falantes com frequência. Por isso, este documento atribui as falas por contexto e não pelo "Speaker N".
> Os dados de mercado citados na conversa (valores de aquisições, números de concorrentes) **não foram verificados**.

---

## 1. Resumo em 5 linhas

1. **O que é:** uma plataforma de telemedicina por assinatura (web + app) que conecta a pessoa a um médico. O médico prescreve tratamentos de saúde e performance que o plano de saúde não costuma prescrever.
2. **Para quem:** um público B2C de classe média/popular que quer hormônio, emagrecedor, remédio para sono/ansiedade, queda de cabelo ou libido e esbarra no médico do plano ou na consulta particular de R$ 700 a R$ 1.500.
3. **Como ganha dinheiro:** mensalidade recorrente (faixa discutida: R$ 90 a R$ 150). Depois vem a receita de marketplace (farmácias, manipulação), os planos superiores (personal, nutri) e, numa fase futura, o wearable.
4. **Modelo de referência:** Hims & Hers (EUA). Mesma estrutura, com marcas/sites separados para homem e mulher.
5. **Meta:** MVP simples e lançamento na **segunda quinzena de dezembro**. O foco está no marketing, com a tecnologia enxuta.

---

## 2. Pessoas e papéis

| Pessoa | Papel | Participação |
|---|---|---|
| **Renato** | Idealizador e mentor. Vai tocar o dia a dia, é o rosto da marca (founder-led growth) e já produz conteúdo de wellness | 50% |
| **Ederson** | Sócio. Cuida da estruturação do negócio e da modelagem financeira | 50% (junto com Hélio) |
| **Hélio** | Sócio de tecnologia. Constrói o MVP ("em uma semana, se o escopo vier detalhado") | 50% (junto com Ederson) |
| **Malu** | Designer. Cuida do nome, da logo e da identidade visual | externa |
| **Capitol** | Contabilidade e financeiro | externa |
| **Fernanda** (+ advogado da área médica, contato do Renato) | Validação jurídica | externa |

**Sociedade:** 50/50 (Renato / Ederson + Hélio). O investimento também é dividido 50/50.

---

## 3. Problema e público

### A dor
- **O médico do plano não prescreve.** Ele segue a faixa de referência do exame ("tua testosterona deu 500, está normal") e evita o risco de prescrever.
- **A consulta particular é cara.** Custa de R$ 700 a R$ 1.500 só para conseguir a receita.
- **O plano não integra os cuidados.** Sono, hormônios, metabolismo e saúde sexual ficam espalhados entre endócrino, uro e gineco, e cada especialista trata o pedido como "firula".
- **O mercado negro é o atalho atual.** O Paraguai tem esteroides sem controle sanitário. Na conversa foram citados lotes contaminados e um caso de queda de cabelo irreversível depois de 15 dias de uso.

### O público
- **Ele:** compra suplemento da Growth e da Max Titanium e segue Renato Cariani, Júlio Balestrin e Toguro.
- **Ela:** está na perimenopausa ou na menopausa, com baixa libido, ganho de peso, sono ruim.
- **Perfil econômico:** em geral, classe média/popular. A pessoa pode seguir só parte da prescrição, por exemplo comprar só o fármaco principal e pular os manipulados.
- **Também é público:** quem sofre com ansiedade, depressão ou insônia e não tem acesso a receita.

---

## 4. Pilares de tratamento (o que a plataforma resolve)

| Pilar | Exemplos citados |
|---|---|
| Reposição hormonal (TRT / menopausa) | Testosterona (Deposteron, Durateston), estradiol, hormônios manipulados |
| Emagrecimento / metabólico | Agonistas de GLP-1 (canetas) |
| Saúde mental e sono | Ansiolíticos, antidepressivos (ISRS), indutores de sono |
| Saúde sexual | Libido, disfunção erétil, ejaculação precoce (homem e mulher) |
| Queda capilar | Prescrição para calvície masculina |

A proposta é ter **dois grandes recortes, homem e mulher**, sobre a mesma plataforma. É o modelo Hims / Hers.

---

## 5. Produto

### V1 (MVP): "faca na boca", sem firula
1. **Cadastro + anamnese padrão.** É um questionário fixo com os objetivos do paciente, montado a partir do procedimento de um médico de referência (pagar a hora de consultoria de um médico do esporte para definir as perguntas).
2. **Copiloto médico.** O sistema cruza as respostas e gera um **relatório resumido** para o médico decidir rápido (idade, peso, altura, objetivo, histórico). Isso é o que permite a meta de 1 médico para 1.500 a 2.000 pacientes por mês.
3. **Consulta.** É a etapa de telemedicina, e o formato depende da resposta jurídica: vídeo, chat ou assíncrona.
4. **Prescrição digital** com registro, CID e receita com QR code.
5. **Web + app.**

**Decisão sobre a anamnese:** a primeira anamnese é **padrão** (o "chassi"). Campos extras opcionais podem vir depois. O médico complementa por chat. Hélio propôs formulário livre por profissional, como fez no projeto Evo. O grupo preferiu começar padronizado.

### Fase 2 em diante (depois de tracionar)
- **Marketplace** de farmácias, indústria e farmácias de manipulação, com dispensação e entrega. Referência: a Manual, que tem parceria com farmácias de manipulação próximas do cliente e entrega em cerca de 3 dias.
- **Plano avançado** com personal trainer (treino) e nutricionista (dieta). A IA gera o plano e um profissional parceiro revisa e assina.
- **Integração com wearables** via API: Apple Watch, Samsung, Garmin, Fitbit, Withings.
- **Wearable próprio** (anel/pulseira) com fornecedor da China. Renato tem importadora. Só depois de **1.000 a 3.000 usuários**.
- **Motivação visual:** foto do paciente + imagem gerada por IA de "como você vai ficar".
- **Programa de indicação** (ver seção 7).

---

## 6. Modelo de negócio e monetização

### Receitas
| Fonte | Quando | Observação |
|---|---|---|
| Assinatura mensal (consulta + prescrição) | V1 | Núcleo do negócio: receita recorrente |
| Planos superiores (personal, nutri) | Fase 2 | Upsell |
| Marketplace / farmácias / manipulação | Fase 2 (2–3 meses) | Comissão/rebate citado como "30% ou mais". **Ver riscos jurídicos** |
| Wearable (venda ou comodato + assinatura) | Fase 3 | Modelos Whoop (dá o aparelho, cobra assinatura) vs. Oura (vende o aparelho) |
| B2B2C (empresas e academias) | Futuro | Modelo Gympass/Wellhub e TotalPass. Canal de aquisição, não substitui o B2C |

### Preço: **em aberto**
| Posição | Argumento |
|---|---|
| **R$ 90 a R$ 100** (Ederson) | Com 1 médico atendendo 1.500 a 2.000 pacientes, já dá alta rentabilidade. Depois sobe para R$ 150 a R$ 200 com o cliente já fidelizado |
| **R$ 150** (Renato, Hélio) | Subir depois faz o cliente "se sentir lesado". Também não queremos aviltar o valor da consulta médica. "Se for pra errar, erra pra cima" |
| **R$ 120** (sugestão) | Um pouco abaixo do concorrente brasileiro que cobra R$ 150 |

**Argumento de venda (vindo da Hims):** custar **cerca de 1/4 de uma consulta tradicional**. Nos EUA: consulta de US$ 600 contra US$ 150 na plataforma. No Brasil: consulta de R$ 600 contra R$ 150.

Ideia descartada: desconto para quem já tem plano de saúde. O grupo concluiu que o plano é outro produto.

### Remuneração do médico
- Cerca de **R$ 10 por paciente ativo por mês**, recorrente, **independente de o paciente consultar naquele mês**.
- Exemplo: 2.000 pacientes dão R$ 20 mil por mês. É atrativo para médico recém-formado ("sem plantão").
- Só funciona com o copiloto. Atendimento no formato de consultório tradicional não chega a esse volume.

---

## 7. Go-to-market e aquisição

1. **Founder-led growth.** Renato abre as redes e grava conteúdo de wellness. Já tem videomaker e a equipe de conteúdo do Fit Feed contratada (R$ 4.500/mês).
2. **Tráfego pago + inbound** (conteúdo).
3. **Influenciadores** via agências, com foco no público fitness/suplementos.
4. **Indicação.** Exemplo da Manual: cada indicação dá 50% de desconto no mês seguinte.
5. **Afiliados.** Comissão para quem divulga ativamente.
6. **Outbound / automação comercial.** Empresa terceirizada de ligações para formar massa crítica (meta: os primeiros 1.000 a 3.000 usuários).
7. **Parcerias com redes de academia.** Citadas: Cellfit (Itapema, cliente do Hélio/Ederson) e Pratique. A Cellfit ainda está fora do Gympass e do TotalPass.

**Princípio:** "É muito menos a tecnologia e muito mais o marketing." Lançar rápido, testar e corrigir.

---

## 8. Referências citadas

### Modelo de negócio
| Referência | O que é | O que aproveitar |
|---|---|---|
| **Hims & Hers** (EUA) | Telemedicina D2C por assinatura, com marcas separadas para homem e mulher | O modelo inteiro. Também o argumento "1/4 do preço da consulta" |
| **Manual** (BR) | Saúde masculina, capilar | Rede pulverizada de farmácias de manipulação, entrega em 3 dias, indicação com 50% de desconto |
| **Counsel Health** | Telemedicina com IA. Segundo a conversa, foi comprada pela Oura por US$ 625 mi | 1 médico para 25 mil pacientes, contra a média de 1:1.500 |
| **Gympass/Wellhub, TotalPass** | Benefício corporativo de academia | Canal B2B2C futuro |
| **Natural Cycles** | App de ciclo menstrual que lançou pulseira | Primeiro cresceu no software, depois lançou o hardware |
| **App do Fábio Gurgel** (Alliance Jiu-Jitsu) | Dois apps, um B2C com pulseira e um corporativo | Renato vai mandar o link |
| **Médico brasileiro com "franquia" de clínicas** | Sistema de gestão + pulseira para medicina do esporte/integrativa | Renato mandou no grupo |
| **Concorrente brasileiro a R$ 150/mês** | Nome não citado na conversa | Benchmark de preço |

### Wearables (fase futura)
Oura Ring, Whoop, Apple Watch, Garmin, Fitbit, Withings, **Halo** (anel brasileiro por menos de R$ 300, parceria com influenciadoras de Jurerê).

### Design e marca
| Referência | Por quê |
|---|---|
| **Fit Feed** | Maior portal de wellness do Brasil (300 mil+ seguidores, 30 a 40 mi de views/mês). Estética colorida, acessível |
| **Wellness Builders Club** | Clube de empreendedores de wellness (do ecossistema de Rony Meisler, da Reserva) |
| **Growth Supplements** (Tijucas/SC) | Marca de suplemento que conversa com o mesmo público |

**Direção:** visual **acessível, colorido, fitness**, e **não luxo**. O público é popular.

---

## 9. Decisões tomadas

- [x] Sociedade 50/50 (Renato / Ederson + Hélio), investimento 50/50
- [x] Modelo inicial: B2C por assinatura, inspirado em Hims & Hers
- [x] Recortes separados para homem e mulher (mesma plataforma, comunicação diferente)
- [x] V1 simples: anamnese padrão + copiloto + consulta + prescrição
- [x] Wearable só depois de tracionar (1.000 a 3.000 usuários), sem estoque no início
- [x] Médico primeiro. Personal e nutri entram em plano superior, depois
- [x] Contabilidade com a Capitol, marca com a Malu

## 10. Em aberto

- [ ] **Preço** da assinatura: R$ 90, R$ 120 ou R$ 150
- [ ] **Nome** da marca (a Malu pode ajudar)
- [ ] **Formato legal da consulta** (ver seção 11)
- [ ] O que entra no plano básico: 1 consulta/mês? Chat ilimitado?
- [ ] Médico de referência para montar a anamnese padrão
- [ ] Quais pilares entram na V1 e quais ficam para depois

---

## 11. Riscos jurídicos: levar para a advogada **antes** de construir

Algumas ideias da reunião podem esbarrar em regras do CFM, da ANVISA e da LGPD. Estes pontos precisam de parecer de um advogado da área médica. A lista abaixo é de perguntas, não de conclusões:

1. **Formato da consulta.** O que a telemedicina exige para valer como consulta e permitir prescrição (Resolução CFM 2.314/2022)? Pode ser só chat? Assíncrona? Precisa de vídeo? Tem duração mínima?
2. **Chat com IA "como se fosse humano".** Foi sugerido que o paciente pense que fala com o médico enquanto é uma IA. Isso tende a ser enganoso para o paciente e pode ser vedado. É mais seguro deixar explícito: "assistente de IA + médico responsável revisa".
3. **Anabolizantes com fim estético/performance.** O CFM tem resolução que veda a prescrição de esteroides androgênicos para fins estéticos ou de ganho de performance (Res. 2.333/2023). Isso afeta diretamente oxandrolona, oximetolona e afins citados. A TRT com indicação clínica é outro caso.
4. **Controlados (benzodiazepínicos, zolpidem, antidepressivos).** Quais listas da Portaria 344/98 aceitam receita digital? A notificação de receita (lista B) tem regras próprias.
5. **Rebate de farmácia/manipulação.** O Código de Ética Médica proíbe o médico de lucrar com a venda do que prescreve e de ter vínculo com farmácia. É preciso saber se uma plataforma que recebe comissão e direciona a farmácia entra nisso.
6. **Remuneração do médico por paciente ativo.** Confirmar se o modelo é aceito e como formalizar (PJ, contrato).
7. **LGPD.** Dados de saúde são dados sensíveis: consentimento, armazenamento, prontuário eletrônico.
8. **Registro da empresa.** Uma plataforma de telemedicina precisa de diretor técnico médico e de registro no CRM?

> Por que isso vem antes do MVP: a resposta da advogada define o fluxo do produto (vídeo ou chat, quais remédios entram, como o marketplace ganha dinheiro). Construir antes pode significar refazer.

---

## 12. Próximos passos

| # | Ação | Responsável | Prazo |
|---|---|---|---|
| 1 | Colocar o Hélio no grupo do WhatsApp e reencaminhar os áudios/insights | Ederson | já |
| 2 | Escrever o detalhamento do negócio (fluxos, regras) | Renato (com apoio do Ederson) | fim de semana |
| 3 | Mandar referências no grupo (Fit Feed, app do Fábio Gurgel, concorrente R$ 150) | Renato | fim de semana |
| 4 | Perguntas jurídicas (seção 11) para a Fernanda / advogado médico | Renato + Ederson | início da semana |
| 5 | Assinar contrato societário e abrir a empresa (Capitol) | Todos | segunda/terça |
| 6 | Reunião de briefing com a Malu (nome + logo) | Todos | terça |
| 7 | Definir preço | Todos | antes do MVP |
| 8 | MVP (cerca de 1 semana depois do escopo detalhado) | Hélio | para lançar na 2ª quinzena de dezembro |

---

## 13. Briefing para a designer (Malu)

- **Negócio:** telemedicina por assinatura para saúde hormonal, emagrecimento, sono/saúde mental, saúde sexual e capilar.
- **Duas linhas:** uma masculina e uma feminina, com a mesma base e linguagens diferentes. Comunicar com o "bombado" é diferente de comunicar com a mulher de 47 anos na perimenopausa.
- **Público:** classe média/popular, que consome suplemento e segue influenciadores fitness.
- **Tom:** acessível, direto, confiável (é saúde e prescrição), sem cara de luxo.
- **Referências visuais:** Fit Feed (colorido), Growth Supplements, Hims & Hers.
- **Entregas:** sugestões de nome, logo e identidade básica para site e app.
