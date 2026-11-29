# Clínica Inteligente (Super Doutores), acervo de layout

Site: https://raphaeltavares.com/clinicainteligente/ (B2B: ecossistema para donos de clínica, não é a telemedicina do paciente)

## Capturas

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://raphaeltavares.com/clinicainteligente/ | 28/11/2026 | Home em 1440 px, captura headless. Mostra só o hero (fundo quase preto, "Está em acompanhar.", DNA 3D animado). O resto da página saiu vazio porque as seções aparecem com animação ao rolar, que o headless não aciona. |
| 02-home-mobile.png | mesma | 28/11/2026 | Home em 375 px, headless. Cortada à direita: título e botão do topo passam da borda. Limitação da captura, não corrigida. |
| 03-como-funciona-desktop.jpg | mesma, seção "Como funciona" | 28/11/2026 | Método 2 (aba real, com rolagem). Seção "Muito além da tecnologia. Implementamos..." com os cards 01 Acompanhamento da rotina do paciente e 02 Agenda inteligente com IA, e a foto do fundador ao lado. |
| 04-como-funciona-desktop-2.jpg | mesma | 28/11/2026 | Mesma seção, com o card 03 Precificação estratégica. |
| img-logo.webp | https://raphaeltavares.com/wp-content/uploads/2026/11/super-doutores-logo-horizontal.webp | 28/11/2026 | Logo horizontal Super Doutores. |
| img-hero.webp | https://raphaeltavares.com/wp-content/uploads/2026/09/alphaville-fachada-inochi.webp | 28/11/2026 | Foto de fachada de clínica. Não é o hero do site; está só como imagem de apoio. |
| img-03.webp | https://raphaeltavares.com/wp-content/uploads/2026/11/raphael-tavares.webp | 28/11/2026 | Retrato do fundador (estilo do card de pessoa). |
| img-04.webp | https://raphaeltavares.com/wp-content/uploads/2026/11/pulseira-super-doutores.webp | 28/11/2026 | Pulseira "Aliance" (produto próprio). |
| img-05.jpg | https://raphaeltavares.com/wp-content/uploads/2026/08/Foto-da-Natasha-em-mentoria.jpg | 28/11/2026 | Foto de mentoria. |
| img-06.webp | https://raphaeltavares.com/wp-content/uploads/2026/11/mentoring-league-society-equipe.webp | 28/11/2026 | Foto de equipe. |
| img-07.webp | https://raphaeltavares.com/wp-content/uploads/2026/11/raphael-tavares-apresentacao.webp | 28/11/2026 | Foto de apresentação. |

## Ordem das seções da home (desktop, de cima para baixo)

1. Barra de navegação fixa: logo, "Clínica Inteligente", O ecossistema, Como funciona, Tecnologia, Super Doutores Experience, Nossa história, botão azul "Consultar disponibilidade".
2. Hero escuro: chip "Um ecossistema Super Doutores", título "O futuro da saúde não está apenas em atender. Está em acompanhar.", texto curto, botão "Consultar disponibilidade na minha região" e botão secundário "Falar com nossa equipe" (WhatsApp). Fundo com DNA 3D animado.
3. Seção "O que implementamos" (chamada "Muito além da tecnologia"): carrossel horizontal de cards numerados (01 a 05) com foto do fundador no primeiro.
4. Seção "Como funciona" (âncora do menu), com os passos do método. Só os cards 01 a 03 foram capturados.
5. Seção Tecnologia (pulseira e app), Super Doutores Experience e Nossa história: não capturadas (ver abaixo).
6. Rodapé com os links de política e termos: não capturado.

## Paleta e fontes

Fonte: análise da própria página (variáveis `:root` do CSS), em `docs/referencias/analise/05-brasil-mercado-regulacao.md`, seção 1.4.

- Fundo azul-marinho quase preto: `#050A16` e `#081022`.
- Superfícies: `#0B1528` e `#0F1D36`.
- Acento azul elétrico: `#2B62EE`, com variações `#5A8BFF` e `#9EBEFF`.
- Texto: `#EDF2FB` (principal), `#B4C2DA` (secundário), `#7E8EA9` (muted).
- Seções claras em "paper": `#F2F5FA` e `#E6ECF5`, com tinta `#0A1630`.
- Pontual coral: `#FF8E8E` e `#FFB3B3`.
- Linhas: azul translúcido `rgba(150,185,255,.13)`.
- Fontes: Geist (300 a 700) no corpo e nos títulos; Geist Mono em rótulos e números ("01" a "05").

## Componentes que valem copiar

- Botão pílula azul de CTA e botão secundário com borda fina (hero, `01-home-desktop.png`).
- Cards com raio de 18 px e número mono no canto superior esquerdo (`03-como-funciona-desktop.jpg`, `04-como-funciona-desktop-2.jpg`).
- Card de pessoa: foto grande com nome e cargo em itálico sobre a base (`03-como-funciona-desktop.jpg`).
- Chip de rótulo em mono acima do título ("UM ECOSSISTEMA SUPER DOUTORES", `01-home-desktop.png`).

## Nota

Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

## Não foi possível capturar, e por quê

- Preços ou planos: o site não tem página de preços. A monetização não é informada, e o CTA não leva a valores.
- Tratamento (queda de cabelo, emagrecimento etc.): não se aplica; o site é B2B.
- Primeira tela do questionário ou da avaliação: não existe questionário de paciente. O CTA "Consultar disponibilidade" abre um WhatsApp com mensagem pronta. Não enviei nada. O formulário de lead (nome, WhatsApp, especialidade, cidade e faixa de faturamento, descrito na análise) não foi capturado.
- Home desktop completa: a rolagem não revela as seções no headless. As seções de baixo foram capturadas só pelo Método 2 (aba real), e só as da área "Como funciona".
- Home mobile sem corte: não resolvido.
