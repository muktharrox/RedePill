// Imprime um consolidado em PDF A4 com o Chromium do Playwright (sem interface).
// Espera o base.js terminar (data-pronto), as fontes e as imagens. Confere se algo passa da largura da página.
// Uso: NODE_PATH="$(npm root -g)" node imprimir.js <arquivo.html> <saida.pdf>
const { chromium } = require('playwright');
const path = require('path');

const HTML = path.resolve(process.argv[2]);
const SAIDA = path.resolve(process.argv[3]);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 658, height: 1000 } }); // 174 mm = largura útil
  const erros = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push(String(e)));
  page.on('requestfailed', r => erros.push('falhou: ' + r.url()));
  await page.emulateMedia({ media: 'print' });
  await page.goto('file:///' + HTML.replace(/\\/g, '/'));
  await page.waitForFunction(() => document.documentElement.dataset.pronto === '1', null, { timeout: 30000 });
  const estado = await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.images];
    await Promise.all(imgs.map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })));
    await Promise.all(imgs.map(i => i.decode().catch(() => null)));
    const quebradas = imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src'));
    const largos = [];
    document.querySelectorAll('.corpo, section.frente, section.glossario, section.final').forEach(c => {
      const cr = c.getBoundingClientRect();
      c.querySelectorAll('*').forEach(e => {
        const r = e.getBoundingClientRect();
        if (r.width && (r.right > cr.right + 1.5 || r.left < cr.left - 1.5)) {
          largos.push(e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ').join('.') : '') + ' +' + Math.round(r.right - cr.right) + 'px "' + (e.textContent || '').trim().slice(0, 40) + '"');
        }
      });
    });
    // qualquer coisa mais larga que a página faz o Chrome reduzir o documento inteiro na impressão
    const larguraPagina = document.documentElement.clientWidth;
    let transborda = 0;
    const culpados = [];
    document.querySelectorAll('body *').forEach(e => {
      if (e.closest('.capa, .abertura')) return;
      const r = e.getBoundingClientRect();
      if (r.width && r.right > larguraPagina + 1) {
        transborda = Math.max(transborda, Math.round(r.right - larguraPagina));
        culpados.push(e.tagName.toLowerCase() + '.' + String(e.className).split(' ').join('.') + ' +' + Math.round(r.right - larguraPagina) + 'px "' + (e.textContent || '').trim().slice(0, 50) + '"');
      }
    });
    return { ...window.RELATORIO, imagens: imgs.length, quebradas, largos: [...new Set(largos)].slice(0, 15), transborda, culpados: [...new Set(culpados)].slice(0, 12), archivo: document.fonts.check('800 20px Archivo') };
  });
  await page.waitForTimeout(300);
  await page.pdf({ path: SAIDA, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, outline: true, tagged: true });
  await browser.close();
  console.log(JSON.stringify({ saida: SAIDA, ...estado, erros }));
})().catch(e => { console.error('ERRO', e && e.stack || e); process.exit(1); });
