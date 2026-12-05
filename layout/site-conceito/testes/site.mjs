// Testes da versão corrida (site.html) e da porta (porta.html). Dono: integração (moldura).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PASTA } from "./nucleo.mjs";
import { PROIBIDOS } from "./integracao.mjs";

export default async function site(t) {
  const { js, espera, ok, erros, foto } = t;

  /* 1. Carga em 1440 e 390 */
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const antes = erros.length;
    await t.tela(w, h); await t.recarregar(); await t.percorrer();
    const ruins = await t.imagensRuins();
    const l = await t.larguraOk();
    ok(`site 1. carga em ${w} sem erro, sem imagem quebrada e sem rolagem horizontal`, erros.length === antes && ruins.length === 0 && l.ok,
      `${erros.length - antes} erros${erros.length > antes ? ": " + erros.slice(antes, antes + 2).join(" ; ") : ""}; ${ruins.length} imagens ruins ${ruins.join(", ")}; largura ${l.txt}`);
  }
  await t.tela(1440, 900); await t.recarregar();

  /* 2. As 7 seções na ordem de uma landing, sem nada da página de aprovação */
  const e = await js(`({ ids: [...document.querySelectorAll('main > section')].map(s => s.id),
    moldura: document.querySelectorAll('.prancha, .quadros, .ao-vivo, .prancha-notas, .aprovacao, .resumo, [data-indice]').length,
    cab: !!document.querySelector('.site-cab .pilula-mundo') && document.querySelectorAll('.site-cab [data-linha-btn]').length === 2 && /Começar avaliação/.test(document.querySelector('.site-cab').textContent),
    barra: !document.querySelector('.conceito [data-marca-btn]') && !!document.querySelector('.conceito a[href="porta.html"]') && !!document.querySelector('.conceito [data-pausar]') && !!document.querySelector('.conceito a[href="index.html"]'),
    larguraPalco: Math.round(document.querySelector('#s3 .palco').getBoundingClientRect().width), raio: getComputedStyle(document.querySelector('#s3 .palco')).borderTopLeftRadius })`);
  ok("site 2. 7 seções na ordem 1, 2, 3, 4, 6, 7, 8, sem pranchas nem aprovação, palco de borda a borda",
    e.ids.join(",") === "s1,s2,s3,s4,s6,s7,s8" && e.moldura === 0 && e.cab && e.barra && e.larguraPalco === 1440 && e.raio === "0px", JSON.stringify(e));

  /* 3. Escolher o mundo pelo Topo muda todas */
  await t.cliqueEm('#s1 [data-s1-atalho="cabelo"]'); await espera(900);
  const m = await js(`(() => { const cs = (s) => getComputedStyle(document.querySelector(s)).backgroundColor; return {
    mundo: document.documentElement.dataset.mundo, s1: cs('#s1 .palco'), s2: document.querySelector('#s2 .painel[aria-pressed="true"]')?.dataset.mundoId, s3: cs('#s3 .palco'),
    s4: document.querySelector('#s4 [data-s4-mundo]').textContent.trim(), s6: document.querySelector('#s6 [data-s6-capsula]').getAttribute('src'), s8: cs('#s8 .s8-faixa'),
    cab: document.querySelector('.site-cab .pilula-mundo').textContent }; })()`);
  ok("site 3. escolher Cabelo no Topo muda as 7 seções e o cabeçalho",
    m.mundo === "cabelo" && m.s1 === "rgb(45, 190, 96)" && m.s2 === "cabelo" && m.s3 === "rgb(155, 232, 180)" && /Cabelo/.test(m.s4) && m.s6.includes("m1") && m.s8 === "rgb(45, 190, 96)" && /Cabelo/.test(m.cab),
    JSON.stringify(m));

  /* 3b. Os 5 mundos pelo Topo, por Tratamentos e pela pílula do cabeçalho: as 7 seções mudam, sem rolar */
  const COR = { cabelo: "rgb(45, 190, 96)", vida: "rgb(255, 77, 109)", sono: "rgb(80, 53, 198)", energia: "rgb(255, 183, 3)", peso: "rgb(18, 181, 166)" };
  const CLARA = { cabelo: "rgb(155, 232, 180)", vida: "rgb(255, 179, 192)", sono: "rgb(196, 181, 255)", energia: "rgb(255, 231, 163)", peso: "rgb(168, 233, 226)" };
  const COD = { cabelo: "m1", vida: "m2", sono: "m3", energia: "m4", peso: "m5" };
  const ler7 = `(() => { const cs = (s) => getComputedStyle(document.querySelector(s)).backgroundColor; return {
    mundo: document.documentElement.dataset.mundo, disp: document.documentElement.dataset.disponivel, s1: cs('#s1 .palco'),
    s2: document.querySelector('#s2 .painel[aria-pressed="true"]')?.dataset.mundoId || '', s3: cs('#s3 .palco'),
    s4: (document.querySelector('#s4 [data-s4-mundo]')?.textContent || '').trim(), s6: document.querySelector('#s6 [data-s6-capsula]').getAttribute('src'),
    s7: getComputedStyle(document.querySelector('#s7 .s7-cap')).getPropertyValue('--s7-q').trim(), s8: cs('#s8 .s8-faixa'),
    cab: document.querySelector('.site-comecar').textContent.trim() }; })()`;
  const trocas = [];
  for (const [via, mundos] of [["Topo", ["energia", "vida"]], ["Tratamentos", ["peso", "sono"]], ["pílula", ["cabelo", "energia", "peso", "vida", "sono"]]]) {
    for (const mundo of mundos) {
      let sel;
      if (via === "Topo") sel = `#s1 [data-s1-atalho="${mundo}"]`;
      else if (via === "Tratamentos") sel = `#s2 .painel[data-mundo-id="${mundo}"]`;
      else sel = ".site-mundo";
      if (via !== "pílula") await t.mostrar(sel); else await js(`window.scrollTo({ top: document.getElementById('s6').offsetTop, behavior: "instant" })`);
      await espera(300);
      const y0 = await js(`scrollY`);
      if (via === "pílula") { await js(`document.querySelector('.site-mundo').click()`); await espera(250); await js(`document.querySelector('.troca-item[data-troca="${mundo}"]').click()`); }
      else { const c = await js(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`); await t.clique(c.x, c.y); }
      await espera(900);
      const r = await js(ler7); const y1 = await js(`scrollY`);
      const breve = mundo === "energia" || mundo === "peso";
      const f = [];
      if (r.mundo !== mundo) f.push("mundo " + r.mundo);
      if (r.disp !== (breve ? "nao" : "sim")) f.push("disponivel " + r.disp);
      if (r.s1 !== COR[mundo] || r.s8 !== COR[mundo]) f.push(`s1/s8 ${r.s1} ${r.s8}`);
      if (r.s2 !== mundo) f.push("s2 " + r.s2);
      if (r.s3 !== CLARA[mundo]) f.push("s3 " + r.s3);
      if (!r.s4) f.push("s4 rótulo vazio");
      if (!r.s6.includes(COD[mundo])) f.push("s6 " + r.s6);
      if (r.s7 !== COD[mundo].slice(1)) f.push("s7 " + r.s7);
      if ((r.cab === "Ver cuidados disponíveis") !== breve) f.push(`cabeçalho "${r.cab}"`);
      if (Math.abs(y1 - y0) > 120) f.push(`rolou ${y0}→${y1}`);
      trocas.push(`${via}→${mundo}: ${f.join(", ") || "ok"}`);
    }
  }
  ok("site 3b. 5 mundos pelo Topo, por Tratamentos e pela pílula: as 7 seções mudam sem rolar; Em breve troca o botão do cabeçalho",
    trocas.every((x) => x.endsWith(": ok")), trocas.join("; "));

  /* 3c. Cabeçalho com mundo "Em breve" em 1440 e 390: pílula com selo cabe e o botão diz "Ver cuidados disponíveis" */
  const cabs = [];
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await t.tela(w, h);
    for (const mundo of ["energia", "peso"]) {
      await js(`RP.escolherMundo('${mundo}', 'teste')`); await espera(400);
      const c = await js(`(() => { const p = document.querySelector('.site-mundo'), b = document.querySelector('.site-comecar'), cab = document.querySelector('.site-cab');
        const s = p.querySelector('.selo-breve'); const rp = p.getBoundingClientRect(), rc = cab.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const vis = (e) => !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0;
        return { selo: vis(s), cabe: p.scrollWidth <= p.clientWidth + 1 && rp.right <= innerWidth && rc.right <= innerWidth && cab.scrollWidth <= cab.clientWidth + 1,
          botao: vis(b) ? b.textContent.trim() : '(escondido)', botaoDentro: !vis(b) || rb.right <= innerWidth + 0.5, alt: Math.round(rc.height) }; })()`);
      cabs.push({ k: `${w} ${mundo}`, c, ok: c.selo && c.cabe && c.botaoDentro && (c.botao === "Ver cuidados disponíveis" || c.botao === "(escondido)") });
    }
  }
  await t.tela(1440, 900); await js(`RP.escolherMundo('neutro', 'teste')`);
  ok("site 3c. cabeçalho com mundo Em breve (1440 e 390): pílula com selo cabe e o botão vira Ver cuidados disponíveis",
    cabs.every((x) => x.ok) && cabs.some((x) => x.c.botao === "Ver cuidados disponíveis"), cabs.map((x) => `${x.k}: ${JSON.stringify(x.c)}`).join("; "));

  /* 4. Pausar movimento pela barra do conceito */
  await js(`document.querySelector('.conceito [data-pausar]').click()`); await espera(200);
  await js(`RP.escolherMundo('sono', 'teste')`); await t.percorrer();
  const p = await js(`({ classe: document.documentElement.classList.contains('sem-movimento'), rodando: document.getAnimations().filter(a => a.playState === 'running').length, videos: [...document.querySelectorAll('video')].filter(v => !v.paused).length })`);
  ok("site 4. Pausar movimento: nada roda", p.classe && p.rodando === 0 && p.videos === 0, JSON.stringify(p));
  await js(`document.querySelector('.conceito [data-pausar]').click(); RP.escolherMundo('neutro', 'teste')`);

  /* 5. Porta: cada entrada leva a site.html na linha certa, sem nada no endereço */
  const res = [];
  for (const linha of ["ela", "ele"]) {
    await js(`sessionStorage.clear()`);
    await t.cdp("Page.navigate", { url: t.url.replace(/site\.html$/, "porta.html") }); await espera(1500);
    const porta = await js(`({ n: document.querySelectorAll('main > section').length, id: document.querySelector('main > section')?.id, html: document.documentElement.className })`);
    await t.cliqueEm(`#s5 [data-s5-linha="${linha}"]`); await espera(2000);
    const r = await js(`({ url: location.href, linha: document.documentElement.dataset.linha, mundo: document.documentElement.dataset.mundo, cab: document.querySelector('.site-cab [data-linha-btn="${linha}"]')?.getAttribute('aria-pressed') })`);
    res.push({ linha, porta, ...r, ok: porta.n === 1 && porta.id === "s5" && /site\.html$/.test(r.url) && r.linha === linha && r.cab === "true" && r.mundo === "neutro" });
  }
  ok("site 5. porta.html (só a seção 5) leva a site.html na linha escolhida, sem nada no endereço", res.every((r) => r.ok),
    res.map((r) => `${r.linha}: porta ${r.porta.n} seção ${r.porta.id}; foi para ${r.url.split("/").pop()}, linha ${r.linha}${r.ok ? "" : " " + JSON.stringify(r)}`).join("; "));

  /* 5b. Porta continua neutra mesmo com um mundo "Em breve" guardado na aba */
  await js(`sessionStorage.setItem('rp-sel', 'm5')`);
  await t.cdp("Page.navigate", { url: t.url.replace(/site\.html$/, "porta.html") }); await espera(1500);
  // O estado da aba pode continuar em Peso (ele volta no site), mas a porta é desenhada neutra: mesmo fundo, mesmo texto
  const vistaPorta = `JSON.stringify([getComputedStyle(document.querySelector('#s5 .palco')).backgroundColor, document.querySelector('#s5').innerText])`;
  const portaPeso = await js(vistaPorta);
  const pn = await js(`({ mundo: document.documentElement.dataset.mundo, selos: [...document.querySelectorAll('.selo-breve')].filter((e) => e.getBoundingClientRect().width > 0).length,
    breve: (document.querySelector('#s5 .s5-breve') || {}).textContent || '', ctas: [...document.querySelectorAll('[data-cta="avaliar"]')].map((b) => b.textContent.trim()) })`);
  await js(`RP.escolherMundo('neutro', 'teste')`); await espera(400);
  const portaNeutra = await js(vistaPorta);
  ok("site 5b. porta.html neutra mesmo com Peso guardado na aba: sem selo, sem botão trocado, linha Em breve no lugar",
    portaPeso === portaNeutra && pn.selos === 0 && !pn.ctas.some((x) => /Ver cuidados/.test(x)) && /Em breve: Energia e hormônios, Peso/.test(pn.breve), JSON.stringify({ ...pn, igual: portaPeso === portaNeutra }));
  await js(`sessionStorage.clear()`);
  await t.cdp("Page.navigate", { url: t.url }); await espera(1500);

  /* 6. Textos proibidos */
  const achados = [];
  for (const arq of ["site.html", "porta.html"]) {
    const html = readFileSync(join(PASTA, arq), "utf8").toLowerCase();
    for (const x of PROIBIDOS) if (html.includes(x.toLowerCase())) achados.push(`${arq}: ${x}`);
  }
  ok("site 6. nenhum texto proibido em site.html e porta.html", achados.length === 0, achados.join("; ") || "nenhum");

  /* 7. Barra "Conceito" no celular: recolhida é uma etiqueta pequena no canto; aberta ocupa a largura, opaca, com Fechar */
  const barra = [];
  for (const pag of ["site.html", "porta.html"]) {
    await t.tela(390, 844);
    await t.cdp("Page.navigate", { url: t.url.replace(/(site|porta)\.html$/, pag) }); await espera(1500);
    const rec = await js(`(() => { const d = document.querySelector('[data-conceito]'); const r = d.getBoundingClientRect(); const s = d.querySelector('summary').getBoundingClientRect();
      return { open: d.open, w: Math.round(r.width), h: Math.round(r.height), sh: Math.round(s.height), dir: Math.round(innerWidth - r.right), baixo: Math.round(innerHeight - r.bottom),
        textos: [...d.querySelectorAll('.conceito-corpo button, .conceito-corpo a')].map(e => e.textContent.trim()),
        marca: document.documentElement.hasAttribute('data-marca') }; })()`);
    if (pag === "site.html") { await js(`window.scrollTo({ top: 1400, behavior: "instant" })`); await espera(400); await foto("site-conceito-390-recolhida.png"); }
    await js(`document.querySelector('[data-conceito] summary').click()`); await espera(300);
    const abr = await js(`(() => { const d = document.querySelector('[data-conceito]'); const r = d.getBoundingClientRect(); const f = d.querySelector('[data-conceito-fechar]'); const fr = f.getBoundingClientRect();
      return { open: d.open, w: Math.round(r.width), esq: Math.round(r.left), fundo: getComputedStyle(d).backgroundColor, fechar: fr.height >= 44 && fr.bottom <= innerHeight && getComputedStyle(f).backgroundColor }; })()`);
    if (pag === "site.html") await foto("site-conceito-390-aberta.png");
    await js(`document.querySelector('[data-conceito-fechar]').click()`); await espera(300);
    const fim = await js(`({ open: document.querySelector('[data-conceito]').open, foco: document.activeElement.tagName })`);
    const ok7 = !rec.open && rec.w <= 160 && rec.h >= 44 && rec.h <= 56 && rec.sh >= 44 && rec.dir <= 16 && rec.baixo <= 16 && !rec.marca &&
      !rec.textos.some((x) => /tinta|letra|diferen/i.test(x)) && rec.textos.some((x) => /Pausar movimento/.test(x)) && rec.textos.some((x) => /Voltar à página de aprovação/.test(x)) &&
      rec.textos.some((x) => pag === "site.html" ? /Ver a porta Ele e Ela/.test(x) : /Ver o site/.test(x)) &&
      abr.open && abr.w === 390 && abr.esq === 0 && abr.fundo === "rgb(11, 12, 15)" && abr.fechar === "rgb(255, 255, 255)" && !fim.open && fim.foco === "SUMMARY";
    barra.push({ pag, ok: ok7, txt: `${pag}: recolhida ${rec.w}x${rec.h} a ${rec.dir}/${rec.baixo}px do canto; aberta ${abr.w}px, fundo ${abr.fundo}, Fechar ${abr.fechar}; depois de Fechar aberta=${fim.open}, foco ${fim.foco}; itens: ${rec.textos.join(" | ")}` });
  }
  await t.tela(1440, 900);
  ok("site 7. barra Conceito em 390: etiqueta de 44 px no canto; aberta na largura toda, opaca, com Fechar claro; só Pausar, Ver a porta/Ver o site e Voltar",
    barra.every((b) => b.ok), barra.map((b) => b.txt).join(" ; "));
}
