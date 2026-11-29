/* Seção 7 · Confiança · dono: agente da seção 7.
   Único gesto: no computador, quando o cartão do sigilo entra na tela, a redoma desce 48 px em 550 ms e encaixa, uma vez.
   Rolar para cima não reabre. No celular, sem movimento ou sem JavaScript, a peça já nasce fechada e parada.
   O mundo não passa por aqui: a cápsula e a frase de apoio trocam só por CSS (html[data-mundo]). */
RP.secao(7, (raiz) => {
  "use strict";
  const peca = raiz.querySelector("[data-s7-peca]");
  const cartao = raiz.querySelector("[data-s7-sigilo]");
  const redoma = raiz.querySelector("[data-s7-redoma]");
  if (!peca || !cartao || !redoma) return;

  const computador = matchMedia("(min-width: 901px)");
  let feito = false;
  let timer = 0;

  function fechar(comBrilho) {
    if (feito) return;
    feito = true;
    clearTimeout(timer);
    peca.classList.remove("s7-armada");
    peca.dataset.s7Estado = "fechada";
    if (comBrilho && !RP.semMov()) {
      timer = setTimeout(() => peca.classList.add("s7-encaixou"), 520);
    }
  }

  // Só arma a descida quando há movimento e tela de computador. Senão, fica fechada desde já.
  if (RP.semMov() || !computador.matches) {
    fechar(false);
    return;
  }
  peca.classList.add("s7-armada");
  peca.dataset.s7Estado = "armada";
  // Força o estilo armado antes de soltar, para a transição ter de onde partir
  void redoma.offsetWidth;

  RP.aoVer(cartao, () => {
    requestAnimationFrame(() => fechar(true));
  }, { uma: true, limiar: 0.35 });

  // Se o movimento for pausado ou a tela encolher no meio, fecha na hora
  window.addEventListener("redepill:movimento", () => { if (RP.semMov()) fechar(false); });
  computador.addEventListener("change", () => { if (!computador.matches) fechar(false); });
});
