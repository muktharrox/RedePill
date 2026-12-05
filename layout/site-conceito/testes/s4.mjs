// Testes da seção 4 · IA e médico. Dono: agente da seção 4. Grupos do item 8 do contrato, mais a gaveta por teclado.
const CONTRASTE = `(() => {
  const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(Number).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  return (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
})()`;

export default async function s4(t) {
  const { js, ok, espera } = t;

  // 1. Carga em 1440 e em 390
  await t.cargaSecao(4);

  // Estrutura: lista de 3 etapas, cópias escondidas do leitor de tela, vidro carregado.
  // As peças são loading="lazy": na página inteira a seção fica longe do topo, então rola até ela antes de conferir (passe final 29/11)
  await t.mostrar("#s4 .palco"); await espera(800);
  const est = await js(`(() => {
    const s = document.querySelector('#s4');
    const li = [...s.querySelectorAll('.s4-estacoes > li')].map((l) => l.querySelector('.s4-leg').textContent.replace(/\\s+/g, ' ').trim());
    return { li, ol: s.querySelector('.s4-estacoes').tagName, voo: s.querySelector('[data-s4-voo]').getAttribute('aria-hidden'),
      pecas: [...s.querySelectorAll('.s4-cena img')].map((i) => [i.getAttribute('src'), i.complete && i.naturalWidth > 0, i.loading, i.closest('[aria-hidden="true"]') !== null || i.alt === '']),
      tit: s.querySelector('.s4-tit').textContent.replace(/\\s+/g, ' ').trim(),
      faixa: s.querySelector('.s4-faixa').textContent.trim(),
      cracha: s.querySelector('.s4-cracha').textContent.replace(/\\s+/g, ' ').trim() };
  })()`);
  ok("s4. cena é lista ordenada de 3 etapas", est.ol === "OL" && est.li.length === 3 && /^1 ?Suas respostas/.test(est.li[0]) && /^2 ?A IA organiza/.test(est.li[1]) && /^3 ?O médico decide/.test(est.li[2]), est.li.join(" | "));
  ok("s4. cópias que voam ficam escondidas do leitor de tela", est.voo === "true");
  const fontes = [...new Set(est.pecas.map((p) => p[0]))].sort();
  ok("s4. as 4 peças 3D (cartão, vidro, crachá, pilha) carregam, com loading lazy e sem texto alternativo",
    fontes.join() === "midia/s4-cartao.webp,midia/s4-cracha.webp,midia/s4-pilha.webp,midia/s4-vidro.webp" && est.pecas.every((p) => p[1] && p[2] === "lazy" && p[3]),
    `${est.pecas.length} imagens: ${fontes.join(", ")}; ${est.pecas.filter((p) => !p[1]).length} sem carregar`);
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
      orig: [...s.querySelectorAll('[data-s4-original]')].map((o) => getComputedStyle(o).opacity),
      dentro: [...s.querySelectorAll('.s4-dentro .s4-copia')].map((f) => getComputedStyle(f).opacity),
      voo: [...s.querySelectorAll('[data-s4-voo] .s4-copia')].map((f) => getComputedStyle(f).opacity),
      fim: getComputedStyle(s.querySelector('[data-s4-fim]')).opacity };
  })()`);
  ok("s4. a demonstração dispara ao ver a cena", antes === "inicio" && meio.estado === "voando" && meio.n >= 4, `antes ${antes}, durante ${meio.estado}, ${meio.n} animações`);
  ok("s4. só transform e opacity se movem", meio.props.length > 0 && meio.props.every((p) => p === "transform" || p === "opacity"), meio.props.join(", "));
  ok("s4. quadro final: originais inteiros, dois cartões parados no vidro, cópias pousadas, legenda visível",
    fim.estado === "final" && fim.orig.every((o) => o === "1") && fim.dentro.length === 2 && fim.dentro.every((o) => o === "1") && fim.voo.every((o) => o === "0") && fim.fim === "1", JSON.stringify(fim));
  const geo = await js(`(() => {
    const s = document.querySelector('#s4'); const r = (e) => s.querySelector(e).getBoundingClientRect();
    const c = r('.s4-cracha'), z = r('.s4-pilha'), b = r('[data-s4-repetir]'), e = r('.s4-estacoes'), v = r('.s4-vidro-tras'), cena = r('[data-s4-cena]');
    return { encosta: z.top < c.bottom && z.top > c.top + c.height / 2, acima: b.bottom <= e.top, vidro: [Math.round(v.width), Math.round(v.height)], terco: v.width / cena.width };
  })()`);
  ok("s4. crachá pousado sobre a pilha e Repetir acima da cena", geo.encosta && geo.acima);
  ok("s4. vidro é a peça central: cerca de um terço da cena", geo.vidro[0] >= 420 && geo.vidro[1] >= 210 && geo.terco >= 0.33, `${geo.vidro.join(" × ")}, ${(geo.terco * 100).toFixed(0)}% da largura`);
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
    energia: { cor: "rgb(255, 183, 3)", nome: "ENERGIA", apoio: "Você conta como anda a sua energia. O médico lê tudo e decide.", icone: "block", padrao: "s4-p-energia", ref: "#i-m4", breve: true },
    peso: { cor: "rgb(18, 181, 166)", nome: "PESO", apoio: "Você conta o que mudou. O médico lê tudo e decide.", icone: "block", padrao: "s4-p-peso", ref: "#i-m5", breve: true },
  };
  for (const mundo of ["cabelo", "vida", "sono", "energia", "peso", "neutro"]) {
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
        c: contraste(cs('.s4-rotulo').color, cs('.s4-palco').backgroundColor),
        cv: contraste(cs('.s4-visto').backgroundColor, cs('.s4-palco').backgroundColor),
        mundoHtml: document.documentElement.dataset.mundo, disp: document.documentElement.dataset.disponivel || '',
        breve: s.querySelector('[data-s4-breve]').getClientRects().length > 0 && s.querySelector('[data-s4-breve]').textContent.trim() === 'Em breve',
        umaLinha: Math.abs(s.querySelector('.s4-selos').getBoundingClientRect().top - rot.getBoundingClientRect().top) < 12 && rot.getClientRects().length === 1 && rot.getBoundingClientRect().height < 30,
        luz: getComputedStyle(s.querySelector('.s4-luz-in')).backgroundImage };
    })()`);
    const e = ESPERA[mundo];
    ok(`s4. mundo ${mundo}: aceito, selo "Em breve" ${e.breve ? "visível" : "ausente"}, contraste do visto ≥ 4,5`,
      r.mundoHtml === mundo && r.breve === !!e.breve && r.disp === (e.breve ? "nao" : "sim") && r.cv >= 4.5 && (!e.ref || r.iconeRef === e.ref),
      `data-mundo ${r.mundoHtml}; data-disponivel ${r.disp}; selo ${r.breve}; contraste do visto ${r.cv.toFixed(1)}; ícone ${r.iconeRef}`);
    const passou = r.fundo === "rgb(16, 17, 20)" && r.rotCor === e.cor && r.visto === e.cor && r.icone === e.icone && r.padrao === e.padrao
      && (e.nome ? r.rotulo.endsWith(e.nome) : r.rotulo === "TECNOLOGIA COM REGRA")
      && (e.apoio ? r.apoio.includes(e.apoio) : r.apoio === "") && r.tit === "A IA organiza. O médico decide." && r.c >= 4.5;
    ok(`s4. mundo ${mundo}: fundo tinta, cor ${e.cor} na luz/vistos/rótulo, apoio e padrão certos`, passou,
      `fundo ${r.fundo}; rótulo "${r.rotulo}" ${r.rotCor}; visto ${r.visto}; ícone ${r.icone} ${r.iconeRef}; padrão ${r.padrao || "nenhum"}; contraste ${r.c.toFixed(1)}`);
    const corLuz = (mundo === "sono" ? "rgb(122, 92, 255)" : e.cor);
    ok(`s4. mundo ${mundo}: luz do vidro na cor do mundo e rótulo com os selos na mesma linha em 1440`, r.luz.includes(corLuz) && r.umaLinha, `luz ${r.luz.slice(0, 90)}…; uma linha ${r.umaLinha}`);
  }

  // Gesto da luz de Energia (sobe em diagonal) e de Peso (velocidade constante), trajetória e tempo dos cartões iguais
  for (const mundo of ["energia", "peso"]) {
    await t.estado({ mundo });
    await t.mostrar("#s4 [data-s4-cena]");
    await t.cliqueEm("#s4 [data-s4-repetir]");
    await espera(300);
    const g = await js(`(() => {
      const s = document.querySelector('#s4');
      const a = s.querySelector('[data-s4-luz]').getAnimations()[0];
      const k = a ? a.effect.getKeyframes() : [];
      const cop = s.querySelector('[data-s4-voo] .s4-copia').getAnimations()[0];
      return { easing: a ? a.effect.getTiming().easing : '', dur: a ? a.effect.getTiming().duration : 0, t0: k[0] ? k[0].transform : '',
        copia: cop ? cop.effect.getTiming().duration : 0 };
    })()`);
    const certo = mundo === "energia" ? /translate\(-?[\d.]+%, ?[1-9][\d.]*%\)/.test(g.t0) && g.easing === "ease-in-out" : /translateX\(-40%\)/.test(g.t0) && g.easing === "linear";
    ok(`s4. mundo ${mundo}: gesto da luz próprio, 2 s, voo dos cartões em 1,6 s`, certo && g.dur === 2000 && g.copia === 1600, JSON.stringify(g));
    await espera(2200);
  }
  await t.estado({ mundo: "neutro" });

  // Palavras proibidas dos mundos Energia e Peso (item 4 do documento) ausentes da seção
  const html4 = await js(`document.querySelector('#s4').innerHTML.toLowerCase()`);
  const proibidas = ["testosterona", "reposição", "trt", "menopausa", "performance", "anti-idade", "ganho de massa", "libido", "disposição de jovem",
    "quilos", "kg", "meta", "prazo", "emagrecer", "secar", "caneta", "injeção", "balança", "fita métrica"];
  const achadas = proibidas.filter((w) => new RegExp(`(^|[^a-zà-ú])${w}([^a-zà-ú]|$)`).test(html4));
  ok("s4. nenhuma palavra proibida de Energia e Peso", achadas.length === 0, achadas.join(", "));

  // 4. Ele e Ela: fundo sempre #101114, selo com o nome da linha, texto legível
  for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, mundo: "vida" });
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
    ok(`s4. linha ${linha}: fundo tinta, selo "${nome}", contraste ≥ 4,5`,
      r.fundo === "rgb(16, 17, 20)" && r.selo === nome && r.seloTam[0] >= 64 && r.seloTam[1] >= 32 && r.c >= 4.5 && r.larg && (r.italico === "italic") === (linha === "ela"),
      `fundo ${r.fundo}; selo ${r.selo} ${r.seloTam.join("×")}; contraste mínimo ${r.c.toFixed(1)}; itálico ${r.italico}`);
  }
  await t.estado({ linha: "ele", mundo: "neutro" });

  // 5. Pausar movimento: quadro final de imediato, nada se move, sem o botão Repetir
  await t.estado({ pausa: true });
  await t.recarregar();
  await t.mostrar("#s4 [data-s4-cena]");
  await espera(300);
  const p = await js(`(() => {
    const s = document.querySelector('#s4');
    const an = s.getAnimations ? document.getAnimations().filter((a) => s.contains(a.effect?.target) && a.playState === 'running') : [];
    return { estado: s.querySelector('[data-s4-cena]').dataset.estado, rodando: an.length, botao: s.querySelector('[data-s4-repetir]').getClientRects().length,
      neutro: document.documentElement.dataset.mundo === 'neutro', luz: getComputedStyle(s.querySelector('[data-s4-luz]')).opacity, dentro: [...s.querySelectorAll('.s4-dentro .s4-copia')].every((f) => getComputedStyle(f).opacity === '1') };
  })()`);
  ok("s4. pausado: quadro final de imediato, dois cartões parados no vidro, luz parada em 85%, sem Repetir", p.estado === "final" && p.rodando === 0 && p.botao === 0 && p.luz === (p.neutro ? "1" : "0.85") /* passe final 29/11: luz do neutro mais forte, como na imagem A */ && p.dentro, JSON.stringify(p));
  await t.estado({ pausa: false });

  // Celular: cena de cima para baixo, entre 340 e 420 px, vidro em pé, nomes na legenda, rótulo arrumado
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
  await t.estado({ mundo: "energia" });
  const rot390 = await js(`(() => {
    const s = document.querySelector('#s4'); const r = (e) => s.querySelector(e).getBoundingClientRect();
    const a = r('.s4-rotulo'), m = r('[data-s4-mundo]'), l = r('[data-s4-linha]'), b = r('[data-s4-breve]');
    return { mundoEmbaixo: m.top >= a.top + 14 && Math.abs(m.left - a.left) < 2, selosJuntos: Math.abs(l.top - b.top) < 4 && l.top >= a.bottom, alinhados: Math.abs(l.left - a.left) < 2 };
  })()`);
  await t.estado({ mundo: "neutro" });
  ok("s4. celular: 3 etapas de cima para baixo, 340 a 420 px, vidro em pé, nomes na legenda", cel.desce && cel.alt >= 340 && cel.alt <= 420 && cel.emPe && /objetivo, tempo e uso atual/.test(cel.leg) && cel.tituloCartao === "none", JSON.stringify(cel));
  ok("s4. celular, Energia: nome do mundo na 2ª linha do rótulo, selos juntos e alinhados embaixo", rot390.mundoEmbaixo && rot390.selosJuntos && rot390.alinhados, JSON.stringify(rot390));
  await t.mostrar("#s4 [data-s4-cena]");
  await espera(2400);
  const celFim = await js(`document.querySelector('#s4 [data-s4-cena]').dataset.estado`);
  ok("s4. celular: a demonstração termina no quadro final", celFim === "final", celFim);
  await t.tela(1440, 900);
  await t.recarregar();

  // Capturas no quadro final (logs/ver/palco-4-...)
  await t.estado({ pausa: true });
  for (const [largura, linha, mundo] of [[1440, "ele", "neutro"], [1440, "ela", "vida"], [1440, "ele", "cabelo"], [1440, "ela", "sono"],
    [1440, "ele", "energia"], [1440, "ela", "peso"],
    [390, "ele", "neutro"], [390, "ela", "vida"], [390, "ele", "cabelo"], [390, "ela", "sono"], [390, "ele", "energia"], [390, "ela", "peso"]]) {
    await t.capturar(4, { largura, linha, mundo, esperar: 300 });
  }
  // Uma captura no meio do voo (1440, neutro, Ele)
  await t.estado({ pausa: false, mundo: "neutro", linha: "ele" });
  await t.tela(1440, 900);
  await t.recarregar();
  await t.mostrar("#s4 .palco");
  await espera(2600);
  await t.cliqueEm("#s4 [data-s4-repetir]");
  await espera(720);
  await js(`(() => { let s = document.getElementById('cap-estilo'); if (!s) { s = document.createElement('style'); s.id = 'cap-estilo'; s.textContent = '.cabecalho, .aviso, .pular, .troca { visibility: hidden !important; }'; document.head.append(s); } })()`);
  const pv = await js(`(() => { const r = document.querySelector('#s4 .palco').getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, width: r.width, height: r.height }; })()`);
  await t.foto("palco-4-1440-ele-neutro-voo.png", pv);
  await js(`document.getElementById('cap-estilo')?.remove()`);
  await espera(2000);
}
