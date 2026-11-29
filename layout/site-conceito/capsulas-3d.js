/**
 * RedePill · Cápsulas 3D Fotorrealistas (Seção 2 · Tratamentos)
 * Motor interativo de reprodução bidirecional quadro-a-quadro (all-intra 30fps)
 * + inclinação 3D em tempo real ao cursor/arraste + brilho especular.
 *
 * Mantém 100% de compatibilidade com pagina.js, testar-pagina.mjs e COORDENACAO-3D.md.
 */
(() => {
  "use strict";

  const MUNDOS = [
    { key: "cabelo",  selector: ".painel.r-cabelo" },
    { key: "vida",    selector: ".painel.r-vida" },
    { key: "sono",    selector: ".painel.r-sono" },
    { key: "energia", selector: ".painel.r-energia" },
    { key: "peso",    selector: ".painel.r-peso" },
  ];

  function iniciar() {
    const palcoSec = document.querySelector("#s2 .palco-trat");
    if (!palcoSec) return;

    const mqReduz = matchMedia("(prefers-reduced-motion: reduce)");
    const semMov = () =>
      mqReduz.matches || document.documentElement.classList.contains("sem-movimento");

    const itens = [];
    let emTela = false;
    let rafId = 0;
    let ultimoT = 0;

    for (const cfg of MUNDOS) {
      const painel = palcoSec.querySelector(cfg.selector);
      if (!painel) continue;

      painel.dataset.mundo3d = cfg.key;

      const stage = document.createElement("span");
      stage.className = "cap-3d-palco";
      stage.setAttribute("aria-hidden", "true");

      const video = document.createElement("video");
      video.className = "cap-3d-video";
      video.src = `midia/cap-${cfg.key}.mp4`;
      video.poster = `midia/cap-${cfg.key}-fechado.jpg`;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.disableRemotePlayback = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-hidden", "true");

      // Quadro aberto instantâneo para modo sem-movimento / fallback de carregamento
      const stillAberto = document.createElement("img");
      stillAberto.className = "cap-3d-still";
      stillAberto.src = `midia/cap-${cfg.key}-aberto.jpg`;
      stillAberto.width = 540;
      stillAberto.height = 960;
      stillAberto.alt = "";
      stillAberto.decoding = "async";
      stillAberto.loading = "eager";

      const reflexo = document.createElement("span");
      reflexo.className = "cap-3d-reflexo";

      const estrelas = document.createElement("span");
      estrelas.className = "cap-3d-estrelas";
      estrelas.innerHTML = "<i></i><i></i><i></i><i></i><i></i>";

      stage.append(video, stillAberto, reflexo, estrelas);
      painel.insertBefore(stage, painel.firstChild);

      const st = {
        key: cfg.key,
        painel,
        stage,
        video,
        reflexo,
        pronto: false,
        duracao: 1.35,
        progresso: 0,
        alvo: 0,
        hovered: false,
        focused: false,
        expanded: painel.getAttribute("aria-expanded") === "true",
        forcado: false,
        arrastando: false,
        arrastou: false,
        startX: 0,
        startY: 0,
        ultimoTempoVideo: -1,
      };

      const marcarPronto = () => {
        if (Number.isFinite(video.duration) && video.duration > 0.1) {
          st.duracao = video.duration;
          st.pronto = true;
          aplicarFrame(st, st.progresso, true);
        }
      };
      video.addEventListener("loadedmetadata", marcarPronto);
      video.addEventListener("loadeddata", marcarPronto);
      video.addEventListener("canplay", marcarPronto);
      if (video.readyState >= 1) marcarPronto();

      const atualizarAlvo = () => {
        st.alvo = st.hovered || st.focused || st.expanded || st.forcado ? 1 : 0;
        if (semMov()) {
          st.progresso = st.alvo;
          aplicarFrame(st, st.progresso, true);
          st.painel.classList.toggle("aberta-3d", st.alvo >= 0.85);
        } else {
          ligarLoop();
        }
      };

      // Sincroniza com aria-expanded manipulado por pagina.js
      new MutationObserver(() => {
        const exp = painel.getAttribute("aria-expanded") === "true";
        if (exp !== st.expanded) {
          st.expanded = exp;
          atualizarAlvo();
          window.dispatchEvent(
            new CustomEvent("redepill:capsula-toggle", {
              detail: { segmento: cfg.key, aberto: exp, elemento: painel },
            })
          );
        }
      }).observe(painel, { attributes: true, attributeFilter: ["aria-expanded"] });

      painel.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          st.hovered = true;
          painel.classList.add("interagindo-3d");
          atualizarAlvo();
        }
      });

      painel.addEventListener("pointerleave", () => {
        st.hovered = false;
        painel.classList.remove("interagindo-3d");
        stage.style.setProperty("--rx", "0deg");
        stage.style.setProperty("--ry", "0deg");
        atualizarAlvo();
      });

      painel.addEventListener("focus", () => {
        st.focused = true;
        atualizarAlvo();
      });

      painel.addEventListener("blur", () => {
        st.focused = false;
        atualizarAlvo();
      });

      // Inclinação 3D interativa ao mover o cursor ou arrastar sobre a cápsula
      painel.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        st.arrastando = true;
        st.arrastou = false;
        st.startX = e.clientX;
        st.startY = e.clientY;
        painel.classList.add("interagindo-3d");
      });

      painel.addEventListener("pointermove", (e) => {
        if (semMov()) return;
        const r = painel.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));

        let ampY = 7.5;
        let ampX = 5.0;
        if (st.arrastando) {
          const dist = Math.hypot(e.clientX - st.startX, e.clientY - st.startY);
          if (dist > 8) st.arrastou = true;
          ampY = 15.0;
          ampX = 10.0;
        }
        stage.style.setProperty("--ry", `${(nx * ampY).toFixed(2)}deg`);
        stage.style.setProperty("--rx", `${(-ny * ampX).toFixed(2)}deg`);
        reflexo.style.setProperty("--gx", `${((nx * 0.5 + 0.5) * 100).toFixed(1)}%`);
        reflexo.style.setProperty("--gy", `${((ny * 0.5 + 0.5) * 100).toFixed(1)}%`);
      });

      const fimArraste = () => {
        if (!st.arrastando) return;
        st.arrastando = false;
        if (!st.hovered) {
          painel.classList.remove("interagindo-3d");
          stage.style.setProperty("--rx", "0deg");
          stage.style.setProperty("--ry", "0deg");
        }
        if (st.arrastou) {
          setTimeout(() => { st.arrastou = false; }, 60);
        }
      };
      painel.addEventListener("pointerup", fimArraste);
      painel.addEventListener("pointercancel", fimArraste);
      painel.addEventListener(
        "click",
        (e) => {
          if (st.arrastou) {
            e.preventDefault();
            e.stopImmediatePropagation();
            st.arrastou = false;
          }
        },
        true
      );

      itens.push(st);
    }

    if (!itens.length) return;

    function aplicarFrame(st, p, forcar = false) {
      if (!st.pronto) return;
      // Curva suave na ida e na volta: abertura expressiva e assentamento macio
      const eased = p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const maxT = Math.max(0.05, st.duracao - 0.035);
      const t = eased * maxT;
      if (!forcar && Math.abs(t - st.ultimoTempoVideo) < 0.008) return;
      if (!st.video.seeking || forcar) {
        try {
          st.video.currentTime = t;
          st.ultimoTempoVideo = t;
        } catch {}
      }
    }

    function passo(agora) {
      rafId = 0;
      if (semMov()) return;
      const dt = ultimoT ? Math.min(0.05, (agora - ultimoT) / 1000) : 0.016;
      ultimoT = agora;

      let precisaContinuar = false;
      for (const st of itens) {
        const diff = st.alvo - st.progresso;
        if (Math.abs(diff) > 0.002) {
          // Abertura em ~1.15s, fechamento suave em ~0.85s
          const vel = diff > 0 ? 1 / 1.12 : 1 / 0.82;
          const passoP = Math.sign(diff) * Math.min(Math.abs(diff), dt * vel);
          st.progresso = Math.max(0, Math.min(1, st.progresso + passoP));
          aplicarFrame(st, st.progresso);
          precisaContinuar = true;
        } else if (st.progresso !== st.alvo) {
          st.progresso = st.alvo;
          aplicarFrame(st, st.progresso, true);
        }
        st.painel.classList.toggle("aberta-3d", st.progresso >= 0.82);
      }

      if (precisaContinuar && emTela) {
        rafId = requestAnimationFrame(passo);
      } else {
        ultimoT = 0;
      }
    }

    function ligarLoop() {
      if (!rafId && emTela && !semMov()) {
        ultimoT = 0;
        rafId = requestAnimationFrame(passo);
      }
    }

    const io = new IntersectionObserver(
      (ents) => {
        emTela = ents[0].isIntersecting;
        if (emTela) ligarLoop();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(palcoSec);

    new MutationObserver(() => {
      if (semMov()) {
        for (const st of itens) {
          st.progresso = st.alvo;
          aplicarFrame(st, st.progresso, true);
          st.painel.classList.toggle("aberta-3d", st.alvo >= 0.85);
        }
      } else {
        ligarLoop();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    document.documentElement.classList.add("tem-3d");

    // API pública documentada em COORDENACAO-3D.md
    window.__rp3d = {
      ativo: true,
      modo: "studio-flow-3d",
      mundos: itens.map((s) => s.key),
      abrir(mundo) {
        const s = itens.find((x) => x.key === mundo);
        if (!s) return;
        s.forcado = true;
        s.alvo = 1;
        ligarLoop();
      },
      fechar(mundo) {
        const s = itens.find((x) => x.key === mundo);
        if (!s) return;
        s.forcado = false;
        s.alvo = s.hovered || s.focused || s.expanded ? 1 : 0;
        ligarLoop();
      },
      progresso(mundo, p) {
        const s = itens.find((x) => x.key === mundo);
        if (!s) return;
        s.forcado = p > 0.5;
        s.progresso = Math.max(0, Math.min(1, p));
        s.alvo = s.progresso;
        aplicarFrame(s, s.progresso, true);
        s.painel.classList.toggle("aberta-3d", s.progresso >= 0.82);
      },
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
})();
