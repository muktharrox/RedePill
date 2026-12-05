// Testes da seção 2 · Tratamentos. Dono: agente da seção 2.
// Cobre o item 8 do contrato (carga, interação, mundos, Ele e Ela, movimento pausado),
// mais: nenhum vídeo é pedido na carga, e os mundos "Em breve" (revisao/MUNDOS-ENERGIA-PESO.md, item 5)
// se escolhem como os outros, com selo, botão trocado pela fundação e sem preço.
export default async function s2(t) {
  const { js, espera, ok } = t;
  const P = (sel) => JSON.stringify(sel);
  const longe = () => t.mouse("mouseMoved", 2, 2);
  const estado3d = () => js(`window.__rp3d ? window.__rp3d.estado() : null`);
  const aberta = async (m) => (await estado3d()).find((x) => x.mundo === m)?.aberta;
  const CINCO = ["cabelo", "vida", "sono", "energia", "peso"];
  // Mundos "Em breve" lidos da ficha (nunca pelo nome)
  const BREVES = await js(`Object.values(RP.MUNDOS).filter(m => m.disponivel === false).map(m => m.id)`);
  // Contraste (WCAG) entre duas cores calculadas pelo navegador; roda dentro da página
  const FN_RAZAO = `const cor = (s) => { let m = s.match(/rgba?\\(([^)]+)\\)/); if (m) return m[1].split(/[\\s,\\/]+/).filter(Boolean).slice(0, 3).map(n => Number(n) / 255);
        m = s.match(/color\\(srgb ([^)]+)\\)/); return m ? m[1].trim().split(/\\s+/).slice(0, 3).map(Number) : [1, 1, 1]; };
      const lum = (c) => { const [r, g, b] = c.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razao = (a, b) => { const [x, y] = [lum(cor(a)), lum(cor(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };`;

  // 1. Carga em 1440 e 390
  await t.cargaSecao(2);

  // Vídeo: nada na carga (página recarregada no topo)
  await js(`window.scrollTo({ top: 0, behavior: "instant" })`);
  await t.recarregar();
  await espera(600);
  const carga = await js(`({ pedidos: __rp3d.pedidos(), videos: document.querySelectorAll('#s2 video').length,
    mp4: performance.getEntriesByType('resource').filter(r => /\\.mp4/.test(r.name)).length,
    imgs: [...document.querySelectorAll('#s2 .palco img')].map(i => i.getAttribute('src')),
    distancia: Math.round(document.querySelector('#s2 .palco-trat').getBoundingClientRect().top - innerHeight) })`);
  ok("s2. nenhum vídeo é pedido na carga (só as 10 imagens da cápsula)",
    carga.pedidos === 0 && carga.videos === 0 && carga.mp4 === 0 && carga.imgs.length === 10,
    `${carga.pedidos} vídeos pedidos; ${carga.imgs.length} imagens; palco a ${carga.distancia}px abaixo da tela`);

  // Chegando perto, no computador: nenhum vídeo ainda. Cada vídeo só vem quando o seu painel recebe o cursor (29/11/2026)
  await t.mostrar("#s2 .palco-trat");
  await espera(1200);
  const perto = await js(`__rp3d.videos().length`);
  const pc = await t.mostrar(`#s2 .painel.r-sono`);
  await t.mouse("mouseMoved", pc.x, pc.y);
  await espera(1800);
  const vid = await js(`({ videos: __rp3d.videos(), prontos: __rp3d.estado().filter(s => s.pronto).map(s => s.mundo),
    fontes: [...document.querySelectorAll('#s2 video')].map(v => v.getAttribute('src')),
    tam: [...document.querySelectorAll('#s2 video')].map(v => v.videoWidth + "x" + v.videoHeight) })`);
  ok("s2. no computador, só o vídeo do painel sob o cursor é pedido (código neutro, 720×1280)",
    perto === 0 && vid.videos.join() === "sono" && vid.fontes.length === 1 && /s2-m3-abre\.mp4$/.test(vid.fontes[0]) && vid.tam[0] === "720x1280",
    `perto da seção: ${perto} vídeos; com o cursor em Sono: ${vid.videos.join(", ")} (${vid.tam.join(", ")}); prontos: ${vid.prontos.join(", ")}`);
  await longe();
  await espera(1200);

  // Abertura nova de Peso (Flow, estrada lisa, 29/11/2026): vídeo, imagens e cor do painel medida no vídeo
  const pp = await t.mostrar(`#s2 .painel.r-peso`);
  await t.mouse("mouseMoved", pp.x, pp.y);
  await espera(2500);
  const peso = await js(`(() => { const p = document.querySelector('#s2 .painel.r-peso'), v = p.querySelector('video');
    return { src: v ? v.getAttribute('src') : null, tam: v ? v.videoWidth + 'x' + v.videoHeight : null, quadros: v ? Math.round(v.duration * 24) : 0,
      tampa: p.querySelector('.tampa').getAttribute('src'), base: p.querySelector('.base').getAttribute('src'),
      fundo: getComputedStyle(p).backgroundColor, aberta: p.classList.contains('aberta-3d'), videos: __rp3d.videos() }; })()`);
  ok("s2. Peso: abertura nova do Flow (estrada lisa), imagens do mesmo clipe e cor do painel medida no vídeo",
    /s2-m5-abre\.mp4$/.test(peso.src) && peso.tam === "720x1280" && peso.quadros >= 50 && peso.tampa === "midia/s2-m5-fechada.jpg" && peso.base === "midia/s2-m5-aberta.jpg"
      && peso.fundo === "rgb(20, 180, 167)" && peso.aberta && !peso.videos.includes("cabelo"),
    `${peso.src} ${peso.tam} (${peso.quadros} quadros); ${peso.tampa} / ${peso.base}; fundo ${peso.fundo}; vídeos ${peso.videos.join(", ")}`);
  await longe();
  await espera(1200);

  // 2. Interação principal
  // 2a. Espiar não é escolher
  await longe();
  const c = await t.mostrar(`#s2 .painel.r-sono`);
  await t.mouse("mouseMoved", c.x, c.y);
  await espera(1400);
  const espiar = await js(`({ mundo: RP.mundo(), pressed: document.querySelector('#s2 .r-sono').getAttribute('aria-pressed'),
    sobe: getComputedStyle(document.querySelector('#s2 .r-sono')).transform })`);
  const abriu = await aberta("sono");
  await longe();
  await espera(1300);
  const fechou = !(await aberta("sono"));
  ok("s2. espiar com o cursor abre a cápsula e não escolhe; ao sair, fecha",
    abriu && fechou && espiar.mundo === "neutro" && espiar.pressed === "false" && espiar.sobe !== "none",
    `abriu ${abriu}; fechou ${fechou}; mundo ${espiar.mundo}; sobe ${espiar.sobe.slice(0, 30)}`);

  // 2b. Clique escolhe o mundo, alarga o painel, mostra o quadro. Não rola e o foco fica no botão.
  const v = await t.mostrar(`#s2 .painel.r-vida`);
  const y0 = await js(`scrollY`);
  await t.clique(v.x, v.y);
  await longe();
  await espera(900);
  const clique = await js(`(() => {
    const li = document.querySelector('#s2 [data-item="vida"]'), ul = document.querySelector('#s2 .paineis');
    const q = li.querySelector('.s2-quadro'), outros = [...document.querySelectorAll('#s2 .s2-item:not([data-item="vida"])')];
    return { mundo: RP.mundo(), pressed: li.querySelector('.painel').getAttribute('aria-pressed'),
      fracao: li.getBoundingClientRect().width / ul.getBoundingClientRect().width,
      estreitos: outros.map(o => Math.round(o.getBoundingClientRect().width / ul.getBoundingClientRect().width * 100)),
      quadro: !q.hidden && q.getBoundingClientRect().width > 150, botao: q.querySelector('.s2-avaliar')?.textContent, preco: q.querySelector('.s2-preco')?.textContent,
      dentro: Boolean(li.querySelector('.painel .s2-avaliar')), foco: document.activeElement === li.querySelector('.painel'),
      y: scrollY, todos: !document.querySelector('#s2 [data-s2-todos]').hidden,
      anuncio: document.querySelector('[data-anuncio]').textContent, vivos: document.querySelectorAll('#s2 .palco [aria-live], #s2 .palco [role=status]').length };
  })()`);
  const outrasFechadas = (await estado3d()).filter((s) => s.mundo !== "vida").every((s) => !s.aberta);
  ok("s2. clique escolhe o mundo: painel com cerca de 40%, quadro branco com botão e preço, sem rolar",
    clique.mundo === "vida" && clique.pressed === "true" && clique.fracao > 0.34 && clique.fracao < 0.46 && clique.quadro &&
    clique.botao === "Começar avaliação" && clique.preco === "Avaliação: R$ 79" && !clique.dentro && clique.foco && Math.abs(clique.y - y0) < 2 && clique.todos && outrasFechadas && await aberta("vida"),
    `mundo ${clique.mundo}; largura ${Math.round(clique.fracao * 100)}% (outros ${clique.estreitos.join("/")}%); foco ${clique.foco}; rolou ${clique.y - y0}px; outras fechadas ${outrasFechadas}`);
  ok("s2. ao escolher, um anúncio só (o da moldura)", /Vida sexual/.test(clique.anuncio) && clique.vivos === 0, `"${clique.anuncio}"; regiões vivas na seção: ${clique.vivos}`);

  // 2c. Teclado: Enter e Espaço escolhem
  await js(`document.querySelector('#s2 .r-cabelo').focus()`);
  await t.tecla("Enter"); await espera(400);
  const enter = await js(`RP.mundo()`);
  await js(`document.querySelector('#s2 .r-sono').focus()`);
  await t.tecla(" "); await espera(400);
  const espaco = await js(`RP.mundo()`);
  ok("s2. Enter e Espaço escolhem", enter === "cabelo" && espaco === "sono", `Enter: ${enter}; Espaço: ${espaco}`);

  // 2d. Ver todos os cuidados volta ao neutro
  await t.cliqueEm(`#s2 [data-s2-todos]`); await longe(); await espera(1200);
  const neutro = await js(`({ mundo: RP.mundo(), pressed: [...document.querySelectorAll('#s2 [aria-pressed="true"]')].length,
    quadros: [...document.querySelectorAll('#s2 .s2-quadro')].filter(q => !q.hidden).length, foco: document.activeElement?.dataset.mundoId })`);
  const todasFechadas = (await estado3d()).every((s) => !s.aberta);
  ok("s2. Ver todos os cuidados volta ao neutro e fecha as cápsulas",
    neutro.mundo === "neutro" && neutro.pressed === 0 && neutro.quadros === 0 && todasFechadas,
    `mundo ${neutro.mundo}; quadros ${neutro.quadros}; fechadas ${todasFechadas}; foco em ${neutro.foco}`);

  // 2e. Em breve: escolhe o mundo, mostra o selo e o botão trocado; o botão abre a lista, não a avaliação
  const b1 = BREVES[0] || "energia";
  await js(`RP.escolherMundo("vida", "teste")`); await espera(300);
  await t.cliqueEm(`#s2 .painel[data-mundo-id=${P(b1)}]`); await longe(); await espera(900);
  const quadroDe = (m) => `(() => { const li = document.querySelector('#s2 [data-item=${P(m)}]'), q = li.querySelector('.s2-quadro'),
    selo = q.querySelector('.selo-breve'), ul = document.querySelector('#s2 .paineis');
    return { mundo: RP.mundo(), disp: document.documentElement.dataset.disponivel, pressed: li.querySelector('.painel').getAttribute('aria-pressed'),
      quadro: !q.hidden, selo: Boolean(selo) && getComputedStyle(selo).display !== 'none' && selo.getBoundingClientRect().width > 0,
      breve: li.classList.contains('s2-breve'), botao: q.querySelector('.s2-avaliar').textContent.trim(), preco: q.querySelector('.s2-preco').textContent.trim(),
      pergunta: q.querySelector('.s2-q-pergunta').textContent.trim(), fracao: li.getBoundingClientRect().width / ul.getBoundingClientRect().width }; })()`;
  const br = await js(quadroDe(b1));
  const brAberta = await aberta(b1);
  ok("s2. Em breve escolhe o mundo e mostra o selo e o botão trocado",
    br.mundo === b1 && br.disp === "nao" && br.pressed === "true" && br.quadro && br.selo && br.breve &&
    br.botao === "Ver cuidados disponíveis" && br.preco === "Ainda sem avaliação aberta." && brAberta && br.fracao > 0.34 && br.fracao < 0.46,
    `mundo ${br.mundo}; data-disponivel ${br.disp}; selo ${br.selo}; botão "${br.botao}"; preço "${br.preco}"; cápsula aberta ${brAberta}; largura ${Math.round(br.fracao * 100)}%`);
  await t.cliqueEm(`#s2 [data-item=${P(b1)}] .s2-avaliar`); await espera(400);
  const ctaBreve = await js(`({ mundo: RP.mundo(), troca: Boolean(document.getElementById('troca-mundo')) && !document.getElementById('troca-mundo').hidden })`);
  await js(`RP.fecharTroca && RP.fecharTroca(false)`); await espera(200);
  ok("s2. Em breve: o botão abre a lista de cuidados e não leva à avaliação",
    ctaBreve.mundo === b1 && ctaBreve.troca, `mundo ${ctaBreve.mundo}; lista aberta ${ctaBreve.troca}`);
  await t.cliqueEm(`#s2 .painel[data-mundo-id="vida"]`); await longe(); await espera(700);
  const volta = await js(`({ mundo: RP.mundo(), disp: document.documentElement.dataset.disponivel,
    botao: document.querySelector('#s2 [data-item="vida"] .s2-avaliar').textContent.trim(),
    preco: document.querySelector('#s2 [data-item="vida"] .s2-preco').textContent.trim() })`);
  ok("s2. de volta a um mundo disponível, o botão volta ao normal",
    volta.mundo === "vida" && volta.disp === "sim" && volta.botao === "Começar avaliação" && volta.preco === "Avaliação: R$ 79",
    `mundo ${volta.mundo}; data-disponivel ${volta.disp}; botão "${volta.botao}"`);
  // Os dois Em breve, pela API: cada um com o seu texto
  const textos = {};
  for (const m of BREVES) {
    await js(`RP.escolherMundo(${P(m)}, "teste")`); await espera(400);
    textos[m] = await js(quadroDe(m));
  }
  ok("s2. RP.escolherMundo aceita os mundos Em breve e a seção mostra o texto de cada um",
    BREVES.length === 2 && BREVES.every((m) => textos[m].mundo === m && textos[m].quadro && textos[m].selo && textos[m].botao === "Ver cuidados disponíveis") &&
    textos.energia?.pergunta === "Falta energia no dia a dia?" && textos.peso?.pergunta === "Seu peso mudou?",
    BREVES.map((m) => `${m}: "${textos[m].pergunta}"`).join("; "));

  // 3. RP.escolherMundo vindo de fora: a seção reage
  await js(`RP.escolherMundo("neutro", "outro")`); await espera(500);
  const fundoNeutro = await js(`getComputedStyle(document.querySelector('#s2 .palco-trat')).backgroundColor`);
  const mundos = {};
  for (const m of [...CINCO, "neutro"]) {
    await js(`RP.escolherMundo(${P(m)}, "outro")`); await espera(500);
    mundos[m] = await js(`({ pressed: [...document.querySelectorAll('#s2 .painel[aria-pressed="true"]')].map(p => p.dataset.mundoId).join(),
      quadro: [...document.querySelectorAll('#s2 .s2-quadro')].filter(q => !q.hidden).length,
      fundo: getComputedStyle(document.querySelector('#s2 .palco-trat')).backgroundColor })`);
  }
  ok("s2. RP.escolherMundo (os 5 mundos e o neutro): a seção acompanha",
    CINCO.every((m) => mundos[m].pressed === m && mundos[m].quadro === 1 && mundos[m].fundo !== fundoNeutro) &&
    mundos.neutro.pressed === "" && mundos.neutro.quadro === 0 && mundos.neutro.fundo === fundoNeutro,
    Object.entries(mundos).map(([m, r]) => `${m}: ${r.pressed || "nenhum"}`).join("; "));

  // 4. Ele e Ela: contraste dos controles e cores iguais nas duas linhas
  await js(`RP.escolherMundo("vida", "teste")`);
  const medidas = {};
  for (const linha of ["ele", "ela"]) {
    await t.estado({ linha }); await espera(300);
    medidas[linha] = await js(`(() => {
      const cor = (s) => { let m = s.match(/rgba?\\(([^)]+)\\)/); if (m) return m[1].split(/[\\s,\\/]+/).filter(Boolean).slice(0, 3).map(n => Number(n) / 255);
        m = s.match(/color\\(srgb ([^)]+)\\)/); return m ? m[1].trim().split(/\\s+/).slice(0, 3).map(Number) : [1, 1, 1]; };
      const lum = (c) => { const [r, g, b] = c.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razao = (a, b) => { const [x, y] = [lum(cor(a)), lum(cor(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const cs = (s) => getComputedStyle(document.querySelector(s));
      const rot = cs('#s2 [data-item="cabelo"] .painel-rotulo'), seta = cs('#s2 [data-item="cabelo"] .seta'), btn = cs('#s2 [data-item="vida"] .s2-avaliar');
      const palco = cs('#s2 .palco-trat'), tit = cs('#s2 .s2-tit');
      return { titulo: razao(tit.color, palco.backgroundColor), rotulo: razao(rot.color, rot.backgroundColor), seta: razao(seta.color, seta.backgroundColor),
        botao: razao(btn.color, btn.backgroundColor), rotFundo: rot.backgroundColor, setaFundo: seta.backgroundColor, borda: rot.boxShadow.slice(0, 40),
        pergunta: [...document.querySelectorAll('#s2 [data-item="cabelo"] [data-so]')].filter(s => getComputedStyle(s).display !== 'none').map(s => s.dataset.so).join() };
    })()`);
  }
  const legivel = Object.values(medidas).every((m) => m.titulo >= 4.5 && m.rotulo >= 4.5 && m.botao >= 4.5 && m.seta >= 3);
  const iguais = medidas.ele.rotFundo === medidas.ela.rotFundo && medidas.ele.setaFundo === medidas.ela.setaFundo && medidas.ele.borda === medidas.ela.borda;
  ok("s2. Ele e Ela: texto legível e controles com as mesmas cores nas duas linhas",
    legivel && iguais,
    Object.entries(medidas).map(([k, m]) => `${k}: título ${m.titulo.toFixed(1)}, rótulo ${m.rotulo.toFixed(1)}, seta ${m.seta.toFixed(1)}, botão ${m.botao.toFixed(1)}`).join("; "));
  ok("s2. o texto do quadro muda com a linha", medidas.ele.pergunta === "ele" && medidas.ela.pergunta === "ela",
    `Ele: ${medidas.ele.pergunta}; Ela: ${medidas.ela.pergunta}`);
  await t.estado({ linha: "ele", mundo: "neutro" });

  // 4b. Contraste sobre âmbar e turquesa (mundos Em breve), nas duas linhas
  const contr = {};
  for (const m of BREVES) for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, mundo: m }); await espera(400);
    contr[`${m}/${linha}`] = await js(`(() => { ${FN_RAZAO}
      const cs = (s) => getComputedStyle(document.querySelector(s));
      const li = '#s2 [data-item=${P(m)}]';
      const palco = cs('#s2 .palco-trat'), tit = cs('#s2 .s2-tit'), todos = cs('#s2 [data-s2-todos]');
      const btn = cs(li + ' .s2-avaliar'), selo = cs(li + ' .s2-q-selo'), preco = cs(li + ' .s2-preco'), perg = cs(li + ' .s2-q-pergunta');
      const rot = cs('#s2 [data-item="cabelo"] .painel-rotulo');
      return Math.min(razao(tit.color, palco.backgroundColor), razao(todos.color, palco.backgroundColor), razao(btn.color, btn.backgroundColor),
        razao(selo.color, selo.backgroundColor), razao(preco.color, 'rgb(255, 255, 255)'), razao(perg.color, 'rgb(255, 255, 255)'), razao(rot.color, rot.backgroundColor));
    })()`);
  }
  // Selo do canto sobre o painel, no neutro
  await t.estado({ linha: "ele", mundo: "neutro" }); await espera(300);
  contr["selo do painel"] = await js(`(() => { ${FN_RAZAO}
    return Math.min(...[...document.querySelectorAll('#s2 .painel > .selo-breve')].map(s => { const c = getComputedStyle(s); return razao(c.color, c.backgroundColor); })); })()`);
  ok("s2. contraste 4,5 ou mais em âmbar e turquesa, nas duas linhas (título, botão, selo, rótulo, quadro)",
    Object.keys(contr).length === 5 && Object.values(contr).every((v) => v >= 4.5),
    Object.entries(contr).map(([k, v]) => `${k} ${v.toFixed(1)}`).join("; "));

  // 4c. Nenhuma palavra proibida (item 4 do documento) no HTML da seção
  const proibidas = await js(`(() => {
    const h = document.getElementById('s2').innerHTML.toLowerCase();
    const lista = ["testosterona", "reposição", "\\\\btrt\\\\b", "menopausa", "performance", "anti-idade", "ganho de massa", "libido", "disposição de jovem",
      "\\\\d+\\\\s*(kg|quilos?)\\\\b", "\\\\bquilos\\\\b", "\\\\bmeta\\\\b", "\\\\bprazo\\\\b", "emagrec", "\\\\bsecar\\\\b", "caneta", "injeç", "balança", "antes e depois"];
    return lista.filter(p => new RegExp(p).test(h));
  })()`);
  ok("s2. nenhuma palavra proibida dos mundos Em breve no HTML", proibidas.length === 0, proibidas.length ? `achou: ${proibidas.join(", ")}` : "nenhuma");

  // 5. Movimento pausado: nada se move e nenhum vídeo é pedido
  await t.estado({ pausa: true });
  await t.recarregar();
  await t.mostrar("#s2 .palco-trat");
  await espera(1200);
  const p1 = await t.mostrar(`#s2 .painel.r-cabelo`);
  await t.mouse("mouseMoved", p1.x, p1.y); await espera(150);
  const pausa = await js(`({ pedidos: __rp3d.pedidos(), anim: document.querySelector('#s2 .palco-trat').getAnimations({ subtree: true }).length,
    trans: getComputedStyle(document.querySelector('#s2 .painel')).transitionDuration, aberta: __rp3d.estado().find(s => s.mundo === 'cabelo').aberta,
    base: getComputedStyle(document.querySelector('#s2 .r-cabelo .base')).opacity })`);
  await t.clique(p1.x, p1.y); await espera(150);
  const pausa2 = await js(`({ mundo: RP.mundo(), anim: document.querySelector('#s2 .palco-trat').getAnimations({ subtree: true }).length })`);
  ok("s2. com Pausar movimento: sem vídeo, sem animação, cápsula troca direto",
    pausa.pedidos === 0 && pausa.anim === 0 && pausa2.anim === 0 && /^0s/.test(pausa.trans) && pausa.aberta && pausa.base === "1" && pausa2.mundo === "cabelo",
    `vídeos ${pausa.pedidos}; animações ${pausa.anim}/${pausa2.anim}; transição ${pausa.trans}; imagem aberta ${pausa.base}`);
  await longe();
  await t.estado({ pausa: false, mundo: "neutro" });

  // 6. Celular: grade de 2 colunas, sem vídeo, toque alarga e troca para a imagem aberta
  await t.tela(390, 844);
  await t.recarregar();
  await t.mostrar("#s2 .paineis");
  await espera(1200);
  const cel = await js(`(() => {
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    const ul = r('#s2 .paineis'), cab = r('#s2 [data-item="cabelo"]'), vida = r('#s2 [data-item="vida"]'), sono = r('#s2 [data-item="sono"]'),
      en = r('#s2 [data-item="energia"]'), pe = r('#s2 [data-item="peso"]');
    return { pedidos: __rp3d.pedidos(), linha1: Math.abs(cab.top - vida.top) < 2 && vida.left > cab.right, linha2: Math.abs(sono.top - en.top) < 2 && sono.top > cab.bottom,
      quinto: pe.top >= en.bottom && pe.width / ul.width > 0.98,
      carrossel: getComputedStyle(document.querySelector('#s2 .paineis')).overflowX, tam: Math.round(cab.width) + 'x' + Math.round(cab.height), largura: ul.width };
  })()`);
  await t.cliqueEm(`#s2 .painel.r-sono`); await espera(700);
  const toque = await js(`(() => { const li = document.querySelector('#s2 [data-item="sono"]');
    return { mundo: RP.mundo(), larg: li.getBoundingClientRect().width / document.querySelector('#s2 .paineis').getBoundingClientRect().width,
      base: getComputedStyle(li.querySelector('.base')).opacity, quadro: !li.querySelector('.s2-quadro').hidden }; })()`);
  const larg = await t.larguraOk();
  ok("s2. celular: 2 colunas sem carrossel e sem vídeo; toque ocupa a largura e abre a imagem",
    cel.pedidos === 0 && cel.linha1 && cel.linha2 && cel.quinto && cel.carrossel === "visible" && toque.mundo === "sono" && toque.larg > 0.98 && toque.base === "1" && toque.quadro && larg.ok,
    `cartão ${cel.tam}; linha 1 ${cel.linha1}; linha 2 ${cel.linha2}; quinto inteiro ${cel.quinto}; vídeos ${cel.pedidos}; largura do tocado ${Math.round(toque.larg * 100)}%; ${larg.txt}`);
  // Toque num Em breve: ocupa a largura, imagem aberta, quadro com o botão trocado
  const b2 = BREVES[1] || "peso";
  await t.cliqueEm(`#s2 .painel[data-mundo-id=${P(b2)}]`); await espera(700);
  const toqueB = await js(`(() => { const li = document.querySelector('#s2 [data-item=${P(b2)}]'), q = li.querySelector('.s2-quadro');
    return { mundo: RP.mundo(), larg: li.getBoundingClientRect().width / document.querySelector('#s2 .paineis').getBoundingClientRect().width,
      base: getComputedStyle(li.querySelector('.base')).opacity, quadro: !q.hidden, botao: q.querySelector('.s2-avaliar').textContent.trim() }; })()`);
  const largB = await t.larguraOk();
  ok("s2. celular: toque num Em breve escolhe, ocupa a largura e mostra o quadro com o botão trocado",
    toqueB.mundo === b2 && toqueB.larg > 0.98 && toqueB.base === "1" && toqueB.quadro && toqueB.botao === "Ver cuidados disponíveis" && largB.ok,
    `mundo ${toqueB.mundo}; largura ${Math.round(toqueB.larg * 100)}%; botão "${toqueB.botao}"; ${largB.txt}`);
  await t.estado({ mundo: "neutro" });
  await t.tela(1440, 900);

  // Capturas para olhar com a ferramenta de leitura (logs/ver/palco-2-...)
  await t.recarregar();
  await t.mostrar("#s2 .palco-trat"); await espera(1500);
  // Mundo escolhido fora do painel (pílula do cabeçalho) e depois de recarregar: o painel escolhido mostra a cápsula ABERTA
  // nos 5 mundos, inclusive os "Em breve"; a do mundo anterior fecha. Com vídeo, o quadro final da abertura.
  const abertaDe = (m) => js(`(() => { const p = document.querySelector('#s2 .painel[data-mundo-id="${m}"]'); const v = p.querySelector('video');
    const e = __rp3d.estado().find((s) => s.mundo === '${m}');
    return { aberta: p.classList.contains('aberta-3d'), video: !!v && p.classList.contains('tem-video'), fim: v ? v.currentTime > v.duration * 0.8 : null,
      base: Number(getComputedStyle(p.querySelector('.base')).opacity), prog: e.progresso }; })()`);
  const fora = [];
  for (const m of ["cabelo", "energia", "peso"]) {
    await js(`window.scrollTo({ top: 0, behavior: "instant" })`); await espera(200);
    await js(`document.querySelector('.cab-mundo').click()`); await espera(250);
    await js(`document.querySelector('.troca-item[data-troca="${m}"]').click()`); await espera(300);
    await t.mostrar(`#s2 .painel[data-mundo-id="${m}"]`); await espera(2200);
    const a = await abertaDe(m);
    const bom = a.aberta && a.prog === 1 && (a.video ? a.fim : a.base > 0.99);
    fora.push(`${m} pela pílula: ${bom ? "aberta" : "ERRO " + JSON.stringify(a)}`);
  }
  const anterior = await abertaDe("energia");
  fora.push(`energia depois de trocar: ${!anterior.aberta && anterior.prog === 0 ? "fechou" : "ERRO " + JSON.stringify(anterior)}`);
  for (const m of ["energia", "peso"]) {
    await t.estado({ mundo: m });
    await t.recarregar(); await t.mostrar(`#s2 .painel[data-mundo-id="${m}"]`); await espera(2200);
    const a = await abertaDe(m);
    const bom = a.aberta && a.prog === 1 && (a.video ? a.fim : a.base > 0.99);
    fora.push(`${m} ao recarregar: ${bom ? "aberta" : "ERRO " + JSON.stringify(a)}`);
  }
  ok("s2. mundo escolhido pela pílula do cabeçalho ou guardado ao recarregar: cápsula do painel aberta nos 5 (Energia e Peso inclusive); a anterior fecha",
    fora.every((x) => !x.includes("ERRO")), fora.join("; "));
  await t.estado({ mundo: "neutro" });
  // Espiar Energia e Peso (cursor) abre a cápsula como nos outros
  const espiarEP = [];
  for (const m of ["energia", "peso"]) {
    const c = await t.mostrar(`#s2 .painel[data-mundo-id="${m}"]`);
    await t.cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: c.x, y: c.y }); await espera(1800);
    const a = await abertaDe(m);
    espiarEP.push(`${m}: ${a.aberta ? "abre" : "ERRO " + JSON.stringify(a)}`);
    await t.cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 5 }); await espera(1200);
  }
  ok("s2. passar o cursor em Energia e em Peso abre a cápsula", espiarEP.every((x) => !x.includes("ERRO")), espiarEP.join("; "));

  await longe();
  const fotos = [
    [1440, "ele", "neutro"], [1440, "ela", "neutro"], [1440, "ele", "vida"],
    [1440, "ela", "vida"], [1440, "ele", "cabelo"], [1440, "ele", "sono"],
    [1440, "ele", "energia"], [1440, "ela", "peso"],
    [390, "ele", "neutro"], [390, "ela", "vida"], [390, "ele", "cabelo"], [390, "ele", "sono"],
    [390, "ele", "energia"], [390, "ela", "peso"],
  ];
  for (const [largura, linha, mundo] of fotos) {
    await t.estado({ mundo: "neutro" });
    await t.capturar(2, { largura, linha, mundo, esperar: 1500 });
  }
  await t.estado({ linha: "ele", mundo: "neutro" });
  await t.tela(1440, 900);
}
