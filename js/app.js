// ===============================
// 1. REFERENCIAS Y ESTADO
// ===============================

const viewer = document.getElementById("personaje-ar");
const botones = viewer.querySelectorAll(".accion-boton");

const loader = viewer.querySelector(".loader");
const loaderFill = viewer.querySelector(".loader-fill");
const loaderText = viewer.querySelector(".loader-text");
const indicadorAR = document.getElementById("ar-indicador");

// Lista de movimientos usando tus modelos
const movimientos = [
  { src: "modelo/arweb_draco.glb", nombre: "Inicial" },
  { src: "modelo/Baile_draco.glb",   nombre: "Baile"  },
  { src: "modelo/Patada_draco.glb",   nombre: "Patada"  },
  { src: "modelo/lagartija_draco.glb",  nombre: "Ejercicio"},
];

let indiceActual = 0;   // cuál movimiento está activo
let enAR = false;       // bandera para saber si estamos en sesión AR

// Aseguramos src inicial
viewer.src = movimientos[indiceActual].src;

// ===============================
// 2. BARRA DE PROGRESO
// ===============================

viewer.addEventListener("progress", (event) => {
  const total = event.detail.totalProgress ?? 0;
  loaderFill.style.width = `${total * 100}%`;

  if (total >= 1) {
    loader.classList.add("loader-oculto");
  } else {
    loader.classList.remove("loader-oculto");
  }
});

// ===============================
// 3. REPRODUCIR ANIMACIÓN DEL MODELO CARGADO
// ===============================

function reproducirAnimacion() {
  const anims = viewer.availableAnimations || [];

  if (anims.length > 0) {
    viewer.animationName = anims[0]; // primera animación del archivo
  }
  viewer.currentTime = 0;
  viewer.play();
}

// Cada vez que cambia el modelo y termina de cargar
viewer.addEventListener("load", () => {
  reproducirAnimacion();
});

// ===============================
// 4. CAMBIAR MOVIMIENTO (DENTRO Y FUERA DE AR)
// ===============================

function cambiarMovimiento(idx) {
  if (idx < 0 || idx >= movimientos.length) return;

  indiceActual = idx;
  const mov = movimientos[indiceActual];

  // Actualiza estilo de botones
  botones.forEach((b, i) => b.classList.toggle("activo", i === indiceActual));

  // Muestra loader
  loader.classList.remove("loader-oculto");
  loaderFill.style.width = "0%";
  loaderText.textContent = `Cargando: ${mov.nombre}...`;

  // Cambia el modelo; en AR no debería desaparecer,
  // solo reemplazar la animación / pose
  viewer.src = mov.src;
}

// Click en botones
botones.forEach((boton, index) => {
  boton.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation(); // que el click no se propague
    cambiarMovimiento(index);
  });
});

// ===============================
// 5. ESTADO AR (SOLO PARA MOSTRAR EL INDICADOR)
// ===============================

viewer.addEventListener("ar-status", (event) => {
  const status = event.detail.status; // "session-started", "not-presenting", "failed"

  enAR = (status === "session-started");

  if (enAR) {
    indicadorAR.classList.add("visible");
    // Para asegurarnos de que entra a AR con el movimiento actual
    viewer.src = movimientos[indiceActual].src;
  } else {
    indicadorAR.classList.remove("visible");
  }
});
