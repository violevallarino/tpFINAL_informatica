// ==========================================================
// Divididos | participa.js
// Validación en tiempo real y envío asíncrono del formulario
// ==========================================================

// ---------- Selección de elementos del DOM ----------
const formulario = document.getElementById("formParticipa");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const campoMotivo = document.getElementById("motivo");
const campoReferencia = document.getElementById("referencia");
const campoMensaje = document.getElementById("mensaje");
const contadorMensaje = document.getElementById("contador-mensaje");
const botonEnviar = document.getElementById("botonEnviar");
const estadoFormulario = document.getElementById("estadoFormulario");

// ---------- Expresiones regulares ----------
// Permite letras (con tildes y ñ), espacios, apóstrofes y guiones; entre 2 y 50 caracteres.
// Adaptada de patrones estándar de nombres en español (MDN / RegExr).
const regexNombre = /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]{2,50}$/;

// Verifica formato básico usuario@dominio.extension sin espacios.
// Adaptada de la especificación HTML5 / MDN para validación de correo electrónico.
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Permite letras, números, signos de puntuación habituales y acentos para títulos o años.
const regexReferencia = /^[a-zA-Z0-9ÁÉÍÓÚáéíóúÑñÜü\s.,:;()'"/-]{3,80}$/;

// ---------- Funciones auxiliares de interfaz ----------
function mostrarError(campo, mensajeError) {
  const contenedorError = document.getElementById("error-" + campo.id);
  campo.classList.remove("campo--valido");
  campo.classList.add("campo--invalido");
  campo.setAttribute("aria-invalid", "true");

  if (contenedorError) {
    contenedorError.textContent = mensajeError;
  }
}

function mostrarValidez(campo) {
  const contenedorError = document.getElementById("error-" + campo.id);
  campo.classList.remove("campo--invalido");
  campo.classList.add("campo--valido");
  campo.removeAttribute("aria-invalid");

  if (contenedorError) {
    contenedorError.textContent = "";
  }
}

function limpiarEstadosVisuales() {
  const campos = [campoNombre, campoEmail, campoMotivo, campoReferencia, campoMensaje];
  campos.forEach(function (campo) {
    campo.classList.remove("campo--valido", "campo--invalido");
    campo.removeAttribute("aria-invalid");
    const contenedorError = document.getElementById("error-" + campo.id);
    if (contenedorError) {
      contenedorError.textContent = "";
    }
  });
  actualizarContador();
}

function actualizarContador() {
  if (!campoMensaje || !contadorMensaje) return;
  const largoActual = campoMensaje.value.length;
  contadorMensaje.textContent = largoActual + " / 600";
}

// ---------- Funciones de validación por campo ----------
function validarNombre() {
  const valor = campoNombre.value.trim();

  if (valor === "") {
    mostrarError(campoNombre, "Ingresá tu nombre o apodo para identificarte.");
    return false;
  }
  if (valor.length < 2) {
    mostrarError(campoNombre, "El nombre debe tener al menos 2 caracteres.");
    return false;
  }
  if (!regexNombre.test(valor)) {
    mostrarError(campoNombre, "Usá solo letras y espacios (sin números ni símbolos).");
    return false;
  }

  mostrarValidez(campoNombre);
  return true;
}

function validarEmail() {
  const valor = campoEmail.value.trim();

  if (valor === "") {
    mostrarError(campoEmail, "Ingresá una dirección de correo electrónico.");
    return false;
  }
  if (!regexEmail.test(valor)) {
    mostrarError(campoEmail, "Formato inválido. Escribí un correo como nombre@dominio.com.");
    return false;
  }

  mostrarValidez(campoEmail);
  return true;
}

function validarMotivo() {
  const valor = campoMotivo.value;

  if (valor === "") {
    mostrarError(campoMotivo, "Elegí una opción de la lista para clasificar tu aporte.");
    return false;
  }

  mostrarValidez(campoMotivo);
  return true;
}

function validarReferencia() {
  const valor = campoReferencia.value.trim();

  if (valor === "") {
    mostrarError(campoReferencia, "Indicá un disco, una canción o el año/lugar de un recital.");
    return false;
  }
  if (valor.length < 3) {
    mostrarError(campoReferencia, "Escribí al menos 3 caracteres (ej. Acariciando lo áspero).");
    return false;
  }
  if (!regexReferencia.test(valor)) {
    mostrarError(campoReferencia, "Evitá caracteres especiales no permitidos en este campo.");
    return false;
  }

  mostrarValidez(campoReferencia);
  return true;
}

function validarMensaje() {
  const valor = campoMensaje.value.trim();

  if (valor === "") {
    mostrarError(campoMensaje, "Escribí tu anécdota o mensaje antes de enviar.");
    return false;
  }
  if (valor.length < 20) {
    mostrarError(campoMensaje, "El relato es muy breve: escribí al menos 20 caracteres (" + valor.length + "/20).");
    return false;
  }
  if (valor.length > 600) {
    mostrarError(campoMensaje, "Superaste el límite de 600 caracteres.");
    return false;
  }

  mostrarValidez(campoMensaje);
  return true;
}

function validarFormularioCompleto() {
  const nombreOk = validarNombre();
  const emailOk = validarEmail();
  const motivoOk = validarMotivo();
  const referenciaOk = validarReferencia();
  const mensajeOk = validarMensaje();

  return nombreOk && emailOk && motivoOk && referenciaOk && mensajeOk;
}

// ---------- Envío asíncrono con fetch (async / await) ----------
async function enviarDatosFormulario() {
  const urlDestino = formulario.getAttribute("action");

  const datosEnvio = {
    nombre: campoNombre.value.trim(),
    email: campoEmail.value.trim(),
    motivo: campoMotivo.value,
    referencia: campoReferencia.value.trim(),
    mensaje: campoMensaje.value.trim(),
    _subject: "Nuevo aporte en Participá | Sitio Divididos",
    _template: "table"
  };

  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";
  estadoFormulario.classList.remove("estado--exito", "estado--error");
  estadoFormulario.classList.add("estado--visible");
  estadoFormulario.textContent = "Transmitiendo tu aporte al archivo...";

  try {
    const respuesta = await fetch(urlDestino, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(datosEnvio)
    });

    if (!respuesta.ok) {
      throw new Error("El servidor respondió con estado " + respuesta.status);
    }

    const resultado = await respuesta.json();

    if (resultado.success === "true" || resultado.success === true) {
      estadoFormulario.classList.remove("estado--error");
      estadoFormulario.classList.add("estado--exito");
      estadoFormulario.textContent = "Recibido. Gracias por sumar tu voz al archivo de Divididos.";
      formulario.reset();
      limpiarEstadosVisuales();
    } else {
      throw new Error("No se pudo confirmar la recepción en el servicio externo.");
    }
  } catch (error) {
    estadoFormulario.classList.remove("estado--exito");
    estadoFormulario.classList.add("estado--error");
    estadoFormulario.textContent = "Hubo un problema de conexión al enviar el formulario. Revisá tu internet o intentá nuevamente en unos segundos.";
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = "Enviar al archivo";
  }
}

// ---------- Registro de eventos (input, change y submit) ----------
if (formulario) {
  campoNombre.addEventListener("input", validarNombre);
  campoNombre.addEventListener("change", validarNombre);

  campoEmail.addEventListener("input", validarEmail);
  campoEmail.addEventListener("change", validarEmail);

  campoMotivo.addEventListener("change", validarMotivo);

  campoReferencia.addEventListener("input", validarReferencia);
  campoReferencia.addEventListener("change", validarReferencia);

  campoMensaje.addEventListener("input", function () {
    actualizarContador();
    validarMensaje();
  });
  campoMensaje.addEventListener("change", validarMensaje);

  formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const esValido = validarFormularioCompleto();

    if (!esValido) {
      estadoFormulario.classList.remove("estado--exito");
      estadoFormulario.classList.add("estado--visible", "estado--error");
      estadoFormulario.textContent = "Revisá los campos marcados antes de enviar.";

      const primerInvalido = formulario.querySelector(".campo--invalido");
      if (primerInvalido) {
        primerInvalido.focus();
      }
      return;
    }

    await enviarDatosFormulario();
  });
}