// ==========================================================
// Divididos | obra/js/ultimo.js
// Animaciones editoriales, revelado y efecto pincel en letras
// ==========================================================

(function () {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tieneCursorFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cabecera = document.querySelector(".ult-cabecera");
  const encabezado = document.querySelector(".encabezado");

  // 1. Header transparente sobre la foto oscura de cabecera y sólido al bajar
  if (cabecera && encabezado && typeof ScrollTrigger !== "undefined") {
    encabezado.classList.remove("encabezado--solido");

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

  if (sinMovimiento || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // 2. Aparición de títulos (desenfoque óptico + ascenso progresivo)
  gsap.utils.toArray(".lumina-titulo").forEach(function (titulo) {
    gsap.fromTo(
      titulo,
      { opacity: 0, y: 32, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titulo,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  // 3. Aparición fluida de párrafos
  gsap.utils.toArray(".lumina-texto").forEach(function (texto) {
    gsap.fromTo(
      texto,
      { opacity: 0, y: 24, filter: "blur(5px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.95,
        delay: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: texto,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  // 4. Revelado de imágenes con máscara clip-path + escala suave
  gsap.utils.toArray(".lumina-imagen").forEach(function (marco) {
    const img = marco.querySelector("img");

    gsap.fromTo(
      marco,
      { clipPath: "inset(12% 0% 12% 0%)", opacity: 0, y: 26 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        y: 0,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: marco,
          start: "top 88%",
          once: true
        }
      }
    );

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: marco,
            start: "top 88%",
            once: true
          }
        }
      );
    }
  });

  // 5. Parallax continuo en las fotos de fondo
  if (cabecera) {
    gsap.to(".ult-cabecera-foto", {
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

  const bloqueOscuro = document.querySelector(".ult-bloque-oscuro");
  if (bloqueOscuro) {
    gsap.fromTo(
      ".ult-oscuro-fondo",
      { yPercent: -8, scale: 1.1 },
      {
        yPercent: 8,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: bloqueOscuro,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  }

  // 6. Efecto pincel al pasar el cursor por encima de las letras en "Lo analógico"
  function prepararEfectoPincel() {
    if (!tieneCursorFino) return;

    const bloquesPincel = document.querySelectorAll(".ult-pincel");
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
              spanPalabra.className = "ult-palabra";
              spanPalabra.setAttribute("aria-hidden", "true");

              if (dentroDeItalica) {
                spanPalabra.textContent = parte;
                elementosAnimables.push(spanPalabra);
              } else {
                Array.from(parte).forEach(function (caracter) {
                  const spanLetra = document.createElement("span");
                  spanLetra.className = "ult-letra";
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

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(prepararEfectoPincel);
  } else {
    prepararEfectoPincel();
  }
})();