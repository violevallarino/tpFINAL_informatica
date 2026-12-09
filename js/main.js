// ==========================================================
// Divididos | main.js
// ==========================================================

// ---------- Variables globales ----------
const cuerpo = document.querySelector("body");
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

// ---------- Título de la portada ----------
function ajustarTitulo() {
  if (!tituloHero || !mitadIzquierda || !mitadDerecha) return;

  tituloHero.style.fontStretch = "125%";
  tituloHero.style.fontSize = "100px";

  let anchoNatural = mitadIzquierda.offsetWidth + mitadDerecha.offsetWidth;
  if (pantallaChica.matches) {
    anchoNatural = Math.max(mitadIzquierda.offsetWidth, mitadDerecha.offsetWidth);
  }

  const tamano = (100 * tituloHero.clientWidth) / anchoNatural;
  tituloHero.style.fontSize = tamano * 0.98 + "px";
}

function ajustarMarcaPie() {
  if (!marcaPie) return;

  marcaPie.style.fontSize = "100px";
  const tamano = (100 * marcaPie.parentElement.clientWidth) / marcaPie.offsetWidth;
  marcaPie.style.fontSize = tamano * 0.99 + "px";
}

function ajustarTextos() {
  ajustarTitulo();
  ajustarMarcaPie();
}

// ---------- Cita: separa el texto en palabras ----------
function dividirCita() {
  if (!textoCita) return;

  const frase = textoCita.textContent.trim();
  const palabras = frase.split(" ");

  textoCita.setAttribute("aria-label", frase);
  textoCita.textContent = "";

  for (let i = 0; i < palabras.length; i++) {
    const palabra = document.createElement("span");
    palabra.classList.add("palabra");
    palabra.setAttribute("aria-hidden", "true");
    palabra.innerText = palabras[i];
    textoCita.append(palabra);
  }
}

// ---------- Scroll suave ----------
function activarScrollSuave() {
  gsap.registerPlugin(ScrollTrigger);

  scrollSuave = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9 });
  scrollSuave.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (tiempo) {
    scrollSuave.raf(tiempo * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// ---------- Animación de inicio ----------
function animarInicio() {
  if (!hero || !tituloHero) {
    cuerpo.classList.remove("bloqueado");
    if (scrollSuave) scrollSuave.start();
    return;
  }

  const ancho = { valor: 62 };
  tituloHero.style.fontStretch = "62%";

  const lineaDeTiempo = gsap.timeline({
    onComplete: function () {
      inicioTerminado = true;
      cuerpo.classList.remove("bloqueado");
      if (scrollSuave) { scrollSuave.start(); }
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
        tituloHero.style.fontStretch = ancho.valor + "%";
      }
    }, 0.5)
    .to(".hero-corte-linea", { opacity: 0, duration: 0.6 }, 2.5)
    .to(".hero-detalle", { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 2.8)
    .to(encabezado, { opacity: 1, duration: 1 }, 3.0);
}

// ---------- Movimientos al deslizar ----------
function controlarEncabezado() {
  if (!encabezado) return;

  if (!hero) {
    encabezado.classList.add("encabezado--solido");
    return;
  }

  ScrollTrigger.create({
    trigger: hero,
    start: "bottom top+=70",
    onEnter: function () { encabezado.classList.add("encabezado--solido"); },
    onLeaveBack: function () { encabezado.classList.remove("encabezado--solido"); }
  });
}

function animarPortadaAlDeslizar() {
  if (!hero) return;

  gsap.to(".hero-titulo", {
    yPercent: -28, opacity: 0.1, ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
  });
  gsap.to(".hero-foto", {
    scale: 1.14, yPercent: 8, ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
  });
}

function revelarBloques() {
  const bloques = gsap.utils.toArray(".revelar");
  bloques.forEach(function (bloque) {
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
  if (!document.querySelector(".banda")) return;

  gsap.fromTo(".banda-foto",
    { yPercent: 0, scale: 1.15 },
    {
      yPercent: -14, scale: 1, ease: "none",
      scrollTrigger: { trigger: ".banda", start: "top bottom", end: "bottom top", scrub: true }
    }
  );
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
  if (!document.querySelector(".pie-gigante-marco")) return;

  gsap.fromTo(".pie-gigante",
    { yPercent: 40 },
    {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: ".pie-gigante-marco", start: "top bottom", end: "bottom bottom", scrub: true }
    }
  );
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
    gsap.set(encabezado, { opacity: 0 });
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
  if (menosMovimiento || inicioTerminado || !hero) { ajustarTextos(); }
});