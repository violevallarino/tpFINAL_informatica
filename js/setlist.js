// ==========================================================
// Divididos | js/setlist.js
// Experiencia interactiva: "Armá tu lista de temas"
// ==========================================================

// ---------- 1. Catálogo curado de 32 canciones reales ----------
const catalogoTemas = [
  // Aplanadora y Riff (13)
  { id: 1, titulo: "El 38", disco: "40 dibujos ahí en el piso", anio: 1989, clima: "Aplanadora y Riff" },
  { id: 2, titulo: "Ala Delta", disco: "Acariciando lo áspero", anio: 1991, clima: "Aplanadora y Riff" },
  { id: 3, titulo: "Rasputín / Hey Jude", disco: "La era de la boludez", anio: 1993, clima: "Aplanadora y Riff" },
  { id: 4, titulo: "Paisano de Hurlingham", disco: "La era de la boludez", anio: 1993, clima: "Aplanadora y Riff" },
  { id: 5, titulo: "Haciendo cosas raras", disco: "40 dibujos ahí en el piso", anio: 1989, clima: "Aplanadora y Riff" },
  { id: 6, titulo: "Cuadros colgados", disco: "Acariciando lo áspero", anio: 1991, clima: "Aplanadora y Riff" },
  { id: 7, titulo: "Tanto anteojo", disco: "Narigón del siglo", anio: 2000, clima: "Aplanadora y Riff" },
  { id: 8, titulo: "Sábado", disco: "Acariciando lo áspero", anio: 1991, clima: "Aplanadora y Riff" },
  { id: 9, titulo: "Libre el jabalí", disco: "Gol de mujer", anio: 1998, clima: "Aplanadora y Riff" },
  { id: 10, titulo: "Pasiones zurdas", disco: "Vengo del placard de otro", anio: 2002, clima: "Aplanadora y Riff" },
  { id: 11, titulo: "Salir a asustar", disco: "La era de la boludez", anio: 1993, clima: "Aplanadora y Riff" },
  { id: 12, titulo: "Salir a comprar", disco: "La era de la boludez", anio: 1993, clima: "Aplanadora y Riff" },
  { id: 13, titulo: "Sobrio a las piñas", disco: "Gol de mujer", anio: 1998, clima: "Aplanadora y Riff" },

  // Folklore y Raíz (6)
  { id: 14, titulo: "El arriero", disco: "La era de la boludez", anio: 1993, clima: "Folklore y Raíz" },
  { id: 15, titulo: "Guanuqueando", disco: "Vivo acá", anio: 2003, clima: "Folklore y Raíz" },
  { id: 16, titulo: "La flor azul", disco: "La era de la boludez", anio: 1993, clima: "Folklore y Raíz" },
  { id: 17, titulo: "Cielito lindo", disco: "Acariciando lo áspero", anio: 1991, clima: "Folklore y Raíz" },
  { id: 18, titulo: "Amapola del 66", disco: "Amapola del 66", anio: 2010, clima: "Folklore y Raíz" },
  { id: 19, titulo: "Tatú carreta", disco: "Vengo del placard de otro", anio: 2002, clima: "Folklore y Raíz" },

  // Ternura y Acústico (8)
  { id: 20, titulo: "Spaghetti del Rock", disco: "Narigón del siglo", anio: 2000, clima: "Ternura y Acústico" },
  { id: 21, titulo: "Sisters", disco: "Acariciando lo áspero", anio: 1991, clima: "Ternura y Acústico" },
  { id: 22, titulo: "Paraguay", disco: "Acariciando lo áspero", anio: 1991, clima: "Ternura y Acústico" },
  { id: 23, titulo: "Qué ves?", disco: "La era de la boludez", anio: 1993, clima: "Ternura y Acústico" },
  { id: 24, titulo: "Como un cuento", disco: "Narigón del siglo", anio: 2000, clima: "Ternura y Acústico" },
  { id: 25, titulo: "Casi estatua", disco: "Narigón del siglo", anio: 2000, clima: "Ternura y Acústico" },
  { id: 26, titulo: "Aliados en un viaje", disco: "Sencillo / Vivo", anio: 2024, clima: "Ternura y Acústico" },
  { id: 27, titulo: "Monte de olvidos", disco: "Sencillo / Vivo", anio: 2025, clima: "Ternura y Acústico" },

  // Clásicos de Cierre y Sumo (5)
  { id: 28, titulo: "Crua Chan", disco: "Llegando los monos (Sumo)", anio: 1986, clima: "Cierre y Sumo" },
  { id: 29, titulo: "Mañana en el Abasto", disco: "After Chabón (Sumo)", anio: 1987, clima: "Cierre y Sumo" },
  { id: 30, titulo: "El ojo blindado", disco: "Llegando los monos (Sumo)", anio: 1986, clima: "Cierre y Sumo" },
  { id: 31, titulo: "Nextweek", disco: "After Chabón (Sumo)", anio: 1987, clima: "Cierre y Sumo" },
  { id: 32, titulo: "Sucio y desprolijo", disco: "Homenaje a Pappo / Vivo", anio: 1999, clima: "Cierre y Sumo" }
];

// ---------- 2. Variables de estado y referencias al DOM ----------
const MAXIMO_TEMAS = 10;
let listaElegida = [];
let filtroClimaActual = "Todos";
let textoBusqueda = "";

const buscadorTemas = document.getElementById("buscadorTemas");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const btnAzar = document.getElementById("btnAzar");
const btnVaciar = document.getElementById("btnVaciar");
const estadoCatalogo = document.getElementById("estadoCatalogo");
const listaCatalogo = document.getElementById("listaCatalogo");

const contadorSeleccion = document.getElementById("contadorSeleccion");
const avisoHoja = document.getElementById("avisoHoja");
const listaSeleccionada = document.getElementById("listaSeleccionada");
const btnConfirmar = document.getElementById("btnConfirmar");
const btnDescargarJpg = document.getElementById("btnDescargarJpg");

const panelDiagnostico = document.getElementById("panelDiagnostico");
const contenidoDiagnostico = document.getElementById("contenidoDiagnostico");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnDescargarJpgFinal = document.getElementById("btnDescargarJpgFinal");

// ---------- 3. Funciones auxiliares ----------
function estaEnLista(idTema) {
  for (let i = 0; i < listaElegida.length; i++) {
    if (listaElegida[i].id === idTema) {
      return true;
    }
  }
  return false;
}

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// ---------- 4. Renderizado del catálogo filtrable ----------
function renderizarCatalogo() {
  const nodosTarjeta = [];
  const consultaLimpia = normalizarTexto(textoBusqueda.trim());
  const listaCompleta = listaElegida.length >= MAXIMO_TEMAS;

  catalogoTemas.forEach(function (tema) {
    const coincideClima = filtroClimaActual === "Todos" || tema.clima === filtroClimaActual;
    const tituloNormalizado = normalizarTexto(tema.titulo);
    const discoNormalizado = normalizarTexto(tema.disco);
    const coincideTexto =
      consultaLimpia === "" ||
      tituloNormalizado.includes(consultaLimpia) ||
      discoNormalizado.includes(consultaLimpia);

    if (coincideClima && coincideTexto) {
      const yaElegida = estaEnLista(tema.id);

      const item = document.createElement("li");
      item.classList.add("catalogo-item");
      if (yaElegida) {
        item.classList.add("elegida");
      }

      const bloqueSuperior = document.createElement("div");

      const titulo = document.createElement("h3");
      titulo.classList.add("tema-titulo");
      titulo.innerText = tema.titulo;

      const meta = document.createElement("p");
      meta.classList.add("tema-meta");
      meta.innerText = tema.disco + " (" + tema.anio + ")";

      const etiqueta = document.createElement("span");
      etiqueta.classList.add("tema-etiqueta", "dato");
      etiqueta.innerText = tema.clima;

      bloqueSuperior.append(titulo, meta);

      const bloqueInferior = document.createElement("div");
      const botonAgregar = document.createElement("button");
      botonAgregar.type = "button";
      botonAgregar.classList.add("btn-agregar", "dato");

      if (yaElegida) {
        botonAgregar.innerText = "En la lista";
        botonAgregar.disabled = true;
      } else if (listaCompleta) {
        botonAgregar.innerText = "Cupo completo (10)";
        botonAgregar.disabled = true;
      } else {
        botonAgregar.innerText = "+ Sumar a la lista";
        botonAgregar.addEventListener("click", function () {
          agregarTema(tema);
        });
      }

      bloqueInferior.append(botonAgregar);
      item.append(bloqueSuperior, etiqueta, bloqueInferior);
      nodosTarjeta.push(item);
    }
  });

  listaCatalogo.replaceChildren(...nodosTarjeta);

  if (nodosTarjeta.length === 0) {
    estadoCatalogo.innerText = "No se encontraron canciones con ese filtro o búsqueda.";
  } else {
    estadoCatalogo.innerText = "Mostrando " + nodosTarjeta.length + " canciones disponibles.";
  }
}

// ---------- 5. Renderizado de la hoja celeste de escenario ----------
function renderizarHoja() {
  const filas = [];
  const cantidad = listaElegida.length;

  contadorSeleccion.innerText = cantidad + " / " + MAXIMO_TEMAS;

  if (cantidad === 0) {
    avisoHoja.innerText = "Hacé clic en los temas del catálogo para ir llenando la hoja.";
  } else if (cantidad < MAXIMO_TEMAS) {
    const faltan = MAXIMO_TEMAS - cantidad;
    avisoHoja.innerText = "Elegiste " + cantidad + ". Faltan " + faltan + " canciones para completar el show.";
  } else {
    avisoHoja.innerText = "Lista completa. Definí apertura (1.), cierre (10.) y confirmá.";
  }

  for (let i = 0; i < cantidad; i++) {
    const tema = listaElegida[i];
    const fila = document.createElement("li");
    fila.classList.add("hoja-fila");

    // Líneas punteadas después del puesto 4 (index 3) y puesto 8 (index 7)
    if (i === 3 || i === 7) {
      fila.classList.add("corte-bloque");
    }

    const info = document.createElement("div");
    info.classList.add("hoja-info");

    const numero = document.createElement("span");
    numero.classList.add("hoja-numero");
    numero.innerText = (i + 1) + ".";

    const nombre = document.createElement("span");
    nombre.classList.add("hoja-cancion");
    nombre.innerText = tema.titulo;

    info.append(numero, nombre);

    if (i === 0) {
      const marcaInicio = document.createElement("span");
      marcaInicio.classList.add("hoja-rol");
      marcaInicio.innerText = "Abre";
      info.append(marcaInicio);
    } else if (i === MAXIMO_TEMAS - 1 && cantidad === MAXIMO_TEMAS) {
      const marcaCierre = document.createElement("span");
      marcaCierre.classList.add("hoja-rol");
      marcaCierre.innerText = "Cierra";
      info.append(marcaCierre);
    }

    const controles = document.createElement("div");
    controles.classList.add("hoja-controles");

    // Botón Abrir (mover al puesto 1)
    const btnAbrir = document.createElement("button");
    btnAbrir.type = "button";
    btnAbrir.classList.add("ctrl-btn");
    btnAbrir.innerText = "Abrir";
    btnAbrir.title = "Mover al puesto 1 para abrir el recital";
    btnAbrir.disabled = i === 0;
    btnAbrir.addEventListener("click", function () {
      moverAlInicio(i);
    });

    // Botón Cerrar (mover al último puesto)
    const btnCerrar = document.createElement("button");
    btnCerrar.type = "button";
    btnCerrar.classList.add("ctrl-btn");
    btnCerrar.innerText = "Cerrar";
    btnCerrar.title = "Mover al final para cerrar el recital";
    btnCerrar.disabled = i === cantidad - 1;
    btnCerrar.addEventListener("click", function () {
      moverAlFinal(i);
    });

    // Botón Subir (↑)
    const btnSubir = document.createElement("button");
    btnSubir.type = "button";
    btnSubir.classList.add("ctrl-btn");
    btnSubir.innerText = "↑";
    btnSubir.setAttribute("aria-label", "Subir " + tema.titulo);
    btnSubir.disabled = i === 0;
    btnSubir.addEventListener("click", function () {
      moverPosicion(i, -1);
    });

    // Botón Bajar (↓)
    const btnBajar = document.createElement("button");
    btnBajar.type = "button";
    btnBajar.classList.add("ctrl-btn");
    btnBajar.innerText = "↓";
    btnBajar.setAttribute("aria-label", "Bajar " + tema.titulo);
    btnBajar.disabled = i === cantidad - 1;
    btnBajar.addEventListener("click", function () {
      moverPosicion(i, 1);
    });

    // Botón Quitar (×)
    const btnQuitar = document.createElement("button");
    btnQuitar.type = "button";
    btnQuitar.classList.add("ctrl-btn", "ctrl-btn--quitar");
    btnQuitar.innerText = "×";
    btnQuitar.setAttribute("aria-label", "Quitar " + tema.titulo);
    btnQuitar.addEventListener("click", function () {
      quitarTema(i);
    });

    controles.append(btnAbrir, btnCerrar, btnSubir, btnBajar, btnQuitar);
    fila.append(info, controles);
    filas.push(fila);
  }

  listaSeleccionada.replaceChildren(...filas);
  btnConfirmar.disabled = cantidad !== MAXIMO_TEMAS;
  btnDescargarJpg.disabled = cantidad === 0;
}

function actualizarVistaCompleta() {
  renderizarCatalogo();
  renderizarHoja();
}

// ---------- 6. Manipulación de la lista seleccionada ----------
function agregarTema(tema) {
  if (listaElegida.length >= MAXIMO_TEMAS || estaEnLista(tema.id)) {
    return;
  }
  listaElegida.push(tema);
  panelDiagnostico.classList.add("oculto");
  actualizarVistaCompleta();
}

function quitarTema(indice) {
  listaElegida.splice(indice, 1);
  panelDiagnostico.classList.add("oculto");
  actualizarVistaCompleta();
}

function moverPosicion(indice, direccion) {
  const nuevoIndice = indice + direccion;
  if (nuevoIndice < 0 || nuevoIndice >= listaElegida.length) {
    return;
  }
  const temp = listaElegida[indice];
  listaElegida[indice] = listaElegida[nuevoIndice];
  listaElegida[nuevoIndice] = temp;
  panelDiagnostico.classList.add("oculto");
  renderizarHoja();
}

function moverAlInicio(indice) {
  if (indice <= 0) return;
  const tema = listaElegida.splice(indice, 1)[0];
  listaElegida.unshift(tema);
  panelDiagnostico.classList.add("oculto");
  renderizarHoja();
}

function moverAlFinal(indice) {
  if (indice >= listaElegida.length - 1) return;
  const tema = listaElegida.splice(indice, 1)[0];
  listaElegida.push(tema);
  panelDiagnostico.classList.add("oculto");
  renderizarHoja();
}

function armarListaAlAzar() {
  const copiaCatalogo = catalogoTemas.slice();
  const seleccionAzar = [];

  while (seleccionAzar.length < MAXIMO_TEMAS && copiaCatalogo.length > 0) {
    const indiceAleatorio = Math.floor(Math.random() * copiaCatalogo.length);
    const elegido = copiaCatalogo.splice(indiceAleatorio, 1)[0];
    seleccionAzar.push(elegido);
  }

  listaElegida = seleccionAzar;
  panelDiagnostico.classList.add("oculto");
  actualizarVistaCompleta();
}

function reiniciarExperiencia() {
  listaElegida = [];
  filtroClimaActual = "Todos";
  textoBusqueda = "";
  buscadorTemas.value = "";

  botonesFiltro.forEach(function (boton) {
    boton.classList.remove("activo");
    if (boton.dataset.clima === "Todos") {
      boton.classList.add("activo");
    }
  });

  panelDiagnostico.classList.add("oculto");
  actualizarVistaCompleta();
}

// ---------- 7. Exportar hoja celeste de escenario como archivo .JPG ----------
function descargarListaComoJpg() {
  if (listaElegida.length === 0) return;

  const lienzo = document.createElement("canvas");
  lienzo.width = 1080;
  lienzo.height = 1520;
  const ctx = lienzo.getContext("2d");

  // Fondo papel celeste de lista de escenario
  ctx.fillStyle = "#cce3ec";
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);

  // Marco doble editorial
  ctx.strokeStyle = "#0f0f0f";
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, lienzo.width - 84, lienzo.height - 84);

  // Encabezado de la hoja
  ctx.fillStyle = "#0f0f0f";
  ctx.font = "500 22px 'Source Code Pro', monospace";
  ctx.fillText("DIVIDIDOS · LISTA DE ESCENARIO", 85, 115);

  ctx.font = "900 62px 'Archivo', sans-serif";
  ctx.fillText("SETLIST DEL SHOW", 85, 185);

  // Línea separadora gruesa
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(85, 215);
  ctx.lineTo(lienzo.width - 85, 215);
  ctx.stroke();

  // Listado de temas del 1 al 10 con líneas punteadas de corte
  let posY = 305;
  const pasoFila = 96;

  for (let i = 0; i < listaElegida.length; i++) {
    const tema = listaElegida[i];
    const numeroTexto = (i + 1) + ".";

    ctx.fillStyle = "#0f0f0f";
    ctx.font = "600 32px 'Source Code Pro', monospace";
    ctx.fillText(numeroTexto, 85, posY);

    ctx.font = "900 44px 'Archivo', sans-serif";
    ctx.fillText(tema.titulo.toUpperCase(), 165, posY);

    // Línea punteada después de los puestos 4 y 8
    if ((i === 3 || i === 7) && i < listaElegida.length - 1) {
      ctx.save();
      ctx.setLineDash([12, 10]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(85, posY + 34);
      ctx.lineTo(lienzo.width - 85, posY + 34);
      ctx.stroke();
      ctx.restore();
      posY += pasoFila + 26;
    } else {
      posY += pasoFila;
    }
  }

  // Pie de la hoja impresa
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(85, lienzo.height - 135);
  ctx.lineTo(lienzo.width - 85, lienzo.height - 135);
  ctx.stroke();

  ctx.font = "500 21px 'Source Code Pro', monospace";
  ctx.fillText("LA APLANADORA DEL ROCK · ARCHIVO INTERACTIVO 2026", 85, lienzo.height - 88);

  // Conversión a JPG y descarga directa
  const urlJpg = lienzo.toDataURL("image/jpeg", 0.92);
  const enlaceDescarga = document.createElement("a");
  enlaceDescarga.href = urlJpg;
  enlaceDescarga.download = "lista-temas-divididos.jpg";
  document.body.append(enlaceDescarga);
  enlaceDescarga.click();
  enlaceDescarga.remove();
}

// ---------- 8. Diagnóstico editorial al confirmar los 10 temas ----------
function generarDiagnosticoEditorial() {
  if (listaElegida.length !== MAXIMO_TEMAS) return;

  let cantAplanadora = 0;
  let cantFolklore = 0;
  let cantTernura = 0;
  let cantCierre = 0;

  for (let i = 0; i < listaElegida.length; i++) {
    const clima = listaElegida[i].clima;
    if (clima === "Aplanadora y Riff") {
      cantAplanadora++;
    } else if (clima === "Folklore y Raíz") {
      cantFolklore++;
    } else if (clima === "Ternura y Acústico") {
      cantTernura++;
    } else if (clima === "Cierre y Sumo") {
      cantCierre++;
    }
  }

  const temaApertura = listaElegida[0];
  const temaCierre = listaElegida[MAXIMO_TEMAS - 1];

  let lecturaClima = "";
  if (cantAplanadora >= 5) {
    lecturaClima = "Armaste una noche de alto voltaje y tracción eléctrica, bien fiel al espíritu de la aplanadora del rock.";
  } else if (cantTernura >= 4) {
    lecturaClima = "Tu lista apuesta por el costado más íntimo y poético del trío, donde la canción y la ternura ganan el centro de la escena.";
  } else if (cantFolklore >= 3) {
    lecturaClima = "Le diste un peso fuerte a la raíz criolla y al pulso folklórico, un rasgo que distingue a Divididos dentro del rock argentino.";
  } else if (cantCierre >= 3) {
    lecturaClima = "El repertorio respira homenaje, memoria y desborde, conectando la historia de Sumo con el presente del escenario.";
  } else {
    lecturaClima = "Lograste un equilibrio exacto entre potencia eléctrica, raíz folklórica y momentos de intimidad, igual que en las noches largas de Flores.";
  }

  const parrafoClima = document.createElement("p");
  parrafoClima.innerText = lecturaClima;

  const parrafoExtremos = document.createElement("p");
  parrafoExtremos.innerText =
    "El recital arranca con \"" + temaApertura.titulo + "\" (" + temaApertura.disco + ", " + temaApertura.anio + ") " +
    "y baja el telón en los bises con \"" + temaCierre.titulo + "\" (" + temaCierre.disco + ", " + temaCierre.anio + ").";

  const contenedorMetricas = document.createElement("div");
  contenedorMetricas.classList.add("diagnostico-metricas");

  const metricas = [
    "Aplanadora: " + cantAplanadora + "/10",
    "Folklore: " + cantFolklore + "/10",
    "Ternura: " + cantTernura + "/10",
    "Cierre y Sumo: " + cantCierre + "/10"
  ];

  metricas.forEach(function (textoMetrica) {
    const chip = document.createElement("span");
    chip.classList.add("metrica-chip");
    chip.innerText = textoMetrica;
    contenedorMetricas.append(chip);
  });

  contenidoDiagnostico.replaceChildren(parrafoClima, parrafoExtremos, contenedorMetricas);
  panelDiagnostico.classList.remove("oculto");
  panelDiagnostico.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ---------- 9. Eventos de interfaz ----------
buscadorTemas.addEventListener("input", function (evento) {
  textoBusqueda = evento.target.value;
  renderizarCatalogo();
});

botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesFiltro.forEach(function (b) {
      b.classList.remove("activo");
    });
    boton.classList.add("activo");
    filtroClimaActual = boton.dataset.clima;
    renderizarCatalogo();
  });
});

btnAzar.addEventListener("click", armarListaAlAzar);
btnVaciar.addEventListener("click", reiniciarExperiencia);
btnConfirmar.addEventListener("click", generarDiagnosticoEditorial);
btnReiniciar.addEventListener("click", reiniciarExperiencia);
btnDescargarJpg.addEventListener("click", descargarListaComoJpg);
btnDescargarJpgFinal.addEventListener("click", descargarListaComoJpg);

// ---------- 10. Inicialización ----------
actualizarVistaCompleta();