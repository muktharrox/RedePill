# Plano final: site do MVP RedePill

Consolidação de três propostas independentes, feita pelo Claude Opus 5.5 em 27/11/2026:
[proposta-astra.md](proposta-astra.md) (Codex `gpt-6.2-astra`, high) · [proposta-fable.md](proposta-fable.md) (Claude Fable 5.2) · [proposta-carbon.md](proposta-carbon.md) (Gemini 4 Carbon high). O briefing comum está em [briefing.md](briefing.md).

## 1. Onde os três concordam (decisão tomada)

| Tema | Decisão |
|---|---|
| Ele / Ela | **Um domínio, duas landings em subpasta: `/ele` e `/ela`.** Raiz `/` é uma porta de uma tela. Anúncios caem direto na linha certa. Dois domínios no futuro saem por regra de reescrita, sem refazer código |
| Componentes | As duas linhas usam os mesmos componentes. Mudam cor, largura da fonte, foto, ordem das seções e texto (atributo `data-linha="ele|ela"`) |
| Marca trocável | Nome, logo, preço, CRM e cores ficam em `marca.config.ts` + tokens CSS. A Malu troca tudo sem mexer em componente |
| IA | "A IA organiza o seu caso. O médico decide." A IA só trabalha nos bastidores (resumo para o médico). **Sem chatbot com o paciente na V1** |
| Stack | **Next.js (App Router) + TypeScript + Tailwind v4 na Vercel (`gru1`)**, **Supabase em `sa-east-1`** (dado de saúde em São Paulo, RLS), **Asaas** (cartão recorrente + Pix), **Memed** para a receita com QR code |
| Privacidade | Consentimento LGPD explícito e desmarcado antes de qualquer dado de saúde. Pixels de anúncio nunca recebem sintoma, pilar ou resposta. A IA recebe as respostas sem nome, CPF e contato |
| Prova sem cliente | Médico real com foto, nome e CRM verificável. Exemplo de receita e de resumo marcados como "exemplo". Preço e cancelamento sem asterisco. Nada de depoimento inventado |
| Fora do MVP | App nativo, vídeo/chat próprio, marketplace, personal/nutri, wearables, indicação/afiliados, blog, imagem "como você vai ficar" |

## 2. Onde divergiram e o que escolhi

| Tema | Astra | Fable | Carbon | Escolha |
|---|---|---|---|---|
| Ordem do funil | Paga **antes** da anamnese | Anamnese **antes** de pagar | Anamnese antes de pagar, 2 passos anônimos | **Anamnese antes de pagar** (2 contra 1). Do Astra fica: o preço aparece na landing antes de qualquer cadastro |
| Garantia | Não cita | Devolver o 1º mês se o caso não couber no online | "Garantia de 1ª Avaliação" com estorno | **Levar aos sócios e à advogada.** É a melhor resposta para "e se o médico negar?" |
| Comparação de preço | Evita | Só com fonte pública | Barra "R$ 700+ x R$ 120" | **Só com fonte pública.** Até lá: "uma fração do preço de uma consulta particular" |
| Remédio no site | Não cita | Proibido nome e foto (RDC Anvisa 96/2008) | "Receita sem venda casada" como benefício | **Sem nome e sem foto de remédio.** O "remédio à parte, compre onde quiser" do Carbon entra no preço |
| Direção visual | Quadra de bairro | Feed | Rótulo Solar | **Feed como base**, com duas peças das outras (ver seção 4) |

## 3. Funil final

| # | Passo | Dado |
|---|---|---|
| 0 | Anúncio por linha e por dor → `/ele` ou `/ela` | UTM |
| 1 | Landing: dor, pilares, como funciona, **preço visível**, quem cuida | Nenhum |
| 2 | "O que você quer resolver primeiro?" (toque rápido) | Só no navegador |
| 3 | Cadastro curto + **consentimento LGPD** + aceite de telemedicina (marketing em caixa separada) | 1º envio ao servidor |
| 4 | 3 perguntas de segurança (18+, urgência → 192/CVV 188, gravidez em Ela) | Saúde, com consentimento |
| 5 | Anamnese padrão: uma pergunta por tela, salvamento automático | Saúde |
| 6 | "Pronto. Seu caso está organizado." + preço | — |
| 7 | **Pagamento** (cartão recorrente padrão, Pix) | Só cobrança vai ao gateway |
| 8 | Área do paciente: linha do tempo do caso, receita, plano, cancelar em 2 toques | Saúde |
| 9 | Lembrete para quem parou entre 3 e 7 (se aceitou mensagens) | Contato |

Anamnese sem pagamento é apagada em 30 dias (prazo no texto do consentimento).

## 4. Direção visual recomendada: "Feed" com rótulo e receita

| Item | Ele | Ela |
|---|---|---|
| Cor principal | Azul elétrico `#2340FF` | Ameixa `#4B1D6B` |
| Destaque | Lima `#C8F031` | Tangerina `#FF8A3D` |
| Fundo | Tinta `#101114`, branco | Creme `#FFF4E8` |
| Título | Archivo, largura 75, peso 800, caixa alta | Archivo, largura 100, peso 700, uma palavra em Fraunces itálico |
| Texto base | 16 px | 18 px (público de 40 a 55 anos) |

- **Comum:** branco `#FFFFFF`, névoa `#F2F4F7`, grafite `#4A5160`, verde de confirmação `#0A7F55`. Uma fonte variável (Archivo) com duas larguras. A ideia de usar o eixo `wdth` veio do Carbon e do Fable.
- **Fotografia:** pessoa brasileira comum, do peito para cima, recortada sobre cor do CSS. Sem academia espelhada, torso nu, músculo, jaleco de banco de imagem ou remédio. **Rosto do médico e do fundador: só foto real.**
- **Elementos próprios:** etiqueta-cápsula (Fable), **cartão-receita** com borda de cupom e QR (Fable, direção Balcão) e **tabela "rótulo"** honesta na seção de preço (Carbon, Rótulo Solar).
- **Regra de cor:** cor forte nas seções de desejo (hero, pilares, chamada final). Branco nas de confiança (médico, preço, sigilo, rodapé).

Alternativas, também em imagem para comparação: **Rótulo Solar** (Carbon: off-white, cobalto e laranja / framboesa e tangerina) e **Quadra de bairro** (Astra: papel, verde-quadra, lima, goiaba, linha de quadra pintada).

## 5. Seções das landings

**`/ele`** · "Sem pique, sem sono, sem libido? Fale com um médico."
Hero → faixa de fatos (CRM · receita digital · sem fidelidade · preço) → pilares (Energia e hormônios · Peso · Sono e cabeça · Vida sexual · Cabelo) → preço → como funciona em 4 passos → quem cuida → o que a gente não faz → sigilo → fundador (Renato) → FAQ → chamada final + rodapé legal.

**`/ela`** · "Não é frescura. É o seu corpo mudando."
Hero → "Algum destes parece com você?" (calorão, sono picado, libido baixa, peso que mudou, névoa mental, humor) → "Aqui o médico lê a sua história inteira" → como funciona → quem cuida → pilares → preço → o que a gente não promete → sigilo → FAQ → chamada final + rodapé.

**Como funciona (igual nas duas):** 1. Você responde. 2. A IA organiza (não decide nada). 3. O médico avalia em consulta online. 4. Se houver indicação, a receita digital chega no celular.

## 6. Entrega em 10 dias úteis

| Dia | Entrega |
|---|---|
| 1 | Abrir conta no Asaas (análise de CNPJ novo leva dias), repositório, tokens, rodapé legal. **Teste de ponta a ponta com paciente fictício** (Astra) |
| 2–3 | Porta, `/ele`, `/ela` com texto em arquivo |
| 4–5 | Funil: objetivo, cadastro + consentimento, segurança, anamnese com salvamento |
| 6 | Pagamento, webhooks, confirmação |
| 7 | Área do paciente, login por código no e-mail |
| 8 | Painel do médico + resumo do copiloto |
| 9 | Imagens finais, desempenho no 4G (LCP ≤ 2,5 s, JS < 80 KB), cookies, pixels |
| 10 | Revisão jurídica do texto, teste em Android real, lançamento para grupo pequeno |

## 7. Pendências que travam a publicação

1. **Médico responsável e diretor técnico** com CRM (sem isso o site não vai ao ar).
2. **Preço** e o que entra no plano (4 linhas de "incluso").
3. **Parecer da advogada:** formato da consulta, texto do consentimento, garantia de 1º mês, citar "menopausa" ou "testosterona baixa" nos pilares.
4. **Nome da marca.** O Fable alertou: "RedePill" lembra "red pill", termo associado a grupos masculinistas, o que prejudica a linha Ela. E "pill" sugere venda de remédio. Levar à Malu.
5. Confirmar se o Asaas já libera **Pix Automático** na conta (Carbon assume que sim, Fable e Astra pedem confirmação).

## 8. Imagens conceituais

Prompts em [../conceitos/prompts.md](../conceitos/prompts.md), gerados pelo Gemini 4 Neon (high). Resultado em [../conceitos/](../conceitos/).
