## 1. Notas

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 7/10 | Tornou as provas do sigilo visíveis sem animação e criou o painel de acesso a dados, mas manteve título ambíguo ("sigilo médico" com IA na triagem) e achatou a hierarquia ao propor cartão do médico branco com crachá branco em fundo branco. |
| Originalidade | 5/10 | Retirar a âncora visual do cartão esquerdo de [07-confianca.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/07-confianca.jpg) e congelar tudo em blocos brancos transforma uma seção marcante numa grade institucional genérica. |
| Viabilidade técnica | 6/10 | A prancha única WebP para não vazar segmento na rede é ótima, mas usar o mesmo WebP transparente de vidro sobre `#101114` (Ele) e `#FFF4E8` (Ela) não fecha visualmente sem retrabalho de render. |
| Acessibilidade | 6/10 | Acertou em títulos HTML reais, foco fora da redoma e quadro fechado em movimento reduzido, mas tangerina `#FF8A3D` sobre creme `#FFF4E8` ou branco falha contraste não-textual (~2,1:1, abaixo de 3:1 AA) e mudar só a cor do cadeado falha WCAG 1.4.1. |
| Conformidade com as travas | 7/10 | Corrigiu "Não receitamos para estética" e travou publicação sem CRM/diretor técnico, mas o trio branco + branco + creme `#FFF4E8` empurra a linha Ela para "bege de laboratório" e o consenso ainda cita "descarte em 30 dias" sem separar pré-triagem de prontuário. |

## 2. As 5 melhorias de maior impacto

1. **Tornar as provas do sigilo visíveis no HTML inicial e corrigir o título sobre a IA.**
   - **O que fazer:** Remover a dependência de animação/JS que esconde as 3 pílulas em [palco-7-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ele.png), [palco-7-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ela.png) e [palco-7-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-390-ele.png). Renderizar as 3 provas checáveis e o painel `"Quem pode acessar meus dados?"` desde o carregamento. Rejeitar `"O que você conta é sigilo médico."` ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md)) e usar `"Sigilo médico e controle sobre seus dados."`, explicando em 1 linha que a IA só organiza a triagem sem nome, CPF ou contato.
   - **Por quê:** Hoje o usuário vê um buraco preto com o botão `"Repetir"`. Dizer só "sigilo médico" enquanto uma IA processa respostas cria atrito jurídico (LGPD/CDC) e desconfiança.

2. **Manter o cartão do sigilo escuro nas duas linhas e dar contraste ao cartão do médico.**
   - **O que fazer:** Descartar o cartão creme `#FFF4E8` na linha Ela. Usar `#101114` em Ele e ameixa profunda `#3B1654` (contraste >13:1 com texto branco) em Ela. No cartão esquerdo, usar fundo névoa (`#F2F4F7` em Ele; `#F6F1F8` em Ela) com borda de `1 px` para destacar o crachá branco 3D, mantendo o crachá 100% neutro (clipe grafite `#3A3F47`, sem lima nem tangerina, ratificando [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/6-astra-r3.md)).
   - **Por quê:** Vidro transparente + cerâmica branca desaparecem sobre creme `#FFF4E8` e violam a trava contra "bege de laboratório". Já dois cartões brancos com crachá branco em seção branca matam a separação figura-fundo.

3. **Substituir a redoma CSS por camadas WebP com altura reservada e prancha única de interiores.**
   - **O que fazer:** Trocar o degradê CSS cortado no topo por 1 camada WebP de redoma translúcida + base com `aspect-ratio` fixo e folga mínima de `24 px` acima da cúpula. Unir os 5 interiores numa única prancha WebP (`<= 120 KB`, trocada só por posição CSS) e baixar a seção com `loading="lazy"` perto da tela, sem depender do mundo escolhido.
   - **Por quê:** Elimina o corte de `24 px` no celular e o aspecto plano do palco atual, evita saltos de layout (CLS) no 4G e garante pedidos de rede idênticos entre todos os segmentos.

4. **Compactar o celular de 390 px: leitura primeiro, crachá deitado e redoma parada.**
   - **O que fazer:** Em `390 px`, deitar o crachá (foto/silhueta de `56–64 px` à esquerda; nome, `"Médico · Diretor técnico"`, `CRM/UF`, registro do estabelecimento e link `"Conferir registro"` à direita, caindo de ~500 px para ~230 px). No sigilo, colocar título + 3 provas + painel antes da imagem, e exibir a redoma **fechada e parada** com `160–180 px` de altura (dando razão ao Astra na divergência 1).
   - **Por quê:** Em [palco-7-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-390-ele.png), o usuário rola duas telas quase vazias antes de encontrar informação útil; no 4G e em zoom de 200%, animar a redoma no celular só disputa espaço com o conteúdo.

5. **Corrigir os limites e travar em build a substituição do crachá `"Exemplo"`.**
   - **O que fazer:** Trocar `"Não receitamos para estética"` por `"A assinatura não garante receita"` e completar urgência com `"Em emergência, ligue 192"`. Adicionar verificação de publicação que bloqueia o deploy se o selo `"Exemplo"` ou `"CRM-SC 00000"` estiver no HTML, exigindo link direto para consulta no portal do CFM com `rel="noopener noreferrer"`.
   - **Por quê:** `"Não receitamos para estética"` afasta quem busca Cabelo, e subir credencial fictícia expõe o negócio a infração ética imediata no CFM.

## 3. O que cortar

1. **Cartão do sigilo em creme `#FFF4E8` na linha Ela e acentos lima/tangerina no crachá:** Dobram o trabalho de iluminação/alfa do vidro, falham contraste AA (tangerina sobre creme/branco ~2,1:1), sugerem gênero no crachá médico e aproximam a seção de "bege de laboratório".
2. **Animação da redoma no celular (`390 px`) (divergência 1):** Custo alto de altura e teste em Android fraco para ganho visual mínimo. Ficar com o quadro fechado e estático de `160–180 px`.
3. **Duas imagens da redoma (clara + "fosco leve"):** Se a paisagem continua reconhecível, baixar um segundo WebP transparente grande para um crossfade sutil desperdiça banda no 4G. Uma redoma translúcida descendo `40–56 px` no desktop basta.
4. **Chegada por anúncio tematizada via código na URL apagado por JS (divergência 3):** Antes do navegador limpar o endereço, logs do servidor, CDN, histórico e extensões já podem ter gravado o código do segmento. Abrir sempre neutro.
5. **Manter o mundo após recarregar a página (divergência 4), botão "sem IA" não testado e frase `"Não mostramos antes e depois"` (divergência 5):** Recarregar pode reexpor dado sensível em tela compartilhada; prometer fluxo sem IA sem operação validada cria passivo; "antes e depois" é regra interna de marketing, não dúvida do paciente.

## 4. Voto em Ele e Ela

**Voto em D: tinta estrutural escura + geometria de contêineres (sem cor fluorescente disputando com o mundo).**
- **Ele:** tinta escura grafite frio (`#101114`), superfície neutra fria (`#F2F4F7`) e cantos firmes (`12–16 px`).
- **Ela:** tinta escura ameixa profunda (`#3B1654`, contraste >13:1 com branco), superfície neutra lilás suave (`#F6F1F8`) e cantos orgânicos (`24–28 px`).
- **Comum nas duas linhas:** cerâmica da cápsula sempre branca (produção 3D única), as 5 cores vibrantes exclusivas dos mundos e nome `"Ele"` / `"Ela"` sempre escrito no cabeçalho.

**Por que D vence A, B e C:**
- **Contra A (e A com corte):** os 5 mundos já cobrem o círculo cromático; lima briga com Cabelo/Energia e tangerina briga com Vida sexual/Energia além de falhar AA em fundo claro. Misturar cartão escuro em Ele com cartão creme em Ela quebra a leitura da redoma 3D.
- **Contra B:** Archivo 800 estreita em caixa alta prejudica a leitura rápida (especialmente para TDAH) e serifa itálica encosta no visual editorial proibido em [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md).
- **Contra C:** não entrega a diferença marcante pedida pelo Helio fora de fotos e texto.

**Como aparece na seção 7:** fundo branco; cartão do médico em névoa (`#F2F4F7` vs `#F6F1F8`) com crachá branco neutro; cartão de limites branco; cartão do sigilo em `#101114` (Ele, raio `16 px`) vs `#3B1654` (Ela, raio `28 px`), ambos com texto branco AAA e a mesma redoma WebP brilhando igual. O cadeado fica fixo em alto contraste (branco sobre círculo escuro), sem depender de mudança só de cor.

## 5. Riscos que ninguém citou

1. **Regulação médica brasileira (CFM / Lei do Prontuário):** Se o crachá citar qualquer especialidade médica, a Res. CFM 2.336/2023 exige **RQE**; sem RQE, só pode constar "Médico / Diretor técnico". Além disso, o `"descarte em 30 dias"` cogitado em [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md) colide com a guarda obrigatória de **20 anos** do prontuário médico (Lei 13.787/2018 e Res. CFM 2.314/2022) se não separar claramente pré-triagem abandonada de prontuário clínico.
2. **Privacidade e LGPD:** "A IA lê sem seu nome, CPF e contato" é **pseudonimização**, não anonimização (art. 12 LGPD); enviar texto livre de sintomas a provedor de IA fora do país exige cláusula de transferência internacional (Res. CD/ANPD 19/2024) e zero retenção/treinamento — o que pode contradizer `"Dados no Brasil"` de [07-confianca.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/07-confianca.jpg). Também faltou citar a obrigação de publicar o canal do **Encarregado/DPO** (art. 41 LGPD), `rel="noopener noreferrer"` no link do CFM e o risco de scripts de terceiros (chat, pagamento, antifraude) lerem `sessionStorage`/`localStorage` se o mundo for salvo ali.
3. **Desempenho no 4G:** Uma prancha única WebP com 5 cenas 3D em retina (2x/3x) facilmente passa de `300 KB` e consome muita memória de decodificação em Android de 2–3 GB de RAM. Precisa de teto rígido (`<= 120 KB`), dimensão exata do contêiner e carregamento sempre disparado pela distância de rolagem da seção 7 (nunca sob demanda ao clicar num mundo, o que vazaria que houve escolha).
4. **Acessibilidade:** O consenso ignorou modo de alto contraste do sistema (`forced-colors: active`, onde cartões sem borda somem) e violou WCAG 1.4.1 ao comunicar o fechamento do cadeado **só pela mudança de cor**. No celular, abrir o painel `"Quem pode acessar meus dados?"` precisa usar `<details>`/`<summary>` ou `aria-expanded` sem roubar foco nem deslocar a leitura.
5. **Custo de produção:** Ninguém previu o custo de manter a mesma câmera, lente e iluminação entre os novos vídeos 3D da seção 2 e os WebPs estáticos da seção 7; sem reaproveitar a mesma cena 3D mestra, a cápsula da seção 7 vai destoar da seção 2 (além do custo dobrado caso se insistisse em vidro sobre fundo escuro e creme).

## 6. Onde você discorda de como a seção fica em cada mundo

1. **Neutro:** Discordo de deixar o cartão do médico branco sobre fundo branco e de produzir duas camadas de redoma (clara + fosco leve). Manter cartão do médico em névoa com crachá branco destacado e uma única camada de redoma descendo `40–56 px` no desktop (parada no celular).
2. **Cabelo:** Discordo da frase `"Não mostramos antes e depois."` (concordo com o Astra em cortar) e acho `"O médico avalia sua queixa de queda de cabelo."` genérico demais para uma seção de confiança. Trocar por um limite clínico útil, sujeito ao diretor técnico: `"Queda de cabelo tem causas diferentes; o médico pode pedir exames antes de indicar tratamento."`
3. **Vida sexual:** Concordo.
4. **Sono e mente:** Discordo de deixar o apoio emocional indefinido e de usar o termo técnico `"prescrição de controlados"`. Prever explicitamente **CVV (188)** junto ao **SAMU (192)** (validado pelo diretor técnico) e simplificar para `"Nesta fase, o atendimento de sono não emite receitas de controle especial."`
5. **Energia e hormônios:** Discordo de exibir `"prévia local"` dentro da seção 7: enquanto estiver `"Em breve"`, a seção 7 deve permanecer 100% em `neutro` (a prévia pertence só à seção 2). Quando o serviço abrir, concordo com a frase de limite hormonal.
6. **Peso:** Discordo da `"prévia local"` na seção 7 pelo mesmo motivo (fica 100% em `neutro` enquanto `"Em breve"`). Quando abrir, `"A indicação depende de avaliação clínica."` é vago demais; trocar por `"Não trabalhamos com meta de quilos nem prazo; o médico avalia seu histórico e exames antes de indicar qualquer conduta."`
