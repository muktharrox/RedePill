/**
 * RedePill · Cápsulas da seção 2 (Tratamentos)
 * Clipes 3D do Antigravity tocados quadro a quadro, para a frente e para trás (todos os quadros completos).
 *
 * Revisto em 29/11/2026 (Claude). Contrato em COORDENACAO-3D.md:
 * - Na carga, só imagens (.tampa fechada e .base aberta, já no HTML). Nenhum vídeo.
 * - Vídeo nos 5 painéis (data-mundo-id), só no computador (cursor fino, 901 px ou mais),
 *   com movimento ligado e sem economia de dados. Cada vídeo só é pedido quando o SEU painel recebe
 *   o cursor, o foco ou a escolha (e a seção está perto da tela). Até ficar pronto, ficam as imagens.
 * - Vídeos 720×1280, 24 qps, quadro-chave a cada 2 quadros (voltar continua suave). 29/11/2026.
 * - Aberta = espiar (cursor ou foco de teclado visível) ou escolhida (aria-pressed="true", posto por secoes/s2.js).
 *   Os "Em breve" abrem e se escolhem como os outros (atualizado em 29/11/2026).
 * - Sem arraste. Inclinação leve ao cursor.
 */
(() => {
  "use strict";

  // Arquivos com código neutro (m1 cabelo ... m5 peso): o endereço não diz o cuidado
  const VIDEOS = {
    cabelo: "midia/s2-m1-abre.mp4", vida: "midia/s2-m2-abre.mp4", sono: "midia/s2-m3-abre.mp4",
    energia: "midia/s2-m4-abre.mp4", peso: "midia/s2-m5-abre.mp4",
  };
  const T_ABRE = 1.1;   // segundos para abrir
  const T_FECHA = 0.8;  // segundos para fechar

  function iniciar() {
    const palco = document.querySelector("#s2 .palco-trat");
    if (!palco) return;
    const raiz = document.documentElement;
    const mqReduz = matchMedia("(prefers-reduced-motion: reduce)");
    const mqComputador = matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
    const semMov = () => mqReduz.matches || raiz.classList.contains("sem-movimento");
    const redeFraca = () => {
      const c = navigator.connection;
      return Boolean(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")));
    };
    const podeVideo = () => mqComputador.matches && !semMov() && !redeFraca();

    const itens = [];
    let pedidos = 0;
    let perto = false;
    let emTela = false;
    let rafId = 0;
    let ultimoT = 0;

    for (const painel of palco.querySelectorAll(".painel[data-painel]")) {
      const key = painel.dataset.mundoId;
      const cap = painel.querySelector(".cap");
      if (!key || !cap) continue;
      painel.dataset.mundo3d = key;
      const st = {
        key, painel, cap, video: null, pronto: false, duracao: 1.35,
        progresso: 0, alvo: 0, hovered: false, focused: false, forcado: false, ultimoTempo: -1,
        escolhido: painel.getAttribute("aria-pressed") === "true",
      };
      st.quer = st.escolhido; // o vídeo deste painel já pode ser pedido
      itens.push(st);

      new MutationObserver(() => {
        const e = painel.getAttribute("aria-pressed") === "true";
        if (e === st.escolhido) return;
        st.escolhido = e;
        atualizar(st);
        // Não ligar este evento a ferramenta de medição: ele leva o nome do cuidado
        window.dispatchEvent(new CustomEvent("redepill:capsula-toggle", { detail: { segmento: key, aberto: e, elemento: painel } }));
      }).observe(painel, { attributes: true, attributeFilter: ["aria-pressed"] });

      painel.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        st.hovered = true;
        atualizar(st);
      });
      painel.addEventListener("pointerleave", () => {
        st.hovered = false;
        painel.classList.remove("inclinando");
        cap.style.setProperty("--rx", "0deg");
        cap.style.setProperty("--ry", "0deg");
        atualizar(st);
      });
      // Inclinação leve ao cursor (sem arraste)
      painel.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || semMov()) return;
        const r = painel.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));
        painel.classList.add("inclinando");
        cap.style.setProperty("--ry", `${(nx * 6).toFixed(2)}deg`);
        cap.style.setProperty("--rx", `${(-ny * 4).toFixed(2)}deg`);
      });
      // Foco só abre quando é foco de teclado visível (clique com o mouse não deixa a cápsula presa aberta)
      painel.addEventListener("focus", () => { st.focused = painel.matches(":focus-visible"); atualizar(st); });
      painel.addEventListener("blur", () => { st.focused = false; atualizar(st); });
    }
    if (!itens.length) return;

    function marcarAberta(st, aberta) { st.painel.classList.toggle("aberta-3d", aberta); }

    function atualizar(st) {
      st.alvo = st.hovered || st.focused || st.escolhido || st.forcado ? 1 : 0;
      if (st.alvo) st.quer = true;
      if (st.quer && !st.video) carregarVideos();
      if (!st.pronto || semMov()) {
        st.progresso = st.alvo;
        marcarAberta(st, st.alvo === 1);
        if (st.pronto) aplicarFrame(st, st.progresso, true);
      } else {
        ligarLaco();
      }
    }

    const tempoDe = (st, p) => {
      const suave = p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      return suave * Math.max(0.05, st.duracao - 0.04);
    };
    function aplicarFrame(st, p, forcar = false) {
      if (!st.pronto) return;
      const t = tempoDe(st, p);
      if (!forcar && Math.abs(t - st.ultimoTempo) < 0.01) return;
      if (st.video.seeking && !forcar) return;
      try { st.video.currentTime = t; st.ultimoTempo = t; } catch (e) {}
    }
    // Vídeo que não deixa buscar o quadro (servidor sem Range, por exemplo): volta às imagens, que abrem e fecham certo
    function largarVideo(st) {
      if (st.video) st.video.remove();
      st.video = null; st.pronto = false;
      st.painel.classList.remove("tem-video");
      st.progresso = st.alvo;
      marcarAberta(st, st.alvo === 1);
    }

    function passo(agora) {
      rafId = 0;
      if (semMov()) return;
      const dt = ultimoT ? Math.min(0.05, (agora - ultimoT) / 1000) : 0.016;
      ultimoT = agora;
      let continuar = false;
      for (const st of itens) {
        if (!st.pronto) continue;
        const dif = st.alvo - st.progresso;
        if (Math.abs(dif) > 0.002) {
          const vel = dif > 0 ? 1 / T_ABRE : 1 / T_FECHA;
          st.progresso = Math.max(0, Math.min(1, st.progresso + Math.sign(dif) * Math.min(Math.abs(dif), dt * vel)));
          aplicarFrame(st, st.progresso);
          continuar = true;
        } else if (st.progresso !== st.alvo) {
          st.progresso = st.alvo;
          aplicarFrame(st, st.progresso, true);
        } else if (!st.video.seeking && Math.abs(st.ultimoTempo - tempoDe(st, st.alvo)) > 0.01) {
          // O último quadro pode ter sido pulado enquanto o vídeo ainda buscava o anterior: garante o quadro final
          aplicarFrame(st, st.alvo, true);
        }
        marcarAberta(st, st.progresso >= 0.5);
      }
      if (continuar && emTela) rafId = requestAnimationFrame(passo);
      else ultimoT = 0;
    }
    function ligarLaco() {
      if (!rafId && emTela && !semMov()) { ultimoT = 0; rafId = requestAnimationFrame(passo); }
    }

    // Vídeo: criado só quando pode, com a seção perto, e só para o painel que já recebeu cursor, foco ou escolha
    function carregarVideos() {
      if (!perto || !podeVideo()) return;
      for (const st of itens) {
        if (st.video || !st.quer || !VIDEOS[st.key]) continue;
        const v = document.createElement("video");
        v.className = "cap-3d-video";
        v.muted = true;
        v.playsInline = true;
        v.preload = "auto";
        v.disableRemotePlayback = true;
        v.setAttribute("muted", "");
        v.setAttribute("playsinline", "");
        v.setAttribute("aria-hidden", "true");
        v.setAttribute("tabindex", "-1");
        st.video = v;
        let primeiro = true;
        const pronto = () => {
          if (!(Number.isFinite(v.duration) && v.duration > 0.1)) return;
          st.duracao = v.duration;
          if (primeiro) {
            primeiro = false;
            st.pronto = true;
            st.progresso = st.alvo;
            aplicarFrame(st, st.progresso, true);
            // Só cobre as imagens se a busca de quadro funciona; senão a cápsula ficaria presa fechada
            v.addEventListener("seeked", () => {
              if (st.video !== v) return;
              if (Math.abs(v.currentTime - st.ultimoTempo) > 0.08) { largarVideo(st); return; }
              st.painel.classList.add("tem-video");
            }, { once: true });
          }
        };
        v.addEventListener("loadeddata", pronto);
        v.addEventListener("seeked", () => {
          // Busca recusada depois de pronto: larga o vídeo e mostra as imagens
          if (st.video === v && st.pronto && Math.abs(v.currentTime - st.ultimoTempo) > 0.08 && !v.seeking) largarVideo(st);
        });
        v.addEventListener("error", () => { if (st.video === v) largarVideo(st); else v.remove(); });
        st.cap.append(v);
        pedidos++;
        // Carrega o arquivo inteiro na memória (blob) quando dá: assim a busca de quadro funciona mesmo em servidor
        // sem pedidos parciais (Range). Em file:// o fetch falha e o vídeo usa o endereço direto, que já busca certo.
        const src = VIDEOS[st.key];
        let usar = Promise.resolve(src);
        if (/^https?:$/.test(location.protocol) && window.fetch && window.URL && URL.createObjectURL) {
          usar = fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => URL.createObjectURL(b)).catch(() => src);
        }
        usar.then((u) => { if (st.video === v) v.src = u; });
      }
    }

    new IntersectionObserver((ents) => {
      perto = ents.some((e) => e.isIntersecting);
      carregarVideos();
    }, { rootMargin: "600px 0px" }).observe(palco);

    new IntersectionObserver((ents) => {
      emTela = ents.some((e) => e.isIntersecting);
      if (emTela) ligarLaco();
      else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, { rootMargin: "200px 0px" }).observe(palco);

    // Pausar movimento: tudo vai direto para o estado final. Retomar: o vídeo pode carregar.
    const aoMudarMovimento = () => {
      if (semMov()) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        for (const st of itens) {
          st.progresso = st.alvo;
          marcarAberta(st, st.alvo === 1);
          aplicarFrame(st, st.progresso, true);
        }
      } else {
        carregarVideos();
        ligarLaco();
      }
    };
    new MutationObserver(aoMudarMovimento).observe(raiz, { attributes: true, attributeFilter: ["class"] });
    mqReduz.addEventListener("change", aoMudarMovimento);
    mqComputador.addEventListener("change", carregarVideos);

    raiz.classList.add("tem-3d");

    // API pública (COORDENACAO-3D.md)
    const achar = (m) => itens.find((x) => x.key === m);
    window.__rp3d = {
      ativo: true,
      modo: "s2-imagem-e-video",
      mundos: itens.map((s) => s.key),
      abrir(m) { const s = achar(m); if (s) { s.forcado = true; atualizar(s); } },
      fechar(m) { const s = achar(m); if (s) { s.forcado = false; atualizar(s); } },
      progresso(m, p) {
        const s = achar(m);
        if (!s) return;
        s.forcado = p > 0.5;
        s.progresso = Math.max(0, Math.min(1, p));
        s.alvo = s.progresso;
        aplicarFrame(s, s.progresso, true);
        marcarAberta(s, s.progresso >= 0.5);
      },
      videos: () => itens.filter((s) => s.video).map((s) => s.key),
      pedidos: () => pedidos,
      estado: () => itens.map((s) => ({ mundo: s.key, aberta: s.painel.classList.contains("aberta-3d"), progresso: Number(s.progresso.toFixed(3)), video: Boolean(s.video), pronto: s.pronto })),
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();
