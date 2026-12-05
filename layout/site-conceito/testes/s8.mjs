// Testes da seção 8 · Fechamento. Dono: agente da seção 8.
// Cobre os 5 grupos do contrato (item 8), mais a sanfona por teclado e dúvidas/rodapé idênticos nos 6 estados de mundo.
// Energia e Peso (revisao/MUNDOS-ENERGIA-PESO.md, item 5): cor, título, cápsula única, selo, botão trocado e de volta, contraste, palavras proibidas.
export default async function s8(t) {
  const { js, espera, ok } = t;

  // Funções de apoio dentro da página (contraste WCAG e estado da arte)
  const AJUDA = `(() => {
    if (window.__s8) return;
    const rgb = (c) => (c.match(/[\\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);
    const lum = (c) => { const v = rgb(c).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
    const cs = (sel) => getComputedStyle(document.querySelector(sel));
    const visiveis = () => [...document.querySelectorAll('#s8 .s8-cap')].filter((c) => { const s = getComputedStyle(c); return s.visibility === 'visible' && Number(s.opacity) > 0.5; }).map((c) => c.dataset.m);
    const animacoes = () => document.querySelector('#s8').getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length;
    window.__s8 = { contraste, cs, visiveis, animacoes };
  })()`;
  const ajuda = () => js(AJUDA);

  // ---------- 1. Carga em 1440 e 390 ----------
  await t.cargaSecao(8);
  await ajuda();

  // Textos que saíram e títulos com nível
  const txt = await js(`(() => { const s = document.querySelector('#s8 .palco').innerText; return {
    proibido: ['Leva 3 minutos', '3 minutos', '1 clique', 'todo mês', 'Fale com um médico'].filter((p) => s.includes(p)),
    h2: [...document.querySelectorAll('#s8 .palco h2')].map((h) => h.textContent.trim()),
    h3: document.querySelectorAll('#s8 .s8-sanfona h3 > button').length,
    comprimido: document.querySelectorAll('#s8 .s8-rodape svg, #s8 .s8-rodape .pilula').length,
    rodape: [...document.querySelectorAll('#s8 .s8-rodape li')].map((l) => l.textContent.trim()) }; })()`);
  ok("s8. sem textos que saíram ('Leva 3 minutos', '1 clique'...)", txt.proibido.length === 0, txt.proibido.join(", "));
  ok("s8. 'Dúvidas' e a chamada são h2; as 4 perguntas são h3", txt.h2.length === 2 && txt.h2[0] === "Dúvidas" && txt.h3 === 4, `h2: ${txt.h2.join(" | ")}; h3: ${txt.h3}`);
  const ITENS = ["RedePill", "Razão social e CNPJ", "Endereço · CRM da empresa", "Diretor técnico · Médico: nome e CRM/UF",
    "Remédio não incluído. A receita depende da avaliação do médico.", "Para maiores de 18 anos.", "Emergência: ligue 192",
    "Apoio emocional · CVV 188", "Atendimento e encarregado de dados", "Termos de uso", "Privacidade", "Preferências de cookies"];
  const faltam = ITENS.filter((i) => !txt.rodape.includes(i));
  ok("s8. rodapé com os 12 itens legais, sem ícone de comprimido", faltam.length === 0 && txt.comprimido === 0, faltam.length ? "faltam: " + faltam.join(", ") : `${txt.rodape.length} itens`);

  // ---------- 2. Interação principal: sanfona ----------
  const sanfona = () => js(`[...document.querySelectorAll('#s8 .s8-q')].map((b) => { const p = document.getElementById(b.getAttribute('aria-controls')); return { exp: b.getAttribute('aria-expanded'), hidden: p.hidden, alt: Math.round(p.getBoundingClientRect().height), menos: getComputedStyle(b.querySelector('.s8-ic'), '::after').transform }; })`);
  let sf = await sanfona();
  ok("s8. sanfona começa com só a 1ª aberta; painéis fechados têm hidden",
    sf[0].exp === "true" && !sf[0].hidden && sf.slice(1).every((x) => x.exp === "false" && x.hidden && x.alt === 0),
    sf.map((x) => `${x.exp}/${x.hidden ? "hidden" : "visível"}`).join(" "));
  await t.cliqueEm("#s8 #s8-q2"); await espera(600);
  sf = await sanfona();
  ok("s8. clicar abre a 2ª e a 1ª continua aberta (várias abertas)", sf[1].exp === "true" && !sf[1].hidden && sf[1].alt > 20 && sf[0].exp === "true", `2ª ${sf[1].exp}, ${sf[1].alt}px; 1ª ${sf[0].exp}`);
  ok("s8. o ícone vira '−' quando aberta e '+' quando fechada", sf[1].menos !== sf[2].menos, `aberta ${sf[1].menos} · fechada ${sf[2].menos}`);
  await t.cliqueEm("#s8 #s8-q2"); await espera(500);
  sf = await sanfona();
  ok("s8. clicar de novo fecha e põe hidden", sf[1].exp === "false" && sf[1].hidden, `${sf[1].exp}/${sf[1].hidden}`);

  // Sanfona por teclado: Enter abre, Espaço fecha, o foco fica na pergunta
  await t.mostrar("#s8 #s8-q3");
  await js(`document.querySelector('#s8 #s8-q3').focus()`);
  await t.tecla("Enter"); await espera(600);
  const kb1 = await js(`({ exp: document.querySelector('#s8-q3').getAttribute('aria-expanded'), hidden: document.querySelector('#s8-r3').hidden, foco: document.activeElement.id })`);
  await t.tecla(" "); await espera(500);
  const kb2 = await js(`({ exp: document.querySelector('#s8-q3').getAttribute('aria-expanded'), hidden: document.querySelector('#s8-r3').hidden, foco: document.activeElement.id })`);
  ok("s8. sanfona por teclado (Enter abre, Espaço fecha, foco fica na pergunta)",
    kb1.exp === "true" && !kb1.hidden && kb2.exp === "false" && kb2.hidden && kb1.foco === "s8-q3" && kb2.foco === "s8-q3",
    `Enter: ${kb1.exp}, foco ${kb1.foco}; Espaço: ${kb2.exp}, foco ${kb2.foco}`);

  // Ordem do Tab e foco visível de 3 px: última pergunta → pílula do mundo → botão final
  await js(`document.querySelector('#s8 #s8-q4').focus()`);
  await t.tecla("Tab"); await espera(150);
  const tab1 = await js(`({ pilula: document.activeElement.matches('#s8 .pilula-mundo'), contorno: getComputedStyle(document.activeElement).outlineWidth, vis: document.activeElement.matches(':focus-visible') })`);
  await t.tecla("Tab"); await espera(150);
  const tab2 = await js(`({ btn: document.activeElement.matches('#s8 .s8-btn'), contorno: getComputedStyle(document.activeElement).outlineWidth, estilo: getComputedStyle(document.activeElement).outlineStyle })`);
  ok("s8. Tab: perguntas → pílula do mundo → botão final, com foco visível de 3 px",
    tab1.pilula && tab2.btn && tab1.contorno === "3px" && tab2.contorno === "3px" && tab2.estilo !== "none",
    `pílula ${tab1.pilula} (${tab1.contorno}), botão ${tab2.btn} (${tab2.contorno} ${tab2.estilo})`);
  await js(`document.activeElement.blur()`);

  // ---------- 3. Mundos ----------
  const ESPERADO = {
    neutro: { tit: "Comece pela avaliação.", apoio: "Você começa por um questionário, antes da consulta online com médico.", fundo: "rgb(35, 64, 255)", caps: 5, btn: "rgb(200, 240, 49)" },
    cabelo: { tit: "Cabelo: comece pela avaliação.", apoio: "Conte no questionário há quanto tempo você notou a mudança.", fundo: "rgb(45, 190, 96)", caps: 1, btn: "rgb(16, 17, 20)" },
    vida: { tit: "Comece pela avaliação, com sigilo.", apoio: "Responda no seu tempo, antes da consulta online com médico.", fundo: "rgb(255, 77, 109)", caps: 1, btn: "rgb(16, 17, 20)" },
    sono: { tit: "Sono e mente: comece pela avaliação.", apoio: "Conte como estão suas noites e seus dias.", fundo: "rgb(80, 53, 198)", caps: 1, btn: "rgb(255, 255, 255)" },
    energia: { tit: "Energia e hormônios chega em breve.", apoio: "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente.", fundo: "rgb(255, 183, 3)", caps: 1, btn: "rgb(16, 17, 20)" },
    peso: { tit: "Peso chega em breve.", apoio: "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente.", fundo: "rgb(18, 181, 166)", caps: 1, btn: "rgb(16, 17, 20)" },
  };
  const BREVE = ["energia", "peso"];
  const PROIBIDAS = ["testosterona", "reposição", "trt", "menopausa", "performance", "anti-idade", "ganho de massa", "libido", "disposição de jovem",
    "quilos", "meta", "prazo", "emagrecer", "secar", "caneta", "injeção"];
  const proibidasNaSecao = () => js(`(() => { const s = document.querySelector('#s8');
    const txt = (s.innerText + ' ' + [...s.querySelectorAll('[aria-label],[alt],[title]')].map((e) => [e.getAttribute('aria-label'), e.getAttribute('alt'), e.getAttribute('title')].join(' ')).join(' ')).toLowerCase();
    const palavras = new Set(txt.match(/[\\p{L}-]+/gu) || []);
    return ${JSON.stringify(PROIBIDAS)}.filter((p) => p.includes(' ') ? txt.includes(p) : palavras.has(p)); })()`);
  const fixo = () => js(`(() => { const d = document.querySelector('#s8 .s8-duvidas'), r = document.querySelector('#s8 .s8-rodape');
    return JSON.stringify([d.innerText, r.innerText, getComputedStyle(d).backgroundColor, getComputedStyle(r).backgroundColor, Math.round(d.getBoundingClientRect().height), Math.round(r.getBoundingClientRect().height)]); })()`);
  await t.mostrar("#s8 .s8-faixa");
  const fixos = {};
  for (const m of ["cabelo", "vida", "sono", "energia", "peso", "neutro"]) {
    const antes = await js(`({ y: Math.round(document.querySelector('#s8 .s8-faixa').getBoundingClientRect().top), foco: document.activeElement === document.body })`);
    await t.estado({ mundo: m }); await espera(300);
    const r = await js(`(() => { const s8 = window.__s8, b = document.querySelector('#s8 .s8-btn'), cap = document.querySelector('#s8 .s8-cap[data-m="${m}"]');
      return { tit: document.querySelector('#s8 .s8-tit').textContent, apoio: document.querySelector('#s8 .s8-apoio').textContent,
        fundo: s8.cs('#s8 .s8-faixa').backgroundColor, btn: getComputedStyle(b).backgroundColor, btnMundo: b.classList.contains('btn-mundo'),
        caps: s8.visiveis(), alt: cap ? Math.round(cap.getBoundingClientRect().height) : 0, y: Math.round(document.querySelector('#s8 .s8-faixa').getBoundingClientRect().top),
        pilula: document.querySelector('#s8 .pilula-mundo').textContent, brilho: Number(s8.cs('#s8 .s8-brilho').opacity),
        selos: [...document.querySelectorAll('#s8 .selo-breve')].filter((e) => e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility === 'visible').map((e) => e.closest('.pilula-mundo') ? 'pilula' : 'outro'),
        filtro: cap ? getComputedStyle(cap.querySelector('img')).filter : '' }; })()`);
    const e = ESPERADO[m];
    const capsOk = r.caps.length === e.caps && (m === "neutro" || r.caps[0] === m);
    const altOk = m === "neutro" || (r.alt >= 340 && r.alt <= 420) /* passe final 29/11: cápsula escolhida maior, como na imagem B */;
    // Na página inteira, a ancoragem de rolagem do navegador pode arredondar 1 px (mesma tolerância de testes/integracao.mjs)
    ok(`s8. mundo ${m}: faixa ${e.fundo}, título e apoio próprios, botão ${m === "neutro" ? "lima" : ".btn-mundo"}, ${e.caps === 5 ? "leque de 5" : "uma cápsula grande com brilho"}`,
      r.tit === e.tit && r.apoio === e.apoio && r.fundo === e.fundo && r.btn === e.btn && r.btnMundo === (m !== "neutro") && capsOk && altOk && (m === "neutro" ? r.brilho === 0 : r.brilho > 0.9) && Math.abs(r.y - antes.y) <= 1,
      `"${r.tit}" · fundo ${r.fundo} · botão ${r.btn} · cápsulas ${r.caps.join(",")} (${r.alt}px) · brilho ${r.brilho} · faixa na tela ${antes.y}→${r.y}`);
    if (BREVE.includes(m)) {
      ok(`s8. ${m}: aceito por RP.escolherMundo, cápsula única do mundo em cor plena e um só selo "Em breve" (o da pílula)`,
        r.caps.join() === m && r.selos.join() === "pilula" && r.filtro === "none" && (await js(`document.documentElement.dataset.mundo`)) === m,
        `cápsulas ${r.caps.join(",")} · selos ${r.selos.join(",") || "nenhum"} · filtro ${r.filtro}`);
      const p = await proibidasNaSecao();
      ok(`s8. ${m}: nenhuma palavra proibida do item 4 na seção`, p.length === 0, p.join(", ") || "nenhuma");
    }
    if (m === "vida") ok("s8. Vida sexual não aparece no título grande, só na pílula", !/vida sexual/i.test(r.tit) && /Vida sexual/i.test(r.pilula), `pílula: ${r.pilula}`);
    fixos[m] = await fixo();
  }
  const iguais = Object.values(fixos).every((v) => v === fixos.neutro);
  ok("s8. dúvidas e rodapé idênticos nos 6 estados de mundo (texto, fundo e altura)", iguais, iguais ? "iguais" : Object.entries(fixos).map(([k, v]) => k + ":" + v.length).join(" "));

  // Botão principal com mundo "Em breve": diz "Ver cuidados disponíveis", abre a troca (não a avaliação) e volta ao normal
  const botaoEstado = () => js(`(() => { const b = document.querySelector('#s8 .s8-btn'), p = document.querySelector('#s8 .s8-preco'), t = document.getElementById('troca-mundo');
    return { txt: b.textContent.trim(), cta: b.dataset.cta, disp: document.documentElement.dataset.disponivel, preco: p.innerText.replace(/\\s+/g, ' ').trim(),
      troca: !!t && !t.hidden, exp: b.getAttribute('aria-expanded') }; })()`);
  for (const m of BREVE) {
    await t.estado({ mundo: m }); await espera(200);
    const b1 = await botaoEstado();
    await t.cliqueEm("#s8 .s8-btn"); await espera(250);
    const b2 = await botaoEstado();
    await t.tecla("Escape"); await espera(150);
    ok(`s8. ${m}: botão diz "Ver cuidados disponíveis", abre a lista de troca e o preço vira "Ainda sem avaliação aberta."`,
      b1.cta === "avaliar" && b1.disp === "nao" && b1.txt === "Ver cuidados disponíveis" && b1.preco === "Ainda sem avaliação aberta." && b2.troca && b2.exp === "true",
      `"${b1.txt}" · disponível ${b1.disp} · preço "${b1.preco}" · troca aberta ${b2.troca}`);
  }
  await t.estado({ mundo: "cabelo" }); await espera(200);
  const b3 = await botaoEstado();
  ok("s8. de volta a um mundo disponível, o botão e o preço voltam ao normal",
    b3.txt === "Começar avaliação" && b3.disp === "sim" && /Avaliação R\$ 79/.test(b3.preco) && !/Ainda sem/.test(b3.preco),
    `"${b3.txt}" · preço "${b3.preco}"`);

  // Gesto do mundo: toca uma vez e para
  await t.mostrar("#s8 .s8-arte");
  await t.estado({ mundo: "neutro" }); await espera(250);
  await t.estado({ mundo: "cabelo" });
  // O gesto vai na cápsula viva (o recorte fica escondido com mundo escolhido)
  const g1 = await js(`(() => { const c = document.querySelector('#s8 .s8-cap[data-m="cabelo"]'); return (c.querySelector('.s8-viva') || c.querySelector('img')).getAnimations().length; })()`);
  await espera(2000);
  const g2 = await js(`window.__s8.animacoes()`);
  ok("s8. com mundo, o gesto toca uma vez e para (sem laço)", g1 === 1 && g2 === 0, `durante: ${g1} animação; depois: ${g2}`);
  for (const m of BREVE) {
    await t.estado({ mundo: "neutro" }); await espera(250);
    await t.estado({ mundo: m });
    const d = await js(`document.querySelector('#s8').getAnimations({ subtree: true }).length`);
    await espera(2000);
    const e = await js(`window.__s8.animacoes()`);
    ok(`s8. ${m}: o gesto do mundo toca uma vez no computador e para`, d >= 1 && e === 0, `durante: ${d}; depois: ${e}`);
  }
  await t.estado({ mundo: "neutro" });

  // ---------- 4. Ele e Ela: nada quebra, contraste legível ----------
  const falhas = [];
  for (const linha of ["ele", "ela"]) for (const m of ["neutro", "cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ linha, mundo: m });
    const c = await js(`(() => { const s8 = window.__s8, f = s8.cs('#s8 .s8-faixa').backgroundColor, b = document.querySelector('#s8 .s8-btn'), e = document.querySelector('#s8 .etiqueta-linha');
      return { tit: s8.contraste(s8.cs('#s8 .s8-tit').color, f), apoio: s8.contraste(s8.cs('#s8 .s8-apoio').color, f), preco: s8.contraste(s8.cs('#s8 .s8-preco').color, f),
        btn: s8.contraste(getComputedStyle(b).color, getComputedStyle(b).backgroundColor), etq: s8.contraste(getComputedStyle(e).color, getComputedStyle(e).backgroundColor),
        etqTxt: e.textContent, larg: document.documentElement.scrollWidth <= innerWidth }; })()`);
    const min = Math.min(c.tit, c.apoio, c.preco, c.btn, c.etq);
    const etqOk = c.etqTxt === (linha === "ela" ? "RedePill · Ela" : "RedePill · Ele");
    if (min < 4.5 || !etqOk || !c.larg) falhas.push(`${linha}/${m}: mín ${min} ${etqOk ? "" : "etiqueta " + c.etqTxt} ${c.larg ? "" : "rolagem"}`);
  }
  ok("s8. Ele e Ela (12 combinações, com âmbar e turquesa): etiqueta certa, contraste ≥ 4,5 em título, apoio, preço, botão e etiqueta", falhas.length === 0, falhas.slice(0, 3).join(" ; ") || "todas");
  await t.estado({ linha: "ele", mundo: "neutro" });

  // ---------- 5. Pausar movimento ----------
  await t.reiniciar(); await ajuda();
  await t.estado({ pausa: true });
  await t.mostrar("#s8 .s8-arte"); await espera(200);
  const p1 = await js(`window.__s8.animacoes()`);
  await t.estado({ mundo: "sono" }); await espera(100);
  const p2 = await js(`({ n: window.__s8.animacoes(), trans: getComputedStyle(document.querySelector('#s8 .s8-cap[data-m="sono"]')).transitionDuration, vis: window.__s8.visiveis() })`);
  await t.cliqueEm("#s8 #s8-q2"); await espera(50);
  const p3 = await js(`({ n: window.__s8.animacoes(), aberta: !document.querySelector('#s8-r2').hidden })`);
  ok("s8. com 'Pausar movimento': sem entrada, sem gesto, troca e sanfona imediatas",
    p1 === 0 && p2.n === 0 && /^0s/.test(p2.trans) && p2.vis.join() === "sono" && p3.n === 0 && p3.aberta,
    `entrada ${p1}, gesto ${p2.n}, transição ${p2.trans}, sanfona ${p3.n} (aberta ${p3.aberta})`);
  await t.estado({ pausa: false, mundo: "neutro" });

  // ---------- Celular: ordem e nenhum movimento ----------
  await t.tela(390, 844); await t.recarregar(); await ajuda();
  await t.mostrar("#s8 .s8-faixa"); await espera(300);
  const cel = await js(`(() => { const top = (s) => Math.round(document.querySelector(s).getBoundingClientRect().top);
    const ordem = ['#s8 .s8-duvidas', '#s8 .etiqueta-linha', '#s8 .s8-tit', '#s8 .s8-apoio', '#s8 .s8-btn', '#s8 .s8-preco', '#s8 .s8-arte', '#s8 .s8-rodape'].map(top);
    const b = document.querySelector('#s8 .s8-btn').getBoundingClientRect(), tx = document.querySelector('#s8 .s8-texto').getBoundingClientRect();
    return { ordem, crescente: ordem.every((v, i) => i === 0 || v > ordem[i - 1]), largura: Math.round(b.width), texto: Math.round(tx.width), alvo: Math.round(b.height), anim: window.__s8.animacoes() }; })()`);
  ok("s8. celular: dúvidas → etiqueta → título → apoio → botão (largura total) → preço → arte → rodapé",
    cel.crescente && Math.abs(cel.largura - cel.texto) <= 1 && cel.alvo >= 44, `tops ${cel.ordem.join(",")}; botão ${cel.largura} de ${cel.texto}px, ${cel.alvo}px de alto`);
  await t.estado({ mundo: "peso" }); await espera(200);
  const cel3 = await js(`window.__s8.animacoes()`);
  await t.estado({ mundo: "vida" }); await espera(200);
  const cel2 = await js(`({ n: window.__s8.animacoes(), alt: Math.round(document.querySelector('#s8 .s8-cap[data-m="vida"]').getBoundingClientRect().height) })`);
  ok("s8. celular: sem entrada nem gesto; cápsula do mundo com cerca de 160 px", cel.anim === 0 && cel2.n === 0 && cel3 === 0 && cel2.alt >= 140 && cel2.alt <= 180, `animações ${cel.anim}/${cel3}/${cel2.n}, cápsula ${cel2.alt}px`);
  await t.estado({ mundo: "neutro" });

  // ---------- Capturas (logs/ver/palco-8-...) ----------
  await t.tela(1440, 900); await t.recarregar();
  for (const largura of [1440, 390]) {
    await t.capturar(8, { largura, linha: "ele", mundo: "neutro" });
    await t.capturar(8, { largura, linha: "ela", mundo: "sono" });
    await t.capturar(8, { largura, linha: "ele", mundo: "cabelo" });
    await t.capturar(8, { largura, linha: "ela", mundo: "vida" });
    await t.capturar(8, { largura, linha: "ele", mundo: "energia" });
    await t.capturar(8, { largura, linha: "ela", mundo: "peso" });
  }
  await t.estado({ linha: "ele", mundo: "neutro" });
  await t.tela(1440, 900);

  // ---------- Cápsula viva (29/11/2026): com mundo, a cápsula grande é o laço do Flow do Topo ----------
  await t.tela(1440, 900); await t.recarregar(); await espera(900);
  const vivaS8 = () => js(`(() => { const v = RP.vivas().find((x) => x.secao === 8); const vids = document.querySelectorAll('#s8 video');
    const viva = document.querySelector('#s8 .s8-vivo .s8-viva'); const im = viva && viva.querySelector('img');
    return { ...v, videos: vids.length, poster: im ? im.getAttribute('src') : null, posterOk: !!im && im.complete && im.naturalWidth === 720,
      vivaVis: !!viva && viva.getBoundingClientRect().height > 300,
      recortes: [...document.querySelectorAll('#s8 .s8-cap > img')].filter((i) => getComputedStyle(i).visibility === 'visible' && getComputedStyle(i.parentElement).visibility === 'visible').length }; })()`);
  await t.mostrar("#s8 .s8-arte");
  const v0 = await vivaS8();
  ok("s8. neutro: leque com os 5 recortes e nenhum vídeo", v0.videos === 0 && !v0.src && v0.recortes === 5, `vídeos ${v0.videos}; recortes visíveis ${v0.recortes}`);
  const lacos8 = [];
  for (const m of ["cabelo", "vida", "sono", "energia", "peso"]) {
    await t.estado({ mundo: m }); await espera(1500);
    const v = await vivaS8();
    const cod = await js(`RP.MUNDOS["${m}"].codigo`);
    const bom = v.videos === 1 && v.src === `midia/flow/laco-${cod}.mp4` && v.tocando && v.poster === `midia/flow/laco-${cod}.jpg` && v.posterOk && v.vivaVis && v.recortes === 0;
    lacos8.push(`${m}: ${bom ? cod : "ERRO " + JSON.stringify(v)}`);
  }
  ok("s8. computador com movimento: a cápsula escolhida é o laço do mundo (um vídeo só, tocando, sobre o pôster)", lacos8.every((l) => !l.includes("ERRO")), lacos8.join("; "));
  await t.estado({ pausa: true }); await espera(400);
  const vp = await vivaS8();
  ok("s8. movimento pausado: só o pôster, nenhum vídeo", vp.videos === 0 && !vp.src && vp.posterOk && vp.vivaVis, `vídeos ${vp.videos}; pôster ${vp.poster}`);
  await t.estado({ pausa: false, mundo: "neutro" }); await espera(400);
  await t.tela(390, 844); await t.recarregar(); await espera(900);
  await t.estado({ mundo: "sono" });
  await t.mostrar("#s8 .s8-arte"); await espera(1200);
  const vc = await vivaS8();
  const mp4c = await js(`RP.vivas().reduce((n, v) => n + v.pedidos.length, 0) + performance.getEntriesByType('resource').filter((r) => /\\.mp4/.test(r.name)).length`);
  ok("s8. celular: só o pôster do laço, nenhum vídeo pedido", vc.videos === 0 && mp4c === 0 && vc.posterOk && vc.poster === "midia/flow/laco-m3.jpg", `vídeos ${vc.videos}; mp4 pedidos ${mp4c}; pôster ${vc.poster}`);
  await t.estado({ mundo: "neutro" });
  await t.tela(1440, 900);
}
