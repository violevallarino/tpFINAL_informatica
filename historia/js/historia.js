// ==========================================================
// Divididos | historia/js/historia.js
// Animaciones propias de las páginas de Historia.
// Usa parallaxFoto() de ../js/main.js; el encabezado lo controla main.js.
// ==========================================================

const cabeceraHistoria = document.querySelector(".cabecera-historia");
const citaHistoria = document.querySelector(".cita-historia");
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 002 / La transformación: progreso de lectura ----------
function animarProgresoEras() {
  const barraProgreso = document.querySelector(".progreso-eras-barra");
  if (!barraProgreso) return;

  gsap.to(barraProgreso, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: "#contenido",
      start: "top top",
      end: "bottom bottom",
      scrub: true
    }
  });
}

// ---------- 002 / La transformación: líneas de era y recorrido vertical ----------
function animarLineasDeEra() {
  const lineas = gsap.utils.toArray(".era-linea");

  lineas.forEach(function (linea) {
    gsap.from(linea, {
      scaleX: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: linea,
        start: "top 88%",
        once: true
      }
    });
  });

  const lineaVertical = document.querySelector(".recorrido-vertical-linea");
  if (lineaVertical) {
    gsap.from(lineaVertical, {
      scaleY: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".recorrido-vertical",
        start: "top 78%",
        end: "bottom 55%",
        scrub: true
      }
    });
  }
}

// ---------- Fotografías de archivo: entrada y zoom suave ----------
function animarFotosArchivo() {
  gsap.utils.toArray(".marco-archivo").forEach(function (marco) {
    const imagen = marco.querySelector(".foto-archivo");

    gsap.from(marco, {
      y: 35,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: marco,
        start: "top 86%",
        once: true
      }
    });

    if (imagen) {
      gsap.to(imagen, {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: marco,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }
  });
}

// ---------- Arranque ----------
if (!sinMovimiento) {
  parallaxFoto(cabeceraHistoria, document.querySelector(".cabecera-historia-foto"), {
    hasta: { yPercent: 12, scale: 1.08 },
    inicio: "top top",
    fin: "bottom top"
  });

  parallaxFoto(citaHistoria, citaHistoria && citaHistoria.querySelector(".cita-foto"), {
    desde: { yPercent: -8, scale: 1.1 },
    hasta: { yPercent: 8, scale: 1 },
    inicio: "top bottom",
    fin: "bottom top"
  });

  animarProgresoEras();
  animarLineasDeEra();
  animarFotosArchivo();
}