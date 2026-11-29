// Testes da seção 6 · Preços. Dono: agente da seção 6. Cobre os 5 grupos do item 8 do contrato,
// mais: preços e textos idênticos nos 4 estados de mundo, e um único botão de ação.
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
      texto: (r.querySelector('.s6-titulo').textContent + '|' + r.querySelector('.s6-apoio').textContent + '|' + oferta.textContent).replace(/\\s+/g, ' ').trim(),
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
      visto: cs(r.querySelector('.s6-visto')).backgroundColor,
      botaoFundo: cs(r.querySelector('.s6-botao')).backgroundColor,
      botaoCor: cs(r.querySelector('.s6-botao')).color,
      botaoAlt: r.querySelector('.s6-botao').getBoundingClientRect().height,
      regraFundo: cs(r.querySelector('.s6-regra')).backgroundColor,
    };
  })()`);

  // Estrutura fixa: título de verdade, tabela com cabeçalhos, um botão só, nada do desenho antigo
  const est = await js(`(() => {
    const r = document.querySelector('#s6 .s6-palco');
    const acoes = [...r.querySelectorAll('button, a[href]')].filter((b) => !b.matches('.pilula-mundo'));
    return {
      titulo: r.querySelector('.s6-titulo').tagName,
      th: [...r.querySelectorAll('table th[scope=col]')].map((e) => e.textContent.trim()),
      acoes: acoes.map((b) => b.textContent.trim()),
      exemplo: acoes.length === 1 && acoes[0].hasAttribute('data-exemplo'),
      proibido: (r.textContent.match(/Cancele|1 clique|12x|Anual|economia|Devolução|Cobrança só depois|grátis/gi) || []),
      degraus: r.querySelectorAll('.degrau, .escada, .saltadora, [data-plano]').length,
      etapas: [...r.querySelectorAll('.s6-etapa-nome')].map((e) => e.textContent.replace(/\\s+/g, ' ').trim()),
      regra: r.querySelector('.s6-regra').textContent.replace(/\\s+/g, ' ').trim(),
      rodape: r.querySelector('.s6-rodape').textContent.trim(),
    };
  })()`);
  ok("s6. título de seção é um cabeçalho (h4) e a tabela tem os dois cabeçalhos de coluna",
    /^H[2-6]$/.test(est.titulo) && est.th.join("|") === "A mensalidade inclui|Fica fora", JSON.stringify([est.titulo, est.th]));
  ok("s6. existe um único botão de ação: Começar minha avaliação (de exemplo)",
    est.acoes.length === 1 && est.acoes[0] === "Começar minha avaliação" && est.exemplo, JSON.stringify(est.acoes));
  ok("s6. saíram garantias, Anual, 12x, selo de economia e degraus",
    est.proibido.length === 0 && est.degraus === 0, JSON.stringify(est.proibido) + ` degraus ${est.degraus}`);
  ok("s6. duas etapas, regra de cobrança marcada como rascunho e rodapé de preços provisórios",
    est.etapas.length === 2 && /Primeira avaliação/.test(est.etapas[0]) && /Depois, acompanhamento/.test(est.etapas[1])
      && /Você paga R\$ 79 depois de responder o questionário\. A mensalidade só começa se o médico indicar e você confirmar\./.test(est.regra)
      && /Regra a confirmar com os sócios/.test(est.regra) && est.rodape === "Preços provisórios.",
    JSON.stringify(est.etapas));

  // Abertura neutra
  let e = await ler();
  ok("s6. abre neutro: fundo branco, cápsula neutra, frase do neutro, cifras em tinta com algarismos de mesma largura",
    e.mundo === "neutro" && e.fundo === rgb("#FFFFFF") && /s6-m0-capsula/.test(e.src) && e.imgOk && e.neutroVis && !e.escolhaVis
      && e.corValor === rgb("#101114") && e.corTitulo === rgb("#101114") && /tabular-nums/.test(e.numeros)
      && e.precos.join("|") === "R$ 79|R$ 150 por mês" && e.visto === rgb("#0A7F55"),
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

  // 3. Mundos: só a cápsula, a base e o ícone mudam; preços e textos idênticos
  const porMundo = {};
  for (const m of ["cabelo", "vida", "sono", "neutro"]) {
    // Mede a posição do palco na tela (na página inteira, seções acima mudam de altura e o navegador ancora a rolagem)
    const naTela = "Math.round(document.querySelector('#s6 .palco').getBoundingClientRect().top)";
    const y0 = await js(naTela), s0 = await js("scrollY");
    await t.estado({ mundo: m }); await espera(400);
    porMundo[m] = await ler();
    const y1 = await js(naTela), s1 = await js("scrollY");
    ok(`s6. mundo ${m}: rolagem parada (palco no mesmo lugar da tela)`, Math.abs(y1 - y0) < 2, `topo do palco ${y0}→${y1}; scrollY ${s0}→${s1}`);
  }
  const codigo = { neutro: "m0", cabelo: "m1", vida: "m2", sono: "m3" };
  for (const [m, v] of Object.entries(porMundo)) {
    ok(`s6. mundo ${m}: cápsula ${codigo[m]} carregada e visível, fundo branco, ${m === "neutro" ? "frase do neutro" : "pílula com o nome"}`,
      v.src === `midia/s6-${codigo[m]}-capsula.webp` && v.imgOk && v.imgOp > 0.99 && v.fundo === rgb("#FFFFFF")
        && (m === "neutro" ? v.neutroVis && !v.escolhaVis : v.escolhaVis && !v.neutroVis && /Trocar/.test(v.pilula)),
      JSON.stringify({ src: v.src, op: v.imgOp, pilula: v.pilula }));
  }
  const textos = new Set(Object.values(porMundo).map((v) => v.texto));
  const bases = new Set(Object.values(porMundo).map((v) => v.base));
  ok("s6. preços e textos idênticos nos 4 estados de mundo", textos.size === 1, [...textos].map((x) => x.slice(0, 60)).join(" ≠ "));
  ok("s6. a base de acrílico muda de cor com o mundo (4 cores diferentes)", bases.size === 4, [...bases].join(" · "));

  // 4. Linha e marca: título e cifras seguem em tinta sobre branco; no modo tinta, botão e caixa seguem a linha
  const combos = [["ele", "letra"], ["ela", "letra"], ["ele", "tinta"], ["ela", "tinta"]];
  const porLinha = [];
  for (const [linha, marca] of combos) {
    await t.estado({ linha, marca, mundo: "sono" });
    const v = await ler();
    const larg = await t.larguraOk();
    porLinha.push(v.texto);
    const tinta = linha === "ela" && marca === "tinta";
    ok(`s6. ${linha} · ${marca}: tinta sobre branco, botão de 52 px, sem rolagem horizontal`,
      v.corTitulo === rgb("#101114") && v.corValor === rgb("#101114") && v.fundo === rgb("#FFFFFF") && v.botaoAlt >= 52 && larg.ok,
      `${v.corTitulo}; botão ${v.botaoAlt}; ${larg.txt}`);
    ok(`s6. ${linha} · ${marca}: botão em ${tinta ? "ameixa" : "tinta"} com texto branco, caixa da regra em ${tinta ? "creme" : "névoa"}`,
      v.botaoFundo === rgb(tinta ? "#4B1D6B" : "#101114") && v.botaoCor === rgb("#FFFFFF") && v.regraFundo === rgb(tinta ? "#FFF4E8" : "#F2F4F7"),
      `${v.botaoFundo}; ${v.regraFundo}`);
  }
  ok("s6. preços e textos idênticos em Ele e Ela, nos dois modos", new Set(porLinha).size === 1, "");
  await t.estado({ linha: "ele", marca: "letra", mundo: "neutro" });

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
      const vaza = [...r.querySelectorAll('*')].filter((x) => { const q = x.getBoundingClientRect(); return q.width && (q.right > rp.right + 1 || q.left < rp.left - 1); }).map((x) => x.className || x.tagName).slice(0, 4);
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
    return { src: img.getAttribute('src'), trocando: img.classList.contains('s6-trocando'), op: getComputedStyle(img).opacity, anim: anim.length };
  })()`);
  ok("s6. com Pausar movimento, a cápsula troca na hora e nada anima",
    parado.src === "midia/s6-m1-capsula.webp" && !parado.trocando && parado.anim === 0, JSON.stringify(parado));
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
  await t.capturar(6, { largura: 1440, linha: "ela", mundo: "vida" });
  await t.capturar(6, { largura: 1440, linha: "ela", mundo: "sono", marca: "tinta" });
  await t.capturar(6, { largura: 390, linha: "ele", mundo: "cabelo" });
  await t.capturar(6, { largura: 390, linha: "ela", mundo: "sono" });
  await t.capturar(6, { largura: 390, linha: "ele", mundo: "neutro" });
  await t.capturar(6, { largura: 390, linha: "ela", mundo: "vida", marca: "tinta" });
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro", marca: "letra" });
}
