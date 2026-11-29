## 1. NOTAS

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 6/10 | Corrige lacunas do palco atual, mas mistura 4 zonas visuais, lista de 3 etapas e um voo paralelo confuso. |
| Originalidade | 5/10 | Trocar só a cor de uma luz parada e um ícone de 24 px deixa a seção fria frente à proposta de mundos vivos. |
| Viabilidade técnica | 6/10 | Tingir luz branca assada em imagem via CSS perde brilho; 720 px no desktop espremem cápsula de 320 px e cartões legíveis. |
| Acessibilidade | 7/10 | Cobre foco, contraste e movimento reduzido, mas 1.200 ms é rápido demais e 260–300 px no celular esmaga a cena. |
| Conformidade com as travas | 7/10 | Fecha brechas da CFM 2.454/2026 e de anúncios, mas omite treino de IA por terceiros e expõe "vida sexual" na tela. |

## 2. AS 5 MELHORIAS DE MAIOR IMPACTO

1. **Separar a luz da arte da cápsula em 3 camadas:** produzir o vidro neutro **sem** luz pintada (2 camadas WebP/AVIF com alfa, ≤ 120 KB total) e inserir a luz do mundo (`--mundo`, opacidade `0,55`) em SVG/CSS entre o fundo `#101114` e o vidro. Evita `hue-rotate` falho sobre branco.
2. **Aumentar a duração e fixar 3 cartões sempre:** subir a animação de `1.200 ms` para `2.200 ms` (`3` cartões com intervalo de `250 ms`, travessia de `950 ms` e chegada ao crachá em `500 ms`), mantendo os originais fixos na entrada em opacidade `0,75`.
3. **Reequilibrar o palco no desktop e no celular:** no desktop, usar grade `36% / 64%` com cápsula de `260 × 126 px` (não `320 × 150 px`); no celular `390 px`, usar altura de `360 a 400 px` com cápsula horizontal reduzida (`200 × 96 px`), eliminando o formato oval cinza de [palco-4-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-390-ele.png).
4. **Refazer o caminho de recusa e o direito de dados:** tirar o botão inline do item 2 e usar um `<details>` abaixo da lista com rótulo `"Como recusar a IA na avaliação"` e texto: `"Na primeira tela da avaliação você escolhe 'Seguir sem IA'. O preço e o atendimento médico não mudam."` Mudar o direito 3 para: `"Suas respostas não vão para anúncios nem treinam IA de terceiros."`
5. **Fechar texto do crachá e quebra do título:** adotar `"Crachá de exemplo"`, `"Médico responsável"` e `"CRM/UF"` (sem selo verde/laranja) e fixar o `<h2>` em duas linhas (`48 px` desktop, `34 px` celular): `"A IA organiza."` / `"O médico decide."`

## 3. O QUE CORTAR

1. **Cópia extra voando "por fora do vidro":** parece falha visual ou cartão que escapou. Basta a legenda fixa `"O médico lê suas respostas originais e o resumo."`
2. **Frase de apoio que repete o título:** `"A IA arruma. O médico lê tudo e decide."` duplica o `<h2>` e empurra a cena para baixo no celular.
3. **Tag `"Em breve"` dentro do cartão da IA (Energia e Peso):** sugere que a IA ou o médico ainda não funcionam. Esse aviso pertence só ao selo do segmento.
4. **Caixas cinza com borda em torno das zonas ([palco-4-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ele.png)):** poluem a leitura e destoam de [04-ia-medico.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/04-ia-medico.jpg). Trocar por fundo limpo `#101114` e numerais discretos `1`, `2`, `3`.
5. **5 cartões no desktop (proposta do Fable):** lota a largura útil, quebra a paridade com o celular e força texto abaixo de `16 px`.

## 4. VOTO ELE E ELA

**Voto: D (própria) — Selo nominal neutro + assinatura de geometria.**

- **Motivo:** A (lima/tangerina) e a D do Astra disputam cor com os mundos (lima briga com verde de Cabelo; tangerina briga com âmbar de Energia). B (tipografia) piora a leitura em caixa alta, arrisca a trava contra serifa editorial e não é notada por quem vê só uma linha. C desaparece na seção 4.
- **No site todo:** a cor fica 100% para o mundo. A diferença única entre linhas combina um selo nominal (`ELE` / `ELA`, mín. `64 × 32 px`, fonte `16 px` negrito) sem cor concorrente + o desenho dos cantos da interface:
  1. **Ele:** selo retangular (`border-radius: 6 px`), fundo `#FFFFFF`, texto `#101114`; cartões, crachá e botões com cantos firmes de `8 px`.
  2. **Ela:** selo em pílula (`border-radius: 999 px`), fundo `#FFF4E8`, texto `#101114`; cartões e crachá com cantos suaves de `20 px` (`999 px` em botões).
- **Na seção 4:** o selo fica ao lado de `TECNOLOGIA COM REGRA`. Os cartões da cena, o crachá e `"Repetir demonstração"` aplicam `8 px` (Ele) ou `20 px` (Ela). Vistos, clipe do crachá e luz da cápsula seguem apenas o mundo.

## 5. RISCOS QUE NINGUÉM CITOU

1. **LGPD e treino de IA por terceiros (Art. 11):** falar só de anúncios deixa aberta a maior desconfiança sobre saúde + IA. Se o fornecedor de IA usar dados para treino, a promessa de privacidade cai; se não usar, isso precisa estar escrito.
2. **Recusa sem paridade de fila ou preço:** se quem escolhe `"Seguir sem IA"` esperar mais ou pagar outro valor, a recusa deixa de ser livre perante a Res. CFM 2.454/2026. O fluxo real precisa garantir igualdade.
3. **Exposição em tela pública ("shoulder surfing"):** mostrar `"Objetivo: vida sexual"` em cartão branco sobre `#101114` constrange quem navega fora de casa e contradiz a promessa de sigilo.
4. **Quebra de metáfora da cápsula:** nas demais seções a cápsula é metade cerâmica (objetivo de saúde); aqui vira tubo 100% vidro. Sem rótulo claro (`"2 · Filtro de organização"`), parte do público entende a IA como "pílula".
5. **Desalinhamento em zoom de texto `200%` (WCAG 1.4.4):** passar cartões HTML *entre* duas imagens recortadas quebra facilmente quando a fonte dobra de tamanho. Travar o palco por proporção (`%`) e trocar para estado estático acima de `150%` de zoom.

## 6. ONDE VOCÊ DISCORDA (POR MUNDO)

Discordâncias gerais: manter o `<h2>` fixo sem frase redundante no neutro; trocar `1.200 ms` por `2.200 ms` (cartões) e `2.400 ms` (luz); alinhar o sentido da luz ao fluxo vertical no celular; enriquecer a peça 3D com um padrão SVG leve (< 3 KB) atrás do vidro em vez de cor chapada.

| Mundo | Onde discordo | O que faria diferente |
|---|---|---|
| **Neutro** | Vistos em lima `#C8F031` puxam para Ele; luz totalmente imóvel parece desligada. | Vistos `#FFFFFF`, luz `#DCE4FF` com leve variação de brilho (`4%`), sem texto de apoio extra; cartão 1: `"Objetivo da avaliação"`. |
| **Cabelo** | Mesma luz lisa e gesto horizontal que briga com a queda vertical no celular; frase longa. | Luz `#2DBE60` com feixes curvos em SVG acompanhando o sentido dos cartões; apoio: `"Suas respostas sobre queda vão organizadas ao médico."` |
| **Vida sexual** | Cartão 1 com `"Objetivo: vida sexual"` expõe o usuário em público. | Luz `#FF4D6D` em halo radial suave; cartão 1 discreto (`"Objetivo da consulta"` + ícone); apoio: `"Suas respostas chegam em sigilo, organizadas ao médico."` |
| **Sono e mente** | Mistura dois violetas (`#7A5CFF` e `#9B85FF`) sem regra clara e texto repetitivo. | `#9B85FF` em todos os vistos/traços e `#7A5CFF` só no brilho difuso com pontos suaves em SVG; apoio: `"Seu histórico de sono chega organizado ao médico."` |
| **Energia e hormônios** | `"Em breve."` no apoio e no cartão parece avisar que a IA está em breve; luz sobe contra o fluxo mobile. | Luz `#FFB703` em arco suave sincronizado ao fluxo; cartão 1 limpo (`"Objetivo: disposição"`); selo `"Tratamento em breve"` só no topo; apoio: `"Seu relato de disposição chega organizado ao médico."` |
| **Peso** | Mesmo erro de misturar `"Em breve"` dentro da demonstração da IA. | Luz `#12B5A6` com linhas paralelas em SVG; cartão 1 limpo (`"Objetivo: peso"`); selo `"Tratamento em breve"` só no topo; apoio: `"Sua história com o peso chega organizada ao médico."` |
