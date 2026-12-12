// ==========================================================
// Divididos | js/reflexion.js
// Animaciones propias de Reflexión: progreso, entrada, filetes
// y revelado de fotos. El encabezado, el parallax y el pincel
// viven en main.js.
// ==========================================================

(function () {
  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefiereMenosMovimiento || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const cabecera = document.querySelector(".rfl-cabecera");
  const bloqueCita = document.querySelector(".rfl-cita");
  const barraProgreso = document.querySelector(".rfl-progreso-barra");
  const contenido = document.getElementById("contenido");

  // 1. Barra superior de progreso de lectura
  if (barraProgreso && contenido) {
    gsap.to(barraProgreso, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: contenido,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2
      }
    });
  }

  // 2. Entrada coreografiada del título y del filete inicial
  gsap.timeline()
    .from(".rfl-titulo", {
      y: 36,
      opacity: 0,
      duration: 1.05,
      ease: "power3.out"
    })
    .from(".rfl-filete--entrada", {
      scaleX: 0,
      duration: 1.1,
      ease: "power3.out"
    }, 0.2);

  // 3. Parallax de las fotos de fondo (cabecera y cita)
  parallaxFoto(cabecera, document.querySelector(".rfl-cabecera-foto"), {
    hasta: { yPercent: 14, scale: 1.08 },
    inicio: "top top",
    fin: "bottom top"
  });

  parallaxFoto(bloqueCita, document.querySelector(".rfl-cita-foto"), {
    desde: { yPercent: -10, scale: 1.1 },
    hasta: { yPercent: 10, scale: 1 },
    inicio: "top bottom",
    fin: "bottom top"
  });

  // 4. Despliegue horizontal de filetes al entrar en pantalla
  gsap.utils.toArray(".rfl-filete--scroll").forEach(function (filete) {
    gsap.from(filete, {
      scaleX: 0,
      duration: 1.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: filete,
        start: "top 88%",
        once: true
      }
    });
  });

  // 5. Entrada de bloques de texto y cierres
  gsap.utils.toArray(".rfl-texto-entrada").forEach(function (texto) {
    gsap.from(texto, {
      y: 32,
      opacity: 0,
      duration: 1.05,
      ease: "power3.out",
      scrollTrigger: {
        trigger: texto,
        start: "top 88%",
        once: true
      }
    });
  });

  // 6. Revelado escalonado de las fotos de archivo personal
  const fotosArchivo = gsap.utils.toArray(".rfl-foto-revelar");
  if (fotosArchivo.length) {
    gsap.from(fotosArchivo, {
      y: 28,
      opacity: 0,
      duration: 0.95,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".rfl-galeria-personal",
        start: "top 88%",
        once: true
      }
    });
  }
})();