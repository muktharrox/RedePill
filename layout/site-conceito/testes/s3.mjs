// Testes da seção 3 · Como funciona. Dono: agente da seção 3. Cobre os 5 grupos do contrato (item 8).
export default async function s3(t) {
  const { js, espera, ok } = t;
  const T = `document.querySelector('#s3 [data-s3-trajeto]')`;
  // Põe o topo do trajeto a `y` px do topo da tela e devolve o estado da viagem
  const rolarAte = async (y) => {
    await js(`(() => { const r = ${T}.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - ${y}, behavior: "instant" }); })()`);
    await espera(250);
    return js(`(() => {
      const v = document.querySelector('#s3 [data-s3-viajante]');
      return {
        est: ${T}.dataset.s3Estacao,
        dx: parseFloat(getComputedStyle(v).getPropertyValue('--s3-dx')) || 0,
        aqui: [...document.querySelectorAll('#s3 .s3-passo')].findIndex(li => li.classList.contains('s3-aqui')) + 1,
        f: [...document.querySelectorAll('#s3 .s3-passo')].map(li => li.style.getPropertyValue('--s3-f') || '0').join(','),
        faz: document.querySelector('#s3 [data-s3-gesto]').classList.contains('s3-faz'),
      };
    })()`);
  };

  // 1. Carga em 1440 e 390
  await t.cargaSecao(3);

  // 2. Interação principal: a cápsula anda da estação 1 à 4 com a rolagem (computador) e a luz desce (celular)
  await t.estado({ mundo: "cabelo" });
  const a = await rolarAte(800);
  const b = await rolarAte(800 - 330);
  const c = await rolarAte(-200);
  const fora = await js(`(() => { const p = document.querySelector('#s3 .palco').getBoundingClientRect(); const v = document.querySelector('#s3 [data-s3-viajante]').getBoundingClientRect(); return v.left >= p.left && v.right <= p.right; })()`);
  ok("s3. no computador a cápsula anda da estação 1 à 4 com a rolagem", a.est === "1" && a.dx === 0 && Number(b.est) >= 2 && c.est === "4" && c.dx > b.dx && b.dx > 0 && fora,
    `início: estação ${a.est}, ${a.dx}px; meio: ${b.est}, ${b.dx}px; fim: ${c.est}, ${c.dx}px; dentro do palco: ${fora}`);
  await rolarAte(800);
  await js(`window.scrollBy(0, 1)`); await espera(60);
  const g1 = await rolarAte(800 - 420);
  ok("s3. na chegada a uma estação a redoma sobe, ganha contorno e a cápsula faz o gesto", g1.aqui >= 2 && (g1.faz || await js(`document.querySelectorAll('#s3 .s3-alcancou').length >= 2`)),
    `estação atual ${g1.aqui}; gesto ${g1.faz}`);
  const textos = await js(`[...document.querySelectorAll('#s3 .s3-txt, #s3 .s3-passo-t, #s3 .s3-legenda')].map(e => getComputedStyle(e).opacity).every(o => o === '1')`);
  const semControle = await js(`!document.querySelector('#s3 input[type=range]') && !/3 minutos|todo mês/i.test(document.querySelector('#s3 .palco').textContent)`);
  const botao = await js(`(() => { const b = document.querySelector('#s3 .s3-comecar'); const r = b.getBoundingClientRect(); return b.textContent.trim() + ' ' + Math.round(r.height); })()`);
  const lista = await js(`(() => { const ol = document.querySelector('#s3 ol.s3-passos'); return ol.children.length + ' itens; arte oculta: ' + [...document.querySelectorAll('#s3 .s3-estacao, #s3 .s3-via, #s3 .s3-cap-topo, #s3 .s3-etiqueta')].every(e => e.getAttribute('aria-hidden') === 'true'); })()`);
  ok("s3. texto sempre a 100%, sem controle deslizante e sem prazos; botão Começar avaliação; lista de 4 com arte oculta",
    textos && semControle && /^Começar avaliação \d+$/.test(botao) && parseInt(botao.split(" ").pop()) >= 52 && lista === "4 itens; arte oculta: true",
    `opacidade 100%: ${textos}; sem controle e prazos: ${semControle}; botão: ${botao}; ${lista}`);

  await t.tela(390, 844);
  await espera(300);
  const m0 = await rolarAte(1200);
  const m1 = await rolarAte(-300);
  const celular = await js(`(() => { const v = getComputedStyle(document.querySelector('#s3 .s3-via')).display; const c = document.querySelector('#s3 .s3-cap-topo').getBoundingClientRect(); return v + ' ' + Math.round(c.width) + 'x' + Math.round(c.height); })()`);
  ok("s3. no celular a cápsula fica parada no topo e a luz desce pelo trilho", m0.f.startsWith("0") && m1.f.split(",").slice(0, 3).every((x) => Number(x) > 0.9) && celular === "none 88x112",
    `luz no início ${m0.f}; no fim ${m1.f}; cápsula andando e topo: ${celular}`);
  await t.tela(1440, 900);

  // 3. Mundos: fundo na cor clara, legenda do passo 1 e cápsula do mundo
  const esperado = {
    neutro: ["rgb(242, 244, 247)", "o que quer conversar com o médico.", "m0"],
    cabelo: ["rgb(155, 232, 180)", "o que mudou no seu cabelo", "m1"],
    vida: ["rgb(255, 179, 192)", "no seu ritmo", "m2"],
    sono: ["rgb(196, 181, 255)", "o seu sono e a sua cabeça", "m3"],
  };
  const mundos = [];
  let mundosOk = true;
  for (const [m, [fundo, leg, cod]] of Object.entries(esperado)) {
    await t.estado({ mundo: m });
    const r = await js(`(() => {
      const p = document.querySelector('#s3 .palco');
      const leg = [...document.querySelectorAll('#s3 .s3-leg')].filter(e => e.getClientRects().length).map(e => e.textContent);
      const caps = [...document.querySelectorAll('#s3 .s3-viajante img')].filter(e => e.getClientRects().length).map(e => e.getAttribute('src'));
      const cor = getComputedStyle(document.querySelector('#s3 .s3-passo-t')).color;
      return { fundo: getComputedStyle(p).backgroundColor, leg, caps, cor };
    })()`);
    const passou = r.fundo === fundo && r.leg.length === 1 && r.leg[0].includes(leg) && r.caps.length === 1 && r.caps[0].includes(`s3-${cod}-`) && r.cor === "rgb(16, 17, 20)";
    mundosOk = mundosOk && passou;
    mundos.push(`${m}: ${passou ? "ok" : JSON.stringify(r)}`);
  }
  ok("s3. RP.escolherMundo muda o fundo, a legenda do passo 1 e a cápsula; texto em tinta", mundosOk, mundos.join("; "));

  // 4. Linha e marca: nada quebra, títulos mudam de letra, contraste legível
  const combos = [];
  let combosOk = true;
  for (const linha of ["ele", "ela"]) for (const marca of ["letra", "tinta"]) {
    await t.estado({ linha, marca, mundo: "sono" });
    const r = await js(`(() => {
      const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
      const fundo = getComputedStyle(document.querySelector('#s3 .palco')).backgroundColor;
      const tit = getComputedStyle(document.querySelector('#s3 .s3-titulo'));
      const leg = getComputedStyle(document.querySelector('#s3 .s3-legenda')).color;
      const b = getComputedStyle(document.querySelector('#s3 .s3-comecar'));
      return { caixa: tit.textTransform, largura: tit.fontStretch, texto: cr(leg, fundo).toFixed(1), botao: cr(b.color, b.backgroundColor).toFixed(1), larg: document.documentElement.scrollWidth <= innerWidth };
    })()`);
    const passou = Number(r.texto) >= 4.5 && Number(r.botao) >= 4.5 && r.larg && (linha === "ele" && marca === "letra" ? r.caixa === "uppercase" : r.caixa === "none");
    combosOk = combosOk && passou;
    combos.push(`${linha}/${marca}: ${r.caixa}, ${r.largura}, texto ${r.texto}:1, botão ${r.botao}:1`);
  }
  ok("s3. Ele/Ela e letra/tinta: título muda, contraste de texto e botão acima de 4,5:1", combosOk, combos.join("; "));
  await t.estado({ linha: "ele", marca: "letra", mundo: "neutro" });

  // 5. Pausar movimento: a cápsula fica na estação 1 e nada anima
  await t.estado({ mundo: "vida", pausa: true });
  await rolarAte(800);
  const p1 = await rolarAte(-200);
  const anim = await js(`document.getAnimations().filter(an => an.effect && an.effect.target && an.effect.target.closest && an.effect.target.closest('#s3') && an.playState === 'running').length`);
  ok("s3. com Pausar movimento a cápsula fica parada na estação 1 e nada anima", p1.est === "1" && p1.dx === 0 && !p1.faz && anim === 0,
    `estação ${p1.est}, ${p1.dx}px, gesto ${p1.faz}, animações ${anim}`);
  await t.estado({ pausa: false, mundo: "neutro" });

  // Capturas para olhar (logs/ver/palco-3-...)
  await t.capturar(3, { largura: 1440, linha: "ele", mundo: "cabelo" });
  await t.capturar(3, { largura: 1440, linha: "ela", mundo: "sono" });
  await t.capturar(3, { largura: 1440, linha: "ele", mundo: "neutro" });
  await t.capturar(3, { largura: 1440, linha: "ela", mundo: "vida", marca: "tinta" });
  await t.capturar(3, { largura: 1024, linha: "ele", mundo: "cabelo" });
  await t.capturar(3, { largura: 390, linha: "ele", mundo: "cabelo" });
  await t.capturar(3, { largura: 390, linha: "ela", mundo: "sono" });
  await t.capturar(3, { largura: 390, linha: "ele", mundo: "neutro" });
  await t.capturar(3, { largura: 390, linha: "ele", mundo: "vida" });
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro", marca: "letra" });
}
