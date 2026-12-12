// ==========================================================
// Divididos | js/main.js
// Comportamiento compartido por todas las páginas.
// Las funciones de esta hoja son globales: otras hojas de script
// (historia.js, reflexion.js...) pueden llamarlas.
// ==========================================================

// ---------- Referencias compartidas ----------
const cuerpo = document.body;
const encabezado = document.querySelector(".encabezado");
const hero = document.querySelector(".hero");
const tituloHero = document.querySelector(".hero-titulo");
const mitadIzquierda = document.querySelector(".mitad-izq");
const mitadDerecha = document.querySelector(".mitad-der");
const textoCita = document.querySelector(".cita-texto");
const marcaPie = document.querySelector(".pie-gigante");
const pantallaChica = window.matchMedia("(max-width: 767.98px)");
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let scrollSuave = null;
let inicioTerminado = false;

// ---------- Ajuste de tamaño (GSAP escribe el estilo; no usamos element.style) ----------
function ajustarTitulo() {
  if (!tituloHero || !mitadIzquierda || !mitadDerecha) return;

  gsap.set(tituloHero, { fontStretch: "125%", fontSize: "100px" });

  let anchoNatural = mitadIzquierda.offsetWidth + mitadDerecha.offsetWidth;
  if (pantallaChica.matches) {
    anchoNatural = Math.max(mitadIzquierda.offsetWidth, mitadDerecha.offsetWidth);
  }

  const tamano = (100 * tituloHero.clientWidth) / anchoNatural;
  gsap.set(tituloHero, { fontSize: tamano * 0.98 + "px" });
}

function ajustarMarcaPie() {
  if (!marcaPie) return;

  gsap.set(marcaPie, { fontSize: "100px" });
  const tamano = (100 * marcaPie.parentElement.clientWidth) / marcaPie.offsetWidth;
  gsap.set(marcaPie, { fontSize: tamano * 0.99 + "px" });
}

function ajustarTextos() {
  ajustarTitulo();
  ajustarMarcaPie();
}

// ---------- Cita: separa el texto en palabras ----------
function dividirCita() {
  if (!textoCita) return;

  const frase = textoCita.textContent.trim();
  textoCita.setAttribute("aria-label", frase);

  const palabras = frase.split(" ").map(function (texto) {
    const palabra = document.createElement("span");
    palabra.classList.add("palabra");
    palabra.setAttribute("aria-hidden", "true");
    palabra.textContent = texto;
    return palabra;
  });

  textoCita.replaceChildren(...palabras);
}

// ---------- Scroll suave (Lenis + ScrollTrigger) ----------
function activarScrollSuave() {
  gsap.registerPlugin(ScrollTrigger);

  scrollSuave = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9 });
  scrollSuave.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (tiempo) {
    scrollSuave.raf(tiempo * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// ---------- Animación de inicio de la portada ----------
function animarInicio() {
  if (!hero || !tituloHero) {
    cuerpo.classList.remove("bloqueado");
    if (scrollSuave) scrollSuave.start();
    return;
  }

  const ancho = { valor: 62 };
  gsap.set(tituloHero, { fontStretch: "62%" });

  const lineaDeTiempo = gsap.timeline({
    onComplete: function () {
      inicioTerminado = true;
      cuerpo.classList.remove("bloqueado");
      if (scrollSuave) scrollSuave.start();
      ScrollTrigger.refresh();
    }
  });

  lineaDeTiempo
    .to(".hero-corte-linea", { scale: 1, duration: 0.8, ease: "power3.out" })
    .fromTo(".mitad-izq", { x: "-75vw" }, { x: 0, duration: 2.4, ease: "power4.inOut" }, 0.5)
    .fromTo(".mitad-der", { x: "75vw" }, { x: 0, duration: 2.4, ease: "power4.inOut" }, 0.5)
    .to(ancho, {
      valor: 125,
      duration: 2.4,
      ease: "power4.inOut",
      onUpdate: function () {
        gsap.set(tituloHero, { fontStretch: ancho.valor + "%" });
      }
    }, 0.5)
    .to(".hero-corte-linea", { opacity: 0, duration: 0.6 }, 2.5)
    .to(".hero-detalle", { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 2.8)
    .to(encabezado, { opacity: 1, duration: 1 }, 3.0);
}

// ---------- Encabezado: transparente sobre la cabecera, sólido al deslizar ----------
function controlarEncabezado() {
  if (!encabezado) return;

  const disparador = document.querySelector(".hero, .cabecera-historia");

  if (!disparador) {
    encabezado.classList.add("encabezado--solido");
    return;
  }

  ScrollTrigger.create({
    trigger: disparador,
    start: "bottom top+=70",
    onEnter: function () { encabezado.classList.add("encabezado--solido"); },
    onLeaveBack: function () { encabezado.classList.remove("encabezado--solido"); }
  });
}

// ---------- Parallax de fotografías de fondo (función reutilizable) ----------
// opciones: { desde (opcional), hasta, inicio (opcional), fin (opcional) }
function parallaxFoto(disparador, foto, opciones) {
  if (!disparador || !foto || typeof gsap === "undefined") return;

  const configuracion = {
    ease: "none",
    scrollTrigger: {
      trigger: disparador,
      start: opciones.inicio || "top top",
      end: opciones.fin || "bottom top",
      scrub: true
    }
  };

  if (opciones.desde) {
    gsap.fromTo(foto, opciones.desde, { ...opciones.hasta, ...configuracion });
  } else {
    gsap.to(foto, { ...opciones.hasta, ...configuracion });
  }
}

// ---------- Movimientos al deslizar ----------
function animarPortadaAlDeslizar() {
  if (!hero) return;

  gsap.to(".hero-titulo", {
    yPercent: -28, opacity: 0.1, ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
  });

  parallaxFoto(hero, document.querySelector(".hero-foto"), {
    hasta: { yPercent: 8, scale: 1.14 },
    inicio: "top top",
    fin: "bottom top"
  });
}

function revelarBloques() {
  gsap.utils.toArray(".revelar").forEach(function (bloque) {
    gsap.from(bloque, {
      y: 50, opacity: 0, duration: 1.4, ease: "power3.out",
      scrollTrigger: { trigger: bloque, start: "top 88%", once: true }
    });
  });
}

function revelarIndice() {
  if (!document.querySelector(".indice")) return;

  gsap.from(".fila-item", {
    y: 40, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.1,
    scrollTrigger: { trigger: ".indice", start: "top 85%", once: true }
  });
}

function animarBanda() {
  parallaxFoto(document.querySelector(".banda"), document.querySelector(".banda-foto"), {
    desde: { yPercent: 0, scale: 1.15 },
    hasta: { yPercent: -14, scale: 1 },
    inicio: "top bottom",
    fin: "bottom top"
  });
}

function animarCita() {
  if (!document.querySelector(".cita")) return;

  gsap.fromTo(".palabra",
    { opacity: 0.18 },
    {
      opacity: 1, stagger: 0.12, ease: "none",
      scrollTrigger: { trigger: ".cita", start: "top 65%", end: "center 40%", scrub: true }
    }
  );
}

function animarMarcaPie() {
  parallaxFoto(document.querySelector(".pie-gigante-marco"), document.querySelector(".pie-gigante"), {
    desde: { yPercent: 40 },
    hasta: { yPercent: 0 },
    inicio: "top bottom",
    fin: "bottom bottom"
  });
}

// ---------- Arranque ----------
history.scrollRestoration = "manual";
window.scrollTo(0, 0);

dividirCita();

if (menosMovimiento) {
  document.fonts.ready.then(ajustarTextos);
} else {
  activarScrollSuave();
  controlarEncabezado();
  animarPortadaAlDeslizar();
  revelarBloques();
  revelarIndice();
  animarBanda();
  animarCita();
  animarMarcaPie();

  if (hero) {
    cuerpo.classList.add("bloqueado");
    gsap.set(".hero-corte-linea", { scale: 0 });
    gsap.set(".mitad-izq", { x: "-75vw" });
    gsap.set(".mitad-der", { x: "75vw" });
    gsap.set(".hero-detalle", { opacity: 0, y: 12 });
    if (encabezado) gsap.set(encabezado, { opacity: 0 });
    scrollSuave.stop();

    document.fonts.ready.then(function () {
      ajustarTextos();
      animarInicio();
    });
  } else {
    document.fonts.ready.then(ajustarTextos);
  }
}

window.addEventListener("resize", function () {
  if (menosMovimiento || inicioTerminado || !hero) {
    ajustarTextos();
  }
});