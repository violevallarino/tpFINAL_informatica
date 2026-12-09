// ==========================================================
// Divididos | obra/js/obra.js
// Integración de iTunes Search API (Apple) con async / await
// ==========================================================

// ---------- 1. Constantes y respaldo curado local ----------
const URL_API_ALBUMES = "https://itunes.apple.com/search?term=Divididos&entity=album&country=AR&limit=50";

const TAPA_RESPALDO_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
      '<rect width="600" height="600" fill="#141414"/>' +
      '<line x1="300" y1="60" x2="300" y2="540" stroke="#65A6BF" stroke-width="2"/>' +
      '<text x="300" y="290" fill="#EEF0F5" font-family="sans-serif" font-size="34" font-weight="bold" text-anchor="middle">DIVIDIDOS</text>' +
      '<text x="300" y="335" fill="#65A6BF" font-family="monospace" font-size="16" text-anchor="middle">ARCHIVO DISCOGRÁFICO</text>' +
    "</svg>"
  );

// Array de respaldo curado local (estudio y en vivo)
const DISCOS_RESPALDO = [
  {
    collectionId: 1001,
    titulo: "40 dibujos ahí en el piso",
    anio: 1989,
    cantidadTemas: 13,
    tapa: TAPA_RESPALDO_SVG,
    sello: "CBS / Columbia",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Camarón Bombay", duracion: "01:12", previewUrl: "" },
      { numero: 2, titulo: "Che, qué esperás?", duracion: "04:05", previewUrl: "" },
      { numero: 3, titulo: "La mosca porteña", duracion: "04:32", previewUrl: "" },
      { numero: 4, titulo: "Haciendo cosas raras", duracion: "03:08", previewUrl: "" },
      { numero: 5, titulo: "Los sueños y las guerras", duracion: "04:01", previewUrl: "" },
      { numero: 6, titulo: "Gárgara larga", duracion: "04:28", previewUrl: "" },
      { numero: 7, titulo: "Un montón de huesos", duracion: "04:39", previewUrl: "" },
      { numero: 8, titulo: "Light My Fire", duracion: "03:49", previewUrl: "" }
    ]
  },
  {
    collectionId: 1002,
    titulo: "Acariciando lo áspero",
    anio: 1991,
    cantidadTemas: 13,
    tapa: TAPA_RESPALDO_SVG,
    sello: "EMI Odeón",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "El 38", duracion: "02:30", previewUrl: "" },
      { numero: 2, titulo: "Sábado", duracion: "04:15", previewUrl: "" },
      { numero: 3, titulo: "Cuadros colgados", duracion: "02:23", previewUrl: "" },
      { numero: 4, titulo: "Cielito lindo", duracion: "03:39", previewUrl: "" },
      { numero: 5, titulo: "¿Qué tal?", duracion: "03:01", previewUrl: "" },
      { numero: 6, titulo: "Sisters", duracion: "04:45", previewUrl: "" },
      { numero: 7, titulo: "Ala delta", duracion: "05:55", previewUrl: "" },
      { numero: 8, titulo: "Paraguay", duracion: "05:22", previewUrl: "" }
    ]
  },
  {
    collectionId: 1003,
    titulo: "La era de la boludez",
    anio: 1993,
    cantidadTemas: 14,
    tapa: TAPA_RESPALDO_SVG,
    sello: "PolyGram",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Salir a asustar", duracion: "03:22", previewUrl: "" },
      { numero: 2, titulo: "Ortega y Gases", duracion: "02:32", previewUrl: "" },
      { numero: 3, titulo: "El arriero", duracion: "06:39", previewUrl: "" },
      { numero: 4, titulo: "Salir a comprar", duracion: "04:39", previewUrl: "" },
      { numero: 5, titulo: "¿Qué ves?", duracion: "05:13", previewUrl: "" },
      { numero: 6, titulo: "Pestaña de camello", duracion: "01:17", previewUrl: "" },
      { numero: 7, titulo: "Rasputín / Hey Jude", duracion: "03:54", previewUrl: "" },
      { numero: 8, titulo: "Paisano de Hurlingham", duracion: "03:56", previewUrl: "" }
    ]
  },
  {
    collectionId: 1004,
    titulo: "Otro le travaladna",
    anio: 1995,
    cantidadTemas: 14,
    tapa: TAPA_RESPALDO_SVG,
    sello: "PolyGram",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Tomando mate en La Paz", duracion: "04:22", previewUrl: "" },
      { numero: 2, titulo: "Volver ni a palos", duracion: "02:56", previewUrl: "" },
      { numero: 3, titulo: "Basta fuerte", duracion: "04:55", previewUrl: "" },
      { numero: 4, titulo: "15-5", duracion: "02:33", previewUrl: "" },
      { numero: 5, titulo: "Bolero coya", duracion: "02:18", previewUrl: "" },
      { numero: 6, titulo: "Agua en Buenos Aires", duracion: "04:41", previewUrl: "" }
    ]
  },
  {
    collectionId: 1005,
    titulo: "Gol de mujer",
    anio: 1998,
    cantidadTemas: 17,
    tapa: TAPA_RESPALDO_SVG,
    sello: "BMG",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Alma de budín", duracion: "02:58", previewUrl: "" },
      { numero: 2, titulo: "Nene de antes", duracion: "04:11", previewUrl: "" },
      { numero: 3, titulo: "Luca", duracion: "03:57", previewUrl: "" },
      { numero: 4, titulo: "Clavador de querubín", duracion: "01:38", previewUrl: "" },
      { numero: 5, titulo: "Sobrio a las piñas / Quién se tomó todo el vino", duracion: "04:29", previewUrl: "" },
      { numero: 6, titulo: "Libre el jabalí", duracion: "02:47", previewUrl: "" }
    ]
  },
  {
    collectionId: 1006,
    titulo: "Narigón del siglo",
    anio: 2000,
    cantidadTemas: 13,
    tapa: TAPA_RESPALDO_SVG,
    sello: "BMG",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Casi estatua", duracion: "03:42", previewUrl: "" },
      { numero: 2, titulo: "Par mil", duracion: "03:19", previewUrl: "" },
      { numero: 3, titulo: "Tanto anteojo", duracion: "03:04", previewUrl: "" },
      { numero: 4, titulo: "Como un cuento", duracion: "04:44", previewUrl: "" },
      { numero: 5, titulo: "Spaghetti del rock", duracion: "03:32", previewUrl: "" },
      { numero: 6, titulo: "Elefantes en Europa", duracion: "03:25", previewUrl: "" }
    ]
  },
  {
    collectionId: 1007,
    titulo: "Viveza criolla (En vivo)",
    anio: 2000,
    cantidadTemas: 24,
    tapa: TAPA_RESPALDO_SVG,
    sello: "BMG",
    formato: "En vivo",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "El 38 (En vivo)", duracion: "03:10", previewUrl: "" },
      { numero: 2, titulo: "Sábado (En vivo)", duracion: "04:40", previewUrl: "" },
      { numero: 3, titulo: "Ala delta (En vivo)", duracion: "06:15", previewUrl: "" },
      { numero: 4, titulo: "El arriero (En vivo)", duracion: "07:05", previewUrl: "" }
    ]
  },
  {
    collectionId: 1008,
    titulo: "Vengo del placard de otro",
    anio: 2002,
    cantidadTemas: 14,
    tapa: TAPA_RESPALDO_SVG,
    sello: "BMG",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Cajita musical", duracion: "05:31", previewUrl: "" },
      { numero: 2, titulo: "Ay, qué dios boludo", duracion: "04:24", previewUrl: "" },
      { numero: 3, titulo: "Brillo triste de un canchero", duracion: "04:33", previewUrl: "" },
      { numero: 4, titulo: "Villancico del horror", duracion: "04:06", previewUrl: "" },
      { numero: 5, titulo: "Pasiones zurdas derechas", duracion: "03:35", previewUrl: "" },
      { numero: 6, titulo: "Pepe Lui", duracion: "04:08", previewUrl: "" }
    ]
  },
  {
    collectionId: 1009,
    titulo: "Vivo acá",
    anio: 2003,
    cantidadTemas: 15,
    tapa: TAPA_RESPALDO_SVG,
    sello: "BMG",
    formato: "En vivo",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Guanuqueando (En vivo)", duracion: "05:42", previewUrl: "" },
      { numero: 2, titulo: "Spaghetti del rock (En vivo)", duracion: "04:05", previewUrl: "" },
      { numero: 3, titulo: "Par mil (En vivo)", duracion: "03:50", previewUrl: "" }
    ]
  },
  {
    collectionId: 1010,
    titulo: "Amapola del 66",
    anio: 2010,
    cantidadTemas: 13,
    tapa: TAPA_RESPALDO_SVG,
    sello: "La Calandria",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Hombre en U", duracion: "03:54", previewUrl: "" },
      { numero: 2, titulo: "Buscando un ángel", duracion: "04:18", previewUrl: "" },
      { numero: 3, titulo: "Mantecoso", duracion: "05:26", previewUrl: "" },
      { numero: 4, titulo: "Muerto a laburar", duracion: "04:49", previewUrl: "" },
      { numero: 5, titulo: "Amapola del 66", duracion: "06:11", previewUrl: "" },
      { numero: 6, titulo: "Avanzando retrocedo", duracion: "04:02", previewUrl: "" }
    ]
  },
  {
    collectionId: 1011,
    titulo: "Audio y agua (En vivo)",
    anio: 2011,
    cantidadTemas: 22,
    tapa: TAPA_RESPALDO_SVG,
    sello: "La Calandria",
    formato: "En vivo",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Hombre en U (En vivo)", duracion: "04:20", previewUrl: "" },
      { numero: 2, titulo: "Amapola del 66 (En vivo)", duracion: "06:35", previewUrl: "" },
      { numero: 3, titulo: "Rasputín / Hey Jude (En vivo)", duracion: "04:50", previewUrl: "" }
    ]
  },
  {
    collectionId: 1012,
    titulo: "Haciendo cosas raras",
    anio: 2018,
    cantidadTemas: 11,
    tapa: TAPA_RESPALDO_SVG,
    sello: "La Calandria",
    formato: "De estudio",
    esRespaldo: true,
    temasRespaldo: [
      { numero: 1, titulo: "Caballos de la noche", duracion: "04:09", previewUrl: "" },
      { numero: 2, titulo: "Haciendo cosas raras", duracion: "03:01", previewUrl: "" },
      { numero: 3, titulo: "Che, qué esperás?", duracion: "04:12", previewUrl: "" },
      { numero: 4, titulo: "La mosca porteña", duracion: "04:40", previewUrl: "" },
      { numero: 5, titulo: "Camarón Bombay", duracion: "01:14", previewUrl: "" }
    ]
  }
];

// ---------- 2. Variables de estado y referencias al DOM ----------
let discografiaCompleta = [];
let formatoSeleccionado = "Todos";
let busquedaActual = "";
let ordenAscendente = true;
let usandoRespaldoLocal = false;

const reproductorAudio = new Audio();
let botonAudioActivo = null;
let filaCancionActiva = null;

const buscadorDiscos = document.getElementById("buscadorDiscos");
const botonesFormato = document.querySelectorAll(".filtro-formato");
const botonOrden = document.getElementById("botonOrden");
const estadoApi = document.getElementById("estadoApi");
const indicadorCarga = document.getElementById("indicadorCarga");
const grillaDiscos = document.getElementById("grillaDiscos");

const modalElemento = document.getElementById("modalDetalleDisco");
const modalBootstrap = modalElemento ? new bootstrap.Modal(modalElemento) : null;
const modalFormatoDisco = document.getElementById("modalFormatoDisco");
const modalTituloDisco = document.getElementById("modalTituloDisco");
const modalTapaDisco = document.getElementById("modalTapaDisco");
const modalFormatoDetalle = document.getElementById("modalFormatoDetalle");
const modalAnioDisco = document.getElementById("modalAnioDisco");
const modalCantidadDisco = document.getElementById("modalCantidadDisco");
const modalSelloDisco = document.getElementById("modalSelloDisco");
const estadoReproductor = document.getElementById("estadoReproductor");
const estadoModal = document.getElementById("estadoModal");
const listaCanciones = document.getElementById("listaCanciones");

// ---------- 3. Funciones de transformación y clasificación ----------
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function esSingleOEP(tituloNormalizado, cantidadTemas) {
  // 1. Etiquetas habituales de sencillos en Apple / iTunes
  if (
    tituloNormalizado.includes("- single") ||
    tituloNormalizado.includes("- ep") ||
    tituloNormalizado.endsWith(" single")
  ) {
    return true;
  }

  // 2. Los discos de estudio y en vivo de Divididos tienen al menos 10 temas;
  // cualquier lanzamiento de 1 a 3 temas es un sencillo
  if (typeof cantidadTemas === "number" && cantidadTemas > 0 && cantidadTemas < 4) {
    return true;
  }

  // 3. Respaldo explícito de títulos de sencillos
  const singlesExcluidos = [
    "living de trincheras",
    "caballos de la noche (la foca)",
    "mundo ganado",
    "16/2/19 flores (en vivo)",
    "nada tengo",
    "cabalgata deportiva",
    "aburridos peligrosos",
    "insomnio (pandemico con celulares)",
    "san saltarin"
  ];

  return singlesExcluidos.includes(tituloNormalizado);
}

function clasificarFormatoGrabacion(titulo) {
  const limpio = normalizarTexto(titulo);
  const palabrasEnVivo = [
    "en vivo",
    "vivo",
    "live",
    "estadio",
    "obras",
    "luna park",
    "velez",
    "flores",
    "viveza criolla",
    "audio y agua",
    "tilcara",
    "concierto"
  ];

  for (let i = 0; i < palabrasEnVivo.length; i++) {
    if (limpio.includes(palabrasEnVivo[i])) {
      return "En vivo";
    }
  }
  return "De estudio";
}

function formatearDuracion(milisegundos) {
  if (!milisegundos || typeof milisegundos !== "number") {
    return "--:--";
  }
  const totalSegundos = Math.floor(milisegundos / 1000);
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  const minTexto = minutos < 10 ? "0" + minutos : String(minutos);
  const segTexto = segundos < 10 ? "0" + segundos : String(segundos);
  return minTexto + ":" + segTexto;
}

function procesarAlbumesJson(resultadosCrudos) {
  const titulosVistos = [];
  const albumesProcesados = [];

  for (let i = 0; i < resultadosCrudos.length; i++) {
    const item = resultadosCrudos[i];

    const esDivididos =
      typeof item.artistName === "string" &&
      item.artistName.trim().toLowerCase() === "divididos";
    const esAlbum = item.collectionType === "Album";

    if (!esDivididos || !esAlbum || !item.collectionName) {
      continue;
    }

    const tituloLimpio = item.collectionName.trim();
    const claveTitulo = normalizarTexto(tituloLimpio);

    // Descartamos singles y EPs
    if (esSingleOEP(claveTitulo, item.trackCount)) {
      continue;
    }

    // Descartamos duplicados
    if (titulosVistos.includes(claveTitulo)) {
      continue;
    }
    titulosVistos.push(claveTitulo);

    const anioExtraido = item.releaseDate
      ? parseInt(item.releaseDate.slice(0, 4), 10)
      : 1990;

    const tapaAltaCalidad = item.artworkUrl100
      ? item.artworkUrl100.replace("100x100bb", "600x600bb")
      : TAPA_RESPALDO_SVG;

    albumesProcesados.push({
      collectionId: item.collectionId,
      titulo: tituloLimpio,
      anio: anioExtraido,
      cantidadTemas: item.trackCount || 0,
      tapa: tapaAltaCalidad,
      sello: item.copyright || "Discografía oficial",
      formato: clasificarFormatoGrabacion(tituloLimpio),
      esRespaldo: false
    });
  }

  return albumesProcesados;
}

// ---------- 4. Consulta asíncrona principal (Álbumes) ----------
async function cargarDiscografia() {
  indicadorCarga.classList.remove("oculto");
  estadoApi.classList.remove("estado--aviso");
  estadoApi.innerText = "Consultando discografía oficial en iTunes Search API...";

  try {
    const respuesta = await fetch(URL_API_ALBUMES);

    if (!respuesta.ok) {
      throw new Error("Respuesta HTTP no exitosa: " + respuesta.status);
    }

    const datosJson = await respuesta.json();

    if (!datosJson.results || datosJson.results.length === 0) {
      throw new Error("La API devolvió una lista vacía.");
    }

    const albumesFiltrados = procesarAlbumesJson(datosJson.results);

    if (albumesFiltrados.length === 0) {
      throw new Error("No se encontraron álbumes válidos tras filtrar el JSON.");
    }

    discografiaCompleta = albumesFiltrados;
    usandoRespaldoLocal = false;
    estadoApi.innerText =
      "Archivo conectado en vivo con iTunes Search API (" +
      discografiaCompleta.length +
      " álbumes catalogados).";
  } catch (error) {
    discografiaCompleta = DISCOS_RESPALDO.slice();
    usandoRespaldoLocal = true;
    estadoApi.classList.add("estado--aviso");
    estadoApi.innerText =
      "No se pudo conectar con iTunes Search API en este momento. Mostrando el archivo curado local con discos de estudio y en vivo.";
  } finally {
    indicadorCarga.classList.add("oculto");
    renderizarGrillaDiscos();
  }
}

// ---------- 5. Renderizado dinámico de la grilla de álbumes ----------
function renderizarGrillaDiscos() {
  const consulta = normalizarTexto(busquedaActual.trim());

  const filtrados = discografiaCompleta.filter(function (disco) {
    const coincideFormato =
      formatoSeleccionado === "Todos" || disco.formato === formatoSeleccionado;
    const coincideBusqueda =
      consulta === "" || normalizarTexto(disco.titulo).includes(consulta);
    return coincideFormato && coincideBusqueda;
  });

  filtrados.sort(function (a, b) {
    return ordenAscendente ? a.anio - b.anio : b.anio - a.anio;
  });

  const tarjetas = [];

  for (let i = 0; i < filtrados.length; i++) {
    const disco = filtrados[i];

    const articulo = document.createElement("article");
    articulo.classList.add("tarjeta-disco");

    const marcoTapa = document.createElement("div");
    marcoTapa.classList.add("tarjeta-tapa-marco");

    const imagen = document.createElement("img");
    imagen.classList.add("tarjeta-tapa-img");
    imagen.src = disco.tapa;
    imagen.alt = "Tapa del álbum " + disco.titulo + " (" + disco.anio + ")";
    imagen.width = 600;
    imagen.height = 600;
    imagen.loading = "lazy";

    const selloAnio = document.createElement("span");
    selloAnio.classList.add("tarjeta-anio-sello", "dato");
    selloAnio.innerText = String(disco.anio);

    marcoTapa.append(imagen, selloAnio);

    const cuerpo = document.createElement("div");
    cuerpo.classList.add("tarjeta-cuerpo");

    const bloqueTexto = document.createElement("div");

    const etiquetaFormato = document.createElement("span");
    etiquetaFormato.classList.add("tarjeta-formato", "dato");
    if (disco.formato === "En vivo") {
      etiquetaFormato.classList.add("tarjeta-formato--vivo");
    }
    etiquetaFormato.innerText = disco.formato;

    const titulo = document.createElement("h3");
    titulo.classList.add("tarjeta-titulo", "ancho");
    titulo.innerText = disco.titulo;

    const meta = document.createElement("p");
    meta.classList.add("tarjeta-meta", "dato");
    meta.innerText = disco.cantidadTemas + " canciones";

    bloqueTexto.append(etiquetaFormato, titulo, meta);

    const botonDetalle = document.createElement("button");
    botonDetalle.type = "button";
    botonDetalle.classList.add("boton-detalle-disco", "dato");
    botonDetalle.innerText = "Ver temas y escuchar";
    botonDetalle.addEventListener("click", function () {
      abrirDetalleDisco(disco);
    });

    cuerpo.append(bloqueTexto, botonDetalle);
    articulo.append(marcoTapa, cuerpo);
    tarjetas.push(articulo);
  }

  if (tarjetas.length === 0) {
    const mensajeVacio = document.createElement("p");
    mensajeVacio.classList.add("dato");
    mensajeVacio.innerText = "No hay álbumes que coincidan con esa búsqueda o filtro.";
    grillaDiscos.replaceChildren(mensajeVacio);
  } else {
    grillaDiscos.replaceChildren(...tarjetas);
  }
}

// ---------- 6. Control del reproductor de audio (30 segundos) ----------
function detenerAudioActual() {
  reproductorAudio.pause();
  reproductorAudio.currentTime = 0;

  if (botonAudioActivo) {
    botonAudioActivo.classList.remove("reproduciendo");
    botonAudioActivo.innerText = "Escuchar 30 s";
    botonAudioActivo.setAttribute("aria-pressed", "false");
    botonAudioActivo = null;
  }

  if (filaCancionActiva) {
    filaCancionActiva.classList.remove("activa");
    filaCancionActiva = null;
  }

  estadoReproductor.classList.remove("sonando");
  estadoReproductor.innerText = "En pausa";
}

function alternarReproduccion(cancion, boton, fila) {
  const esMismaCancion = botonAudioActivo === boton && !reproductorAudio.paused;

  detenerAudioActual();

  if (esMismaCancion) {
    return;
  }

  reproductorAudio.src = cancion.previewUrl;
  reproductorAudio
    .play()
    .then(function () {
      botonAudioActivo = boton;
      filaCancionActiva = fila;
      boton.classList.add("reproduciendo");
      boton.innerText = "Pausar";
      boton.setAttribute("aria-pressed", "true");
      fila.classList.add("activa");

      estadoReproductor.classList.add("sonando");
      estadoReproductor.innerText = "Sonando: " + cancion.titulo;
    })
    .catch(function () {
      estadoReproductor.innerText = "No se pudo reproducir el adelanto";
    });
}

reproductorAudio.addEventListener("ended", detenerAudioActual);

if (modalElemento) {
  modalElemento.addEventListener("hidden.bs.modal", detenerAudioActual);
}

// ---------- 7. Segunda consulta asíncrona: tracklist del álbum ----------
function renderizarListaCanciones(canciones) {
  const nodosFila = [];

  for (let i = 0; i < canciones.length; i++) {
    const tema = canciones[i];

    const fila = document.createElement("li");
    fila.classList.add("cancion-fila");

    const info = document.createElement("div");
    info.classList.add("cancion-info");

    const numero = document.createElement("span");
    numero.classList.add("cancion-numero", "dato");
    const numFormateado = tema.numero < 10 ? "0" + tema.numero : String(tema.numero);
    numero.innerText = numFormateado;

    const titulo = document.createElement("span");
    titulo.classList.add("cancion-titulo");
    titulo.innerText = tema.titulo;

    info.append(numero, titulo);

    const acciones = document.createElement("div");
    acciones.classList.add("cancion-acciones");

    const duracion = document.createElement("span");
    duracion.classList.add("cancion-duracion", "dato");
    duracion.innerText = tema.duracion;

    const botonPlay = document.createElement("button");
    botonPlay.type = "button";
    botonPlay.classList.add("boton-audio", "dato");
    botonPlay.setAttribute("aria-pressed", "false");

    if (tema.previewUrl) {
      botonPlay.innerText = "Escuchar 30 s";
      botonPlay.addEventListener("click", function () {
        alternarReproduccion(tema, botonPlay, fila);
      });
    } else {
      botonPlay.innerText = "Sin adelanto";
      botonPlay.disabled = true;
    }

    acciones.append(duracion, botonPlay);
    fila.append(info, acciones);
    nodosFila.push(fila);
  }

  listaCanciones.replaceChildren(...nodosFila);
}

// Consulta alternativa por búsqueda si el endpoint lookup falla con 502 en Apple
async function buscarCancionesPorTituloAlbum(disco) {
  const consulta = encodeURIComponent("Divididos " + disco.titulo);
  const urlBusqueda = "https://itunes.apple.com/search?term=" + consulta + "&entity=song&country=AR&limit=35";
  const respuesta = await fetch(urlBusqueda);

  if (!respuesta.ok) {
    throw new Error("Falló también la búsqueda alternativa.");
  }

  const datos = await respuesta.json();
  const pistas = [];

  for (let i = 0; i < (datos.results || []).length; i++) {
    const item = datos.results[i];
    const esDivididos =
      typeof item.artistName === "string" &&
      item.artistName.trim().toLowerCase() === "divididos";

    if (esDivididos && item.collectionId === disco.collectionId && item.trackName) {
      pistas.push({
        numero: item.trackNumber || pistas.length + 1,
        titulo: item.trackName,
        duracion: formatearDuracion(item.trackTimeMillis),
        previewUrl: item.previewUrl || ""
      });
    }
  }

  pistas.sort(function (a, b) {
    return a.numero - b.numero;
  });

  return pistas;
}

async function abrirDetalleDisco(disco) {
  detenerAudioActual();

  modalFormatoDisco.innerText = "Álbum " + disco.formato.toLowerCase();
  modalTituloDisco.innerText = disco.titulo;
  modalTapaDisco.src = disco.tapa;
  modalTapaDisco.alt = "Portada de " + disco.titulo;
  modalFormatoDetalle.innerText = disco.formato;
  modalAnioDisco.innerText = String(disco.anio);
  modalCantidadDisco.innerText = disco.cantidadTemas + " temas";
  modalSelloDisco.innerText = disco.sello;

  listaCanciones.replaceChildren();
  estadoModal.innerText = "Buscando lista de canciones...";

  if (modalBootstrap) {
    modalBootstrap.show();
  }

  if (usandoRespaldoLocal || disco.esRespaldo) {
    estadoModal.innerText = "Listado de referencia local (sin conexión a adelantos externos).";
    renderizarListaCanciones(disco.temasRespaldo || []);
    return;
  }

  try {
    let cancionesProcesadas = [];

    try {
      const urlLookup =
        "https://itunes.apple.com/lookup?id=" +
        encodeURIComponent(disco.collectionId) +
        "&entity=song&country=AR";

      const respuesta = await fetch(urlLookup);

      if (!respuesta.ok) {
        throw new Error("Lookup HTTP " + respuesta.status);
      }

      const datosJson = await respuesta.json();
      const resultados = datosJson.results || [];

      for (let i = 0; i < resultados.length; i++) {
        const pista = resultados[i];
        if (pista.wrapperType === "track" && pista.trackName) {
          cancionesProcesadas.push({
            numero: pista.trackNumber || cancionesProcesadas.length + 1,
            titulo: pista.trackName,
            duracion: formatearDuracion(pista.trackTimeMillis),
            previewUrl: pista.previewUrl || ""
          });
        }
      }
    } catch (errorLookup) {
      // Plan B automático si lookup devuelve 502: consultamos por search
      cancionesProcesadas = await buscarCancionesPorTituloAlbum(disco);
    }

    if (cancionesProcesadas.length === 0) {
      estadoModal.innerText = "No se encontraron pistas disponibles para este álbum en este momento.";
      return;
    }

    estadoModal.innerText = "Seleccioná cualquier canción para escuchar su adelanto de 30 segundos.";
    renderizarListaCanciones(cancionesProcesadas);
  } catch (error) {
    estadoModal.innerText =
      "Los servidores de Apple no devolvieron las pistas de este álbum en este momento. Probá con otro disco.";
  }
}

// ---------- 8. Eventos de búsqueda, filtros y orden ----------
buscadorDiscos.addEventListener("input", function (evento) {
  busquedaActual = evento.target.value;
  renderizarGrillaDiscos();
});

botonesFormato.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesFormato.forEach(function (b) {
      b.classList.remove("activo");
      b.setAttribute("aria-pressed", "false");
    });
    boton.classList.add("activo");
    boton.setAttribute("aria-pressed", "true");
    formatoSeleccionado = boton.dataset.formato;
    renderizarGrillaDiscos();
  });
});

botonOrden.addEventListener("click", function () {
  ordenAscendente = !ordenAscendente;
  botonOrden.setAttribute("aria-pressed", String(!ordenAscendente));
  botonOrden.innerText = ordenAscendente
    ? "Orden: Antiguos primero ↑"
    : "Orden: Recientes primero ↓";
  renderizarGrillaDiscos();
});

// ---------- 9. Inicialización ----------
cargarDiscografia();