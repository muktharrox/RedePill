# Briefing de conteúdo · Consolidados RedePill (Vendas, Marketing, Produto)

## O pedido do Helio (05/12/2026)

> "Agora com as revisões feitas, eu quero que você faça um Documento consolidado de vendas, um de marketing e um de produto, os documentos devem ser em PDF, use o Codex para gerar imagens de alto impacto. Todos os termos devem ser explicados, o que é, por exemplo CAC. O layout deve ser premium, intuitivo, categorizado e organizado."

São três PDFs irmãos, com o mesmo layout. Você escreve o conteúdo de UM deles. A montagem do PDF, as imagens e o layout não são com você.

## Quem lê

Os sócios do RedePill (Renato, João Henrique, Ederson) e o Helio. São pessoas de negócio. Não são especialistas em marketing, vendas nem tecnologia: a maioria das siglas das fontes é novidade para eles. O Helio tem TDAH: lê tabelas, listas e blocos curtos, não parágrafos longos.

O leitor precisa sair de cada capítulo sabendo: o que foi decidido, o que ainda depende dele, e o que cada palavra técnica quer dizer.

## Fontes e regra da verdade

As fontes ficam em `C:\Projetos\RedePill\docs2.0\`. Elas já passaram por quatro auditorias e pelas revisões: trate a versão atual como a final.

- Use só o que está nas fontes. Não invente número, empresa, preço, prazo, meta, resultado nem citação.
- Número que aparece em mais de um lugar: vale o da Tabela Canônica de `estrategia/06_MODELO_NEGOCIO.md`. Se uma fonte da sua área divergir dela, use o da Tabela e avise no seu relatório final.
- O que a fonte chama de hipótese, estimativa ou "a validar" continua sendo hipótese no seu texto. Use a caixa `nota pendente`.
- O que depende de decisão dos sócios ou de parecer jurídico vai em caixa `nota decisao`.
- Os códigos internos (`DEC-014`, `RSK-007`, `AUD-05`, `WPP-053`, `REF-012`, `OPUS-10`, `FABLE-08`, `PC-01`) não são texto para o leitor. Escreva a ideia em palavras. Se ajudar a rastrear, ponha o código no fim da frase dentro de `<span class="ref">DEC-014</span>`, no máximo um ou dois por bloco.
- Os nomes das marcas de consumo ainda não existem: escreva "marca Ele" e "marca Ela" (sem colchetes). "RedePill" é o nome do projeto.
- Valores em dólar ou libra ficam na moeda original.
- É documento interno: pode citar o que a fonte cita sobre tratamentos e regras (CFM, Anvisa, LGPD), sem recomendar tratamento e sem prometer resultado de saúde.

## Estrutura: capítulos fixos

Os capítulos do seu documento (número, título e pergunta) estão no pedido do seu agente e não mudam, porque as imagens de abertura já estão sendo feitas para eles. Dentro de cada capítulo você decide as seções.

Regras de cada capítulo:
1. Começa com um bloco `resumo` de 3 a 5 tópicos (a página de abertura é gerada sozinha).
2. Tem de 3 a 6 seções `<h2>`, com título curto (até 45 caracteres). Esses títulos aparecem na abertura do capítulo e no sumário.
3. Termina com `<p class="fontes">Fontes: ...</p>` listando os arquivos e seções usados.
4. Prefere tabela, cartão, passo e caixa a parágrafo. Parágrafo corrido: no máximo 4 linhas.

Tamanho: de 600 a 1.200 palavras por capítulo, contando tabelas e cartões. O documento inteiro fica entre 6.000 e 9.000 palavras. O capítulo 1 é o mais curto: tem que caber em duas páginas.

Consolidar é escolher. As fontes somam mais de 100 páginas; o seu documento fica com um terço disso. Corte repetição, justificativa de auditoria e histórico de versões. Mantenha decisões, números, regras, roteiros prontos e o que o sócio precisa fazer.

## Termos: a regra mais importante

Todo termo que um leigo não conhece precisa ser explicado. Vale para sigla (CAC, ICP, SLA, LGPD), palavra em inglês (churn, payback, hard gate, sprint), jargão de área (funil, ancoragem, backlog, cohort) e rótulo interno do projeto (V1, Fase 1B, Onda 0, Opção A Limpa, Sprint de Evidência, Lista Vermelha, Diretor Técnico).

Teste: se um leitor que nunca trabalhou com marketing, vendas ou tecnologia pararia na palavra, ela é um termo.

Como fazer:
1. No texto, na **primeira vez que o termo aparece em cada capítulo**, marque assim: `<span class="t" data-g="cac">CAC</span>`. O layout põe sozinho, logo abaixo daquele bloco, uma caixa "Em português claro" com a explicação. Não explique entre parênteses no texto: ficaria repetido.
2. No arquivo de glossário (JSON), escreva a explicação de cada chave usada.
3. Prefira a palavra simples quando ela existe ("taxa de cancelamento" em vez de "churn rate"). Mas não esconda o termo que os sócios vão ouvir em reunião: use-o e marque-o.
4. Espere de 40 a 80 termos por documento.

Formato do glossário (`<doc>.glossario.json`, uma lista):

```json
[
  {
    "k": "cac",
    "termo": "CAC",
    "nome": "Customer Acquisition Cost (custo de aquisição de cliente)",
    "o_que_e": "Quanto gastamos, em média, em anúncios e vendas para conquistar um novo assinante.",
    "exemplo": "Se gastarmos R$ 10.000 em anúncios num mês e entrarem 100 assinantes, o CAC é R$ 100.",
    "no_redepill": "Teto da V1: de R$ 65 a R$ 120 por assinante."
  }
]
```

- `k`: chave em minúsculas, sem acento, com hífen. Use estas chaves quando o termo for um destes, para os três documentos baterem: `cac`, `ltv`, `churn`, `payback`, `mrr`, `icp`, `gtm`, `kpi`, `sla`, `lgpd`, `cfm`, `anvisa`, `cdc`, `b2c`, `b2b2c`, `v1`, `hard-gate`, `sprint-14d`, `north-star`, `guardrail`, `circuit-breaker`, `funil`, `lead`, `mql`, `sql`, `landing-page`, `crm`, `diretor-tecnico`, `prd`, `backlog`, `roadmap`, `mvp`, `onboarding`, `cohort`, `ancoragem`, `compliance`, `telemedicina`, `opcao-a-limpa`, `selo-transparencia`, `chassi-unico`, `lista-vermelha`, `pixel`, `pj`, `war-room`, `persona`, `jornada`, `margem`, `ticket-medio`.
- `termo`: como aparece no texto.
- `nome`: o nome por extenso. Se a sigla é em inglês: o inglês e a tradução entre parênteses. Se o termo já é o nome, repita a tradução ou deixe `""`.
- `o_que_e`: uma ou duas frases, até 30 palavras, com palavras do dia a dia. Sem usar outro termo técnico para explicar.
- `exemplo`: um caso concreto e curto. Se a fonte traz o número real do RedePill, use-o. Se não traz, use um caso hipotético com números redondos, começando por "Se...".
- `no_redepill` (opcional): a regra ou o número do projeto ligado ao termo, tirado das fontes.

## Como escrever

- Português do Brasil, frases curtas, palavras do dia a dia. Voz ativa.
- Sem travessão longo, sem ponto e vírgula. Sem jargão de consultoria ("alavancar", "sinergia", "robusto", "holístico").
- Escreva para o sócio: "o consultor responde em até 15 minutos", não "o SLA de first response é 15 min".
- Não escreva frases de efeito nem perguntas retóricas. Diga o fato.
- Títulos em caixa normal (só a primeira letra maiúscula).
- Aspas retas no HTML. Use `&amp;` para o "e comercial".

## Formato de saída: fragmento HTML com o kit de componentes

Escreva `conteudo/<doc>.html` contendo SÓ as seções de capítulo, uma depois da outra. Sem `<html>`, `<head>`, `<body>`, `<style>`, `<script>`, `<img>`, atributo `style=""` nem classe fora do kit. Tudo que não for do kit quebra o layout.

A largura útil da página é de 174 mm: tabela com mais de 5 colunas precisa da classe `compacta` e ainda assim no máximo 7 colunas. Célula de tabela com mais de 40 palavras deve virar cartão ou lista.

### Capítulo

```html
<section class="cap" data-num="1" data-titulo="Vendas em uma página" data-pergunta="O que a área de vendas faz, quando começa e o que nunca faz?">
  <div class="resumo"><ul>
    <li>Primeiro tópico do resumo.</li>
    <li>Segundo tópico.</li>
  </ul></div>

  <h2>Título da seção</h2>
  <p class="lead">Parágrafo de abertura da seção, um pouco maior.</p>
  <p>Texto normal com <strong>negrito</strong> e termo marcado: o <span class="t" data-g="cac">CAC</span> tem teto.</p>
  <h3>Subtítulo</h3>
  <ul><li>Item de lista.</li></ul>

  <p class="fontes">Fontes: 03_VENDAS_PLAYBOOK §1 e §2 · vendas/PROCESSO_COMERCIAL §1.</p>
</section>
```

### Componentes

**Números em destaque** (2 a 4 por linha; só números que estão nas fontes):
```html
<div class="kpis">
  <div class="kpi"><b>R$ 65–120</b><span>Teto de custo por assinante</span><small>O máximo que podemos gastar para trazer um assinante novo.</small></div>
</div>
```

**Cartões** (`c2`, `c3` ou `c4` colunas). Variações do cartão: `ele` (marca Ele), `ela` (marca Ela), `b2b` (academias e empresas), `ok` (verde), `alerta` (laranja), `veto` (vermelho), `suave` (cinza), `destaque` (preto).
```html
<div class="cards c2">
  <article class="card ela"><span class="etiqueta">Marca Ela</span><h4>Título do cartão</h4><p>Texto curto.</p><ul><li>Item</li></ul></article>
  <article class="card ele"><span class="etiqueta">Marca Ele</span><h4>Título</h4><p>Texto.</p></article>
</div>
```

**Tabela** (`zebra` alterna o fundo das linhas; `compacta` reduz a letra; `class="num"` alinha número à direita; `<tr class="total">` para a linha de total). Primeira coluna em `<th>` quando for o nome da linha.
```html
<table class="tabela zebra">
  <thead><tr><th>Etapa</th><th>O que acontece</th><th>Meta</th></tr></thead>
  <tbody>
    <tr><th>Contato</th><td>O consultor responde no WhatsApp.</td><td class="num">15 min</td></tr>
  </tbody>
</table>
```

**Passos** (sequência vertical numerada; bom para processo e checklist por dia):
```html
<ol class="passos">
  <li><b>Nome do passo</b><p>O que se faz, quem faz, em quanto tempo.</p></li>
</ol>
```

**Fluxo** (3 a 5 caixas lado a lado com seta; texto curto, até 15 palavras por caixa):
```html
<div class="fluxo">
  <div><b>Atrair</b><span>Conteúdo educativo e anúncio.</span></div>
  <div><b>Avaliar</b><span>Formulário e consulta.</span></div>
</div>
```

**Funil** (3 a 6 faixas que estreitam; `<i>` é o número ou a meta da etapa):
```html
<div class="funil">
  <div><b>Visitantes</b><span>Chegam à página.</span><i>100%</i></div>
  <div><b>Interessados</b><span>Deixam o contato.</span><i>meta 8%</i></div>
</div>
```

**Ondas** (linha do tempo com 3 a 5 colunas; texto curto):
```html
<div class="ondas">
  <div class="onda"><span class="quando">Dez/2026</span><b>Sprint de 14 dias</b><p>Testa interesse sem cobrar.</p></div>
</div>
```

**Notas** (caixas; o primeiro `<b>` é o rótulo). Tipos: `regra` (regra que não se quebra), `veto` (proibido), `alerta` (risco ou cuidado), `exemplo` (caso prático), `decisao` (o que os sócios precisam decidir), `pendente` (hipótese ou ponto ainda não validado). Sem tipo: observação neutra.
```html
<aside class="nota decisao"><b>Decisão dos sócios</b><p>Qual dos três modelos de preço vai para o lançamento.</p></aside>
<aside class="nota pendente"><b>Ainda não validado</b><p>A taxa de conversão é estimativa. O Sprint de 14 dias mede o número real.</p></aside>
```

**Pode / Não pode**:
```html
<div class="pode-nao">
  <div class="pode"><h4>Pode</h4><ul><li>Falar de rotina e sintomas.</li></ul></div>
  <div class="nao"><h4>Não pode</h4><ul><li>Prometer resultado.</li></ul></div>
</div>
```

**Falas** (roteiro, pitch, mensagem pronta, texto de página). `data-quem` diz quem fala. Use `cliente` para a fala do cliente.
```html
<blockquote class="fala cliente" data-quem="Cliente"><p>"Achei caro."</p></blockquote>
<blockquote class="fala" data-quem="Consultor"><p>Texto pronto da resposta.</p></blockquote>
```

**Lista de conferência** (com quadradinho para marcar): `<ul class="check"><li>Item</li></ul>`

**Frase de destaque** (no máximo uma por capítulo): `<p class="destaque">Uma frase que resume a decisão.</p>`

**Duas colunas**: `<div class="duas"><div>...</div><div>...</div></div>`

**Etiquetas dentro de texto ou tabela**: `<span class="pill ok">Na V1</span>`, `pill pend` (pendente), `pill veto` (vetado), `pill teste` (em teste), `pill fase` (fase futura), `pill` (neutra). Código de rastreio: `<span class="ref">DEC-014</span>`.

**Quebra de página forçada** (use pouco): `<div class="quebra"></div>`

### Combinações que funcionam bem

- Objeção de venda: cartão com a fala do cliente (`fala cliente`), uma linha "o que está por trás" e a resposta (`fala`).
- Comparação entre três opções: `cards c3`, uma opção por cartão, com os mesmos campos na mesma ordem.
- Decisão já tomada e o que falta: tabela com coluna de status usando `pill`.
- Processo com responsáveis e prazos: `passos`, ou tabela com as colunas Etapa, Quem faz, Prazo.

## Regras de trabalho

- Leia as fontes com a ferramenta de leitura, inteiras. Não liste pastas nem procure outros arquivos além dos indicados.
- Escreva só os seus dois arquivos em `C:\Projetos\RedePill\docs2.0\consolidados\_fonte\conteudo\`: `<doc>.html` e `<doc>.glossario.json`.
- Não edite mais nada. Não gere imagens. Não rode Git. Não monte PDF.
- Antes de terminar, confira: todo `data-g` do HTML existe no JSON; o JSON é válido; cada capítulo tem `resumo` e `fontes`; nenhuma classe fora do kit; nenhum `style=`.
- Relatório final (até 200 palavras): palavras por capítulo, quantidade de termos, e a lista de divergências ou lacunas que encontrou nas fontes.
