// ==========================================================
// Divididos | historia/js/galeria-vivo.js
// Galería de archivo de recitales (003 / vivo.html).
// Swiper: carrusel con deslizar y flechas.
// GLightbox: ampliación a pantalla completa con swipe, flechas y teclado.
// Orden de carga: swiper, glightbox, main.js (scrollSuave) y luego este archivo.
// ==========================================================

(function () {
  "use strict";

  const seccion = document.querySelector(".vivo-galeria-archivo");
  const carruselEl = document.querySelector(".vivo-galeria-carrusel");

  // Protección: si falta algo, la página sigue funcionando sin la galería
  if (!seccion || !carruselEl) return;
  if (typeof Swiper === "undefined" || typeof GLightbox === "undefined") return;
  if (carruselEl.querySelectorAll(".vivo-galeria-enlace").length === 0) return;

  const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const velocidad = menosMovimiento ? 0 : 600;

  // Lenis vive en la variable global `scrollSuave` (main.js), no en window.lenis.
  // Es null si el usuario prefiere menos movimiento.
  function obtenerLenis() {
    return typeof scrollSuave !== "undefined" ? scrollSuave : null;
  }

  const anterior = seccion.querySelector(".vivo-galeria-flecha--anterior");
  const siguiente = seccion.querySelector(".vivo-galeria-flecha--siguiente");

  // ---------- Carrusel (Swiper) ----------
  const carrusel = new Swiper(carruselEl, {
    slidesPerView: 1.15,
    spaceBetween: 16,
    loop: false,
    speed: velocidad,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: {
      prevEl: anterior,
      nextEl: siguiente
    },
    a11y: {
      prevSlideMessage: "Foto anterior",
      nextSlideMessage: "Foto siguiente",
      firstSlideMessage: "Primera foto",
      lastSlideMessage: "Última foto"
    },
    breakpoints: {
      576: { slidesPerView: 1.6, spaceBetween: 20 },
      992: { slidesPerView: 2.2, spaceBetween: 24 }
    }
  });

  // ---------- Ampliación (GLightbox) ----------
  const lightbox = GLightbox({
    selector: ".vivo-galeria-enlace",
    skin: "clean",
    loop: true,
    touchNavigation: true,
    keyboardNavigation: true,
    closeOnOutsideClick: true,
    draggable: true,
    openEffect: menosMovimiento ? "none" : "zoom",
    closeEffect: menosMovimiento ? "none" : "fade",
    slideEffect: menosMovimiento ? "none" : "slide"
  });

  // Mientras la foto está ampliada, el scroll de fondo queda frenado
  // y las flechas del teclado mueven solo la ampliación, no el carrusel.
  lightbox.on("open", function () {
    const lenis = obtenerLenis();
    if (lenis) lenis.stop();
    carrusel.keyboard.disable();
  });

  lightbox.on("close", function () {
    const lenis = obtenerLenis();
    if (lenis) lenis.start();
    carrusel.keyboard.enable();
  });
})();