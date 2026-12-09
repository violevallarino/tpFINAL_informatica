// ==========================================================
// Divididos | js/reflexion.js
// Animaciones editoriales, efecto pincel en letras y progreso
// ==========================================================

(function () {
  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tieneCursorFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cabecera = document.querySelector(".rfl-cabecera");
  const encabezado = document.querySelector(".encabezado");

  // 1. Control transparente-a-sólido del encabezado sobre la cabecera con foto
  if (cabecera && encabezado && typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.create({
      trigger: cabecera,
      start: "bottom top+=70",
      onEnter: function () {
        encabezado.classList.add("encabezado--solido");
      },
      onLeaveBack: function () {
        encabezado.classList.remove("encabezado--solido");
      }
    });
  }

  if (prefiereMenosMovimiento || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // 2. Barra superior de progreso de lectura vinculada al scroll
  const barraProgreso = document.querySelector(".rfl-progreso-barra");
  const contenido = document.getElementById("contenido");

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

  // 3. Entrada coreografiada de cabecera y filete inicial
  const lineaCabecera = gsap.timeline();
  lineaCabecera
    .from(".rfl-titulo", {
      y: 36,
      opacity: 0,
      duration: 1.05,
      ease: "power3.out"
    })
    .from(
      ".rfl-filete--entrada",
      {
        scaleX: 0,
        duration: 1.1,
        ease: "power3.out"
      },
      0.2
    );

  // 4. Parallax sutil en las fotografías de fondo de la banda
  if (cabecera) {
    gsap.to(".rfl-cabecera-foto", {
      yPercent: 14,
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: cabecera,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  const bloqueCita = document.querySelector(".rfl-cita");
  if (bloqueCita) {
    gsap.fromTo(
      ".rfl-cita-foto",
      { yPercent: -10, scale: 1.1 },
      {
        yPercent: 10,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: bloqueCita,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  }

  // 5. Despliegue horizontal de filetes editoriales al entrar en pantalla
  const filetes = gsap.utils.toArray(".rfl-filete--scroll");
  filetes.forEach(function (filete) {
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

  // 6. Animaciones de entrada expresivas para bloques de texto y cierres
  const textosEntrada = gsap.utils.toArray(".rfl-texto-entrada");
  textosEntrada.forEach(function (texto) {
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

  // 7. Revelado escalonado de las 3 fotografías de archivo personal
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

  // 8. Efecto pincel al pasar el cursor por encima de las letras
  function prepararEfectoPincel() {
    if (!tieneCursorFino) return;

    const bloquesPincel = document.querySelectorAll(".rfl-pincel");
    if (!bloquesPincel.length) return;

    const elementosAnimables = [];

    function envolverNodosTexto(nodoPadre, dentroDeItalica) {
      const hijos = Array.from(nodoPadre.childNodes);

      hijos.forEach(function (hijo) {
        if (hijo.nodeType === Node.TEXT_NODE) {
          const texto = hijo.nodeValue;
          if (!texto) return;

          const fragmento = document.createDocumentFragment();
          const partes = texto.split(/(\s+)/);

          partes.forEach(function (parte) {
            if (!parte) return;

            if (/^\s+$/.test(parte)) {
              fragmento.appendChild(document.createTextNode(parte));
            } else {
              const spanPalabra = document.createElement("span");
              spanPalabra.className = "rfl-palabra";
              spanPalabra.setAttribute("aria-hidden", "true");

              if (dentroDeItalica) {
                // En itálica movemos la palabra completa para que el glifo inclinado no se corte
                spanPalabra.textContent = parte;
                elementosAnimables.push(spanPalabra);
              } else {
                Array.from(parte).forEach(function (caracter) {
                  const spanLetra = document.createElement("span");
                  spanLetra.className = "rfl-letra";
                  spanLetra.textContent = caracter;
                  spanPalabra.appendChild(spanLetra);
                  elementosAnimables.push(spanLetra);
                });
              }

              fragmento.appendChild(spanPalabra);
            }
          });

          nodoPadre.replaceChild(fragmento, hijo);
        } else if (hijo.nodeType === Node.ELEMENT_NODE) {
          const esItalica = dentroDeItalica || hijo.tagName === "EM";
          envolverNodosTexto(hijo, esItalica);
        }
      });
    }

    bloquesPincel.forEach(function (bloque) {
      const textoAccesible = bloque.textContent.replace(/\s+/g, " ").trim();
      bloque.setAttribute("aria-label", textoAccesible);
      envolverNodosTexto(bloque, false);
    });

    const radioPincel = 72;
    const elevacionMaxima = 7;
    const elementosActivos = new Set();
    let cuadroPendiente = false;
    let punteroX = -9999;
    let punteroY = -9999;

    function actualizarPincel() {
      cuadroPendiente = false;

      const candidatas = new Set(elementosActivos);

      for (let i = 0; i < elementosAnimables.length; i++) {
        const elemento = elementosAnimables[i];
        const rect = elemento.getBoundingClientRect();

        if (
          rect.bottom < punteroY - radioPincel ||
          rect.top > punteroY + radioPincel ||
          rect.right < punteroX - radioPincel ||
          rect.left > punteroX + radioPincel
        ) {
          continue;
        }

        const centroX = rect.left + rect.width * 0.5;
        const centroY = rect.top + rect.height * 0.5;
        const dx = punteroX - centroX;
        const dy = punteroY - centroY;
        const distancia = Math.hypot(dx, dy);

        if (distancia < radioPincel) {
          const proporcion = distancia / radioPincel;
          const ondaSuave = 0.5 * (1 + Math.cos(Math.PI * proporcion));
          const desplazamientoY = -elevacionMaxima * ondaSuave;

          gsap.to(elemento, {
            y: desplazamientoY,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto"
          });

          elementosActivos.add(elemento);
          candidatas.delete(elemento);
        }
      }

      candidatas.forEach(function (elemento) {
        gsap.to(elemento, {
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          overwrite: "auto"
        });
        elementosActivos.delete(elemento);
      });
    }

    document.addEventListener(
      "pointermove",
      function (evento) {
        if (evento.pointerType !== "mouse") return;
        punteroX = evento.clientX;
        punteroY = evento.clientY;

        if (!cuadroPendiente) {
          cuadroPendiente = true;
          window.requestAnimationFrame(actualizarPincel);
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", function () {
      punteroX = -9999;
      punteroY = -9999;
      elementosActivos.forEach(function (elemento) {
        gsap.to(elemento, {
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          overwrite: "auto"
        });
      });
      elementosActivos.clear();
    });
  }

  document.fonts.ready.then(prepararEfectoPincel);
})();