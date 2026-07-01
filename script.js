/* =========================================================
   aysen vivo - script.js
   ac esta la logica de la ua2: dom, formulario, arreglos y funciones
   ========================================================= */

// iconos sueltos que se repiten en varias tarjetas (ubicacion y cupos)
// son svg fijos, no vienen de datos de usuario, asi que va bien con innerHTML
const ICONO_UBICACION = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.7-6-10a6 6 0 1 1 12 0c0 4.3-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>`;

const ICONO_CUPOS = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a2 2 0 0 0 0 4v3h18v-3a2 2 0 0 1 0-4V6H3z"/></svg>`;

// un svg por cada tipo de experiencia, se usan en vez de emojis
const iconosPorNombre = {
  brujula: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5 12.8 12.8 9.5 14.5 11.2 11.2 14.5 9.5z"/></svg>`,
  glaciar: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19 9 6l3 6 2-3 6 10H4z"/><path d="M9 14h4"/></svg>`,
  cerro: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19 9 8l4 7 2-4 6 8H3z"/></svg>`,
  pez: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12s3.5-4 9-4 9 4 9 4-3.5 4-9 4-9-4-9-4z"/><path d="M21 12 23 9M21 12l2 3"/><circle cx="8" cy="12" r=".6" fill="currentColor"/></svg>`,
  kayak: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17 17 2c2 2 3 4 3 4L5 21c0 0-2-1-3-4z"/><path d="M9 15 5 19M4 2l4 4"/></svg>`,
  bus: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h16M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6"/></svg>`
};

// arreglo de objetos con los datos de las experiencias (criterio 2.1.3)
const experiencias = [
  {
    id: 1,
    nombre: "Capillas de Mármol",
    categoria: "Navegación",
    lugar: "Puerto Río Tranquilo",
    precio: 35000,
    cuposDisponibles: 8,
    descripcion: "Navegación por el Lago General Carrera para admirar las formaciones de mármol esculpidas por el agua durante miles de años.",
    icono: "brujula"
  },
  {
    id: 2,
    nombre: "Navegación Laguna San Rafael",
    categoria: "Navegación",
    lugar: "Laguna San Rafael",
    precio: 120000,
    cuposDisponibles: 6,
    descripcion: "Excursión en barco hasta el ventisquero San Rafael, uno de los glaciares más accesibles de la Patagonia.",
    icono: "glaciar"
  },
  {
    id: 3,
    nombre: "Trekking Cerro Castillo",
    categoria: "Trekking",
    lugar: "Cerro Castillo",
    precio: 45000,
    cuposDisponibles: 12,
    descripcion: "Caminata guiada por senderos de montaña con vista a las imponentes agujas graníticas del Cerro Castillo.",
    icono: "cerro"
  },
  {
    id: 4,
    nombre: "Pesca con mosca en Río Baker",
    categoria: "Pesca",
    lugar: "Cochrane",
    precio: 60000,
    cuposDisponibles: 4,
    descripcion: "Jornada de pesca con mosca en las aguas turquesa del Río Baker, uno de los ríos más caudalosos de Chile.",
    icono: "pez"
  },
  {
    id: 5,
    nombre: "Kayak en Fiordos de Chile Chico",
    categoria: "Navegación",
    lugar: "Chile Chico",
    precio: 40000,
    cuposDisponibles: 10,
    descripcion: "Recorrido en kayak por los fiordos y costas del Lago General Carrera, explorando caletas y acantilados.",
    icono: "kayak"
  },
  {
    id: 6,
    nombre: "Ruta Carretera Austral",
    categoria: "Cultura",
    lugar: "Caleta Tortel",
    precio: 55000,
    cuposDisponibles: 15,
    descripcion: "Recorrido cultural por Caleta Tortel y sus icónicas pasarelas de madera, conociendo la historia de la Carretera Austral.",
    icono: "bus"
  }
];

// referencias del dom que se usan varias veces
const contenedorExperiencias = document.getElementById("contenedor-experiencias");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const selectExperiencia = document.getElementById("experiencia");
const formReserva = document.getElementById("form-reserva");
const mensajeExito = document.getElementById("mensaje-exito");

// arma la tarjeta de una experiencia y la deja lista para meter al dom
// el texto que viene de los datos se pone con textContent (nada de innerHTML con texto libre)
function crearTarjeta(experiencia) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";
  tarjeta.dataset.id = experiencia.id;

  const icono = document.createElement("div");
  icono.className = "tarjeta__icono";
  icono.setAttribute("aria-hidden", "true");
  icono.innerHTML = iconosPorNombre[experiencia.icono] || iconosPorNombre.cerro;

  const nombre = document.createElement("h3");
  nombre.className = "tarjeta__nombre";
  nombre.textContent = experiencia.nombre;

  const meta = document.createElement("div");
  meta.className = "tarjeta__meta";

  const categoria = document.createElement("span");
  categoria.className = "tarjeta__categoria";
  categoria.textContent = experiencia.categoria;

  const lugar = document.createElement("span");
  lugar.className = "tarjeta__ubicacion";
  lugar.innerHTML = ICONO_UBICACION;
  const textoLugar = document.createElement("span");
  textoLugar.textContent = experiencia.lugar;
  lugar.appendChild(textoLugar);

  meta.appendChild(categoria);
  meta.appendChild(lugar);

  const precio = document.createElement("p");
  precio.className = "tarjeta__precio";
  precio.textContent = `$${experiencia.precio.toLocaleString("es-CL")} CLP`;

  const cupos = document.createElement("p");
  cupos.className = "tarjeta__cupos";
  actualizarTextoCupos(cupos, experiencia.cuposDisponibles);

  const descripcion = document.createElement("p");
  descripcion.className = "tarjeta__descripcion";
  descripcion.textContent = experiencia.descripcion;

  const btnDetalle = document.createElement("button");
  btnDetalle.type = "button";
  btnDetalle.className = "tarjeta__btn-detalle";
  btnDetalle.textContent = "Ver más";
  btnDetalle.addEventListener("click", () => alternarDescripcion(btnDetalle, descripcion));

  tarjeta.appendChild(icono);
  tarjeta.appendChild(nombre);
  tarjeta.appendChild(meta);
  tarjeta.appendChild(precio);
  tarjeta.appendChild(cupos);
  tarjeta.appendChild(descripcion);
  tarjeta.appendChild(btnDetalle);

  return tarjeta;
}

// pone el icono y el texto de cupos disponibles en la tarjeta
function actualizarTextoCupos(elementoCupos, cuposDisponibles) {
  elementoCupos.innerHTML = ICONO_CUPOS;
  const texto = document.createElement("span");

  if (cuposDisponibles > 0) {
    texto.textContent = `${cuposDisponibles} cupos disponibles`;
    elementoCupos.classList.remove("sin-cupos");
  } else {
    texto.textContent = "sin cupos disponibles";
    elementoCupos.classList.add("sin-cupos");
  }

  elementoCupos.appendChild(texto);
}

// recorre la lista y pinta una tarjeta por cada experiencia
function renderExperiencias(lista) {
  contenedorExperiencias.innerHTML = "";

  if (lista.length === 0) {
    const vacio = document.createElement("p");
    vacio.textContent = "No hay experiencias disponibles en esta categoría.";
    contenedorExperiencias.appendChild(vacio);
    return;
  }

  lista.forEach((experiencia) => {
    const tarjeta = crearTarjeta(experiencia);
    contenedorExperiencias.appendChild(tarjeta);
  });
}

/* ---------------------------------------------------------
   3.3 Filtros e interacción con classList (criterio 2.1.1)
   --------------------------------------------------------- */

/** Filtra el arreglo de experiencias según la categoría indicada. */
function filtrarPorCategoria(categoria) {
  if (categoria === "Todos") {
    return experiencias;
  }
  return experiencias.filter((experiencia) => experiencia.categoria === categoria);
}

/** Muestra/oculta la descripción de una tarjeta usando classList.toggle. */
function alternarDescripcion(boton, descripcion) {
  const visible = descripcion.classList.toggle("visible");
  boton.textContent = visible ? "Ver menos" : "Ver más";
}

/** Configura los botones de filtro: marca el activo y vuelve a renderizar. */
function configurarFiltros() {
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      const categoriaSeleccionada = boton.dataset.categoria;
      const listaFiltrada = filtrarPorCategoria(categoriaSeleccionada);
      renderExperiencias(listaFiltrada);
    });
  });
}

/* ---------------------------------------------------------
   3.4 Formulario de reserva validado con JavaScript (2.1.2)
   --------------------------------------------------------- */

/** Llena el <select> de experiencias a partir del arreglo (2.1.3). */
function poblarSelectExperiencias() {
  experiencias.forEach((experiencia) => {
    const opcion = document.createElement("option");
    opcion.value = experiencia.id;
    opcion.textContent = `${experiencia.nombre} (${experiencia.cuposDisponibles} cupos)`;
    selectExperiencia.appendChild(opcion);
  });
}

/** Muestra un mensaje de error junto al campo indicado. */
function mostrarError(idCampo, mensaje) {
  const spanError = document.getElementById(`error-${idCampo}`);
  const input = document.getElementById(idCampo);
  if (spanError) {
    spanError.textContent = mensaje;
  }
  if (input) {
    input.classList.add("campo-invalido");
  }
}

/** Limpia todos los mensajes de error y estilos de error del formulario. */
function limpiarErrores() {
  document.querySelectorAll(".error").forEach((span) => (span.textContent = ""));
  document.querySelectorAll(".campo-invalido").forEach((campo) => campo.classList.remove("campo-invalido"));
  mensajeExito.textContent = "";
}

/** Valida el formato básico de un correo electrónico. */
function emailValido(email) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email);
}

/**
 * Valida todos los campos del formulario de reserva.
 * Devuelve true si es válido, false si hay al menos un error
 * (mostrando los mensajes correspondientes en el DOM).
 */
function validarFormulario(datos) {
  let esValido = true;

  if (datos.nombre === "") {
    mostrarError("nombre", "El nombre completo es obligatorio.");
    esValido = false;
  }

  if (datos.email === "") {
    mostrarError("email", "El correo electrónico es obligatorio.");
    esValido = false;
  } else if (!emailValido(datos.email)) {
    mostrarError("email", "Ingresa un correo electrónico válido.");
    esValido = false;
  }

  if (datos.experienciaId === "") {
    mostrarError("experiencia", "Debes seleccionar una experiencia.");
    esValido = false;
  }

  if (datos.personas === "" || Number(datos.personas) <= 0) {
    mostrarError("personas", "Indica un número de personas válido.");
    esValido = false;
  }

  if (datos.fecha === "") {
    mostrarError("fecha", "Debes seleccionar una fecha.");
    esValido = false;
  }

  // Validar cupos disponibles solo si se seleccionó una experiencia válida
  if (datos.experienciaId !== "" && datos.personas !== "" && Number(datos.personas) > 0) {
    const experiencia = experiencias.find((exp) => exp.id === Number(datos.experienciaId));
    if (experiencia && Number(datos.personas) > experiencia.cuposDisponibles) {
      mostrarError(
        "personas",
        `Solo quedan ${experiencia.cuposDisponibles} cupos disponibles para esta experiencia.`
      );
      esValido = false;
    }
  }

  return esValido;
}

/** Descuenta cupos de una experiencia y vuelve a renderizar el catálogo. */
function descontarCupo(idExperiencia, personas) {
  const experiencia = experiencias.find((exp) => exp.id === idExperiencia);
  if (experiencia) {
    experiencia.cuposDisponibles -= personas;
  }

  const categoriaActiva = document.querySelector(".filtro-btn.activo").dataset.categoria;
  renderExperiencias(filtrarPorCategoria(categoriaActiva));
  actualizarOpcionesSelect();
}

/** Actualiza el texto de las opciones del select con los cupos vigentes. */
function actualizarOpcionesSelect() {
  Array.from(selectExperiencia.options).forEach((opcion) => {
    if (opcion.value === "") return;
    const experiencia = experiencias.find((exp) => exp.id === Number(opcion.value));
    if (experiencia) {
      opcion.textContent = `${experiencia.nombre} (${experiencia.cuposDisponibles} cupos)`;
    }
  });
}

/** Maneja el envío del formulario de reserva. */
function manejarEnvioFormulario(event) {
  event.preventDefault();
  limpiarErrores();

  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    email: document.getElementById("email").value.trim(),
    experienciaId: selectExperiencia.value,
    personas: document.getElementById("personas").value.trim(),
    fecha: document.getElementById("fecha").value
  };

  if (!validarFormulario(datos)) {
    return;
  }

  descontarCupo(Number(datos.experienciaId), Number(datos.personas));

  mensajeExito.textContent = `¡Reserva confirmada, ${datos.nombre}! Te enviaremos la confirmación a ${datos.email}.`;
  formReserva.reset();
}

/* ---------------------------------------------------------
   Inicialización de la aplicación
   --------------------------------------------------------- */
function inicializarApp() {
  renderExperiencias(experiencias);
  configurarFiltros();
  poblarSelectExperiencias();
  formReserva.addEventListener("submit", manejarEnvioFormulario);
}

document.addEventListener("DOMContentLoaded", inicializarApp);
