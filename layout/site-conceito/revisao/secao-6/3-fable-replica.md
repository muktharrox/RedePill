# Seção 6 · Preços: réplica do Fable à rodada 1 do Astra

Li `2-astra-r1.md` depois de gravar `1-fable-revisao.md`. As duas revisões são independentes.

## 1. Onde concordamos (sem debate)

| Tema | Posição comum |
|---|---|
| Avaliação não é um plano | É a entrada. Fica separada da assinatura, com conteúdo próprio (questionário, análise de exames, consulta online com médico). |
| Um botão só | "Começar minha avaliação". Os três "Começar" de hoje levam ao mesmo lugar (`pagina.js:531`). |
| Mensal é o padrão | O Anual não pode ser o destaque inicial (`pagina.js:425`; compilado, linha 424). |
| Anual com total | "R$ 1.440 em 12 parcelas de R$ 120", com regra de renovação e de saída. |
| Conta do primeiro mês | "R$ 79 na avaliação, R$ 71 na 1ª mensalidade", se o abatimento integral for aprovado. |
| Garantias | Hoje são promessas sem aprovação. Só publicar o que os sócios e a advogada aprovarem. Há conflito entre "1 clique" e "2 toques" (`plano-final.md:41`). |
| Preço e mundo | O preço e a cobertura não mudam com o mundo. Título e fundo branco iguais nas seis versões. |
| Texto sobre cor de mundo | Não. Valores e textos em tinta `#101114` sobre branco. Os dois calculamos o violeta: reprova com branco e com tinta. |
| Movimento do mundo | Um gesto só, curto, sem repetição. |
| Privacidade | Mundo fora do endereço, dos parâmetros de campanha e dos eventos de pixel. |
| Recursos | Cápsulas recortadas para fundo branco. Nenhum vídeo novo nesta seção. |
| Sem inclinação | Tirar a inclinação do cartão com o cursor. |

## 2. O que o Astra viu e eu não

1. **A inclinação continua com movimento reduzido.** O `pointermove` (`pagina.js:451-457`) não consulta `semMov()`. Conferi: é verdade. O cartão inclina mesmo com "Pausar movimento". Entra na lista de problemas.
2. **Reserva no cartão, devolução de Pix e os R$ 79 são três situações diferentes** no extrato. A seção precisa explicar cada uma, e não só dizer "cobrança só depois".
3. **Curiosidade não é escolha.** Abrir uma cápsula para olhar não deve trocar o tema do site. Vale para o sistema todo.
4. **"Trocar cuidado" e "Ver todos"** como as duas saídas do mundo.
5. **Oferta como terceiro eixo.** Mundo, linha e catálogo comercial separados. "Uma troca visual nunca recalcula o preço."
6. **Gravação de sessão** também vaza o mundo, não só o pixel.
7. **"Em breve" não pode ganhar preço.** Minha frase "O plano será este" promete preço para um serviço que não existe. Retiro.
8. **Provisório junto da cifra**, e não só no rodapé.

## 3. O que eu vi e o Astra não

1. **A lista de inclusos repete 9 linhas** e o plano final pedia uma "tabela rótulo" (`plano-final.md:58`). O Astra pede uma tabela de conteúdo, mas não diz que ela aparece uma vez só, com a coluna "Fica fora".
2. **Os degraus de hoje parecem gráfico de barras** em que o Anual "custa mais" (56, 124 e 196 px em `pagina.css:559-561`).
3. **Contraste dos cinco mundos**, não só do violeta: branco sobre verde 2,4:1, turquesa 2,6:1, coral 3,2:1.
4. **A candidata A dobra a produção 3D** (10 vídeos na seção 2 em vez de 5).
5. **Garantias de reserva** que não dependem de parecer: 7 dias para desistir, aviso 3 dias antes de cada cobrança, mensal sem fidelidade.
6. **Altura no celular:** 1.558 px hoje. Meta de 900 px.
7. **Preço não conta até o valor.** Número de preço nunca anima.

## 4. Onde discordo, e por quê

| Tema | Astra | Fable | Meu motivo |
|---|---|---|---|
| Mostrar o Anual | Chave de duas opções que troca o preço no mesmo lugar. Um preço some quando o outro aparece. | Dois cartões de marcar, os dois preços sempre à vista. | "Sem surpresa" pede comparar sem clicar. Funciona sem JavaScript. A chave esconde justo o número que a pessoa quer comparar. |
| Degraus de acrílico | Saem. Sobra uma base de 8 px sob o terrário. | Ficam, mais baixos (36, 72 e 108 px), como caminho: entrada, mês a mês, ano. | O degrau é a ideia aprovada da seção e o compilado fala em "escada de três degraus" (linha 571). Mostra ordem: primeiro a avaliação. Dois blocos alinhados viram tabela comum. |
| Ele e Ela | D: tarja escrita "RedePill Ele" (tinta e lima) e "RedePill Ela" (creme e ameixa). | B: tipografia. | A tarja é um rótulo, não uma diferença marcante: o site não muda de cara. Ela traz de volta quatro cores de linha ao lado da cor do mundo. E apoia a diferença no nome "RedePill Ela", que o plano final manda rever (`plano-final.md:91`). O nome da linha escrito é obrigatório em qualquer candidata, por acessibilidade. |
| Cápsula neutra | Um terrário com os cinco motivos. | Vidro com luz, sem mundo. | Cinco motivos em 56 px viram ruído. O próprio Astra pede para testar. |

## 5. Onde mudo de posição

| Tema | Antes | Agora | Motivo |
|---|---|---|---|
| Cápsula saltadora | Salto no desktop, com a cápsula a 64 × 108 px e o cartão a 76% do degrau. | **Sem salto.** Cápsula parada, 96 × 162 px, no último degrau (como no quadro). No celular, 56 × 96 px ao lado do título. | O Astra tem razão: com um botão só, o salto não confirma nada. E encolher o cartão para caber a cápsula piora o preço. Mantenho a cápsula no degrau, e não no cabeçalho, para ficar fiel ao quadro. |
| "Em breve" | Botão "Avisar quando abrir" e frase "O plano será este". | Botão "Ver cuidados disponíveis". Sem preço atribuído ao mundo fechado. | Lista de espera por segmento é dado de saúde: pede consentimento. Preço prometido para serviço futuro é risco. |
| Garantias | Config com estado. | Config com estado **e** explicação separada de reserva no cartão, Pix e destino dos R$ 79. | Ponto 2 do Astra. |

## 6. Questões que ainda pedem decisão

1. **Lançamento com dois itens ou três?** Avaliação + Mensal (como o Astra e o compilado sugerem) ou os três valores do briefing? Os dois achamos que é decisão do Helio. O desenho precisa servir aos dois casos.
2. **Com o Anual: chave que troca o preço ou dois cartões visíveis?**
3. **Degraus de acrílico ficam ou saem?** Se o lançamento tiver só dois itens, dois degraus ainda contam a história?
4. **Cápsula no último degrau (quadro) ou no cabeçalho (Astra)?**
5. **Ele e Ela: B (tipografia) ou D (tarja escrita)?** Existe uma forma de somar as duas sem virar "duas diferenças"?
6. **Mundo "Em breve" nesta seção:** mostrar a tabela com o título "Preços dos cuidados disponíveis" (Astra) ou voltar a seção ao neutro?
