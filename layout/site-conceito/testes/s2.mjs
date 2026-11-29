// Testes da seção 2 · Tratamentos. Dono: agente da seção 2.
// Cobre o item 8 do contrato (carga, interação, mundos, linha e marca, movimento pausado),
// mais: nenhum vídeo é pedido na carga, e "Em breve" não muda o mundo.
export default async function s2(t) {
  const { js, espera, ok } = t;
  const P = (sel) => JSON.stringify(sel);
  const longe = () => t.mouse("mouseMoved", 2, 2);
  const estado3d = () => js(`window.__rp3d ? window.__rp3d.estado() : null`);
  const aberta = async (m) => (await estado3d()).find((x) => x.mundo === m)?.aberta;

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
  ok("s2. nenhum vídeo é pedido na carga (só as 8 imagens da cápsula)",
    carga.pedidos === 0 && carga.videos === 0 && carga.mp4 === 0 && carga.imgs.length === 8,
    `${carga.pedidos} vídeos pedidos; ${carga.imgs.length} imagens; palco a ${carga.distancia}px abaixo da tela`);

  // Chegando perto, no computador: só os 3 vídeos dos cuidados disponíveis
  await t.mostrar("#s2 .palco-trat");
  await espera(1800);
  const vid = await js(`({ videos: __rp3d.videos(), prontos: __rp3d.estado().filter(s => s.pronto).map(s => s.mundo),
    breve: document.querySelectorAll('#s2 .s2-breve video').length })`);
  ok("s2. no computador, perto da seção, carrega só os 3 vídeos disponíveis",
    vid.videos.join() === "cabelo,vida,sono" && vid.breve === 0, `vídeos: ${vid.videos.join(", ")}; prontos: ${vid.prontos.join(", ")}`);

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

  // 2e. Em breve: só aviso, não muda o mundo
  await js(`RP.escolherMundo("vida", "teste")`); await espera(300);
  await t.cliqueEm(`#s2 .painel.r-energia`); await longe(); await espera(500);
  const breve = await js(`({ mundo: RP.mundo(), attr: document.documentElement.dataset.mundo,
    exp: document.querySelector('#s2 .r-energia').getAttribute('aria-expanded'),
    aviso: !document.getElementById('s2-aviso-energia').hidden, ver: document.querySelector('#s2-aviso-energia [data-s2-ver]').textContent,
    api: RP.escolherMundo('energia', 'teste'), aberta: __rp3d.estado().find(s => s.mundo === 'energia').aberta })`);
  await js(`document.querySelector('#s2-aviso-energia [data-s2-ver]').focus()`);
  await t.tecla("Escape"); await espera(300);
  const esc = await js(`({ aviso: !document.getElementById('s2-aviso-energia').hidden, foco: document.activeElement === document.querySelector('#s2 .r-energia'), mundo: RP.mundo() })`);
  ok("s2. Em breve abre só o aviso e não muda data-mundo; Esc fecha e devolve o foco",
    breve.mundo === "vida" && breve.attr === "vida" && breve.exp === "true" && breve.aviso && breve.ver === "Ver cuidados disponíveis" &&
    breve.api === false && !breve.aberta && !esc.aviso && esc.foco && esc.mundo === "vida",
    `mundo ${breve.attr}; aviso ${breve.aviso}; Esc fecha ${!esc.aviso}; foco volta ${esc.foco}`);

  // 3. RP.escolherMundo vindo de fora: a seção reage
  await js(`RP.escolherMundo("neutro", "outro")`); await espera(500);
  const fundoNeutro = await js(`getComputedStyle(document.querySelector('#s2 .palco-trat')).backgroundColor`);
  const mundos = {};
  for (const m of ["cabelo", "vida", "sono", "neutro"]) {
    await js(`RP.escolherMundo(${P(m)}, "outro")`); await espera(500);
    mundos[m] = await js(`({ pressed: [...document.querySelectorAll('#s2 .painel[aria-pressed="true"]')].map(p => p.dataset.mundoId).join(),
      quadro: [...document.querySelectorAll('#s2 .s2-quadro')].filter(q => !q.hidden).length,
      fundo: getComputedStyle(document.querySelector('#s2 .palco-trat')).backgroundColor })`);
  }
  ok("s2. RP.escolherMundo (cabelo, vida, sono, neutro): a seção acompanha",
    ["cabelo", "vida", "sono"].every((m) => mundos[m].pressed === m && mundos[m].quadro === 1 && mundos[m].fundo !== fundoNeutro) &&
    mundos.neutro.pressed === "" && mundos.neutro.quadro === 0 && mundos.neutro.fundo === fundoNeutro,
    Object.entries(mundos).map(([m, r]) => `${m}: ${r.pressed || "nenhum"}`).join("; "));

  // 4. Linha e marca: contraste dos controles e diferença Ele e Ela
  await js(`RP.escolherMundo("vida", "teste")`);
  const medidas = {};
  for (const marca of ["letra", "tinta"]) for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, marca }); await espera(300);
    medidas[`${linha}-${marca}`] = await js(`(() => {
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
  const iguaisLetra = medidas["ele-letra"].rotFundo === medidas["ela-letra"].rotFundo && medidas["ele-letra"].setaFundo === medidas["ela-letra"].setaFundo;
  const tinta = medidas["ele-tinta"].setaFundo === "rgb(200, 240, 49)" && medidas["ela-tinta"].rotFundo === "rgb(255, 244, 232)" && /255, 138, 61/.test(medidas["ela-tinta"].borda);
  ok("s2. Ele e Ela nos modos letra e tinta: texto legível, letra igual nas duas linhas, tinta muda os controles",
    legivel && iguaisLetra && tinta,
    Object.entries(medidas).map(([k, m]) => `${k}: título ${m.titulo.toFixed(1)}, rótulo ${m.rotulo.toFixed(1)}, seta ${m.seta.toFixed(1)}, botão ${m.botao.toFixed(1)}`).join("; "));
  ok("s2. o texto do quadro muda com a linha", medidas["ele-letra"].pergunta === "ele" && medidas["ela-letra"].pergunta === "ela",
    `Ele: ${medidas["ele-letra"].pergunta}; Ela: ${medidas["ela-letra"].pergunta}`);
  await t.estado({ linha: "ele", marca: "letra", mundo: "neutro" });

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
    const ul = r('#s2 .paineis'), cab = r('#s2 [data-item="cabelo"]'), vida = r('#s2 [data-item="vida"]'), sono = r('#s2 [data-item="sono"]'), grupo = r('#s2 .s2-grupo-breve');
    return { pedidos: __rp3d.pedidos(), linha1: Math.abs(cab.top - vida.top) < 2 && vida.left > cab.right, linha2: Math.abs(sono.top - grupo.top) < 2 && sono.top > cab.bottom,
      carrossel: getComputedStyle(document.querySelector('#s2 .paineis')).overflowX, tam: Math.round(cab.width) + 'x' + Math.round(cab.height), largura: ul.width };
  })()`);
  await t.cliqueEm(`#s2 .painel.r-sono`); await espera(700);
  const toque = await js(`(() => { const li = document.querySelector('#s2 [data-item="sono"]');
    return { mundo: RP.mundo(), larg: li.getBoundingClientRect().width / document.querySelector('#s2 .paineis').getBoundingClientRect().width,
      base: getComputedStyle(li.querySelector('.base')).opacity, quadro: !li.querySelector('.s2-quadro').hidden }; })()`);
  const larg = await t.larguraOk();
  ok("s2. celular: 2 colunas sem carrossel e sem vídeo; toque ocupa a largura e abre a imagem",
    cel.pedidos === 0 && cel.linha1 && cel.linha2 && cel.carrossel === "visible" && toque.mundo === "sono" && toque.larg > 0.98 && toque.base === "1" && toque.quadro && larg.ok,
    `cartão ${cel.tam}; linha 1 ${cel.linha1}; linha 2 ${cel.linha2}; vídeos ${cel.pedidos}; largura do tocado ${Math.round(toque.larg * 100)}%; ${larg.txt}`);
  await t.estado({ mundo: "neutro" });
  await t.tela(1440, 900);

  // Capturas para olhar com a ferramenta de leitura (logs/ver/palco-2-...)
  await t.recarregar();
  await t.mostrar("#s2 .palco-trat"); await espera(1500);
  await longe();
  const fotos = [
    [1440, "ele", "neutro", "letra"], [1440, "ela", "neutro", "letra"], [1440, "ele", "neutro", "tinta"], [1440, "ela", "neutro", "tinta"],
    [1440, "ela", "vida", "letra"], [1440, "ela", "vida", "tinta"], [1440, "ele", "vida", "tinta"], [1440, "ele", "cabelo", "letra"], [1440, "ele", "sono", "letra"],
    [390, "ele", "neutro", "letra"], [390, "ela", "vida", "letra"], [390, "ela", "vida", "tinta"], [390, "ele", "cabelo", "tinta"], [390, "ele", "sono", "letra"],
  ];
  for (const [largura, linha, mundo, marca] of fotos) {
    await t.estado({ mundo: "neutro" });
    await t.capturar(2, { largura, linha, mundo, marca, esperar: 1500 });
  }
  await t.estado({ linha: "ele", marca: "letra", mundo: "neutro" });
  await t.tela(1440, 900);
}
