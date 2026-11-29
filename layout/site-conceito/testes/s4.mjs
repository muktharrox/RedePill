// Testes da seção 4 · IA e médico. Dono: agente da seção 4. Grupos do item 8 do contrato, mais a gaveta por teclado.
const CONTRASTE = `(() => {
  const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(Number).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  return (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
})()`;

export default async function s4(t) {
  const { js, ok, espera } = t;

  // 1. Carga em 1440 e em 390
  await t.cargaSecao(4);

  // Estrutura: lista de 3 etapas, cópias escondidas do leitor de tela, vidro carregado
  const est = await js(`(() => {
    const s = document.querySelector('#s4');
    const li = [...s.querySelectorAll('.s4-estacoes > li')].map((l) => l.querySelector('.s4-leg').textContent.replace(/\\s+/g, ' ').trim());
    return { li, ol: s.querySelector('.s4-estacoes').tagName, voo: s.querySelector('[data-s4-voo]').getAttribute('aria-hidden'),
      vidros: [...s.querySelectorAll('.s4-vidro')].map((i) => i.complete && i.naturalWidth > 0),
      tit: s.querySelector('.s4-tit').textContent.replace(/\\s+/g, ' ').trim(),
      faixa: s.querySelector('.s4-faixa').textContent.trim(),
      cracha: s.querySelector('.s4-cracha').textContent.replace(/\\s+/g, ' ').trim() };
  })()`);
  ok("s4. cena é lista ordenada de 3 etapas", est.ol === "OL" && est.li.length === 3 && /^1 ?Suas respostas/.test(est.li[0]) && /^2 ?A IA organiza/.test(est.li[1]) && /^3 ?O médico decide/.test(est.li[2]), est.li.join(" | "));
  ok("s4. cópias que voam ficam escondidas do leitor de tela", est.voo === "true");
  ok("s4. as 2 camadas do vidro carregam", est.vidros.length === 2 && est.vidros.every(Boolean));
  ok("s4. título, faixa e crachá de exemplo", est.tit === "A IA organiza. O médico decide." && /A IA não receita/.test(est.faixa) && /Crachá de exemplo/.test(est.cracha) && /CRM\/UF/.test(est.cracha) && !/\d{3,}/.test(est.cracha), est.cracha);

  // 2. Interação principal: dispara com a cena na tela, termina no quadro final, Repetir toca de novo
  await js(`window.scrollTo({ top: 0, behavior: "instant" })`);
  await t.recarregar();
  const antes =await js(`document.querySelector('#s4 [data-s4-cena]').dataset.estado`);
  await t.mostrar("#s4 [data-s4-cena]");
  await espera(500);
  const meio = await js(`(() => {
    const c = document.querySelector('#s4 [data-s4-cena]');
    const an = c.getAnimations({ subtree: true });
    const props = new Set(); an.forEach((a) => a.effect.getKeyframes().forEach((k) => Object.keys(k).forEach((p) => { if (!['offset', 'easing', 'composite', 'computedOffset'].includes(p)) props.add(p); })));
    return { estado: c.dataset.estado, n: an.length, props: [...props] };
  })()`);
  await espera(2000);
  const fim = await js(`(() => {
    const s = document.querySelector('#s4');
    return { estado: s.querySelector('[data-s4-cena]').dataset.estado,
      orig: 1 - Number(getComputedStyle(s.querySelector('[data-s4-original]'), '::after').opacity),
      folhas: [...s.querySelectorAll('[data-s4-folha]')].map((f) => getComputedStyle(f).opacity),
      fim: getComputedStyle(s.querySelector('[data-s4-fim]')).opacity };
  })()`);
  ok("s4. a demonstração dispara ao ver a cena", antes === "inicio" && meio.estado === "voando" && meio.n >= 4, `antes ${antes}, durante ${meio.estado}, ${meio.n} animações`);
  ok("s4. só transform e opacity se movem", meio.props.length > 0 && meio.props.every((p) => p === "transform" || p === "opacity"), meio.props.join(", "));
  ok("s4. quadro final: originais a 60%, resumo montado, legenda visível", fim.estado === "final" && Math.abs(Number(fim.orig) - 0.6) < 0.02 && fim.folhas.every((o) => o === "1") && fim.fim === "1", JSON.stringify(fim));
  const geo = await js(`(() => {
    const s = document.querySelector('#s4'); const r = (e) => s.querySelector(e).getBoundingClientRect();
    const c = r('.s4-cracha'), z = r('.s4-resumo'), b = r('[data-s4-repetir]'), e = r('.s4-estacoes'), v = r('.s4-vidro-tras');
    return { encosta: Math.abs(z.top - c.bottom) <= 8, acima: b.bottom <= e.top, vidro: [Math.round(v.width), Math.round(v.height)] };
  })()`);
  ok("s4. resumo encosta no crachá e Repetir fica acima da cena", geo.encosta && geo.acima);
  ok("s4. vidro grande (cerca de 340 × 160 px ou mais)", geo.vidro[0] >= 320 && geo.vidro[1] >= 150, geo.vidro.join(" × "));
  await t.cliqueEm("#s4 [data-s4-repetir]");
  await espera(400);
  const rep = await js(`document.querySelector('#s4 [data-s4-cena]').dataset.estado`);
  await espera(2000);
  const rep2 = await js(`document.querySelector('#s4 [data-s4-cena]').dataset.estado`);
  ok("s4. Repetir demonstração toca de novo e volta ao quadro final", rep === "voando" && rep2 === "final", `${rep} → ${rep2}`);

  // Gaveta por teclado: Tab chega nela, Enter abre e fecha
  await js(`(() => { const p = document.querySelector('#s4 .s4-faixa'); p.tabIndex = -1; p.focus(); p.removeAttribute('tabindex'); })()`);
  await t.tecla("Tab");
  const foco = await js(`document.activeElement.matches('#s4 .s4-gaveta summary')`);
  await t.tecla("Enter");
  await espera(150);
  const aberta = await js(`document.querySelector('#s4 .s4-gaveta').open`);
  const resp = await js(`(() => { const p = document.querySelector('#s4 .s4-gaveta p'); return p.getClientRects().length > 0 && /antes da primeira pergunta/.test(p.textContent); })()`);
  await t.tecla(" ");
  await espera(150);
  const fechada = !(await js(`document.querySelector('#s4 .s4-gaveta').open`));
  await t.tecla("Tab");
  const foco2 = await js(`document.activeElement.matches('#s4 [data-s4-repetir]')`);
  ok("s4. gaveta 'Onde escolho seguir sem IA?' abre e fecha pelo teclado", foco && aberta && resp && fechada, `foco ${foco}, abriu ${aberta}, resposta ${resp}, fechou ${fechada}`);
  ok("s4. Tab passa da gaveta para Repetir demonstração", foco2);
  const alvos = await js(`[...document.querySelectorAll('#s4 .s4-gaveta summary, #s4 [data-s4-repetir]')].map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.height); })`);
  ok("s4. alvos de toque com 44 px ou mais", alvos.every((h) => h >= 44), alvos.join(", "));

  // 3. Mundos: fundo tinta sempre, mundo só na luz, nos vistos, no rótulo, no padrão e no ícone do 1º cartão
  const ESPERA = {
    neutro: { cor: "rgb(242, 244, 247)", nome: "", apoio: "", icone: "none", padrao: "" },
    cabelo: { cor: "rgb(45, 190, 96)", nome: "CABELO", apoio: "cabelo", icone: "block", padrao: "s4-p-cabelo" },
    vida: { cor: "rgb(255, 77, 109)", nome: "VIDA SEXUAL", apoio: "sigilo", icone: "block", padrao: "s4-p-vida" },
    sono: { cor: "rgb(155, 133, 255)", nome: "SONO E MENTE", apoio: "dormido", icone: "block", padrao: "s4-p-sono" },
  };
  for (const mundo of ["cabelo", "vida", "sono", "neutro"]) {
    await t.estado({ mundo });
    const r = await js(`(() => {
      const s = document.querySelector('#s4'); const cs = (e) => getComputedStyle(s.querySelector(e));
      const contraste = ${CONTRASTE};
      const rot = s.querySelector('.s4-rotulo');
      return { fundo: cs('.s4-palco').backgroundColor, rotulo: rot.innerText.trim(), rotCor: cs('.s4-rotulo').color, visto: cs('.s4-visto').backgroundColor,
        apoio: s.querySelector('[data-s4-apoio]').hidden ? '' : s.querySelector('[data-s4-apoio]').textContent,
        icone: cs('.s4-cartao-ic').display, iconeRef: s.querySelector('[data-s4-icone] use').getAttribute('href'),
        padrao: [...s.querySelectorAll('.s4-padrao g')].filter((g) => getComputedStyle(g).display !== 'none').map((g) => g.getAttribute('class')).join(','),
        tit: s.querySelector('.s4-tit').textContent.replace(/\\s+/g, ' ').trim(),
        c: contraste(cs('.s4-rotulo').color, cs('.s4-palco').backgroundColor) };
    })()`);
    const e = ESPERA[mundo];
    const passou = r.fundo === "rgb(16, 17, 20)" && r.rotCor === e.cor && r.visto === e.cor && r.icone === e.icone && r.padrao === e.padrao
      && (e.nome ? r.rotulo.endsWith(e.nome) : r.rotulo === "TECNOLOGIA COM REGRA")
      && (e.apoio ? r.apoio.includes(e.apoio) : r.apoio === "") && r.tit === "A IA organiza. O médico decide." && r.c >= 4.5;
    ok(`s4. mundo ${mundo}: fundo tinta, cor ${e.cor} na luz/vistos/rótulo, apoio e padrão certos`, passou,
      `fundo ${r.fundo}; rótulo "${r.rotulo}" ${r.rotCor}; visto ${r.visto}; ícone ${r.icone} ${r.iconeRef}; padrão ${r.padrao || "nenhum"}; contraste ${r.c.toFixed(1)}`);
  }

  // 4. Linhas e marcas: fundo sempre #101114, selo com o nome da linha, texto legível
  for (const linha of ["ele", "ela"]) for (const marca of ["letra", "tinta"]) {
    await t.estado({ linha, marca, mundo: "vida" });
    const r = await js(`(() => {
      const s = document.querySelector('#s4'); const cs = (e) => getComputedStyle(s.querySelector(e));
      const contraste = ${CONTRASTE};
      const selo = s.querySelector('[data-s4-linha]').getBoundingClientRect();
      return { fundo: cs('.s4-palco').backgroundColor, selo: s.querySelector('[data-s4-linha]').textContent, seloTam: [Math.round(selo.width), Math.round(selo.height)],
        italico: cs('.s4-tit em').fontStyle,
        c: Math.min(contraste(cs('.s4-tit').color, cs('.s4-palco').backgroundColor), contraste(cs('.s4-vistos li').color, cs('.s4-palco').backgroundColor), contraste(cs('.s4-rotulo').color, cs('.s4-palco').backgroundColor)),
        larg: document.documentElement.scrollWidth <= innerWidth };
    })()`);
    const nome = linha === "ela" ? "Ela" : "Ele";
    ok(`s4. linha ${linha}, marca ${marca}: fundo tinta, selo "${nome}", contraste ≥ 4,5`,
      r.fundo === "rgb(16, 17, 20)" && r.selo === nome && r.seloTam[0] >= 64 && r.seloTam[1] >= 32 && r.c >= 4.5 && r.larg && (r.italico === "italic") === (linha === "ela"),
      `fundo ${r.fundo}; selo ${r.selo} ${r.seloTam.join("×")}; contraste mínimo ${r.c.toFixed(1)}; itálico ${r.italico}`);
  }
  await t.estado({ linha: "ele", marca: "letra", mundo: "neutro" });

  // 5. Pausar movimento: quadro final de imediato, nada se move, sem o botão Repetir
  await t.estado({ pausa: true });
  await t.recarregar();
  await t.mostrar("#s4 [data-s4-cena]");
  await espera(300);
  const p = await js(`(() => {
    const s = document.querySelector('#s4');
    const an = s.getAnimations ? document.getAnimations().filter((a) => s.contains(a.effect?.target) && a.playState === 'running') : [];
    return { estado: s.querySelector('[data-s4-cena]').dataset.estado, rodando: an.length, botao: s.querySelector('[data-s4-repetir]').getClientRects().length,
      luz: getComputedStyle(s.querySelector('[data-s4-luz]')).opacity, folhas: [...s.querySelectorAll('[data-s4-folha]')].every((f) => getComputedStyle(f).opacity === '1') };
  })()`);
  ok("s4. pausado: quadro final de imediato, luz parada em 50%, sem Repetir", p.estado === "final" && p.rodando === 0 && p.botao === 0 && p.luz === "0.5" && p.folhas, JSON.stringify(p));
  await t.estado({ pausa: false });

  // Celular: cena de cima para baixo, entre 320 e 360 px, vidro em pé, nomes na legenda
  await t.tela(390, 844);
  await t.recarregar();
  const cel = await js(`(() => {
    const s = document.querySelector('#s4'); const r = (e) => s.querySelector(e).getBoundingClientRect();
    const est = [...s.querySelectorAll('.s4-estacoes > li')].map((l) => l.getBoundingClientRect().top);
    const v = r('.s4-vidro-tras');
    return { alt: Math.round(r('.s4-estacoes').height + (r('.s4-fim').bottom - r('.s4-estacoes').bottom)), desce: est[0] < est[1] && est[1] < est[2],
      emPe: v.height > v.width, leg: s.querySelector('.s4-est-1 .s4-leg').innerText.replace(/\\s+/g, ' ').trim(),
      tituloCartao: getComputedStyle(s.querySelector('.s4-cartao-t')).display };
  })()`);
  ok("s4. celular: 3 etapas de cima para baixo, 320 a 360 px, vidro em pé, nomes na legenda", cel.desce && cel.alt >= 320 && cel.alt <= 360 && cel.emPe && /objetivo, tempo e uso atual/.test(cel.leg) && cel.tituloCartao === "none", JSON.stringify(cel));
  await t.mostrar("#s4 [data-s4-cena]");
  await espera(2400);
  const celFim = await js(`document.querySelector('#s4 [data-s4-cena]').dataset.estado`);
  ok("s4. celular: a demonstração termina no quadro final", celFim === "final", celFim);
  await t.tela(1440, 900);
  await t.recarregar();

  // Capturas no quadro final (logs/ver/palco-4-...)
  await t.estado({ pausa: true });
  for (const [largura, linha, mundo] of [[1440, "ele", "neutro"], [1440, "ela", "vida"], [1440, "ele", "cabelo"], [1440, "ela", "sono"],
    [390, "ele", "neutro"], [390, "ela", "vida"], [390, "ele", "cabelo"], [390, "ela", "sono"]]) {
    await t.capturar(4, { largura, linha, mundo, esperar: 300 });
  }
  await t.capturar(4, { largura: 1440, linha: "ela", mundo: "sono", marca: "tinta", esperar: 300 });
  await t.estado({ pausa: false, marca: "letra", mundo: "neutro", linha: "ele" });
  await t.tela(1440, 900);
}
