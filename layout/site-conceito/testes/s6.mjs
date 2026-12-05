// Testes da seção 6 · Preços. Dono: agente da seção 6. Cobre os 5 grupos do item 8 do contrato,
// mais: preços e textos idênticos nos 6 estados de mundo, um único botão de ação, degraus de acrílico,
// objetos de o que entra carregados, listas acessíveis, linha do tempo e contraste do cartão em tinta.
// Mundos "Em breve" (revisao/MUNDOS-ENERGIA-PESO.md, item 5): aviso em névoa, selo na pílula, botão trocado.
// Nada aqui decide pelo nome: "Em breve" é RP.MUNDOS[id].disponivel === false.
export default async function s6(t) {
  const { js, espera, ok } = t;
  const rgb = (hex) => `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`;

  // 1. Carga em 1440 e 390: sem erro, sem imagem quebrada, sem rolagem horizontal
  await t.cargaSecao(6);

  // Leitura do estado do palco
  const ler = () => js(`(() => {
    const r = document.querySelector('#s6');
    const p = r.querySelector('.s6-palco');
    const cs = (el) => getComputedStyle(el);
    const vis = (el) => el && cs(el).display !== 'none' && el.getClientRects().length > 0;
    const img = [...r.querySelectorAll('[data-s6-capsula]')].find(vis);
    const oferta = r.querySelector('.s6-oferta');
    return {
      mundo: document.documentElement.dataset.mundo,
      fundo: cs(p).backgroundColor,
      texto: (() => { const c = oferta.cloneNode(true); c.querySelectorAll('.s6-breve, [data-cta-texto]').forEach((x) => x.remove());
        return (r.querySelector('.s6-titulo').textContent + '|' + r.querySelector('.s6-apoio').textContent + '|' + c.textContent).replace(/\\s+/g, ' ').trim(); })(),
      disponivel: document.documentElement.dataset.disponivel,
      aviso: (() => { const a = r.querySelector('.s6-breve'); const c = cs(a); return { op: Number(c.opacity), vis: c.visibility, disp: c.display, txt: (a.querySelector('.s6-breve-txt') || a).textContent.trim(), cor: c.color, fundo: c.backgroundColor }; })(),
      selo: [...r.querySelectorAll('.s6-escolha .selo-breve')].filter(vis).length,
      botaoTxt: r.querySelector('.s6-botao').textContent.replace(/\\s+/g, ' ').trim(),
      topoEtapas: Math.round(r.querySelector('.s6-etapas').getBoundingClientRect().top - p.getBoundingClientRect().top),
      html: r.innerHTML,
      precos: [...r.querySelectorAll('.s6-preco')].map((e) => e.textContent.replace(/\\s+/g, ' ').trim()),
      corTitulo: cs(r.querySelector('.s6-titulo')).color,
      corValor: cs(r.querySelector('.s6-valor')).color,
      numeros: cs(r.querySelector('.s6-valor')).fontVariantNumeric,
      neutroVis: vis(r.querySelector('.s6-neutro')),
      escolhaVis: vis(r.querySelector('.s6-escolha')),
      pilula: r.querySelector('.s6-escolha .pilula-mundo').textContent.replace(/\\s+/g, ' ').trim(),
      src: img ? img.getAttribute('src') : null,
      imgOk: img ? img.complete && img.naturalWidth > 0 : false,
      imgOp: img ? Number(cs(img).opacity) : 0,
      base: cs(r.querySelector('.s6-base')).backgroundColor,
      domo: cs(r.querySelector('.s6-domo')).backgroundColor,
      objs: [...r.querySelectorAll('[data-s6-obj]')].map((i) => i.complete && i.naturalWidth > 0),
      degrau: cs(r.querySelector('.s6-degrau')).backgroundColor,
      card2: (() => { const c = r.querySelector('.s6-etapa-2 .s6-cartao'); const f = cs(c).backgroundColor;
        return { fundo: f, cores: ['.s6-etapa-nome', '.s6-valor', '.s6-periodo', '.s6-desc'].map((s) => cs(c.querySelector(s)).color) }; })(),
      botaoFundo: cs(r.querySelector('.s6-botao')).backgroundColor,
      botaoCor: cs(r.querySelector('.s6-botao')).color,
      botaoAlt: r.querySelector('.s6-botao').getBoundingClientRect().height,
      regraCor: cs(r.querySelector('.s6-regra-txt')).color,
    };
  })()`);

  // Estrutura fixa: título de verdade, tabela com cabeçalhos, um botão só, nada do desenho antigo
  const est = await js(`(() => {
    const r = document.querySelector('#s6 .s6-palco');
    const acoes = [...r.querySelectorAll('button, a[href]')].filter((b) => !b.matches('.pilula-mundo'));
    return {
      titulo: r.querySelector('.s6-titulo').tagName,
      listas: [...r.querySelectorAll('.s6-entra ul[aria-labelledby]')].map((u) => ({
        tit: (document.getElementById(u.getAttribute('aria-labelledby')) || {}).textContent,
        tag: (document.getElementById(u.getAttribute('aria-labelledby')) || {}).tagName,
        itens: [...u.children].filter((li) => li.tagName === 'LI').map((li) => li.textContent.replace(/\\s+/g, ' ').trim()) })),
      tempo: [...r.querySelectorAll('.s6-tempo > li')].map((e) => e.textContent.replace(/\\s+/g, ' ').trim()),
      degrausNovos: r.querySelectorAll('.s6-etapa .s6-degrau').length,
      acoes: acoes.map((b) => b.textContent.trim()),
      exemplo: acoes.length === 1 && acoes[0].hasAttribute('data-exemplo'),
      proibido: (r.textContent.match(/Cancele|1 clique|12x|Anual|economia|Devolução|Cobrança só depois|grátis/gi) || []),
      degraus: r.querySelectorAll('.degrau, .escada, .saltadora, [data-plano]').length,
      etapas: [...r.querySelectorAll('.s6-etapa-nome')].map((e) => e.textContent.replace(/\\s+/g, ' ').trim()),
      regra: r.querySelector('.s6-regra').textContent.replace(/\\s+/g, ' ').trim(),
      rodape: r.querySelector('.s6-rodape').textContent.trim(),
    };
  })()`);
  ok("s6. título de seção é um cabeçalho (h4)", /^H[2-6]$/.test(est.titulo), est.titulo);
  ok("s6. listas de verdade, com título: inclui (3 itens) e fica fora (1 item), mesmos textos",
    est.listas.length === 2 && est.listas.every((l) => /^H[2-6]$/.test(l.tag))
      && est.listas[0].tit === "A mensalidade inclui" && est.listas[0].itens.join("|") === "Médico e retornos|Pedidos de exame|Receita digital, se indicada"
      && est.listas[1].tit === "Fica fora" && est.listas[1].itens.join("|") === "Remédio: você compra na farmácia que escolher",
    JSON.stringify(est.listas));
  ok("s6. linha do tempo da cobrança em 4 pontos, numa lista ordenada",
    est.tempo.join("|") === "Você responde|Paga R$ 79|Consulta online com médico|Mensalidade, se o médico indicar e você confirmar", JSON.stringify(est.tempo));
  ok("s6. cada etapa tem o seu degrau de acrílico (2)", est.degrausNovos === 2, String(est.degrausNovos));
  ok("s6. existe um único botão de ação: Começar minha avaliação (de exemplo)",
    est.acoes.length === 1 && est.acoes[0] === "Começar minha avaliação" && est.exemplo, JSON.stringify(est.acoes));
  ok("s6. saíram garantias, Anual, 12x, selo de economia e degraus",
    est.proibido.length === 0 && est.degraus === 0, JSON.stringify(est.proibido) + ` degraus ${est.degraus}`);
  ok("s6. duas etapas, regra de cobrança marcada como rascunho e rodapé de preços provisórios",
    est.etapas.length === 2 && /Primeira avaliação/.test(est.etapas[0]) && /Depois, acompanhamento/.test(est.etapas[1])
      && /Você paga R\$ 79 depois de responder o questionário\. A mensalidade só começa se o médico indicar e você confirmar\./.test(est.regra)
      && /Regra a confirmar com os sócios/.test(est.regra) && est.rodape === "Preços provisórios.",
    JSON.stringify(est.etapas));

  // Chegada: depois de ver o palco, o gesto termina e tudo fica visível e parado
  await t.mostrar("#s6 .s6-etapas"); await espera(1700);
  const chegada = await js(`(() => { const r = document.querySelector('#s6');
    return { entrou: r.querySelector('.s6-palco').classList.contains('s6-entrou'),
      escondidos: [...r.querySelectorAll('.s6-etapa, .s6-item')].filter((x) => Number(getComputedStyle(x).opacity) < 0.99).length,
      anim: document.getAnimations().filter((a) => a.effect && a.effect.target && r.contains(a.effect.target) && a.playState === 'running').length }; })()`);
  ok("s6. chegada: o gesto toca uma vez e termina com tudo visível", chegada.escondidos === 0 && chegada.anim === 0, JSON.stringify(chegada));

  // Abertura neutra
  let e = await ler();
  ok("s6. abre neutro: fundo branco, cápsula neutra, frase do neutro, cifras em tinta com algarismos de mesma largura",
    e.mundo === "neutro" && e.fundo === rgb("#FFFFFF") && /s6-m0-capsula/.test(e.src) && e.imgOk && e.neutroVis && !e.escolhaVis
      && e.corValor === rgb("#101114") && e.corTitulo === rgb("#101114") && /tabular-nums/.test(e.numeros)
      && e.precos.join("|") === "R$ 79|R$ 150 por mês" && e.objs.length === 4 && e.objs.every(Boolean),
    JSON.stringify(e));

  // 2. Interação principal: o botão único mostra o aviso de exemplo; a pílula abre a lista de cuidados; foco em tinta
  await t.cliqueEm("#s6 .s6-botao"); await espera(300);
  const aviso = await js(`(document.querySelector('.aviso') || {}).textContent || ''`);
  ok("s6. o botão Começar minha avaliação responde (aviso de exemplo)", /exemplo/i.test(aviso), aviso);
  await js(`document.querySelector('#s6 .s6-botao').focus({ focusVisible: true })`);
  await t.tecla("Tab", { shift: true }); await t.tecla("Tab"); await espera(150);
  const foco = await js(`(() => { const a = document.activeElement; const c = getComputedStyle(a); return { cls: a.className, w: c.outlineWidth, cor: c.outlineColor, est: c.outlineStyle }; })()`);
  ok("s6. foco do botão com contorno de 3 px em tinta", /s6-botao/.test(foco.cls) && foco.w === "3px" && foco.cor === rgb("#101114") && foco.est === "solid", JSON.stringify(foco));
  await espera(900); // o Tab rola a página com rolagem suave; espera assentar antes de medir a rolagem

  // 3. Mundos: só a cápsula, a base e o ícone mudam; preços e textos idênticos (6 estados)
  const ids = await js(`Object.keys(RP.MUNDOS)`);
  const breve = await js(`Object.values(RP.MUNDOS).filter((m) => m.disponivel === false).map((m) => m.id)`);
  ok("s6. a fundação lista os 6 estados e há mundos Em breve", ids.length === 6 && breve.length >= 1, JSON.stringify({ ids, breve }));
  const porMundo = {};
  for (const m of [...ids.filter((x) => x !== "neutro"), "neutro"]) {
    // Mede a posição do palco na tela (na página inteira, seções acima mudam de altura e o navegador ancora a rolagem)
    const naTela = "Math.round(document.querySelector('#s6 .palco').getBoundingClientRect().top)";
    const y0 = await js(naTela), s0 = await js("scrollY");
    await t.estado({ mundo: m }); await espera(400);
    porMundo[m] = await ler();
    const y1 = await js(naTela), s1 = await js("scrollY");
    ok(`s6. mundo ${m}: rolagem parada (palco no mesmo lugar da tela)`, Math.abs(y1 - y0) < 2, `topo do palco ${y0}→${y1}; scrollY ${s0}→${s1}`);
  }
  const codigo = await js(`Object.fromEntries(Object.values(RP.MUNDOS).map((m) => [m.id, m.codigo]))`);
  for (const m of ids) ok(`s6. RP.escolherMundo("${m}") é aceito`, porMundo[m] && porMundo[m].mundo === m, porMundo[m] ? porMundo[m].mundo : "não medido");
  for (const [m, v] of Object.entries(porMundo)) {
    ok(`s6. mundo ${m}: cápsula ${codigo[m]} carregada e visível, fundo branco, ${m === "neutro" ? "frase do neutro" : "pílula com o nome"}`,
      v.src === `midia/s6-${codigo[m]}-capsula.webp` && v.imgOk && v.imgOp > 0.99 && v.fundo === rgb("#FFFFFF")
        && (m === "neutro" ? v.neutroVis && !v.escolhaVis : v.escolhaVis && !v.neutroVis && /Trocar/.test(v.pilula)),
      JSON.stringify({ src: v.src, op: v.imgOp, pilula: v.pilula }));
  }
  const textos = new Set(Object.values(porMundo).map((v) => v.texto));
  const bases = new Set(Object.values(porMundo).map((v) => v.base));
  ok("s6. preços e textos idênticos nos 6 estados de mundo", textos.size === 1 && Object.keys(porMundo).length === 6, [...textos].map((x) => x.slice(0, 60)).join(" ≠ "));
  ok("s6. preços R$ 79 e R$ 150 por mês nos 6 estados", Object.values(porMundo).every((v) => v.precos.join("|") === "R$ 79|R$ 150 por mês"), "");
  ok("s6. a base de acrílico muda de cor com o mundo (6 cores diferentes)", bases.size === 6, [...bases].join(" · "));
  const degraus = new Set(Object.values(porMundo).map((v) => v.degrau));
  ok("s6. os degraus seguem a cor do mundo (6 cores diferentes)", degraus.size === 6, [...degraus].join(" · "));
  ok("s6. os 4 objetos de o que entra carregam nos 6 estados", Object.values(porMundo).every((v) => v.objs.length === 4 && v.objs.every(Boolean)), "");

  // 3b. "Em breve": aviso e selo só nesses mundos; botão trocado; nada se mexe embaixo da caixa
  const abertos = await js(`Object.values(RP.MUNDOS).filter((m) => m.id !== 'neutro' && m.disponivel !== false).map((m) => m.nome)`);
  const listaAbertos = abertos.slice(0, -1).join(", ") + " e " + abertos[abertos.length - 1];
  const nomes = await js(`Object.fromEntries(Object.values(RP.MUNDOS).map((m) => [m.id, m.nome]))`);
  const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const [m, v] of Object.entries(porMundo)) {
    if (breve.includes(m)) {
      const esperado = `${nomes[m]} abre em breve. Estes preços valem hoje para ${listaAbertos}.`;
      ok(`s6. ${m} (Em breve): aviso em névoa visível com o texto do documento, selo na pílula, botão "Ver cuidados disponíveis"`,
        v.disponivel === "nao" && v.aviso.op > 0.99 && v.aviso.vis === "visible" && v.aviso.txt === esperado && v.aviso.fundo === rgb("#F2F4F7")
          && v.selo === 1 && v.botaoTxt === "Ver cuidados disponíveis",
        JSON.stringify({ d: v.disponivel, aviso: v.aviso, selo: v.selo, botao: v.botaoTxt }));
      ok(`s6. ${m}: texto do aviso com contraste de 4,5 ou mais`, contraste(v.aviso.cor, v.aviso.fundo) >= 4.5, contraste(v.aviso.cor, v.aviso.fundo).toFixed(2));
    } else {
      ok(`s6. ${m} (disponível): sem aviso, sem selo, botão "Começar minha avaliação"`,
        v.disponivel === "sim" && v.aviso.disp === "none" && v.selo === 0 && v.botaoTxt === "Começar minha avaliação",
        JSON.stringify({ d: v.disponivel, display: v.aviso.disp, selo: v.selo, botao: v.botaoTxt }));
    }
  }
  ok("s6. o documento diz Energia e Peso; os textos batem com o item 4",
    !breve.includes("energia") || porMundo.energia.aviso.txt === "Energia e hormônios abre em breve. Estes preços valem hoje para Cabelo, Vida sexual e Sono e mente.", "");
  // O aviso só ocupa espaço quando aparece: etapas na mesma posição entre os estados sem aviso, e entre os estados com aviso
  const topos = (com) => new Set(Object.entries(porMundo).filter(([m]) => breve.includes(m) === com).map(([, v]) => v.topoEtapas));
  const semAviso = topos(false), comAviso = topos(true);
  ok("s6. etapas na mesma posição nos 4 estados sem aviso e nos 2 com aviso; sem aviso, sem faixa reservada",
    semAviso.size === 1 && comAviso.size === 1 && [...semAviso][0] < [...comAviso][0],
    Object.entries(porMundo).map(([m, v]) => m + " " + v.topoEtapas).join(" · "));
  const PROIBIDAS = /testosterona|reposi[cç][aã]o|\bTRT\b|menopausa|performance|anti-idade|ganho de massa|libido|disposi[cç][aã]o de jovem|emagrec|\bsecar\b|caneta|inje[cç][aã]o|\bquilos?\b|\bkg\b|\bmeta\b|\bprazo\b|antes e depois|balan[cç]a/gi;
  const achadas = [...new Set(Object.values(porMundo).flatMap((v) => v.html.match(PROIBIDAS) || []))];
  ok("s6. nenhuma palavra proibida de Energia e Peso no HTML da seção (6 estados)", achadas.length === 0, JSON.stringify(achadas));

  // 3c. Botão com mundo Em breve: abre a lista de cuidados (sem aviso de exemplo); de volta a um disponível, volta ao normal
  await t.estado({ mundo: breve[0] });
  await t.mostrar("#s6 .s6-botao");
  await js(`(() => { const a = document.querySelector('[data-aviso]'); if (a) a.classList.remove('mostra'); })()`);
  await t.cliqueEm("#s6 .s6-botao"); await espera(400);
  const clique = await js(`(() => { const tr = document.querySelector('.troca'); const av = document.querySelector('[data-aviso]');
    return { troca: !!tr && !tr.hidden, exemplo: !!av && av.classList.contains('mostra') }; })()`);
  ok(`s6. ${breve[0]}: o botão abre a lista de cuidados e não leva à avaliação`, clique.troca && !clique.exemplo, JSON.stringify(clique));
  await t.tecla("Escape"); await espera(200);
  await t.estado({ mundo: "cabelo" });
  const volta = await ler();
  ok("s6. de volta a Cabelo: botão Começar minha avaliação, aviso e selo somem", volta.botaoTxt === "Começar minha avaliação" && volta.aviso.op === 0 && volta.selo === 0,
    JSON.stringify({ botao: volta.botaoTxt, op: volta.aviso.op, selo: volta.selo }));
  await t.estado({ mundo: "neutro" });

  // 4. Ele e Ela: título e cifras em tinta sobre branco; botão e caixa da regra iguais nas duas linhas
  const porLinha = [];
  for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, mundo: "sono" });
    const v = await ler();
    const larg = await t.larguraOk();
    porLinha.push(v.texto);
    ok(`s6. ${linha}: tinta sobre branco, botão de 52 px, sem rolagem horizontal`,
      v.corTitulo === rgb("#101114") && v.corValor === rgb("#101114") && v.fundo === rgb("#FFFFFF") && v.botaoAlt >= 52 && larg.ok,
      `${v.corTitulo}; botão ${v.botaoAlt}; ${larg.txt}`);
    ok(`s6. ${linha}: botão em tinta com texto branco; regra escrita com contraste de 4,5 ou mais`,
      v.botaoFundo === rgb("#101114") && v.botaoCor === rgb("#FFFFFF") && contraste(v.regraCor, rgb("#FFFFFF")) >= 4.5,
      `${v.botaoFundo}; regra ${contraste(v.regraCor, rgb("#FFFFFF")).toFixed(2)}`);
    const cc = v.card2.cores.map((c) => contraste(c, v.card2.fundo));
    ok(`s6. ${linha}: cartão 2 em tinta com texto claro, contraste de 4,5 ou mais em tudo`,
      v.card2.fundo === rgb("#101114") && cc.every((x) => x >= 4.5), cc.map((x) => x.toFixed(1)).join(" "));
  }
  ok("s6. preços e textos idênticos em Ele e Ela", new Set(porLinha).size === 1, "");
  await t.estado({ linha: "ele", mundo: "neutro" });

  // 4b. Celular 390 e 360: uma coluna, domo de 88 px ao lado do título, etapas empilhadas, nada vaza
  for (const w of [390, 360]) {
    await t.tela(w, 844);
    await t.estado({ mundo: "vida" });
    await t.mostrar("#s6 .palco");
    const cel = await js(`(() => {
      const r = document.querySelector('#s6 .s6-palco');
      const rp = r.getBoundingClientRect();
      const box = (s) => r.querySelector(s).getBoundingClientRect();
      const d = box('.s6-domo'), t1 = box('.s6-titulo');
      const [a, b] = [...r.querySelectorAll('.s6-etapa')].map((x) => x.getBoundingClientRect());
      const vaza = [...r.querySelectorAll('*')].filter((x) => { const q = x.getBoundingClientRect(); return q.width && (q.right > rp.right + 1 || q.left < rp.left - 1); }).map((x) => (x.className || x.tagName) + ' ' + Math.round(x.getBoundingClientRect().left) + '-' + Math.round(x.getBoundingClientRect().right) + '/' + Math.round(rp.right)).slice(0, 4);
      return { domo: [Math.round(d.width), Math.round(d.height)], aoLado: d.left > t1.left && Math.abs(d.top - t1.top) < 40,
        capsula: getComputedStyle(r.querySelector('.s6-capsula')).display, empilha: b.top > a.bottom, vaza };
    })()`);
    const larg = await t.larguraOk();
    ok(`s6. celular ${w}: domo 88×88 ao lado do título, coluna grande oculta, etapas empilhadas, nada vaza`,
      cel.domo.join("x") === "88x88" && cel.aoLado && cel.capsula === "none" && cel.empilha && cel.vaza.length === 0 && larg.ok,
      JSON.stringify(cel) + " " + larg.txt);
  }
  await t.tela(1440, 900);
  await t.estado({ mundo: "neutro" });

  // 5. Pausar movimento: a troca de cápsula é imediata e nada anima na seção
  await t.estado({ pausa: true });
  await t.mostrar("#s6 .palco");
  await js(`RP.escolherMundo('cabelo', 'teste')`);
  const parado = await js(`(() => {
    const r = document.querySelector('#s6');
    const img = r.querySelector('.s6-capsula [data-s6-capsula]');
    const anim = document.getAnimations().filter((a) => a.effect && a.effect.target && r.contains(a.effect.target) && a.playState === 'running');
    const escondidos = [...r.querySelectorAll('.s6-etapa, .s6-item')].filter((x) => Number(getComputedStyle(x).opacity) < 0.99).length;
    return { src: img.getAttribute('src'), trocando: img.classList.contains('s6-trocando'), op: getComputedStyle(img).opacity, anim: anim.length,
      escondidos, anima: r.querySelector('.s6-palco').classList.contains('s6-anima') };
  })()`);
  ok("s6. com Pausar movimento, a cápsula troca na hora, nada anima e tudo está no lugar",
    parado.src === "midia/s6-m1-capsula.webp" && !parado.trocando && parado.anim === 0 && parado.escondidos === 0 && !parado.anima, JSON.stringify(parado));
  await t.estado({ pausa: false, mundo: "neutro" });

  // Sem pausa, a troca termina com a imagem nova visível em até 200 ms (+ folga)
  await js(`RP.escolherMundo('sono', 'teste')`);
  await espera(450);
  e = await ler();
  ok("s6. sem pausa, a troca termina com a cápsula nova visível", /s6-m3-capsula/.test(e.src) && e.imgOp > 0.99, JSON.stringify({ src: e.src, op: e.imgOp }));
  await t.estado({ mundo: "neutro" });

  // Capturas para olhar com a ferramenta de leitura (logs/ver/palco-6-...)
  await js(`document.activeElement && document.activeElement.blur()`);
  await t.capturar(6, { largura: 1440, linha: "ele", mundo: "cabelo" });
  await t.capturar(6, { largura: 1440, linha: "ela", mundo: "sono" });
  await t.capturar(6, { largura: 1440, linha: "ele", mundo: "neutro" });
  await t.capturar(6, { largura: 1440, linha: "ele", mundo: "energia" });
  await t.capturar(6, { largura: 1440, linha: "ela", mundo: "vida" });
  await t.capturar(6, { largura: 390, linha: "ele", mundo: "cabelo" });
  await t.capturar(6, { largura: 390, linha: "ela", mundo: "peso" });
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro" });
}
