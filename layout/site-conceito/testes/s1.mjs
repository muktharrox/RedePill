// Testes da seção 1 · Topo. Dono: agente da seção 1. Cobre os 5 grupos do item 8 do contrato
// e o item 5 de revisao/MUNDOS-ENERGIA-PESO.md (Energia e Peso tematizam, marcados "Em breve").
export default async function s1(t) {
  const { js, espera, ok } = t;

  // 1. Carga em 1440 e 390: sem erro, sem imagem quebrada, sem rolagem horizontal
  await t.cargaSecao(1);

  // Leitura do estado do palco
  const ler = () => js(`(() => {
    const r = document.querySelector('#s1');
    const palco = r.querySelector('.palco');
    const cs = (el) => getComputedStyle(el);
    const ativa = [...r.querySelectorAll('[data-s1-cap]')].find((c) => cs(c).visibility === 'visible');
    const leque = r.querySelector('[data-s1-leque]');
    return {
      mundo: document.documentElement.dataset.mundo,
      fundo: cs(palco).backgroundColor,
      titulo: r.querySelector('[data-s1-titulo]').textContent.trim(),
      apoio: r.querySelector('[data-s1-apoio]').textContent.trim(),
      marcados: [...r.querySelectorAll('[data-s1-atalho][aria-pressed="true"]')].map((b) => b.dataset.s1Atalho),
      pilula: cs(r.querySelector('.s1-pilula')).display !== 'none',
      leque: cs(leque).visibility === 'visible',
      cap: ativa ? ativa.dataset.s1Cap : null,
      capSrc: ativa ? ativa.querySelector('img').getAttribute('src') : null,
      capOp: ativa ? Number(cs(ativa).opacity) : 0,
      capOk: ativa ? ativa.querySelector('img').complete && ativa.querySelector('img').naturalWidth > 0 : false,
      giro: ativa ? cs(ativa).rotate : null,
      crise: !r.querySelector('[data-s1-crise]').hidden,
    };
  })()`);
  const rgb = (hex) => `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`;

  // Abertura neutra
  let e = await ler();
  ok("s1. abre neutro: azul, nenhum atalho marcado, leque visível, sem pílula",
    e.mundo === "neutro" && e.fundo === rgb("#2340FF") && e.marcados.length === 0 && e.leque && !e.cap && !e.pilula
      && /^Cuidado médico online/.test(e.titulo) && !/todo mês/i.test(e.titulo),
    JSON.stringify(e));
  const at = await js(`(() => {
    const bs = [...document.querySelectorAll('#s1 [data-s1-atalho]')];
    return {
      ids: bs.map((b) => b.dataset.s1Atalho).join(),
      icones: bs.map((b) => b.querySelector('use').getAttribute('href')).join(),
      // o selo segue a ficha: visível só onde RP.MUNDOS[id].disponivel é false
      seloCerto: bs.every((b) => { const s = b.querySelector('.s1-atalho-breve'); const vis = !!s && getComputedStyle(s).display !== 'none'; return vis === (RP.MUNDOS[b.dataset.s1Atalho].disponivel === false); }),
      seloLido: bs.filter((b) => /Em breve/.test(b.textContent)).map((b) => b.dataset.s1Atalho).join(),
      linhaSolta: !!document.querySelector('#s1 .s1-breve'),
      cartoes: document.querySelectorAll('#s1 .s1-cartao').length,
    };
  })()`);
  ok("s1. 5 atalhos com ícones, selo Em breve conforme a ficha, sem a linha solta, leque com 3",
    at.ids === "cabelo,vida,sono,energia,peso" && at.icones === "#i-m1,#i-m2,#i-m3,#i-m4,#i-m5" && at.seloCerto
      && at.seloLido === "energia,peso" && !at.linhaSolta && at.cartoes === 3, JSON.stringify(at));

  // 2. Interação principal: clicar escolhe, clicar de novo volta; cursor e foco não escolhem; rolagem e foco ficam
  await t.mostrar("#s1 [data-s1-atalho=cabelo]");
  const c = await t.mostrar("#s1 [data-s1-atalho=vida]");
  await t.mouse("mouseMoved", c.x, c.y); await espera(300);
  await js(`document.querySelector('#s1 [data-s1-atalho=sono]').focus()`); await espera(200);
  e = await ler();
  ok("s1. cursor e foco não trocam o mundo", e.mundo === "neutro" && e.marcados.length === 0, e.mundo);

  const y0 = await js("scrollY");
  await t.cliqueEm("#s1 [data-s1-atalho=cabelo]"); await espera(400);
  e = await ler();
  const foco = await js(`document.activeElement?.dataset?.s1Atalho || document.activeElement?.tagName`);
  const y1 = await js("scrollY");
  ok("s1. clique em Cabelo escolhe o mundo, marca o atalho e mostra a pílula",
    e.mundo === "cabelo" && e.marcados.join() === "cabelo" && e.pilula && e.cap === "cabelo", JSON.stringify(e));
  ok("s1. escolher não rola a página e não tira o foco do atalho", Math.abs(y1 - y0) < 2 && foco === "cabelo", `rolagem ${y0}→${y1}, foco ${foco}`);
  await t.cliqueEm("#s1 [data-s1-atalho=cabelo]"); await espera(400);
  e = await ler();
  ok("s1. clicar de novo no atalho marcado volta ao neutro", e.mundo === "neutro" && e.marcados.length === 0 && e.leque, e.mundo);
  await js(`document.querySelector('#s1 [data-s1-atalho=vida]').focus()`);
  await t.tecla("Enter"); await espera(400);
  const eEnter = await ler();
  await t.tecla(" "); await espera(400);
  const eEspaco = await ler();
  ok("s1. Enter escolhe e Espaço desfaz", eEnter.mundo === "vida" && eEspaco.mundo === "neutro", `${eEnter.mundo}, ${eEspaco.mundo}`);
  // Atalho "Em breve" escolhe o mundo como os outros (comportamento novo)
  await t.cliqueEm("#s1 [data-s1-atalho=energia]"); await espera(400);
  e = await ler();
  const disp1 = await js(`document.documentElement.dataset.disponivel`);
  await t.cliqueEm("#s1 [data-s1-atalho=energia]"); await espera(400);
  const eVolta = await ler();
  ok("s1. atalho Em breve escolhe o mundo e clicar de novo volta ao neutro",
    e.mundo === "energia" && e.marcados.join() === "energia" && e.cap === "energia" && disp1 === "nao" && eVolta.mundo === "neutro",
    `${e.mundo}/${disp1} → ${eVolta.mundo}`);

  // 3. RP.escolherMundo: a seção reage
  const ESPERADO = {
    cabelo: { cor: "#2DBE60", titulo: "A queda de cabelo preocupa você?", src: "flow/laco-m1.jpg" },
    vida: { cor: "#FF4D6D", titulo: "Notou alguma mudança que incomoda você?", src: "flow/laco-m2.jpg" },
    sono: { cor: "#5035C6", titulo: "Como têm sido suas noites?", src: "flow/laco-m3.jpg" },
    energia: { cor: "#FFB703", titulo: "Sente queda de energia no dia a dia?", src: "flow/laco-m4.jpg" },
    peso: { cor: "#12B5A6", titulo: "Seu peso mudou e você busca orientação médica?", src: "flow/laco-m5.jpg" },
  };
  const linhas = [];
  for (const m of Object.keys(ESPERADO)) {
    await t.estado({ mundo: m }); await espera(300);
    e = await ler();
    const x = ESPERADO[m];
    const passou = e.mundo === m && e.fundo === rgb(x.cor) && e.titulo === x.titulo && e.marcados.join() === m
      && e.cap === m && e.capSrc.includes(x.src) && e.capOp > 0.95 && e.capOk && e.giro === "12deg" && !e.leque && e.pilula
      && e.crise === (m === "sono") && !/sexual/i.test(e.titulo);
    linhas.push(passou ? m : `${m}=ERRO(${JSON.stringify(e)})`);
  }
  await t.estado({ mundo: "neutro" }); await espera(300);
  e = await ler();
  linhas.push(e.mundo === "neutro" && e.leque && !e.cap && e.marcados.length === 0 && e.fundo === rgb("#2340FF") ? "neutro" : `neutro=ERRO(${JSON.stringify(e)})`);
  ok("s1. RP.escolherMundo nos 5 mundos: cor, título, atalho, cápsula de 12 graus e aviso de crise", linhas.every((l) => !l.includes("ERRO")), linhas.join(", "));
  // A cor do fundo das imagens foi conferida com o Pillow ao tratar (canvas não lê imagem em file://).

  // Mundo "Em breve": selo perto do título, botão "Ver cuidados disponíveis" que abre a troca, e volta ao normal
  const leCta = () => js(`(() => {
    const r = document.querySelector('#s1'); const b = r.querySelector('.s1-comecar'); const vis = (e) => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0;
    const selos = [...r.querySelectorAll('.selo-breve')].filter((e) => !e.closest('.s1-atalho') && vis(e));
    const troca = document.getElementById('troca-mundo');
    return { disp: document.documentElement.dataset.disponivel, txt: b.textContent.trim(), cta: b.dataset.cta,
      selo: selos.length === 1 && !!selos[0].closest('.s1-pilula'), nSelos: selos.length, seloTxt: selos.map((e) => e.textContent.trim()).join('|'),
      troca: !!troca && !troca.hidden, aviso: [...document.querySelectorAll('[role=status], .aviso, [data-aviso]')].map((x) => x.textContent).join(' ').includes('exemplo') };
  })()`);
  const breveRes = [];
  for (const m of ["energia", "peso"]) {
    await t.estado({ mundo: m }); await espera(200);
    const k = await leCta();
    await t.mostrar("#s1 .s1-comecar");
    await t.cliqueEm("#s1 .s1-comecar"); await espera(300);
    const depois = await leCta();
    const mundoDepois = await js("RP.mundo()");
    await t.tecla("Escape"); await espera(150);
    await js(`(() => { const x = document.getElementById('troca-mundo'); if (x && !x.hidden) document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); })()`);
    const bom = k.disp === "nao" && k.cta === "avaliar" && k.txt === "Ver cuidados disponíveis" && k.selo && /Em breve/.test(k.seloTxt)
      && depois.troca && mundoDepois === m;
    breveRes.push(bom ? m : `${m}=ERRO(${JSON.stringify({ k, depois, mundoDepois })})`);
  }
  await t.estado({ mundo: "cabelo" }); await espera(200);
  const kVolta = await leCta();
  breveRes.push(kVolta.disp === "sim" && kVolta.txt === "Começar avaliação" && !kVolta.nSelos ? "cabelo volta" : `volta=ERRO(${JSON.stringify(kVolta)})`);
  await t.estado({ mundo: "neutro" }); await espera(200);
  const kNeutro = await leCta();
  breveRes.push(kNeutro.txt === "Começar avaliação" && !kNeutro.nSelos ? "neutro" : `neutro=ERRO(${JSON.stringify(kNeutro)})`);
  ok("s1. Em breve: um só selo (o da pílula), botão Ver cuidados disponíveis abre a troca; mundo aberto volta ao normal",
    breveRes.every((l) => !l.includes("ERRO")), breveRes.join(", "));

  // Palavras proibidas (MUNDOS-ENERGIA-PESO.md, item 4): no HTML e nos textos de todos os mundos
  const textos = [await js(`document.querySelector('#s1 .palco').outerHTML`)];
  for (const m of ["neutro", "cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ mundo: m });
    textos.push(await js(`(() => { const r = document.querySelector('#s1'); return [r.querySelector('[data-s1-titulo]').textContent, r.querySelector('[data-s1-apoio]').textContent, r.querySelector('[data-s1-visual]').getAttribute('aria-label')].join(' | '); })()`));
  }
  const PROIBIDAS = /testosterona|reposi[cç][aã]o|\bTRT\b|menopausa|performance|anti-?idade|ganho de massa|libido|disposi[cç][aã]o de jovem|\bkg\b|quilos?\b|\bmeta\b|\bprazo|emagre|\bsecar\b|caneta|inje[cç][aã]o|balan[cç]a|fita m[eé]trica|antes e depois/i;
  const achadas = textos.map((x) => (x.match(PROIBIDAS) || [])[0]).filter(Boolean);
  ok("s1. nenhuma palavra proibida de Energia e Peso no HTML e nos textos", achadas.length === 0, achadas.join(", ") || "limpo");
  await t.estado({ mundo: "neutro" });

  // 4. Ele e Ela: nada quebra e o contraste continua legível
  const contraste = () => js(`(() => {
    const lum = (s) => { const k = s.startsWith('color(') ? 1 : 255; const [r, g, b] = s.match(/[\\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= k; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    const r = document.querySelector('#s1'); const fundo = getComputedStyle(r.querySelector('.palco')).backgroundColor;
    const it = ['.s1-rotulo', '[data-s1-titulo]', '[data-s1-apoio]', '.s1-pergunta', '.s1-precos', '.s1-atalho[aria-pressed="false"]'].map((s) => cr(getComputedStyle(r.querySelector(s)).color, fundo));
    const btn = r.querySelector('.s1-comecar'); it.push(cr(getComputedStyle(btn).color, getComputedStyle(btn).backgroundColor));
    // selos "Em breve" dos atalhos têm fundo próprio
    [...r.querySelectorAll('.s1-atalho-breve')].filter((s) => getComputedStyle(s).display !== 'none').forEach((s) => it.push(cr(getComputedStyle(s).color, getComputedStyle(s).backgroundColor)));
    const marcado = r.querySelector('.s1-atalho[aria-pressed="true"]');
    if (marcado) it.push(cr(getComputedStyle(marcado).color, getComputedStyle(marcado).backgroundColor));
    const tit = r.querySelector('[data-s1-titulo]');
    return { min: Math.min(...it), caixa: getComputedStyle(tit).textTransform, largura: getComputedStyle(tit).fontStretch, linhas: Math.round(tit.getBoundingClientRect().height / parseFloat(getComputedStyle(tit).lineHeight)), doc: document.documentElement.scrollWidth, tela: innerWidth };
  })()`);
  const res4 = [];
  for (const mundo of ["neutro", "cabelo", "vida", "sono", "energia", "peso"]) {
    for (const linha of ["ele", "ela"]) {
      await t.estado({ linha, mundo });
      const k = await contraste();
      const caixaOk = linha === "ele" ? k.caixa === "uppercase" : k.caixa === "none";
      const bom = k.min >= 4.5 && caixaOk && k.doc <= k.tela && k.linhas <= 4;
      if (!bom) res4.push(`${mundo}/${linha}: ${JSON.stringify(k)}`);
    }
  }
  ok("s1. Ele e Ela nos 6 estados (com âmbar e turquesa): contraste de 4,5:1, caixa certa, sem rolagem", res4.length === 0, res4.slice(0, 3).join(" ; ") || "12 combinações");
  await t.estado({ linha: "ele", mundo: "cabelo" });
  await t.estado({ linha: "ela" });
  ok("s1. trocar a linha preserva o mundo", (await js("RP.mundo()")) === "cabelo");

  // 5. Pausar movimento: nada se move e a troca é imediata
  await t.estado({ linha: "ele", mundo: "neutro", pausa: true });
  await t.mostrar("#s1 .palco");
  await js(`RP.escolherMundo("sono", "teste")`);
  await espera(60);
  const pausa = await js(`(() => {
    const r = document.querySelector('#s1');
    const rodando = document.getAnimations().filter((a) => { const el = a.effect && a.effect.target; return el && r.contains(el) && a.playState === 'running' && (a.effect.getComputedTiming().duration || 0) > 1; });
    const cap = r.querySelector('[data-s1-cap="sono"]');
    return { rodando: rodando.length, op: Number(getComputedStyle(cap).opacity), gesto: r.querySelectorAll('.s1-gesto-on').length };
  })()`);
  ok("s1. com Pausar movimento: troca imediata, sem gesto e nada rodando", pausa.rodando === 0 && pausa.op > 0.99 && pausa.gesto === 0, JSON.stringify(pausa));
  await t.estado({ mundo: "neutro", pausa: false });

  // Com movimento: o gesto toca uma vez e termina
  await t.cliqueEm("#s1 [data-s1-atalho=vida]"); await espera(260);
  const g1 = await js(`document.querySelectorAll('#s1 .s1-gesto-on').length`);
  await espera(800);
  const g2 = await js(`document.getAnimations().filter((a) => a.effect?.target && document.querySelector('#s1').contains(a.effect.target) && a.playState === 'running').length`);
  ok("s1. com movimento, o gesto do mundo toca uma vez e para", g1 === 1 && g2 === 0, `gesto ${g1}, rodando depois ${g2}`);
  const gestos = [];
  for (const m of ["energia", "peso"]) {
    await t.estado({ mundo: "neutro" });
    await t.cliqueEm(`#s1 [data-s1-atalho=${m}]`); await espera(320);
    const a = await js(`document.getAnimations().filter((a) => a.effect?.target && document.querySelector('#s1 [data-s1-cap=${m}]').contains(a.effect.target) && a.playState === 'running').length`);
    await espera(1500);
    const b = await js(`document.getAnimations().filter((a) => a.effect?.target && document.querySelector('#s1').contains(a.effect.target) && a.playState === 'running').length`);
    gestos.push(`${m}: ${a} rodando, depois ${b}`);
    if (!(a >= 1 && b === 0)) gestos.push("ERRO");
  }
  ok("s1. gesto de Energia (luz sobe) e de Peso (luz na estrada) tocam uma vez e param", !gestos.includes("ERRO"), gestos.join("; "));
  await t.estado({ mundo: "neutro" });

  // Celular: ordem da proposta e altura da peça
  await t.tela(390, 844);
  await t.estado({ mundo: "neutro" });
  const cel = await js(`(() => {
    const r = document.querySelector('#s1');
    const y = (s) => r.querySelector(s).getBoundingClientRect().top;
    const ordem = ['.s1-rotulo', '[data-s1-titulo]', '[data-s1-apoio]', '[data-s1-visual]', '.s1-atalhos', '.s1-comecar', '.s1-precos'].map(y);
    return { emOrdem: ordem.every((v, i) => i === 0 || v > ordem[i - 1]), peca: Math.round(r.querySelector('[data-s1-visual]').getBoundingClientRect().height), tit: parseFloat(getComputedStyle(r.querySelector('[data-s1-titulo]')).fontSize) };
  })()`);
  ok("s1. celular: rótulo, título, apoio, peça de 176 px, atalhos, botão, preço", cel.emOrdem && Math.abs(cel.peca - 176) <= 4 && cel.tit === 38, JSON.stringify(cel));
  // Celular: 5 atalhos em até 3 linhas, nada estoura; botão e preço visíveis (também com o texto longo do "Em breve")
  const celRes = [];
  for (const [mundo, linha] of [["neutro", "ele"], ["energia", "ele"], ["peso", "ela"]]) {
    await t.estado({ mundo, linha });
    const k = await js(`(() => {
      const r = document.querySelector('#s1'); const palco = r.querySelector('.palco').getBoundingClientRect();
      const bs = [...r.querySelectorAll('[data-s1-atalho]')].map((b) => b.getBoundingClientRect());
      const tops = [...new Set(bs.map((b) => Math.round(b.top)))];
      const vis = (s) => { const el = r.querySelector(s); const b = el.getBoundingClientRect(); return getComputedStyle(el).display !== 'none' && b.width > 0 && b.left >= palco.left - 1 && b.right <= palco.right + 1; };
      return { larg: bs.map((b) => Math.round(b.width)).join('+') + ' em ' + Math.round(r.querySelector('.s1-atalhos').getBoundingClientRect().width), linhas: tops.length, dentro: bs.every((b) => b.left >= palco.left - 1 && b.right <= palco.right + 1), btn: vis('.s1-comecar'), preco: vis('.s1-precos'), doc: document.documentElement.scrollWidth, tela: innerWidth };
    })()`);
    const bom = k.linhas <= 3 && k.dentro && k.btn && k.preco && k.doc <= k.tela;
    celRes.push(bom ? `${mundo}/${linha}: ${k.linhas} linhas` : `${mundo}/${linha}=ERRO(${JSON.stringify(k)})`);
  }
  ok("s1. celular: 5 atalhos em até 3 linhas, sem estourar; botão e preço visíveis", celRes.every((l) => !l.includes("ERRO")), celRes.join(", "));
  await t.estado({ mundo: "neutro", linha: "ele" });
  await t.tela(1440, 900);

  // Capturas para olhar com a ferramenta de leitura (logs/ver/palco-1-...)
  await t.estado({ pausa: true });
  await js(`document.activeElement?.blur()`);
  await t.capturar(1, { largura: 1440, linha: "ele", mundo: "neutro" });
  await t.capturar(1, { largura: 1440, linha: "ela", mundo: "cabelo" });
  await t.capturar(1, { largura: 1440, linha: "ele", mundo: "vida" });
  await t.capturar(1, { largura: 1440, linha: "ela", mundo: "sono" });
  await t.capturar(1, { largura: 390, linha: "ele", mundo: "neutro" });
  await t.capturar(1, { largura: 390, linha: "ela", mundo: "cabelo" });
  await t.capturar(1, { largura: 390, linha: "ela", mundo: "sono" });
  await t.capturar(1, { largura: 1440, linha: "ele", mundo: "energia" });
  await t.capturar(1, { largura: 1440, linha: "ela", mundo: "peso" });
  await t.capturar(1, { largura: 390, linha: "ele", mundo: "energia" });
  await t.capturar(1, { largura: 390, linha: "ela", mundo: "peso" });
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro", pausa: false });

  // ---------- Cápsula viva (29/11/2026): laço do Google Flow do mundo escolhido ----------
  await t.tela(1440, 900); await t.recarregar(); await espera(900);
  const vivaS1 = () => js(`(() => { const v = RP.vivas().find((x) => x.secao === 1); const vids = [...document.querySelectorAll('#s1 video')];
    const ativa = [...document.querySelectorAll('#s1 [data-s1-cap]')].find((c) => getComputedStyle(c).visibility === 'visible');
    const viva = ativa && ativa.querySelector('.viva'), im = viva && viva.querySelector('img'), vd = viva && viva.querySelector('video');
    const ri = im && im.getBoundingClientRect(), rv = vd && vd.getBoundingClientRect();
    return { ...v, videos: vids.length, dentro: !!vd, poster: im ? im.getAttribute('src') : null,
      mesmoLugar: !rv || (Math.abs(ri.left - rv.left) < 1 && Math.abs(ri.top - rv.top) < 1 && Math.abs(ri.width - rv.width) < 1 && Math.abs(ri.height - rv.height) < 1),
      mascara: viva ? getComputedStyle(viva).maskImage.slice(0, 30) : '',
      mp4: [...(v.pedidos || []), ...performance.getEntriesByType('resource').filter((r) => /\.mp4/.test(r.name)).map((r) => r.name)].map((n) => n.split('/').pop()) }; })()`);
  const c0 = await vivaS1();
  ok("s1. neutro: nenhum vídeo é pedido na carga", c0.videos === 0 && c0.mp4.length === 0, `vídeos ${c0.videos}; mp4 pedidos ${c0.mp4.join(", ") || "nenhum"}`);
  const lacos1 = [];
  for (const m of ["cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ mundo: m }); await t.mostrar("#s1 .palco"); await espera(1500);
    const v = await vivaS1();
    const cod = await js(`RP.MUNDOS["${m}"].codigo`);
    const bom = v.videos === 1 && v.dentro && v.src === `midia/flow/laco-${cod}.mp4` && v.tocando && v.pronta && v.tamanho === "720x1280"
      && v.poster === `midia/flow/laco-${cod}.jpg` && v.mesmoLugar && /^url\(/.test(v.mascara);
    lacos1.push(`${m}: ${bom ? cod : "ERRO " + JSON.stringify(v)}`);
  }
  ok("s1. depois da escolha, no computador: o laço do mundo toca no lugar do pôster, com máscara, um vídeo só", lacos1.every((l) => !l.includes("ERRO")), lacos1.join("; "));
  const visto = (await vivaS1()).pedidos.map((n) => n.split('/').pop());
  ok("s1. só o laço do mundo escolhido é pedido, na ordem das escolhas (um por escolha)",
    visto.join() === "laco-m1.mp4,laco-m2.mp4,laco-m3.mp4,laco-m4.mp4,laco-m5.mp4", visto.join(", "));
  // Fora da tela e com a aba escondida: pausa
  await js(`window.scrollTo({ top: document.getElementById('s1').getBoundingClientRect().bottom + scrollY + 1200, behavior: "instant" })`); await espera(700);
  const fora = await vivaS1();
  await t.mostrar("#s1 .palco"); await espera(700);
  await js(`Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange'))`); await espera(300);
  const aba = await vivaS1();
  await js(`delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))`); await espera(700);
  const volta = await vivaS1();
  ok("s1. o laço pausa fora da tela e com a aba em segundo plano, e volta a tocar", !fora.tocando && !aba.tocando && volta.tocando, `fora ${fora.tocando}; aba ${aba.tocando}; de volta ${volta.tocando}`);
  await t.estado({ pausa: true }); await espera(400);
  const cp = await vivaS1();
  ok("s1. movimento pausado: só a imagem parada, nenhum vídeo", cp.videos === 0 && !cp.src && cp.poster === "midia/flow/laco-m5.jpg", `vídeos ${cp.videos}; pôster ${cp.poster}`);
  await t.estado({ pausa: false, mundo: "neutro" }); await espera(300);
  await t.tela(390, 844); await t.recarregar(); await espera(900);
  await t.estado({ mundo: "cabelo" }); await t.mostrar("#s1 .palco"); await espera(1200);
  const cc = await vivaS1();
  ok("s1. celular: só a imagem parada, nenhum vídeo pedido", cc.videos === 0 && cc.mp4.length === 0 && cc.poster === "midia/flow/laco-m1.jpg", `vídeos ${cc.videos}; mp4 ${cc.mp4.join(", ") || "nenhum"}`);
  await t.estado({ mundo: "neutro" });
  await t.tela(1440, 900);
}
