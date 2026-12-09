// ==========================================================
// Divididos | creditos.js
// Animación de entrada para la página de créditos
// ==========================================================

(function () {
  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefiereMenosMovimiento && typeof gsap !== "undefined") {
    gsap.from(".creditos-titulo, .creditos-bajada", {
      y: 26,
      opacity: 0,
      duration: 0.95,
      stagger: 0.14,
      ease: "power3.out"
    });
  }
})();