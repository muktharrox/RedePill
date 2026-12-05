// Baixa imagens e áudios dos OUTROS participantes de um grupo do WhatsApp Web para o disco local.
// Uso: node wa_midias.js <pasta_destino> <pasta_perfil> "<trecho do nome do grupo>"
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const DEST = path.resolve(process.argv[2]);
const PERFIL = path.resolve(process.argv[3]);
const GRUPO = process.argv[4];
const log = (...a) => console.log(new Date().toLocaleTimeString('pt-BR'), ...a);

(async () => {
  const ctx = await chromium.launchPersistentContext(PERFIL, {
    channel: 'chrome',
    headless: false,
    viewport: null,
    args: ['--start-maximized'],
  });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.goto('https://web.whatsapp.com', { waitUntil: 'domcontentloaded' });
  await page.bringToFront();
  log('ETAPA 1: aguardando login (escaneie o QR code com o celular, se aparecer)...');

  await page.waitForFunction(() => {
    try { return window.require('WAWebCollections').Chat.getModelsArray().length > 0; } catch (e) { return false; }
  }, null, { timeout: 8 * 60 * 1000, polling: 2000 });
  log('ETAPA 2: logado. Procurando o grupo...');

  await page.waitForFunction((nome) => {
    try {
      return window.require('WAWebCollections').Chat.getModelsArray().some(c => (c.name || c.formattedTitle || '').includes(nome));
    } catch (e) { return false; }
  }, GRUPO, { timeout: 5 * 60 * 1000, polling: 2000 });

  // Abre a conversa na tela: num aparelho recém-conectado, é isso que faz o WhatsApp buscar o histórico no celular.
  await page.evaluate(async (nome) => {
    const C = window.require('WAWebCollections');
    const chat = C.Chat.getModelsArray().find(c => (c.name || c.formattedTitle || '').includes(nome));
    try { const Cmd = window.require('WAWebCmd').Cmd; try { await Cmd.openChatBottom({ chat }); } catch (e) { await Cmd.openChatBottom(chat); } } catch (e) {}
  }, GRUPO);
  await page.waitForTimeout(2500);
  if (!(await page.locator('#main').count())) {
    try {
      await page.getByText('Pesquisar ou começar uma nova conversa').first().click({ timeout: 5000 });
      await page.keyboard.type(GRUPO, { delay: 30 });
      await page.waitForTimeout(2500);
      await page.locator(`#pane-side span[title*="${GRUPO}"]`).first().click({ timeout: 8000 });
      await page.waitForTimeout(2500);
    } catch (e) { log('   aviso: nao consegui abrir a conversa pela tela: ' + String(e).slice(0, 120)); }
  }
  log('   conversa aberta na tela: ' + ((await page.locator('#main').count()) > 0));

  // Carrega o histórico completo; repete enquanto a sincronização ainda estiver trazendo mensagens antigas.
  let info = null;
  const MAX = Number(process.env.WA_TENTATIVAS || 70);
  for (let tentativa = 1; tentativa <= MAX; tentativa++) {
    // Rola a conversa para o topo, clica no aviso de "mensagens mais antigas" e pede o histórico ao celular.
    try {
      const caixa = await page.locator('#main').boundingBox();
      if (caixa) { await page.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2); await page.mouse.wheel(0, -20000); }
      const aviso = page.getByText(/mensagens mais antigas|older messages/i).first();
      if (await aviso.count()) { await aviso.click({ timeout: 2000 }).catch(() => {}); log('   cliquei no aviso de mensagens mais antigas'); }
    } catch (e) {}
    if (tentativa % 4 === 1) {
      const pedido = await page.evaluate(async () => {
        try {
          const chat = window.__chat || null; if (!chat) return 'sem chat';
          const H = window.require('WAWebSendNonMessageDataRequest');
          await H.sendPeerDataOperationRequest(3, { chatId: chat.id });
          return 'pedido enviado (endOfHistoryTransferType=' + chat.endOfHistoryTransferType + ')';
        } catch (e) { return 'pedido falhou: ' + String(e).slice(0, 120); }
      });
      if (tentativa > 1) log('   historico sob demanda: ' + pedido);
    }
    info = await page.evaluate(async (nome) => {
      const C = window.require('WAWebCollections');
      const chat = C.Chat.getModelsArray().find(c => (c.name || c.formattedTitle || '').includes(nome));
      window.__chat = chat;
      const L = window.require('WAWebChatLoadMessages');
      let rodadas = 0;
      while (rodadas < 80) {
        const antes = chat.msgs.length;
        let r = null;
        try { r = await L.loadEarlierMsgs({ chat }); } catch (e) { break; }
        rodadas++;
        if (!r || r.length === 0 || chat.msgs.length === antes) break;
      }
      const msgs = chat.msgs.getModelsArray();
      const entrou = msgs.some(m => m.type === 'gp2' || m.type === 'e2e_notification');
      return {
        n: msgs.length,
        primeira: msgs.length ? new Date(msgs[0].t * 1000).toLocaleString('pt-BR') : null,
        semAnteriores: !!(chat.msgs.msgLoadState && chat.msgs.msgLoadState.noEarlierMsgs),
        entrou,
        midias: msgs.filter(m => !m.id.fromMe && ['image', 'ptt', 'audio'].includes(m.type)).length,
      };
    }, GRUPO);
    log(`   tentativa ${tentativa}: ${info.n} mensagens, primeira em ${info.primeira}, midias dos outros: ${info.midias}`);
    if (info.n >= 300 && info.midias >= 30) break;
    await page.waitForTimeout(8000);
  }
  log(`ETAPA 3: historico carregado (${info.n} mensagens, ${info.midias} midias dos outros). Baixando...`);

  const lista = await page.evaluate(() => {
    const C = window.require('WAWebCollections');
    const pad = n => String(n).padStart(2, '0');
    const msgs = window.__chat.msgs.getModelsArray().filter(m => !m.id.fromMe && ['image', 'ptt', 'audio'].includes(m.type));
    window.__midias = msgs;
    return msgs.map((m, idx) => {
      const a = (m.author || m.from);
      const aid = a && (a._serialized || String(a));
      const ct = C.Contact.get(aid);
      const nm = (ct && (ct.name || ct.pushname || ct.formattedName)) || 'desconhecido';
      const d = new Date(m.t * 1000);
      const stamp = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '_' + pad(d.getHours()) + 'h' + pad(d.getMinutes()) + 'm' + pad(d.getSeconds());
      const img = m.type === 'image';
      const mt = m.mimetype || '';
      const ext = img ? (mt.includes('png') ? 'png' : mt.includes('webp') ? 'webp' : 'jpg') : 'ogg';
      const safe = nm.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const pasta = img ? 'imagens' : 'audios';
      return {
        arquivo: pasta + '/' + pad(idx + 1) + '_' + stamp + '_' + safe + '.' + ext,
        tipo: img ? 'imagem' : 'audio', autor: nm, dataHora: d.toLocaleString('pt-BR'), timestamp: m.t,
        legenda: m.caption || '', duracaoSeg: m.duration ? Number(m.duration) : null,
        encaminhada: !!m.isForwarded, mimetype: mt, bytesEsperados: m.size,
      };
    });
  });

  fs.mkdirSync(path.join(DEST, 'imagens'), { recursive: true });
  fs.mkdirSync(path.join(DEST, 'audios'), { recursive: true });
  let ok = 0; const falhas = [];
  for (let i = 0; i < lista.length; i++) {
    const item = lista[i];
    let b64 = null, erro = null;
    for (let t = 0; t < 3 && !b64; t++) {
      const r = await page.evaluate(async (idx) => {
        try {
          const m = window.__midias[idx];
          const IC = window.require('WAWebMediaInMemoryBlobCache').InMemoryMediaBlobCache;
          let blob = IC.get(m.mediaData.filehash);
          if (!blob) {
            await m.downloadMedia({ downloadEvenIfExpensive: true, rmrReason: 1 });
            blob = IC.get(m.mediaData.filehash);
          }
          if (!blob && m.mediaData.mediaBlob) {
            const mb = m.mediaData.mediaBlob;
            blob = mb.forceToBlob ? mb.forceToBlob() : mb._blob;
          }
          if (!blob) return { erro: 'sem blob, estagio=' + m.mediaData.mediaStage };
          const url = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(blob); });
          return { b64: url.slice(url.indexOf(',') + 1) };
        } catch (e) { return { erro: String(e).slice(0, 200) }; }
      }, i);
      if (r.b64) b64 = r.b64; else { erro = r.erro; await page.waitForTimeout(3000); }
    }
    if (!b64) { falhas.push(item.arquivo + ' -> ' + erro); log('   FALHOU ' + item.arquivo + ': ' + erro); continue; }
    const buf = Buffer.from(b64, 'base64');
    fs.writeFileSync(path.join(DEST, item.arquivo), buf);
    item.bytes = buf.length;
    ok++;
    log(`   ${i + 1}/${lista.length} ${item.arquivo} (${buf.length} bytes${buf.length === item.bytesEsperados ? '' : ', ESPERADO ' + item.bytesEsperados})`);
  }
  fs.writeFileSync(path.join(DEST, 'indice.json'), JSON.stringify(lista, null, 2), 'utf8');
  log(`FIM: ${ok} de ${lista.length} arquivos gravados em ${DEST}. Falhas: ${falhas.length}`);
  falhas.forEach(f => log('   ' + f));
  await ctx.close();
  process.exit(falhas.length ? 2 : 0);
})().catch(e => { console.error('ERRO FATAL:', e && e.stack || e); process.exit(1); });
