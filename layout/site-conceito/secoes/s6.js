/* Seção 6 · Preços · dono: agente da seção 6.
   Seção de confiança: nada se move. A única coisa que reage ao mundo é a imagem da cápsula
   (coluna no computador, domo no celular). A troca leva 200 ms (some em 100, volta em 100);
   com RP.semMov() é imediata. Preço, textos e estrutura nunca mudam. */
RP.secao(6, (raiz) => {
  "use strict";
  const imagens = [...raiz.querySelectorAll("[data-s6-capsula]")];
  const MEIA = 100; // metade dos 200 ms
  let relogio = null;

  const fonte = (mundo) => {
    const m = RP.MUNDOS[mundo] || RP.MUNDOS.neutro;
    const codigo = m && m.disponivel !== false && /^m[0-3]$/.test(m.codigo) ? m.codigo : "m0";
    return `midia/s6-${codigo}-capsula.webp`;
  };

  function aplicar(mundo, instantaneo) {
    const src = fonte(mundo);
    clearTimeout(relogio);
    if (instantaneo || RP.semMov()) {
      imagens.forEach((img) => { img.classList.remove("s6-trocando"); if (img.getAttribute("src") !== src) img.setAttribute("src", src); });
      return;
    }
    if (imagens.every((img) => img.getAttribute("src") === src)) return;
    imagens.forEach((img) => img.classList.add("s6-trocando"));
    relogio = setTimeout(() => {
      imagens.forEach((img) => {
        img.setAttribute("src", src);
        const mostrar = () => img.classList.remove("s6-trocando");
        if (img.complete) mostrar(); else { img.addEventListener("load", mostrar, { once: true }); img.addEventListener("error", mostrar, { once: true }); }
      });
    }, MEIA);
  }

  // Pré-carrega as quatro cápsulas quando a seção chega perto, para a troca não piscar
  RP.aoVer(raiz, () => { ["neutro", "cabelo", "vida", "sono"].forEach((m) => { const i = new Image(); i.src = fonte(m); }); }, { uma: true, margem: "600px" });

  aplicar(RP.mundo(), true);
  addEventListener("redepill:mundo", (e) => aplicar(e.detail.mundo, false));
  addEventListener("redepill:movimento", () => aplicar(RP.mundo(), true));
});
