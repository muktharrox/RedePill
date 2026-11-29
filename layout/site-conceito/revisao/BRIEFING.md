# Briefing da revisão por seção · RedePill, conceito do site

Este arquivo é lido por três tipos de leitor: o subagente Fable da seção, o Astra 6.2 (Codex) e o Gemini (Carbon e Neon).
Tudo o que você precisa saber está aqui ou nos arquivos listados.

## 1. O que o Helio pediu (29/11/2026)

O Helio é o dono do projeto. Ele aprovou o conceito "Mundos em cápsula" e gostou muito das cápsulas 3D da seção 2.
Agora quer revisar o site inteiro, seção por seção, para melhorar. Palavras dele:

> "Um conceito que seria interessante seria quando o usuário escolher por exemplo Cabelo o site fica todo na pegada do estilo, conceito, cores, animações, segmentos do cabelo e os outros da mesma forma, com uma única diferença marcante o ELE e ELA."

O pedido tem duas partes:
1. **Revisão:** o que pode melhorar em cada seção (visual, UX/UI, movimento, 3D, texto, celular, acessibilidade).
2. **Proposta nova, "site temático por segmento":** quando a pessoa escolhe um segmento, o site inteiro assume o mundo daquele segmento. Ele e Ela passam a ser **uma única diferença marcante**, não mais uma troca completa de paleta.

"Segmento" aqui é o mesmo que tratamento ou pilar: Cabelo, Vida sexual, Sono e mente, Energia e hormônios, Peso.

## 2. O que existe hoje

- **RedePill** (nome provisório): assinatura brasileira de telemedicina. Linhas Ele e Ela. Cinco segmentos.
- **Direção de arte "Mundos em cápsula":** cada segmento é um mundo em miniatura dentro de uma cápsula-terrário (metade de cerâmica branca, metade de vidro, anel de metal na emenda). A cápsula mostra o que a pessoa quer de volta, nunca remédio.
- **Página de conceito e aprovação:** `layout/site-conceito/index.html`. Cada uma das 8 seções tem um quadro de conceito (imagem do Gemini Neon) e um palco "Ao vivo" com a interação funcionando.
- **Seção 2 em 3D de estúdio:** outro agente (Antigravity) trocou as cápsulas da seção 2 por vídeos 3D fotorrealistas que abrem e fecham. Leia `layout/site-conceito/COORDENACAO-3D.md`. O Helio citou essa seção como exemplo do nível que ele quer.

| Segmento | Mundo dentro da cápsula | Cor do mundo | Situação |
|---|---|---|---|
| Cabelo | Campo de capim alto ao vento, pente como ponte | Verde `#2DBE60` | Disponível |
| Vida sexual | Coração de vidro que pulsa com luz | Coral `#FF4D6D` | Disponível |
| Sono e mente | Céu noturno, lua crescente e nuvens | Violeta `#7A5CFF` | Disponível |
| Energia e hormônios | Nascer do sol sobre morros pequenos | Âmbar `#FFB703` | Em breve |
| Peso | Fita métrica que vira estrada entre colinas | Turquesa `#12B5A6` | Em breve |

Paleta atual das linhas: Ele azul elétrico `#2340FF` com lima `#C8F031` e tinta `#101114`. Ela ameixa `#4B1D6B` com tangerina `#FF8A3D` e creme `#FFF4E8`. Comum: branco, névoa `#F2F4F7`.

As 8 seções: 1 Topo · 2 Tratamentos · 3 Como funciona · 4 IA e médico · 5 Ele e Ela · 6 Preços · 7 Confiança · 8 Fechamento.

## 3. Rascunho do sistema de temas (hipótese do orquestrador, para ser criticada)

Dois eixos independentes:

- **Mundo** (`data-mundo`): `neutro`, `cabelo`, `vida`, `sono`, `energia`, `peso`.
- **Linha** (`data-linha`): `ele`, `ela`.

Quando a pessoa escolhe um segmento (atalho do Topo, cartão de Tratamentos, ou chegada por anúncio), o site inteiro entra naquele mundo. O mundo decide cinco coisas:

1. **Cor:** a cor do mundo assume o papel de cor principal nas seções de desejo (topo, tratamentos, chamada final). As seções de confiança (médico, preço, sigilo, rodapé) continuam brancas, com a cor do mundo só em detalhe.
2. **Peça 3D:** a peça 3D de cada seção ganha os elementos do mundo. Exemplo em Cabelo: capim, pente, vento.
3. **Movimento:** cada mundo tem uma assinatura de movimento. Cabelo: ondulação de vento. Vida sexual: pulso. Sono e mente: deriva lenta, como respiração. Energia e hormônios: subida, como nascer do sol. Peso: percurso constante, como estrada.
4. **Texto:** título, dores, exemplos dos passos e dúvidas daquele segmento, dentro das travas da seção 5.
5. **Persistência:** a escolha vale para a página toda e segue para o funil (ela já responde "O que você quer resolver primeiro?").

Estado `neutro`: ninguém escolheu ainda. Usa as cores da marca e mostra os cinco mundos.

**Ele e Ela, a diferença única.** O Helio quer uma só diferença marcante entre as linhas. Qual? Candidatas:
- **A.** A metade opaca da cápsula e o par de destaque da interface (Ele: tinta com lima. Ela: creme com tangerina). O mundo mantém a própria cor.
- **B.** A tipografia (Ele: Archivo estreita, caixa alta, peso 800. Ela: Archivo larga, peso 700, com uma palavra em itálico serifado).
- **C.** Só foto e texto. Nada muda no visual da interface.
- **D.** Outra, se você tiver uma melhor.

Cada revisão deve recomendar **uma** candidata para o site todo e mostrar como ela aparece na sua seção.

Pontos em aberto que toda revisão deve considerar:
- Quem manda na cor principal quando mundo e linha disputam (hoje a linha troca a paleta inteira).
- Contraste AA do texto sobre as cinco cores de mundo. Âmbar e lima pedem texto em tinta.
- O mundo não pode ser comunicado só por cor (daltonismo): precisa de nome, ícone ou forma.
- O que o site temático faz com os segmentos "Em breve" (Energia e hormônios, Peso).
- Privacidade: o plano diz que pixel de anúncio nunca recebe sintoma nem pilar. Um endereço como `/ele/cabelo` expõe o segmento. Como tematizar sem vazar?
- Desempenho no 4G: LCP até 2,5 s e pouco JavaScript. Cinco mundos com vídeo 3D não podem carregar de uma vez.
- Movimento reduzido, teclado, leitor de tela e celular de 390 px.
- Como a pessoa troca de mundo ou volta ao neutro sem se perder.

## 4. Arquivos para ler

Caminhos a partir da raiz do repositório `C:\Projetos\RedePill`. Troque `N` pelo número da sua seção e `ID` pelo identificador (exemplo: `03-como-funciona`).

| Arquivo | O que é |
|---|---|
| `layout/site-conceito/revisao/BRIEFING.md` | Este briefing |
| `layout/site-conceito/escolhidas/ID.jpg` | Quadro de conceito da seção |
| `layout/site-conceito/prompts/ID.txt` | Prompt que gerou o quadro (mostra a intenção) |
| `layout/site-conceito/estilo.txt` | Bloco de estilo comum |
| `layout/site-conceito/logs/ver/prancha-N-1440-ele.png` e `prancha-N-1440-ela.png` | Captura da seção inteira na página, em Ele e em Ela |
| `layout/site-conceito/logs/ver/palco-N-1440-ele.png`, `palco-N-1440-ela.png`, `palco-N-390-ele.png` | Captura do palco ao vivo, desktop e celular |
| `layout/site-conceito/index.html` | Página. Cada seção é `<section class="prancha" id="sN">` |
| `layout/site-conceito/pagina.css` e `pagina.js` | Estilo e interação. Busque pelos seletores da sua seção em vez de ler tudo |
| `layout/site-conceito/COORDENACAO-3D.md` | Como a seção 2 virou 3D de estúdio |
| `layout/site-conceito/escolhidas/r-cabelo.jpg`, `r-vida-sexual.jpg`, `r-sono.jpg`, `r-energia.jpg`, `r-peso.jpg` | As cinco cápsulas-mundo isoladas |
| `layout/plano/plano-final.md` | Funil, linhas Ele e Ela, direção visual, pendências |
| `docs/compilado-negocio.md` | Negócio e regulação. Leia 2.3, 4.5, 5.2, 5.3 e 7.3 a 7.6 (use busca pelos títulos, o arquivo tem 1.492 linhas) |

## 5. Travas (valem para qualquer proposta)

- Sem nome, caixa, frasco, caneta ou seringa de remédio (RDC Anvisa 96/2008).
- Sem corpo sem camisa, músculo ou antes e depois (Res. CFM 2.333/2023).
- Sem promessa de resultado e sem "consulta grátis" (Res. CFM 2.336/2023).
- "Consulta online com médico", sem prometer vídeo ou chat.
- Rosto de médico só como silhueta cinza (na versão final, só foto real).
- Preços provisórios: Avaliação R$ 79, Mensal R$ 150, Anual 12x R$ 120.
- Nada de depoimento inventado. Nada de "como você vai ficar".
- Visual colorido e acessível. Nada de luxo, preto com dourado, serifa editorial como base, bege de laboratório.

## 6. Regras de trabalho

- **Só leitura** em tudo o que já existe. Não edite `index.html`, `pagina.css`, `pagina.js`, `capsulas-3d.*`, `midia/`, prompts ou imagens. Outro agente está trabalhando nesses arquivos.
- Escreva **somente** dentro de `layout/site-conceito/revisao/secao-N/`.
- Não gere imagem nem vídeo nesta rodada. Liste o que precisaria ser produzido.
- Não use ferramenta paga (Higgsfield, Kling). Não faça commit. Não apague nada.
- Não abra arquivos de credencial (`~/.codex/auth.json`, `~/.gemini/oauth_creds.json`, `~/.gemini/google_accounts.json`).

## 7. O que cada revisão responde

a. **Crítica da seção atual** (quadro de conceito e palco ao vivo): o que funciona e deve ficar, e os problemas em ordem de impacto. Cada problema com evidência (arquivo, linha ou captura) e correção.
b. **A seção nos mundos:** como ela fica em `neutro` e em cada um dos 5 mundos. Cor e fundo, peça 3D, movimento, título e texto de apoio.
c. **Ele e Ela:** qual candidata (A, B, C ou D) para o site todo, e como aparece nesta seção.
d. **Interação:** o passo a passo do movimento, incluindo celular, teclado e movimento reduzido.
e. **Recursos novos a produzir:** imagens ou vídeos, com descrição curta de cada um.
f. **Riscos:** regulação, privacidade, desempenho, acessibilidade.
g. **Sugestões para o sistema de temas** (seção 3 deste briefing): o que mudar na regra geral.
h. **Até 3 perguntas para o Helio**, só as que travam decisão.

Seja específico. "Melhorar a hierarquia" não serve. "O título compete com a cápsula: reduzir de 96 para 72 px e subir a cápsula 40 px" serve.

## 8. Como escrever

- Português do Brasil, frases curtas, palavras do dia a dia. O Helio tem TDAH: ele lê tabelas e listas numeradas, não parágrafos longos.
- Termo técnico, se inevitável, vem explicado em poucas palavras na primeira vez.
- Listas com no máximo 5 itens por grupo. Se houver mais, agrupe.
- Afirmação sobre a página atual precisa de evidência. Se você não verificou, diga "não verifiquei".
