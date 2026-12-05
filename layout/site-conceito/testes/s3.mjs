// Testes da seção 3 · Como funciona. Dono: agente da seção 3. Cobre os 5 grupos do contrato (item 8).
export default async function s3(t) {
  const { js, espera, ok } = t;
  const T = `document.querySelector('#s3 [data-s3-trajeto]')`;
  // Redomas na arte, em fração da largura da cena: [borda esquerda, centro, borda direita]
  const REDOMAS = [[0.021, 0.125, 0.229], [0.275, 0.375, 0.475], [0.520, 0.625, 0.730], [0.771, 0.875, 0.979]];
  // Estado da viagem
  const ler = () => js(`(() => {
    const c = document.querySelector('#s3 [data-s3-cena]').getBoundingClientRect();
    const img = [...document.querySelectorAll('#s3 [data-s3-viajante] .s3-cap')].find(e => e.getClientRects().length);
    const r = img ? img.getBoundingClientRect() : { left: 0, right: 0, top: 0, height: 0 };
    return {
      est: ${T}.dataset.s3Estacao,
      p: parseFloat(document.querySelector('#s3 [data-s3-cena]').style.getPropertyValue('--s3-p')) || 0,
      esq: (r.left - c.left) / c.width, dir: (r.right - c.left) / c.width,
      topo: Math.round((r.top - c.top) * 10) / 10, alt: Math.round(r.height * 10) / 10,
      luzes: document.querySelectorAll('#s3 [data-s3-luz].s3-acesa').length,
      alcancou: document.querySelectorAll('#s3 .s3-passo.s3-alcancou').length,
    };
  })()`);
  // Põe o topo do trajeto a `y` px do topo da tela e devolve o estado
  const rolarAte = async (y, ms = 200) => {
    await js(`(() => { const r = ${T}.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - ${y}, behavior: "instant" }); })()`);
    await espera(ms);
    return ler();
  };
  const dentro = (e, k) => e.esq >= REDOMAS[k][0] + 0.01 && e.dir <= REDOMAS[k][2] - 0.008 && e.esq >= REDOMAS[k][1] - 0.012;

  const CURSO = 650;
  const fotos = async () => {
  // Capturas: 1440 com a cápsula (i) na redoma 1, (ii) entre 2 e 3, (iii) na redoma 3. Janela alta para o palco caber.
    const fotoPos = async (linha, mundo, nome, y) => {
      await t.estado({ linha, mundo });
      await rolarAte(y, 900);
      const p = await js(`(() => { const r = document.querySelector('#s3 .palco').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; })()`);
      await js(`(() => { let s = document.getElementById('cap-estilo'); if (!s) { s = document.createElement('style'); s.id = 'cap-estilo'; s.textContent = '.cabecalho, .aviso, .pular, .troca { visibility: hidden !important; }'; document.head.append(s); } })()`);
      await t.foto(`palco-3-1440-${linha}-${mundo}-${nome}.png`, { ...p, vp: true });
      await js(`document.getElementById('cap-estilo')?.remove()`);
    };
    await t.tela(1440, 2400);
    const HA = 2400;
    for (const [linha, mundo] of [["ele", "cabelo"], ["ela", "sono"], ["ele", "energia"], ["ele", "neutro"]]) {
      await fotoPos(linha, mundo, "r1", 0.72 * HA + 20);
      await fotoPos(linha, mundo, "r2r3", 0.72 * HA - CURSO * 0.4627);   // no vão entre as bases 2 e 3
      await fotoPos(linha, mundo, "r3", 0.72 * HA - CURSO * 0.66);
    }
    await t.tela(1440, 900);
    await t.capturar(3, { largura: 1440, linha: "ela", mundo: "peso" });
    await t.capturar(3, { largura: 1440, linha: "ela", mundo: "vida" });
    await t.capturar(3, { largura: 1024, linha: "ele", mundo: "cabelo" });
    // 390: janela alta para o palco caber sem esticar a tela na captura (esticar recalcula a luz no meio da foto)
    await t.tela(390, 1400);
    for (const [linha, mundo] of [["ele", "cabelo"], ["ela", "peso"], ["ela", "sono"]]) {
      await t.estado({ linha, mundo });
      await js(`document.querySelector('#s3 .palco').scrollIntoView({ block: "start", behavior: "instant" })`);
      await js(`window.scrollBy(0, -40)`);
      await espera(900);
      const p = await js(`(() => { const r = document.querySelector('#s3 .palco').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; })()`);
      await js(`(() => { let s = document.getElementById('cap-estilo'); if (!s) { s = document.createElement('style'); s.id = 'cap-estilo'; s.textContent = '.cabecalho, .aviso, .pular, .troca { visibility: hidden !important; }'; document.head.append(s); } })()`);
      await t.foto(`palco-3-390-${linha}-${mundo}.png`, { ...p, vp: true });
      await js(`document.getElementById('cap-estilo')?.remove()`);
    }
  };
  if (process.env.S3_FOTOS) { await fotos(); return; }

  // 1. Carga em 1440 e 390
  await t.cargaSecao(3);

  // 2. Interação principal (computador): a cápsula desliza da redoma 1 à 4 e para dentro de cada uma
  await t.estado({ mundo: "cabelo" });
  const H = await js(`innerHeight`);
  const amostras = [];
  for (let y = 0.72 * H + 40; y >= 0.72 * H - 700; y -= 14) amostras.push(await rolarAte(y, 40));
  const ps = amostras.map((a) => a.p);
  const crescente = ps.every((p, i) => i === 0 || p >= ps[i - 1] - 1e-4);
  const maxSalto = Math.max(...ps.slice(1).map((p, i) => p - ps[i]));
  const topos = new Set(amostras.map((a) => a.topo)), alturas = new Set(amostras.map((a) => a.alt));
  ok("s3. no computador a cápsula desliza da redoma 1 à 4, sempre para a frente, sem salto e sem variação vertical ou de tamanho",
    Math.abs(ps[0] - 0.179) < 1e-3 && Math.abs(ps.at(-1) - 0.929) < 1e-3 && crescente && maxSalto < 0.045 && topos.size === 1 && alturas.size === 1,
    `p de ${ps[0]} a ${ps.at(-1)}; crescente ${crescente}; maior passo ${maxSalto.toFixed(4)} (a cada 14 px de rolagem); alturas do topo ${[...topos].join("/")}; tamanhos ${[...alturas].join("/")}`);

  // Paradas: a cápsula fica dentro da redoma, na metade direita, ao lado do objeto (todas as cápsulas)
  const paradas = [];
  let paradasOk = true;
  for (const m of ["neutro", "cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ mundo: m });
    const linha = [];
    for (const [k, y] of [[0, 0.72 * H + 20], [1, 0.72 * H - CURSO * 0.33], [2, 0.72 * H - CURSO * 0.66], [3, 0.72 * H - CURSO - 20]]) {
      const e = await rolarAte(y, 120);
      const passou = e.est === String(k + 1) && dentro(e, k);
      paradasOk = paradasOk && passou;
      linha.push(passou ? "ok" : `${k + 1}: ${e.est} ${e.esq.toFixed(3)}-${e.dir.toFixed(3)}`);
    }
    paradas.push(`${m} ${linha.join(",")}`);
  }
  ok("s3. em cada parada a cápsula fica dentro da redoma, na metade direita, ao lado do objeto (6 mundos)", paradasOk, paradas.join("; "));
  await t.estado({ mundo: "cabelo" });

  // Camadas: luz (1) < arte de trás (2) < cápsula (3) < vidro da frente (4); a arte não tem fundo próprio
  const camadas = await js(`(() => {
    const z = (s) => getComputedStyle(document.querySelector('#s3 .s3-cena ' + s)).zIndex;
    const arte = document.querySelector('#s3 .s3-cena .s3-arte:not(.s3-arte-vidro)');
    return [z('.s3-luz'), z('.s3-arte:not(.s3-arte-vidro)'), z('.s3-viajante'), z('.s3-arte-vidro')].join('<') + ' ' + getComputedStyle(arte).backgroundColor + ' ' + arte.naturalWidth;
  })()`);
  ok("s3. a cápsula passa entre a arte de trás e o vidro da frente", camadas === "1<2<3<4 rgba(0, 0, 0, 0) 1536", camadas);

  // Sem contorno: nada da cena ou das estações ganha borda, contorno ou sombra de contorno, nem alcançado
  await rolarAte(0.72 * H - CURSO - 20);
  const contorno = await js(`[...document.querySelectorAll('#s3 .s3-cena, #s3 .s3-cena *, #s3 .s3-estacao, #s3 .s3-estacao *')]
    .filter(e => !e.classList.contains('s3-etiqueta'))
    .filter(e => { const c = getComputedStyle(e); return parseFloat(c.borderTopWidth) > 0 || parseFloat(c.borderLeftWidth) > 0 || c.outlineStyle !== 'none' || c.boxShadow !== 'none'; })
    .map(e => e.className)`);
  const marca = await js(`(() => {
    const n = [...document.querySelectorAll('#s3 .s3-num')].map(e => getComputedStyle(e).backgroundColor);
    return { luzes: document.querySelectorAll('#s3 [data-s3-luz].s3-acesa').length, circulos: n.filter(c => c === 'rgb(16, 17, 20)').length };
  })()`);
  const inicio = await rolarAte(0.72 * H + 40);
  const marcaIni = await js(`[...document.querySelectorAll('#s3 .s3-num')].filter(e => getComputedStyle(e).backgroundColor === 'rgb(16, 17, 20)').length`);
  ok("s3. sem contorno nas redomas; a estação alcançada é marcada pela luz do mundo e pelo número no círculo em tinta",
    contorno.length === 0 && marca.luzes === 4 && marca.circulos === 4 && inicio.luzes === 1 && marcaIni === 1,
    `com contorno: ${contorno.join(", ") || "nenhum"}; no fim: ${marca.luzes} luzes, ${marca.circulos} círculos; no início: ${inicio.luzes} luz, ${marcaIni} círculo`);

  const textos = await js(`[...document.querySelectorAll('#s3 .s3-txt, #s3 .s3-passo-t, #s3 .s3-legenda, #s3 .s3-num')].map(e => getComputedStyle(e).opacity).every(o => o === '1')`);
  const semControle = await js(`!document.querySelector('#s3 input[type=range]') && !/3 minutos|todo mês/i.test(document.querySelector('#s3 .palco').textContent)`);
  const botao = await js(`(() => { const b = document.querySelector('#s3 .s3-comecar'); const r = b.getBoundingClientRect(); return b.textContent.trim() + ' ' + Math.round(r.height); })()`);
  const lista = await js(`(() => { const ol = document.querySelector('#s3 ol.s3-passos'); return ol.children.length + ' itens; arte oculta: ' + [...document.querySelectorAll('#s3 .s3-cena, #s3 .s3-estacao, #s3 .s3-etiqueta')].every(e => e.closest('[aria-hidden="true"]')); })()`);
  ok("s3. texto sempre a 100%, sem controle deslizante e sem prazos; botão Começar avaliação; lista de 4 com arte oculta",
    textos && semControle && /^Começar avaliação \d+$/.test(botao) && parseInt(botao.split(" ").pop()) >= 52 && lista === "4 itens; arte oculta: true",
    `opacidade 100%: ${textos}; sem controle e prazos: ${semControle}; botão: ${botao}; ${lista}`);

  // Celular: coluna de redomas; cápsula parada dentro da redoma 1; a luz acende com a rolagem
  await t.tela(390, 844);
  await espera(300);
  const lerCel = () => js(`(() => {
    const est = [...document.querySelectorAll('#s3 .s3-estacao')].map(e => e.getBoundingClientRect());
    const img = [...document.querySelectorAll('#s3 .s3-fixa .s3-cap')].find(e => e.getClientRects().length);
    const r = img.getBoundingClientRect(), e1 = est[0];
    return {
      cena: getComputedStyle(document.querySelector('#s3 [data-s3-cena]')).display,
      estacoes: est.filter(r => r.width > 100).length,
      capDentro: r.left > e1.left + e1.width * 0.5 && r.right < e1.right && r.top > e1.top && r.bottom < e1.bottom,
      capRel: Math.round(r.left - e1.left) + ',' + Math.round(r.top - e1.top),
      acesas: [...document.querySelectorAll('#s3 .s3-passo')].filter(li => li.classList.contains('s3-alcancou')).length,
      larg: document.documentElement.scrollWidth <= innerWidth,
    };
  })()`);
  await rolarAte(1200);
  const c0 = await lerCel();
  await rolarAte(-500);
  const c1 = await lerCel();
  ok("s3. no celular: redoma por linha, cápsula parada dentro da redoma 1, luz acende com a rolagem, sem rolagem horizontal",
    c0.cena === "none" && c0.estacoes === 4 && c0.capDentro && c1.capRel === c0.capRel && c0.acesas === 1 && c1.acesas === 4 && c0.larg && c1.larg,
    `cena ${c0.cena}; ${c0.estacoes} estações; cápsula dentro ${c0.capDentro} (${c0.capRel} e ${c1.capRel}); acesas ${c0.acesas} → ${c1.acesas}; largura ok ${c0.larg && c1.larg}`);
  await t.tela(1440, 900);

  // 3. Mundos: fundo na cor clara (a arte transparente mostra a cor através do vidro), legenda, cápsula e luz
  const esperado = {
    neutro: ["rgb(242, 244, 247)", "o que quer conversar com o médico.", "m0", "rgb(35, 64, 255)"],
    cabelo: ["rgb(155, 232, 180)", "o que mudou no seu cabelo", "m1", "rgb(45, 190, 96)"],
    vida: ["rgb(255, 179, 192)", "no seu ritmo", "m2", "rgb(255, 77, 109)"],
    sono: ["rgb(196, 181, 255)", "o seu sono e a sua cabeça", "m3", "rgb(122, 92, 255)"],
    energia: ["rgb(255, 231, 163)", "como andam sua energia e seu dia a dia", "m4", "rgb(255, 183, 3)"],
    peso: ["rgb(168, 233, 226)", "o que mudou no seu peso e na sua rotina", "m5", "rgb(18, 181, 166)"],
  };
  const mundos = [];
  let mundosOk = true;
  for (const [m, [fundo, leg, cod, luz]] of Object.entries(esperado)) {
    const aceito = await js(`RP.escolherMundo(${JSON.stringify(m)}, "teste") && document.documentElement.dataset.mundo === ${JSON.stringify(m)}`);
    await t.estado({ mundo: m });
    const r = await js(`(() => {
      const p = document.querySelector('#s3 .palco');
      const leg = [...document.querySelectorAll('#s3 .s3-leg')].filter(e => e.getClientRects().length).map(e => e.textContent);
      const caps = [...document.querySelectorAll('#s3 .s3-viajante img')].filter(e => e.getClientRects().length).map(e => e.getAttribute('src'));
      const cor = getComputedStyle(document.querySelector('#s3 .s3-passo-t')).color;
      const luz = getComputedStyle(document.querySelector('#s3 [data-s3-luz="1"]')).backgroundImage;
      return { fundo: getComputedStyle(p).backgroundColor, leg, caps, cor, luz: (luz.match(/rgb\\([^)]*\\)/) || [''])[0] };
    })()`);
    const passou = aceito && r.fundo === fundo && r.leg.length === 1 && r.leg[0].includes(leg) && r.caps.length === 1 && r.caps[0].includes(`s3-${cod}-`) && r.cor === "rgb(16, 17, 20)" && r.luz === luz;
    mundosOk = mundosOk && passou;
    mundos.push(`${m}: ${passou ? "ok" : JSON.stringify(r)}`);
  }
  ok("s3. RP.escolherMundo (5 mundos e neutro) muda o fundo visto pelo vidro, a legenda do passo 1, a cápsula e a luz; texto em tinta", mundosOk, mundos.join("; "));

  // 3b. Mundo "Em breve": selo na pílula e botão trocado, que abre a troca. Lê RP.MUNDOS[id].disponivel.
  const breves = await js(`Object.keys(RP.MUNDOS).filter(id => RP.MUNDOS[id].disponivel === false)`);
  const lerBreve = () => js(`(() => {
    const selos = [...document.querySelectorAll('#s3 .selo-breve')].filter(e => e.getClientRects().length);
    const b = document.querySelector('#s3 .s3-comecar');
    return { disp: document.documentElement.dataset.disponivel, selo: selos.length === 1,
      perto: selos.length === 1 && !!selos[0].closest('.s3-pilula'), botao: b.textContent.trim() };
  })()`);
  const breveLog = [];
  let breveOk = breves.length >= 1;
  for (const id of breves) {
    await t.estado({ mundo: id });
    const r = await lerBreve();
    await t.mostrar('#s3 .s3-comecar');
    await t.cliqueEm('#s3 .s3-comecar');
    await espera(200);
    const abriu = await js(`(() => { const tr = document.getElementById('troca-mundo'); return !!tr && !tr.hidden && document.querySelector('#s3 .s3-comecar').getAttribute('aria-expanded') === 'true'; })()`);
    await t.tecla("Escape");
    await espera(150);
    const passou = r.disp === "nao" && r.selo && r.perto && r.botao === "Ver cuidados disponíveis" && abriu;
    breveOk = breveOk && passou;
    breveLog.push(`${id}: ${passou ? "ok" : JSON.stringify({ ...r, abriu })}`);
  }
  await t.estado({ mundo: "cabelo" });
  const volta = await lerBreve();
  const voltaOk = volta.disp === "sim" && !volta.perto && volta.botao === "Começar avaliação";
  ok("s3. mundo Em breve: um só selo, na pílula do mundo; botão diz Ver cuidados disponíveis e abre a troca; ao voltar, tudo normal",
    breveOk && voltaOk, `${breveLog.join("; ")}; de volta em cabelo: ${JSON.stringify(volta)}`);

  // 3c. Palavras proibidas dos mundos Energia e Peso (item 4 de revisao/MUNDOS-ENERGIA-PESO.md) ausentes do HTML da seção
  const proibidas = await js(`(() => {
    const h = document.querySelector('#s3').outerHTML.toLowerCase();
    const lista = ["testosterona", "reposição", "trt", "menopausa", "performance", "anti-idade", "ganho de massa", "libido", "disposição de jovem",
      "quilos", "kg", "emagrecer", "secar", "caneta", "injeção", "meta de", "antes e depois", "balança", "fita métrica"];
    return lista.filter(w => new RegExp('(^|[^a-zà-ú])' + w + '($|[^a-zà-ú])').test(h));
  })()`);
  ok("s3. nenhuma palavra proibida de Energia e Peso no HTML da seção", proibidas.length === 0, proibidas.length ? proibidas.join(", ") : "nenhuma");

  // 4. Ele e Ela: títulos mudam de letra, alinhamento dos passos (Ele centro, Ela esquerda), contraste
  const combos = [];
  let combosOk = true;
  await rolarAte(0.72 * H - CURSO - 20);
  for (const [linha, mundoC] of [["ele", "neutro"], ["ela", "neutro"], ["ele", "sono"], ["ela", "sono"], ["ele", "energia"], ["ela", "energia"], ["ele", "peso"], ["ela", "peso"], ["ela", "vida"]]) {
    await t.estado({ linha, mundo: mundoC });
    const r = await js(`(() => {
      const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
      const fundo = getComputedStyle(document.querySelector('#s3 .palco')).backgroundColor;
      const tit = getComputedStyle(document.querySelector('#s3 .s3-titulo'));
      const leg = getComputedStyle(document.querySelector('#s3 .s3-legenda')).color;
      const tt = getComputedStyle(document.querySelector('#s3 .s3-passo-t')).color;
      const n = getComputedStyle(document.querySelector('#s3 .s3-alcancou .s3-num'));
      const b = getComputedStyle(document.querySelector('#s3 .s3-comecar'));
      return { caixa: tit.textTransform, alinha: getComputedStyle(document.querySelector('#s3 .s3-txt')).textAlign,
        texto: Math.min(cr(leg, fundo), cr(tt, fundo)).toFixed(1), num: cr(n.color, n.backgroundColor).toFixed(1),
        botao: cr(b.color, b.backgroundColor).toFixed(1), larg: document.documentElement.scrollWidth <= innerWidth };
    })()`);
    const passou = Number(r.texto) >= 4.5 && Number(r.num) >= 4.5 && Number(r.botao) >= 4.5 && r.larg &&
      (linha === "ele" ? r.caixa === "uppercase" && r.alinha === "center" : r.caixa === "none" && r.alinha === "left");
    combosOk = combosOk && passou;
    combos.push(`${linha}/${mundoC}: ${r.caixa}, ${r.alinha}, texto ${r.texto}:1, número ${r.num}:1, botão ${r.botao}:1`);
  }
  ok("s3. Ele e Ela: título e alinhamento mudam; contraste de texto, número e botão acima de 4,5:1", combosOk, combos.join("; "));
  await t.estado({ linha: "ele", mundo: "neutro" });

  // 5. Pausar movimento: a cápsula fica na redoma 1 e nada anima
  await t.estado({ mundo: "vida", pausa: true });
  await rolarAte(0.72 * H + 40);
  const p1 = await rolarAte(-200);
  const anim = await js(`document.getAnimations().filter(an => an.effect && an.effect.target && an.effect.target.closest && an.effect.target.closest('#s3') && an.playState === 'running').length`);
  ok("s3. com Pausar movimento a cápsula fica parada dentro da redoma 1 e nada anima", p1.est === "1" && Math.abs(p1.p - 0.179) < 1e-3 && dentro(p1, 0) && anim === 0,
    `estação ${p1.est}, p ${p1.p}, dentro ${dentro(p1, 0)}, animações ${anim}`);
  await t.estado({ pausa: false, mundo: "neutro" });

  await fotos();
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro" });
}
