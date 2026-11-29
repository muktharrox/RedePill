// Testes da versão corrida (site.html) e da porta (porta.html). Dono: integração (moldura).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PASTA } from "./nucleo.mjs";
import { PROIBIDOS } from "./integracao.mjs";

export default async function site(t) {
  const { js, espera, ok, erros } = t;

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
    barra: !!document.querySelector('.conceito [data-marca-btn="tinta"]') && !!document.querySelector('.conceito [data-pausar]') && !!document.querySelector('.conceito a[href="index.html"]'),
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

  /* 6. Textos proibidos */
  const achados = [];
  for (const arq of ["site.html", "porta.html"]) {
    const html = readFileSync(join(PASTA, arq), "utf8").toLowerCase();
    for (const x of PROIBIDOS) if (html.includes(x.toLowerCase())) achados.push(`${arq}: ${x}`);
  }
  ok("site 6. nenhum texto proibido em site.html e porta.html", achados.length === 0, achados.join("; ") || "nenhum");
}
