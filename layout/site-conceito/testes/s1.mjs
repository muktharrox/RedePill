// Testes da seção 1 · Topo. Dono: agente da seção 1. Cobre os 5 grupos do item 8 do contrato.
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
  const nAtalhos = await js(`document.querySelectorAll('#s1 [data-s1-atalho]').length`);
  const breve = await js(`document.querySelector('#s1 .s1-breve').textContent.trim()`);
  ok("s1. só 3 atalhos e a linha Em breve", nAtalhos === 3 && breve === "Em breve: Energia e hormônios · Peso", `${nAtalhos} atalhos; "${breve}"`);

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
  const breveMuda = await js(`(() => { document.querySelector('#s1 .s1-breve').click(); return document.documentElement.dataset.mundo; })()`);
  ok("s1. a linha Em breve não troca nada", breveMuda === "neutro", breveMuda);

  // 3. RP.escolherMundo: a seção reage
  const ESPERADO = {
    cabelo: { cor: "#2DBE60", titulo: "A queda de cabelo preocupa você?", src: "s1-m1" },
    vida: { cor: "#FF4D6D", titulo: "Notou alguma mudança que incomoda você?", src: "s1-m2" },
    sono: { cor: "#5035C6", titulo: "Como têm sido suas noites?", src: "s1-m3" },
  };
  const linhas = [];
  for (const m of ["cabelo", "vida", "sono"]) {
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
  ok("s1. RP.escolherMundo: cor, título, atalho, cápsula de 12 graus e aviso de crise", linhas.every((l) => !l.includes("ERRO")), linhas.join(", "));
  // A cor do fundo das imagens foi conferida com o Pillow ao gerar (canvas não lê imagem em file://).

  // 4. Ele e Ela: nada quebra e o contraste continua legível
  const contraste = () => js(`(() => {
    const lum = (s) => { const k = s.startsWith('color(') ? 1 : 255; const [r, g, b] = s.match(/[\\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= k; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    const r = document.querySelector('#s1'); const fundo = getComputedStyle(r.querySelector('.palco')).backgroundColor;
    const it = ['[data-s1-titulo]', '[data-s1-apoio]', '.s1-pergunta', '.s1-breve', '.s1-precos', '.s1-atalho[aria-pressed="false"]'].map((s) => cr(getComputedStyle(r.querySelector(s)).color, fundo));
    const btn = r.querySelector('.s1-comecar'); it.push(cr(getComputedStyle(btn).color, getComputedStyle(btn).backgroundColor));
    const marcado = r.querySelector('.s1-atalho[aria-pressed="true"]');
    if (marcado) it.push(cr(getComputedStyle(marcado).color, getComputedStyle(marcado).backgroundColor));
    const tit = r.querySelector('[data-s1-titulo]');
    return { min: Math.min(...it), caixa: getComputedStyle(tit).textTransform, largura: getComputedStyle(tit).fontStretch, linhas: Math.round(tit.getBoundingClientRect().height / parseFloat(getComputedStyle(tit).lineHeight)), doc: document.documentElement.scrollWidth, tela: innerWidth };
  })()`);
  const res4 = [];
  for (const mundo of ["neutro", "cabelo", "vida", "sono"]) {
    for (const linha of ["ele", "ela"]) {
      await t.estado({ linha, mundo });
      const k = await contraste();
      const caixaOk = linha === "ele" ? k.caixa === "uppercase" : k.caixa === "none";
      const bom = k.min >= 4.5 && caixaOk && k.doc <= k.tela && k.linhas <= 4;
      if (!bom) res4.push(`${mundo}/${linha}: ${JSON.stringify(k)}`);
    }
  }
  ok("s1. Ele e Ela nos 4 estados: contraste de 4,5:1, caixa certa, sem rolagem", res4.length === 0, res4.slice(0, 3).join(" ; ") || "8 combinações");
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
  await t.tela(1440, 900);
  await t.estado({ linha: "ele", mundo: "neutro", pausa: false });
}
