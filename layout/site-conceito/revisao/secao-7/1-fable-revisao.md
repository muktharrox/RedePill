# Seção 7 · Confiança: revisão independente do Fable

Escrita antes de ler a revisão do Astra. Arquivos lidos: `index.html` 357-395, `pagina.css` 590-644 e 794-829, `pagina.js` 461-496 e 619-652, o prompt do quadro, o plano final e as partes 1.3, 2.3 a 2.5, 3.11, 4.5, 4.6, 5.2, 5.3, 6.6 e 7.1 a 7.9 do compilado. Imagens vistas: o quadro, as três capturas do palco, a prancha Ele e `r-capsula-escuro.jpg`.

## a. Crítica da seção atual

**O que funciona e fica**

1. O título "Quem decide é o médico. Sempre." É a frase mais forte da seção e repete a regra do CFM sobre IA (compilado 7.2).
2. O crachá como objeto, com a etiqueta "Exemplo". Cumpre a trava do rosto em silhueta.
3. A ideia de dizer o que a gente não faz. O compilado recomenda isso (5.2, linha 649) e diz que publicar critério reduz recusa depois do pagamento (2.5, linha 291).
4. A redoma como imagem de proteção. É a peça 3D certa para sigilo.
5. A grade de três cartões. No desktop a leitura é rápida (`palco-7-1440-ele.png`).

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | As três provas do sigilo ficam invisíveis até a redoma fechar. Nas três capturas elas não aparecem e sobra um buraco preto | `pagina.css` 615 (`opacity: 0`) e 618; `pagina.js` 470 (só com 98% do curso). Buraco de cerca de 150 px no desktop e 200 px no celular (`palco-7-390-ele.png`) | Etiquetas sempre visíveis. Ao fechar, elas só ganham um "check" e preenchimento |
| 2 | Redoma com topo chato durante quase toda a descida | `.cofre-visual` tem 380 px e `overflow: hidden` (css 622). A redoma tem 318 px e sobe 420 px (css 636-641, js 468). Qualquer subida acima de 16 px já corta o topo. A linha de corte fica 28 px abaixo do topo do cartão (css 609) | Curso de 96 px, com a redoma inteira dentro do cartão desde o início. Tirar o `overflow` do visual |
| 3 | "Não receitamos para estética" confunde. Quem veio por Cabelo acha que queda de cabelo é estética e que não será atendido | `index.html` 374. A regra real é sobre hormônio para estética, massa e performance (compilado 7.3) | Trocar por item próprio do segmento (tabela em b). No neutro: "Não receitamos hormônio para estética, massa ou performance" |
| 4 | As três etiquetas do sigilo prometem demais ou não dizem nada | `index.html` 382-384. "Nada vai para anúncios": o plano prevê pixel com evento genérico (compilado 6.6, linha 836). "Protegido pela LGPD": lei não é proteção, todo site está sujeito. "Dados no Brasil": a IA pode processar fora, não verifiquei | Trocar por fatos checáveis (lista em d, passo 6) |
| 5 | A redoma ao vivo é um retângulo com degradê. O quadro mostra vidro grosso de estúdio | `pagina.css` 636-644 contra `07-confianca.jpg` | Redoma renderizada em camada com transparência (ver e) |
| 6 | A cápsula do sigilo é o mundo Energia, que está "Em breve" | `index.html` 390 (sol sobre colinas); tabela de mundos do briefing | No neutro, cápsula sem mundo. Em cada mundo, a cápsula dele |
| 7 | Cartão do sigilo no celular tem 730 px com metade vazia. A redoma nem aparece na captura | `palco-7-390-ele.png`; css 797-798 | Cápsula no topo com 240 px, etiquetas em coluna, cartão com até 520 px |
| 8 | "Pausar movimento" não pausa a redoma na rolagem | `cofrePorRolagem` não consulta `semMov()` (js 472-478) | Com movimento reduzido, a redoma já nasce fechada |
| 9 | Cadeado muda só de cor ao fechar. O desenho é o mesmo cadeado fechado nos dois estados | css 629-635; `index.html` 389 | Ícone de cadeado aberto antes, fechado depois |
| 10 | O crachá diz "Médico responsável". A regra pede nome do diretor técnico com CRM e o registro da empresa no CRM, na página principal | compilado 5.3 (linha 665), 7.4 e 7.8 | Crachá: nome, "Médico · Diretor técnico", CRM-UF e link "Conferir no CRM". Linha pequena com o registro da empresa |
| 11 | Na linha Ela o cartão preto não conversa com ameixa e creme | `palco-7-1440-ela.png` | Cartão do sigilo usa a superfície da linha (ver c) |
| 12 | "Não atendemos urgência" não diz o que fazer | `index.html` 375; funil do plano, passo 4 | "Não atendemos urgência. Nesses casos, ligue 192." |

Não verifiquei: a altura real do botão "Repetir" e a ordem de foco com teclado na página rodando.

## b. A seção nos mundos

Regra que proponho: a seção fica branca em todos os mundos. O mundo entra em **três toques** e só neles: a cápsula sob a redoma, o 4º item de "O que a gente não faz" e uma etiqueta com ícone e nome do mundo ao lado desse item. A cor do mundo ocupa no máximo 10% da área.

O título não muda entre mundos. Frase de confiança que muda de roupa perde força.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Fundo névoa, cartões brancos. Cartão do médico em azul de marca | Cápsula com luz branca suave, sem mundo dentro | Redoma desce 96 px em 900 ms | "Quem decide é o médico. Sempre." · 4º item: "Não receitamos hormônio para estética, massa ou performance" |
| Cabelo | Branco. Verde só no brilho atrás da redoma, na etiqueta do mundo e no sublinhado de "Sempre." | Cápsula do capim sob a redoma | Redoma desce com balanço leve de 2 graus, como vento | Mesmo título · 4º item: "Não mostramos antes e depois nem prometemos cabelo de volta" |
| Vida sexual | Branco. Coral nos mesmos três lugares | Cápsula do coração de vidro | Ao fechar, o brilho pulsa uma vez | Mesmo título · 4º item: "Não liberamos receita sem checar sua saúde do coração" (validar com o médico) |
| Sono e mente | Branco. Violeta nos mesmos três lugares | Cápsula da lua | Descida mais lenta, 1.200 ms | Mesmo título · 4º item: "Não receitamos remédio controlado nesta fase. Em crise, ligue 188" |
| Energia e hormônios | Branco. Âmbar só em detalhe, com texto em tinta | Cápsula do nascer do sol, com a faixa "Em breve" | Brilho sobe de baixo para cima ao fechar | Mesmo título · 4º item: "Não receitamos hormônio sem exame que comprove a falta" |
| Peso | Branco. Turquesa só em detalhe | Cápsula da estrada, com a faixa "Em breve" | Descida em velocidade constante | Mesmo título · 4º item: "Não indicamos tratamento para emagrecer sem critério clínico" |

Os três itens comuns, iguais em todos os mundos:
1. "Não vendemos remédio. A receita é sua: compre onde quiser." (compilado 3.11)
2. "Não prometemos resultado." (7.4)
3. "Não atendemos urgência. Nesses casos, ligue 192." (2.5)

Texto de apoio do sigilo: igual em todos os mundos. **O nome do segmento nunca aparece no cartão do sigilo.** É o único lugar do site onde o mundo se esconde de propósito.

## c. Ele e Ela

**Voto: A, com um corte.** A linha manda na superfície e no par de destaque (Ele: tinta com lima. Ela: creme com tangerina). O mundo manda na cor. O corte: a metade opaca da cápsula continua branca nas duas linhas. Motivo: pintar a cerâmica por linha dobra os recursos 3D (10 em vez de 5 por peça). Feita só em CSS, a diferença sai de graça.

Resumo em uma frase: **Ele é o lado escuro, Ela é o lado claro.**

Nesta seção:

| Peça | Ele | Ela |
|---|---|---|
| Cartão do sigilo (a superfície da linha na seção) | Tinta `#101114`, texto branco | Creme `#FFF4E8`, texto em tinta |
| Clipe do crachá, etiqueta "Exemplo", cadeado fechado | Lima | Tangerina |
| Cartão do médico e cartão "não faz" | Brancos | Brancos |

Regra geral que sai daqui: **uma superfície de linha por seção**, sempre onde está a peça 3D.

## d. Interação

1. A seção entra com todo o texto visível. Nada depende de animação para ser lido.
2. A redoma começa 96 px acima da cápsula, inteira dentro do cartão. O vidro é transparente e o mundo aparece.
3. Rolagem: a redoma acompanha o dedo até 60% do curso. Passou disso, ela termina sozinha em 400 ms. Assim nunca para pela metade (hoje para, como mostram as capturas).
4. Ao fechar, três coisas acontecem juntas: o vidro fica **fosco** e o mundo vira só um brilho de cor; o cadeado troca de aberto para fechado; as etiquetas ganham o "check".
5. O vidro fosco é a prova concreta do sigilo: nem dá para ver qual é o mundo da pessoa. É troca de duas imagens (nítida e borrada), sem filtro pesado.
6. Etiquetas do sigilo, no máximo 5, cada uma um fato: "Anúncio não recebe seu tratamento nem suas respostas" · "A IA lê sem seu nome, CPF e contato" · "Avisos e e-mails não citam o tratamento" · "Na fatura aparece um nome neutro" · "Parou no meio? Apagamos em 30 dias". As duas últimas dependem de confirmação.
7. Botão novo no cartão do sigilo, só quando há mundo escolhido: "Modo discreto: voltar ao site neutro".
8. **Celular (390 px):** ordem médico, não faz, sigilo. Cápsula com 240 px no topo do cartão do sigilo. Etiquetas em coluna. Curso da redoma de 64 px. Itens "não" em uma coluna (já é assim, css 829).
9. **Teclado:** ordem de foco: "Conferir no CRM", "Modo discreto", botão do cadeado. O botão do cadeado (44 por 44 px) abre e fecha a redoma e avisa o estado com `aria-pressed`. Foco visível de 3 px.
10. **Movimento reduzido ou "Pausar movimento":** a redoma nasce fechada e fosca, cadeado fechado, etiquetas com "check". A rolagem não move nada.

O botão "Repetir" fica só na página de aprovação. No site real ele sai.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 cápsulas-mundo recortadas | As mesmas cápsulas, com fundo transparente, para pousar em qualquer cor | WebP com transparência, 800×1200, até 70 KB cada |
| 1 cápsula neutra | Cerâmica branca e vidro com luz suave, sem mundo | Igual |
| 6 versões foscas | As seis cápsulas acima borradas. Saem por script, sem gerar imagem nova | WebP, até 20 KB cada |
| Redoma de vidro | Render de estúdio do vidro grosso, com brilhos, em duas versões: transparente e fosca | WebP com transparência, 2 arquivos |
| Base com cadeado | Base branca redonda, sem cadeado pintado (o cadeado é ícone por cima) | WebP com transparência |
| Ícones | Cadeado aberto e 5 ícones de mundo (capim, coração, lua, sol, estrada) | SVG de traço, 24 px |
| Foto do diretor técnico | Foto real, do peito para cima. Não é imagem gerada | JPG, sessão de foto |

Com camadas, a seção usa 1 cápsula, 1 fosca, redoma e base: 4 arquivos por visita, perto de 200 KB. Sem vídeo.

## f. Riscos

| Tipo | Risco | Como tratar |
|---|---|---|
| Regulação | Item de segmento vira promessa ou cita classe de remédio | Advogada e diretor técnico aprovam os 5 itens. Sem nome de remédio. Sem a palavra "caneta" |
| Regulação | Item promete algo que o produto não cumpre (exemplo: "checar o coração") | Só publicar item que o questionário já faz |
| Regulação | Crachá sem diretor técnico real e sem registro da empresa | Pendência 1 do plano. Sem isso, a seção não vai ao ar |
| Privacidade | O site temático mostra o segmento para quem olha a tela por cima do ombro | Modo discreto e vidro fosco. Nome do segmento fora do cartão do sigilo |
| Privacidade | Mundo salvo no aparelho aparece para outra pessoa da casa | Guardar só na sessão da aba, nunca de forma permanente |
| Privacidade | Evento de troca de mundo, endereço com o segmento ou gravação de tela chegam a terceiros | Mundo fora do endereço e fora de qualquer evento de medição. Sem ferramenta de gravação de sessão. Fonte servida do próprio site (hoje vem do Google, `index.html` 8-10) |
| Desempenho | Filtro de desfoque ao vivo trava em celular fraco | Trocar imagens, não usar `backdrop-filter` |
| Acessibilidade | Etiquetas com `opacity: 0` são lidas pelo leitor de tela mas não vistas | Etiquetas sempre visíveis |
| Acessibilidade | Estado da redoma só por cor | Ícone muda de forma e o botão tem nome e estado |

## g. Sugestões para o sistema de temas

1. **O mundo decide 6 coisas, não 5.** A sexta é o **limite**: a frase do que a gente não faz naquele segmento. Todo mundo precisa ter a sua.
2. **Seção de confiança recebe o mundo em três toques** (objeto, um item de texto, etiqueta com ícone e nome). Cor do mundo em até 10% da área.
3. **Assinatura de movimento vira dois números** (duração e curva) mais um gesto opcional. Em seção de confiança ela fica a meia força.
4. **Persistência só na sessão da aba.** Botão "Modo discreto" fixo no cabeçalho. Mundo nunca no caminho do endereço nem em evento de medição.
5. **"Em breve" não tematiza o site.** Energia e Peso abrem um cartão "Avise-me" e o site segue neutro. Tematizar um serviço que não existe cria expectativa, e Peso é o segmento mais fiscalizado (compilado 1.3).

Extra: produzir as cápsulas com fundo transparente. Hoje cada uma tem a cor do mundo pintada no fundo (css 69-73) e só pousa na própria cor.

## h. Perguntas para o Helio

1. **Limite por segmento:** você aprova trocar o 4º item de "O que a gente não faz" por um limite próprio de cada segmento, sujeito à advogada?
2. **Vidro fosco:** você aprova a redoma ficar fosca ao fechar e esconder o mundo? Muda a peça 3D e define o que produzir.
3. **Promessas do sigilo:** quais destas a empresa assina hoje? Nome neutro na fatura · avisos sem citar o tratamento · IA sem nome e CPF · apagar em 30 dias · anúncio sem receber o tratamento.
