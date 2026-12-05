// Testes da seção 7 · Confiança. Dono: agente da seção 7.
// Cobre os 5 grupos do contrato (item 8) e mais: os 4 fatos do sigilo visíveis antes de qualquer animação
// e a redoma inteira dentro da área (sem corte) em 1440 e 390.
export default async function s7(t) {
  const { js, ok, espera } = t;

  // Ferramentas que rodam na página
  const AJUDA = `
    window.__s7 = {
      rgb(c) { const m = c.match(/[\\d.]+/g).map(Number); return m.slice(0, 3); },
      lum(c) { return this.rgb(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); },
      contraste(a, b) { const x = this.lum(a), y = this.lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); },
      cs(sel, p) { const e = document.querySelector(sel); return e ? getComputedStyle(e)[p] : null; },
      dentro(a, b, folga = 0) {
        const r = document.querySelector(a).getBoundingClientRect(), c = document.querySelector(b).getBoundingClientRect();
        return { ok: r.top >= c.top + folga - 0.5 && r.bottom <= c.bottom + 0.5 && r.left >= c.left - 0.5 && r.right <= c.right + 0.5,
                 txt: 'peça ' + Math.round(r.top) + '..' + Math.round(r.bottom) + ' em cartão ' + Math.round(c.top) + '..' + Math.round(c.bottom) + ', largura ' + Math.round(r.left) + '..' + Math.round(r.right) + ' em ' + Math.round(c.left) + '..' + Math.round(c.right) };
      },
      ty(sel) { const m = new DOMMatrixReadOnly(getComputedStyle(document.querySelector(sel)).transform); return Math.round(m.m42); },
      visivel(e) { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0.99 && r.height > 0 && r.width > 0; },
    };`;
  const prep = () => js(AJUDA);

  // ---------- 1. Carga em 1440 e 390 ----------
  await t.cargaSecao(7);

  // ---------- 2. Interação principal: fatos à vista, redoma desce uma vez, painel nativo ----------
  await t.tela(1440, 900);
  await js(`window.scrollTo({ top: 0, behavior: 'instant' })`);
  await t.recarregar();
  await prep();
  const antes = await js(`(() => {
    const p = document.querySelector('#s7 [data-s7-peca]');
    const fatos = [...document.querySelectorAll('#s7 .s7-fatos li')];
    return { estado: p.dataset.s7Estado, armada: p.classList.contains('s7-armada'), ty: __s7.ty('#s7 .s7-redoma'),
             fatos: fatos.length, fatosVis: fatos.filter(f => __s7.visivel(f)).length,
             textos: fatos.map(f => f.textContent.trim()) };
  })()`);
  ok("s7. os 4 fatos do sigilo estão visíveis antes de qualquer animação", antes.fatos === 4 && antes.fatosVis === 4 && antes.armada,
    `${antes.fatosVis} de ${antes.fatos} visíveis com a peça ${antes.estado}`);
  ok("s7. os fatos têm o texto da proposta",
    antes.textos.join("|") === ["O médico lê tudo. É ele quem decide.", "A IA organiza suas respostas, separadas do seu cadastro.", "Anúncio não recebe seu tratamento nem suas respostas.", "Sua escolha de assunto fica neste aparelho até você autorizar o envio."].join("|"),
    antes.textos.join(" / "));
  ok("s7. no computador, antes de entrar na tela, a redoma espera 48 px acima", antes.armada && antes.ty === -48, `estado ${antes.estado}, deslocamento ${antes.ty}`);

  await t.mostrar("#s7 .s7-sigilo");
  await espera(1100);
  await prep();
  const depois = await js(`(() => { const p = document.querySelector('#s7 [data-s7-peca]'); return { estado: p.dataset.s7Estado, brilho: p.classList.contains('s7-encaixou'), ty: __s7.ty('#s7 .s7-redoma') }; })()`);
  ok("s7. ao entrar na tela, a redoma desce e encaixa, com brilho", depois.estado === "fechada" && depois.ty === 0 && depois.brilho, `estado ${depois.estado}, deslocamento ${depois.ty}, brilho ${depois.brilho}`);
  const cabe1440 = await js(`__s7.dentro('#s7 .s7-redoma', '#s7 .s7-sigilo', 8)`);
  ok("s7. em 1440, a redoma inteira cabe no cartão (sem corte)", cabe1440.ok, cabe1440.txt);

  await js(`window.scrollTo({ top: 0, behavior: 'instant' })`); await espera(400);
  await t.mostrar("#s7 .s7-sigilo"); await espera(300);
  const volta = await js(`(() => { const p = document.querySelector('#s7 [data-s7-peca]'); return { armada: p.classList.contains('s7-armada'), ty: new DOMMatrixReadOnly(getComputedStyle(p.querySelector('.s7-redoma')).transform).m42 }; })()`);
  ok("s7. rolar para cima e voltar não reabre a redoma", !volta.armada && volta.ty === 0, `armada ${volta.armada}, deslocamento ${volta.ty}`);

  // Teclado: o painel abre com Enter e fecha com Espaço; a redoma fica fora do foco e do leitor de tela
  await js(`document.querySelector('#s7 .s7-acesso summary').focus()`);
  await t.tecla("Enter"); await espera(200);
  const aberto = await js(`document.querySelector('#s7 .s7-acesso').open`);
  const linhas = await js(`[...document.querySelectorAll('#s7 .s7-acesso-lista > div')].map(d => d.querySelector('dt').textContent + ':' + !!d.querySelector('.s7-ex')).join(' | ')`);
  await t.tecla(" "); await espera(200);
  const fechado = await js(`!document.querySelector('#s7 .s7-acesso').open`);
  ok("s7. painel 'Quem pode acessar meus dados?' abre com Enter e fecha com Espaço", aberto && fechado, `aberto ${aberto}, fechou ${fechado}`);
  ok("s7. o painel tem 4 linhas marcadas como exemplo", (linhas.match(/:true/g) || []).length === 4, linhas);
  const a11y = await js(`(() => {
    const p = document.querySelector('#s7 [data-s7-peca]');
    const foc = p.querySelectorAll('a, button, input, [tabindex]').length;
    const tits = [...document.querySelectorAll('#s7 .palco h4, #s7 .palco h5')].map(h => h.tagName + ':' + h.textContent.trim());
    const alvos = [...document.querySelectorAll('#s7 .palco a, #s7 .palco summary')].map(e => Math.round(e.getBoundingClientRect().height));
    return { oculta: p.getAttribute('aria-hidden') === 'true', foc, tits, alvos };
  })()`);
  ok("s7. a redoma fica fora do foco e do leitor de tela", a11y.oculta && a11y.foc === 0, `aria-hidden ${a11y.oculta}, ${a11y.foc} focáveis`);
  ok("s7. título e títulos dos cartões são títulos HTML", a11y.tits.length === 4 && a11y.tits[0] === "H4:Quem decide é o médico. Sempre.", a11y.tits.join(" / "));
  ok("s7. 'Conferir no CFM' e o painel têm alvo de 44 px ou mais", a11y.alvos.every((h) => h >= 44), a11y.alvos.join(", "));

  // ---------- 3. Mundos: só a cápsula e a frase de apoio mudam; nada de cor nem de nome do mundo ----------
  const FRASE = {
    neutro: "Um médico com CRM lê o seu caso e decide. A IA só organiza.",
    cabelo: "O médico investiga a causa da queda antes de indicar tratamento.",
    vida: "Antes de indicar um tratamento, o médico pergunta sobre sua saúde e os remédios que você usa.",
    sono: "O médico avalia o seu sono e a sua rotina antes de indicar tratamento.",
    energia: "Hormônio só com exame que comprove a falta. Nunca para estética.",
    peso: "Sem meta de quilos nem prazo. O médico avalia histórico e exames antes de indicar.",
  };
  const QUADRO = { neutro: 0, cabelo: 1, vida: 2, sono: 3, energia: 4, peso: 5 };
  let base = null;
  const fontes = new Set();
  for (const mundo of ["neutro", "cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ mundo });
    await prep();
    const r = await js(`(() => {
      const aceito = (document.documentElement.dataset.mundo || 'neutro') === ${JSON.stringify(mundo)};
      const vis = [...document.querySelectorAll('#s7 [data-s7-mundo]')].filter(e => __s7.visivel(e)).map(e => e.textContent.trim());
      const img = document.querySelector('#s7 .s7-cap img');
      const q = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / (img.getBoundingClientRect().width / 6));
      const cores = ['.s7-palco', '.s7-medico', '.s7-limites', '.s7-sigilo'].map(s => __s7.cs('#s7 ' + s, 'backgroundColor')).join(',');
      const txt = document.querySelector('#s7 .palco').innerText;
      const nomes = ['Cabelo', 'Vida sexual', 'Sono e mente', 'Energia', 'Peso'].filter(n => txt.includes(n));
      const peca = document.querySelector('#s7 [data-s7-peca]').dataset.s7Estado;
      const selos = [...document.querySelectorAll('#s7 .palco .selo-breve, #s7 .palco [data-cta]')].length;
      return { aceito, vis, q, cores, nomes, peca, selos, src: img.currentSrc.split('/').pop() };
    })()`);
    if (!base) base = r.cores;
    fontes.add(r.src);
    const esperadas = [FRASE[mundo], ...(mundo === "sono" ? ["Precisa conversar agora? CVV 188."] : [])];
    ok(`s7. ${mundo}: frase de apoio e linhas extras certas`, JSON.stringify(r.vis.sort()) === JSON.stringify(esperadas.sort()), r.vis.join(" / "));
    ok(`s7. ${mundo}: a cápsula mostra o quadro do mundo`, r.q === QUADRO[mundo], `quadro ${r.q}`);
    ok(`s7. ${mundo}: a seção não muda de cor e não escreve o nome do assunto`, r.cores === base && r.nomes.length === 0, `${r.cores}${r.nomes.length ? "; nomes: " + r.nomes.join(", ") : ""}`);
    ok(`s7. ${mundo}: a redoma segue fechada`, r.peca === "fechada", r.peca);
    ok(`s7. ${mundo}: mundo aceito e sem selo "Em breve" nem botão de avaliação na seção`, r.aceito && r.selos === 0, `aceito ${r.aceito}, ${r.selos} selos/botões`);
  }

  // Mundos "Em breve": a redoma inteira cabe também com a cápsula deles, em 1440 e 390
  for (const [largura, alto] of [[1440, 900], [390, 844]]) {
    await t.tela(largura, alto);
    for (const mundo of ["energia", "peso"]) {
      await t.estado({ mundo });
      await t.mostrar("#s7 .s7-sigilo"); await espera(largura > 900 ? 900 : 300);
      await prep();
      const c = await js(`__s7.dentro('#s7 .s7-redoma', '#s7 .s7-sigilo', ${largura > 900 ? 8 : 0})`);
      const cap = await js(`__s7.dentro('#s7 .s7-cap', '#s7 .s7-redoma', 0)`);
      ok(`s7. ${largura}, ${mundo}: a redoma inteira cabe no cartão e a cápsula fica sob ela`, c.ok && cap.ok, c.txt + "; cápsula: " + cap.txt);
    }
  }
  await t.tela(1440, 900);

  // Palavras proibidas dos dois mundos (item 4). Única exceção: a frase de Peso, que nega meta, quilos e prazo.
  const proibidas = await js(`(() => {
    const exc = ${JSON.stringify(FRASE.peso)};
    const html = document.querySelector('#s7').outerHTML.split(exc).join(' ');
    const txt = new DOMParser().parseFromString(html, 'text/html').body.textContent;
    const lista = ['testosterona', 'reposição', 'TRT', 'menopausa', 'performance', 'anti-idade', 'ganho de massa', 'libido', 'disposição de jovem',
                   'quilos', 'meta', 'prazo', 'emagrecer', 'secar', 'caneta', 'injeção'];
    const achou = lista.filter(p => new RegExp('(^|[^\\\\p{L}])' + p + '($|[^\\\\p{L}])', p === 'TRT' ? 'u' : 'iu').test(txt));
    return achou;
  })()`);
  ok("s7. nenhuma palavra proibida de Energia ou Peso (fora a frase de Peso)", proibidas.length === 0, proibidas.join(", ") || "nenhuma");
  const fonte = [...fontes][0] || "";
  ok("s7. a cápsula usa uma prancha única: o arquivo pedido é o mesmo em qualquer mundo", fontes.size === 1 && !/m[1-5]|cabelo|vida|sono/.test(fonte), [...fontes].join(", "));

  // ---------- 4. Ele e Ela: superfície escura, cadeado e contraste ----------
  const ESP = {
    ele: ["rgb(16, 17, 20)", "rgb(255, 255, 255)", "rgb(242, 244, 247)"],
    ela: ["rgb(16, 17, 20)", "rgb(255, 255, 255)", "rgb(242, 244, 247)"],
  };
  for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, mundo: linha === "ele" ? "cabelo" : "vida" });
    await prep();
    const r = await js(`(() => {
      const sig = __s7.cs('#s7 .s7-sigilo', 'backgroundColor');
      const cad = __s7.cs('#s7 .s7-cadeado', 'color'), cadF = __s7.cs('#s7 .s7-cadeado', 'backgroundColor');
      const med = __s7.cs('#s7 .s7-medico', 'backgroundColor');
      const pares = [
        ['fatos', __s7.cs('#s7 .s7-fatos li', 'color'), sig],
        ['título do sigilo', __s7.cs('#s7 .s7-sigilo .s7-sub', 'color'), sig],
        ['painel', __s7.cs('#s7 .s7-acesso summary', 'color'), sig],
        ['apoio', __s7.cs('#s7 .s7-cfm', 'color'), med],
        ['limites', __s7.cs('#s7 .s7-naos li', 'color'), __s7.cs('#s7 .s7-limites', 'backgroundColor')],
        ['título', __s7.cs('#s7 .s7-titulo', 'color'), __s7.cs('#s7 .s7-palco', 'backgroundColor')],
      ].map(([n, a, b]) => [n, Math.round(__s7.contraste(a, b) * 10) / 10]);
      const tit = getComputedStyle(document.querySelector('#s7 .s7-titulo'));
      return { sig, cad, med, cadC: Math.round(__s7.contraste(cad, cadF) * 10) / 10, pares, fonte: tit.fontWeight + '/' + tit.fontStretch };
    })()`);
    const [eSig, eCad, eMed] = ESP[linha];
    ok(`s7. ${linha}: sigilo, cadeado e cartão do médico nas cores da linha`, r.sig === eSig && r.cad === eCad && r.med === eMed, `sigilo ${r.sig}, cadeado ${r.cad}, médico ${r.med}, título ${r.fonte}`);
    const fracos = r.pares.filter(([, c]) => c < 4.5);
    ok(`s7. ${linha}: texto com contraste de 4,5 ou mais e cadeado com 3 ou mais`, !fracos.length && r.cadC >= 3, `${r.pares.map(([n, c]) => n + " " + c).join(", ")}; cadeado ${r.cadC}`);
  }
  await t.estado({ linha: "ele", mundo: "neutro" });

  // ---------- 5. Pausar movimento: a peça nasce fechada e nada se move ----------
  await t.estado({ pausa: true });
  await t.recarregar();
  await prep();
  const pausa0 = await js(`(() => { const p = document.querySelector('#s7 [data-s7-peca]'); return { estado: p.dataset.s7Estado, ty: __s7.ty('#s7 .s7-redoma') }; })()`);
  await t.mostrar("#s7 .s7-sigilo"); await espera(900);
  const pausa1 = await js(`(() => { const p = document.querySelector('#s7 [data-s7-peca]'); const b = getComputedStyle(p.querySelector('.s7-brilho')); return { brilho: p.classList.contains('s7-encaixou'), anim: b.animationName, op: b.opacity, ty: new DOMMatrixReadOnly(getComputedStyle(p.querySelector('.s7-redoma')).transform).m42 }; })()`);
  ok("s7. com 'Pausar movimento', a redoma já nasce fechada e não há brilho", pausa0.estado === "fechada" && pausa0.ty === 0 && !pausa1.brilho && pausa1.ty === 0 && pausa1.op === "0",
    `início ${pausa0.estado} ${pausa0.ty}; depois brilho ${pausa1.brilho}, opacidade ${pausa1.op}, deslocamento ${pausa1.ty}`);
  // Pausar no meio: arma sem pausa, pausa antes de ver, e a peça fecha na hora
  await t.estado({ pausa: false });
  await js(`window.scrollTo({ top: 0, behavior: 'instant' })`);
  await t.recarregar();
  const armadaAntes = await js(`document.querySelector('#s7 [data-s7-peca]').dataset.s7Estado`);
  await t.estado({ pausa: true });
  const meio = await js(`document.querySelector('#s7 [data-s7-peca]').dataset.s7Estado`);
  ok("s7. pausar com a redoma ainda armada fecha a peça na hora", armadaAntes === "armada" && meio === "fechada", `${armadaAntes} → ${meio}`);
  await t.estado({ pausa: false });

  // ---------- Celular: sem animação, crachá deitado, peça de ~176 px inteira ----------
  await t.tela(390, 844);
  await t.recarregar();
  await prep();
  const cel = await js(`(() => {
    const p = document.querySelector('#s7 [data-s7-peca]');
    const ordem = [...document.querySelectorAll('#s7 .s7-sigilo .s7-sub, #s7 .s7-fatos, #s7 .s7-acesso, #s7 .s7-peca')].map(e => Math.round(e.getBoundingClientRect().top));
    return { estado: p.dataset.s7Estado, altura: Math.round(p.getBoundingClientRect().height), cracha: Math.round(document.querySelector('#s7 .s7-cracha').getBoundingClientRect().height),
             ordem: ordem.every((v, i, a) => !i || v >= a[i - 1]) };
  })()`);
  ok("s7. em 390, a peça nasce fechada, com cerca de 176 px, depois do texto do sigilo", cel.estado === "fechada" && Math.abs(cel.altura - 176) <= 8 && cel.ordem, `estado ${cel.estado}, ${cel.altura} px, ordem ${cel.ordem}`);
  ok("s7. em 390, o crachá fica deitado, com cerca de 200 px de altura ou menos", cel.cracha <= 220, `${cel.cracha} px`);
  await t.mostrar("#s7 .s7-peca"); await espera(300);
  const cabe390 = await js(`__s7.dentro('#s7 .s7-redoma', '#s7 .s7-sigilo', 0)`);
  ok("s7. em 390, a redoma inteira cabe no cartão (sem corte)", cabe390.ok, cabe390.txt);

  // ---------- Capturas para olhar (logs/ver/palco-7-...) ----------
  await t.tela(1440, 900);
  await t.recarregar();
  for (const [largura, linha, mundo] of [
    [1440, "ele", "neutro"], [1440, "ele", "cabelo"], [1440, "ela", "vida"], [1440, "ele", "sono"],
    [390, "ele", "neutro"], [390, "ele", "cabelo"], [390, "ela", "vida"], [390, "ela", "sono"],
    [1440, "ele", "energia"], [1440, "ela", "peso"], [390, "ele", "energia"], [390, "ela", "peso"],
  ]) await t.capturar(7, { largura, linha, mundo });
  await t.estado({ linha: "ele", mundo: "neutro" });
  await t.tela(1440, 900);
}
