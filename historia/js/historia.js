// ==========================================================
// Divididos | historia/js/historia.js
// Interacciones específicas para las páginas de Historia
// ==========================================================

const cabeceraHistoria = document.querySelector(".cabecera-historia");
const encabezadoSitio = document.querySelector(".encabezado");
const citaHistoria = document.querySelector(".cita-historia");
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function controlarEncabezadoHistoria() {
  if (!cabeceraHistoria || !encabezadoSitio || typeof ScrollTrigger === "undefined") return;

  // Arranca transparente sobre la foto oscura de cabecera, igual que en la portada
  encabezadoSitio.classList.remove("encabezado--solido");

  ScrollTrigger.create({
    trigger: cabeceraHistoria,
    start: "bottom top+=70",
    onEnter: function () {
      encabezadoSitio.classList.add("encabezado--solido");
    },
    onLeaveBack: function () {
      encabezadoSitio.classList.remove("encabezado--solido");
    }
  });
}

function animarCabeceraHistoria() {
  if (!cabeceraHistoria || typeof gsap === "undefined") return;

  gsap.to(".cabecera-historia-foto", {
    yPercent: 12,
    scale: 1.08,
    ease: "none",
    scrollTrigger: {
      trigger: cabeceraHistoria,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

function animarFotoCita() {
  if (!citaHistoria || typeof gsap === "undefined") return;

  gsap.fromTo(".cita-foto",
    { yPercent: -8, scale: 1.1 },
    {
      yPercent: 8,
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: citaHistoria,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    }
  );
}

if (!sinMovimiento) {
  controlarEncabezadoHistoria();
  animarCabeceraHistoria();
  animarFotoCita();
}



// ---------- Animaciones específicas de 002 / La transformación ----------
function animarProgresoEras() {
  const barraProgreso = document.querySelector(".progreso-eras-barra");
  if (!barraProgreso || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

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

function animarLineasDeEra() {
  const lineas = gsap.utils.toArray(".era-linea");
  if (!lineas.length || typeof gsap === "undefined") return;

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

function animarFotosArchivo() {
  const marcos = gsap.utils.toArray(".marco-archivo");
  if (!marcos.length || typeof gsap === "undefined") return;

  marcos.forEach(function (marco) {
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

if (!sinMovimiento) {
  animarProgresoEras();
  animarLineasDeEra();
  animarFotosArchivo();
}


