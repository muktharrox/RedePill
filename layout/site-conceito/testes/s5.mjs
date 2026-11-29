// Testes da seção 5 · Ele e Ela (a porta do site). Dono: agente da seção 5.
// Grupos do contrato (item 8): 1 carga, 2 interação, 3 mundos, 4 linha e marca, 5 pausa.
// Mais: a porta não muda de cor com o mundo; cada cartão mantém a sua letra nas duas linhas.
export default async function s5(t) {
  const { js, espera, ok } = t;

  // Funções de apoio dentro da página: estilo dos cartões e contraste
  const PREP = `(() => {
    const lum = (c) => { const m = c.match(/[\\d.]+/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
    window.__s5c = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    window.__s5 = () => {
      const palco = document.querySelector('#s5 .palco');
      const ret = { palco: getComputedStyle(palco).backgroundColor, cor: getComputedStyle(palco).color };
      for (const l of ['ele', 'ela']) {
        const c = document.querySelector('#s5 .s5-entrada[data-entrada="' + l + '"]');
        const tit = getComputedStyle(c.querySelector('.s5-tit'));
        const btn = getComputedStyle(c.querySelector('.s5-btn'));
        const cs = getComputedStyle(c);
        ret[l] = { fundo: cs.backgroundColor, sombra: cs.boxShadow, larg: tit.fontStretch, peso: tit.fontWeight, caixa: tit.textTransform,
          tCor: tit.color, bFundo: btn.backgroundColor, bCor: btn.color,
          cTit: __s5c(tit.color, cs.backgroundColor), cBtn: __s5c(btn.color, btn.backgroundColor),
          cApoio: __s5c(getComputedStyle(c.querySelector('.s5-apoio')).color, cs.backgroundColor) };
      }
      return ret;
    };
    return true;
  })()`;

  // ---------- 1. Carga em 1440 e 390 ----------
  await t.cargaSecao(5);
  await js(PREP);

  // Textos e peças que saem
  const limpo = await js(`(() => {
    const s = document.querySelector('#s5 .palco'); const tx = s.textContent;
    const proibidos = ['Fale com um médico', 'escuta', 'Sem pique', 'É o seu corpo mudando', 'Leva 3 minutos', 'grátis'].filter((p) => tx.includes(p));
    return { proibidos, alternador: !!s.querySelector('.alternador, [data-linha-btn]'), capsula: !!s.querySelector('.pilula, .pilula-flutua'),
      pergunta: s.querySelector('.s5-pergunta')?.textContent.trim(), escolhidas: s.querySelectorAll('.escolhida').length,
      pressionados: s.querySelectorAll('[aria-pressed="true"]').length,
      cuidados: [...s.querySelectorAll('.s5-cuidados li')].map((l) => l.textContent.trim()),
      breve: s.querySelector('.s5-breve')?.textContent.trim(), link: !!s.querySelector('.s5-link[data-exemplo]'),
      titHtml: [...s.querySelectorAll('.s5-tit')].map((h) => h.textContent.trim()) };
  })()`);
  ok("s5. porta: pergunta, duas entradas sem escolha, sem alternador, sem cápsula solta e sem frases antigas",
    limpo.proibidos.length === 0 && !limpo.alternador && !limpo.capsula && limpo.pergunta === "Qual linha você quer conhecer?" &&
    limpo.escolhidas === 0 && limpo.pressionados === 0 && limpo.titHtml.every((x) => x === "Cabelo, sono e vida sexual."),
    JSON.stringify({ proibidos: limpo.proibidos, alternador: limpo.alternador, capsula: limpo.capsula, escolhidas: limpo.escolhidas, pressionados: limpo.pressionados }));
  ok("s5. abaixo das entradas: 3 cuidados com nome, linha Em breve e link de exemplo",
    limpo.cuidados.join("|") === "Cabelo|Vida sexual|Sono e mente" && limpo.breve === "Em breve: Energia e hormônios, Peso" && limpo.link,
    `${limpo.cuidados.join(", ")} · ${limpo.breve}`);

  // Desenho em 1440: lado a lado, mesmo tamanho
  await t.mostrar("#s5 .palco");
  const g1440 = await js(`(() => { const [a, b] = [...document.querySelectorAll('#s5 .s5-entrada')].map((e) => e.getBoundingClientRect()); return { aT: Math.round(a.top), bT: Math.round(b.top), aW: Math.round(a.width), bW: Math.round(b.width), aH: Math.round(a.height), bH: Math.round(b.height), lado: b.left >= a.right }; })()`);
  ok("s5. 1440: as duas entradas lado a lado, com o mesmo tamanho",
    g1440.lado && g1440.aT === g1440.bT && Math.abs(g1440.aW - g1440.bW) <= 1 && Math.abs(g1440.aH - g1440.bH) <= 1, JSON.stringify(g1440));

  // Desenho em 390: empilhadas, retrato 76 x 76, botão de 48 px na largura toda
  await t.tela(390, 844);
  await t.mostrar("#s5 .palco", "start");
  const g390 = await js(`(() => {
    const [a, b] = [...document.querySelectorAll('#s5 .s5-entrada')];
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const f = a.querySelector('.s5-foto').getBoundingClientRect(), bt = a.querySelector('.s5-btn').getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(a).paddingLeft) + parseFloat(getComputedStyle(a).paddingRight);
    return { empilha: rb.top >= ra.bottom, fW: Math.round(f.width), fH: Math.round(f.height), bH: Math.round(bt.height), bW: Math.round(bt.width), util: Math.round(ra.width - pad - 2),
      menor: Math.min(...[...document.querySelectorAll('#s5 .palco *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && e.getClientRects().length).map((e) => parseFloat(getComputedStyle(e).fontSize))),
      larg: document.documentElement.scrollWidth <= innerWidth };
  })()`);
  ok("s5. 390: entradas empilhadas, retrato 76 x 76, botão de 48 px na largura toda, texto de 16 px ou mais",
    g390.empilha && g390.fW === 76 && g390.fH === 76 && g390.bH >= 48 && Math.abs(g390.bW - g390.util) <= 3 && g390.menor >= 16 && g390.larg, JSON.stringify(g390));
  await t.tela(1440, 900);

  // ---------- 2. Interação principal ----------
  await t.recarregar(); await js(PREP);
  const c0 = await t.mostrar('#s5 .s5-entrada[data-entrada="ela"]');
  // Cursor só realça: contorno de 2 px, sem mudar de tamanho nem de lugar, e sem escolher
  const antes = await js(`(() => { const e = document.querySelector('#s5 .s5-entrada[data-entrada="ela"]'); const r = e.getBoundingClientRect(); return { r: [r.left, r.top, r.width, r.height].map(Math.round).join(','), s: getComputedStyle(e).boxShadow, l: document.documentElement.dataset.linha }; })()`);
  await t.mouse("mouseMoved", c0.l + 30, c0.t + 30); await espera(350);
  const sobre = await js(`(() => { const e = document.querySelector('#s5 .s5-entrada[data-entrada="ela"]'); const r = e.getBoundingClientRect(); return { r: [r.left, r.top, r.width, r.height].map(Math.round).join(','), s: getComputedStyle(e).boxShadow, l: document.documentElement.dataset.linha, esc: e.classList.contains('escolhida') }; })()`);
  ok("s5. cursor sobre a entrada só realça o contorno (2 px), sem mudar de tamanho e sem escolher",
    antes.r === sobre.r && antes.s !== sobre.s && /0px 0px 0px 2px/.test(sobre.s) && !sobre.esc && sobre.l === antes.l, `${antes.s} -> ${sobre.s}; ${antes.r} -> ${sobre.r}`);

  // Clique no botão Ela
  await t.cliqueEm('#s5 [data-s5-linha="ela"]'); await espera(500);
  const pEla = await js(`({ linha: document.documentElement.dataset.linha, ela: document.querySelector('#s5 [data-entrada="ela"]').classList.contains('escolhida'), ele: document.querySelector('#s5 [data-entrada="ele"]').classList.contains('escolhida'), tag: !document.querySelector('#s5 [data-entrada="ela"] .s5-escolhida').hidden, aviso: document.querySelector('[data-aviso]').textContent })`);
  ok("s5. botão Entrar na linha Ela: chama RP.escolherLinha, avisa e contorna só a entrada Ela",
    pEla.linha === "ela" && pEla.ela && !pEla.ele && pEla.tag && /Linha Ela escolhida/.test(pEla.aviso), JSON.stringify(pEla));

  // Clique no título do cartão Ele (a área de clique cobre o cartão inteiro)
  const tit = await t.mostrar('#s5 [data-entrada="ele"] .s5-tit');
  await t.clique(tit.x, tit.y); await espera(500);
  const pEle = await js(`({ linha: document.documentElement.dataset.linha, ele: document.querySelector('#s5 [data-entrada="ele"]').classList.contains('escolhida'), ela: document.querySelector('#s5 [data-entrada="ela"]').classList.contains('escolhida') })`);
  ok("s5. clique em qualquer parte do cartão Ele escolhe Ele", pEle.linha === "ele" && pEle.ele && !pEle.ela, JSON.stringify(pEle));

  // Teclado: Tab do botão Ele vai ao botão Ela; foco com anel duplo; Enter escolhe
  await js(`document.querySelector('#s5 [data-s5-linha="ele"]').focus()`);
  await t.tecla("Tab"); await espera(200);
  const foco = await js(`(() => { const a = document.activeElement; const cs = getComputedStyle(a); const card = a.closest('.s5-entrada'); return { btn: a.dataset.s5Linha, outline: cs.outlineWidth + ' ' + cs.outlineStyle + ' ' + cs.outlineColor, sombra: cs.boxShadow, card: card && getComputedStyle(card).boxShadow }; })()`);
  await t.tecla("Enter"); await espera(500);
  const linhaTec = await js(`document.documentElement.dataset.linha`);
  ok("s5. teclado: Tab chega ao botão Ela, foco com anel duplo (2 px branco e 2 px tinta), Enter escolhe",
    foco.btn === "ela" && /^2px solid rgb\(16, 17, 20\)|^2px solid rgb\(75, 29, 107\)/.test(foco.outline) && /rgb\(255, 255, 255\) 0px 0px 0px 2px/.test(foco.sombra) && linhaTec === "ela",
    JSON.stringify(foco) + " linha=" + linhaTec);

  // ---------- 3. Mundos: a porta não muda ----------
  await t.reiniciar(); await js(PREP);
  const base = JSON.stringify(await js(`__s5()`));
  const difs = [];
  for (const m of ["cabelo", "vida", "sono", "neutro"]) {
    await t.estado({ mundo: m });
    const agora = JSON.stringify(await js(`__s5()`));
    if (agora !== base) difs.push(m);
  }
  const b0 = JSON.parse(base);
  ok("s5. RP.escolherMundo (cabelo, vida, sono, neutro): a porta não muda de cor, sempre névoa com texto tinta",
    difs.length === 0 && b0.palco === "rgb(242, 244, 247)" && b0.cor === "rgb(16, 17, 20)", `mudou em: ${difs.join(", ") || "nenhum"}; palco ${b0.palco}`);

  // ---------- 4. Linha e marca ----------
  const res = {};
  for (const marca of ["letra", "tinta"]) for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, marca });
    res[`${marca}-${linha}`] = await js(`__s5()`);
  }
  const letraOk = ["letra-ele", "letra-ela"].every((k) => {
    const r = res[k];
    return r.ele.larg === "75%" && r.ele.peso === "800" && r.ele.caixa === "uppercase" && r.ela.larg === "105%" && r.ela.peso === "700" && r.ela.caixa === "none";
  });
  ok("s5. modo letra: cada cartão mantém a sua letra nas duas linhas (Ele 75/800 caixa alta, Ela 105/700)", letraOk,
    ["letra-ele", "letra-ela"].map((k) => `${k}: ${res[k].ele.larg}/${res[k].ele.peso}/${res[k].ele.caixa} · ${res[k].ela.larg}/${res[k].ela.peso}/${res[k].ela.caixa}`).join(" ; "));
  const lt = res["letra-ele"];
  ok("s5. modo letra: os dois cartões têm a mesma cor (fundo, botão e título)",
    lt.ele.fundo === lt.ela.fundo && lt.ele.bFundo === lt.ela.bFundo && lt.ele.tCor === lt.ela.tCor && lt.ele.bCor === lt.ela.bCor, `${lt.ele.fundo}/${lt.ele.bFundo} vs ${lt.ela.fundo}/${lt.ela.bFundo}`);
  const tintaOk = ["tinta-ele", "tinta-ela"].every((k) => {
    const r = res[k];
    return r.ele.larg === "100%" && r.ela.larg === "100%" && r.ele.peso === "800" && r.ela.peso === "800" && r.ele.caixa === "none" && r.ela.caixa === "none" &&
      r.ele.fundo === "rgb(242, 244, 247)" && r.ele.bFundo === "rgb(16, 17, 20)" && r.ele.bCor === "rgb(200, 240, 49)" &&
      r.ela.fundo === "rgb(255, 244, 232)" && r.ela.bFundo === "rgb(75, 29, 107)" && /rgb\(255, 138, 61\)/.test(r.ela.sombra);
  });
  ok("s5. modo tinta: Ele névoa, botão tinta e lima; Ela creme, botão ameixa e contorno tangerina; títulos na mesma letra (100/800)", tintaOk,
    `ele ${res["tinta-ele"].ele.fundo} ${res["tinta-ele"].ele.bFundo} ${res["tinta-ele"].ele.bCor}; ela ${res["tinta-ele"].ela.fundo} ${res["tinta-ele"].ela.bFundo}`);
  const contr = Object.entries(res).flatMap(([k, r]) => ["ele", "ela"].map((l) => ({ k: `${k}/${l}`, tit: r[l].cTit, btn: r[l].cBtn, apoio: r[l].cApoio })));
  const fracos = contr.filter((c) => c.tit < 4.5 || c.btn < 4.5 || c.apoio < 4.5);
  ok("s5. contraste do título, do apoio e do botão de 4,5 ou mais nas duas linhas e nos dois modos", fracos.length === 0,
    fracos.length ? JSON.stringify(fracos) : `menor: ${Math.min(...contr.flatMap((c) => [c.tit, c.btn, c.apoio])).toFixed(2)}`);
  // Tinta com mundo: continua sem cor de mundo
  await t.estado({ mundo: "sono", marca: "tinta" });
  const tm = await js(`__s5()`);
  ok("s5. modo tinta com mundo Sono: a porta continua névoa e os cartões não mudam", JSON.stringify(tm) === JSON.stringify(res["tinta-ela"]) || JSON.stringify(tm) === JSON.stringify(res["tinta-ele"]), tm.palco);

  // ---------- 5. Pausar movimento ----------
  await t.reiniciar(); await js(PREP);
  await t.estado({ pausa: true });
  await t.mostrar("#s5 .palco");
  const mov = await js(`(() => {
    const s = document.getElementById('s5');
    const anim = document.getAnimations().filter((a) => a.effect && a.effect.target && s.contains(a.effect.target)).length;
    const trans = [...s.querySelectorAll('.s5-entrada, .s5-btn')].map((e) => getComputedStyle(e).transitionDuration).filter((d) => d.split(',').some((x) => parseFloat(x) > 0.01));
    const animCss = [...s.querySelectorAll('.palco *')].filter((e) => getComputedStyle(e).animationName !== 'none').length;
    return { anim, trans: trans.length, animCss, pausa: document.documentElement.classList.contains('sem-movimento') };
  })()`);
  ok("s5. com Pausar movimento, nada se move (sem animação e sem transição)", mov.pausa && mov.anim === 0 && mov.trans === 0 && mov.animCss === 0, JSON.stringify(mov));
  await t.estado({ pausa: false });

  // ---------- Capturas (logs/ver/palco-5-...) ----------
  await t.reiniciar();
  await t.capturar(5, { largura: 1440, linha: "ele", mundo: "neutro" });
  await t.capturar(5, { largura: 1440, linha: "ela", mundo: "sono" });
  await t.capturar(5, { largura: 1440, linha: "ele", mundo: "neutro", marca: "tinta" });
  await t.capturar(5, { largura: 390, linha: "ele", mundo: "neutro", marca: "letra" });
  await t.capturar(5, { largura: 390, linha: "ela", mundo: "neutro", marca: "tinta" });
  await t.tela(1440, 900);
}
