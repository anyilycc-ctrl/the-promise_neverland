let indiceHistoria = 0;

document.addEventListener("DOMContentLoaded", () => {
  configurarNavegacion();
  iniciarHistoria();
});

function configurarNavegacion() {
  document.querySelectorAll(".tab-btn").forEach((boton) => {
    boton.addEventListener("click", () => {
      cambiarVista(boton.dataset.vista);
    });
  });
}

function cambiarVista(idVista) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.vista === idVista);
  });
  document.querySelectorAll(".vista").forEach((v) => {
    v.classList.toggle("activa", v.id === "vista-" + idVista);
  });

  if (idVista === "act2") iniciarActividad2();
  if (idVista === "act3") iniciarActividad3();
  if (idVista === "act4") iniciarActividad4();
  if (idVista === "act5") iniciarActividad5();
  if (idVista === "final") prepararVistaFinal();
}

// --- ACTIVIDAD 1: HISTORIA ---
function iniciarHistoria() {
  const btnPrev = document.getElementById("btnPrevHistoria");
  const btnNext = document.getElementById("btnNextHistoria");

  renderizarEscenaHistoria();

  btnPrev.addEventListener("click", () => {
    if (indiceHistoria > 0) {
      indiceHistoria--;
      renderizarEscenaHistoria();
    }
  });

  btnNext.addEventListener("click", () => {
    if (indiceHistoria < HISTORIA_ANIME.length - 1) {
      indiceHistoria++;
      renderizarEscenaHistoria();
    } else {
      PUNTAJES_ACTIVIDADES[0].puntaje = 150;
      PUNTAJES_ACTIVIDADES[0].completado = true;
      cambiarVista("act2");
    }
  });
}

function renderizarEscenaHistoria() {
  const escena = HISTORIA_ANIME[indiceHistoria];
  document.getElementById("historiaCapitulo").textContent = escena.capitulo;
  document.getElementById("historiaProgreso").textContent = `${indiceHistoria + 1} / ${HISTORIA_ANIME.length}`;
  document.getElementById("historiaTexto").textContent = escena.texto;

  const badgePersonaje = document.getElementById("historiaPersonaje");
  if (escena.personaje) {
    badgePersonaje.textContent = escena.personaje;
    badgePersonaje.style.display = "inline-block";
  } else {
    badgePersonaje.textContent = "";
    badgePersonaje.style.display = "none";
  }

  const visual = document.getElementById("historiaVisual");
  visual.className = "escena-visual " + (escena.ambiente === "noche-puerta" ? "noche-puerta" : "");
  visual.querySelectorAll(".galeria-escena").forEach((el) => el.remove());

  const listaImgs = Array.isArray(escena.imagenes) ? escena.imagenes.slice(0, 2) : [];
  if (listaImgs.length > 0) {
    const galeria = document.createElement("div");
    galeria.className = "galeria-escena";
    listaImgs.forEach((ruta) => {
      const img = document.createElement("img");
      img.src = ruta;
      img.alt = escena.capitulo;
      img.onerror = () => img.remove();
      galeria.appendChild(img);
    });
    visual.prepend(galeria);
  }

  document.getElementById("btnPrevHistoria").disabled = indiceHistoria === 0;
  document.getElementById("btnNextHistoria").textContent =
    indiceHistoria === HISTORIA_ANIME.length - 1 ? "Ir a Actividad 2 →" : "Continuar →";
}

// --- ACTIVIDAD 2: BUSCAR PISTAS ---
let act2Iniciada = false;
let totalPistasObjetivo = 0;
let pistasEncontradas = 0;
let erroresAct2 = 0;
let tiempoAct2 = 45;
let timerAct2 = null;
let act2Terminada = false;

const CATALOGO_OBJETOS_ACT2 = [
  { id: "bernie", emoji: "🐰", nombre: "Little Bernie" },
  { id: "rastreador", emoji: "📡", nombre: "Rastreador" },
  { id: "nota", emoji: "📜", nombre: "Nota de Minerva" },
  { id: "llave", emoji: "🗝️", nombre: "Llave Secreta" },
  { id: "vela", emoji: "🕯️", nombre: "Vela Apagada" },
  { id: "flor", emoji: "🥀", nombre: "Flor Marchita" },
  { id: "hueso", emoji: "🦴", nombre: "Resto Óseo" },
  { id: "libro", emoji: "📚", nombre: "Cuaderno" },
  { id: "caja", emoji: "📦", nombre: "Caja Sellada" },
  { id: "linterna", emoji: "🔦", nombre: "Linterna" },
  { id: "reloj", emoji: "⏳", nombre: "Reloj de Arena" },
  { id: "huella", emoji: "🐾", nombre: "Huella" },
  { id: "espejo", emoji: "🪞", nombre: "Fragmento de Espejo" },
  { id: "medallon", emoji: "🏅", nombre: "Medallón" }
];

const POSICIONES_ACT2 = [
  { top: "14%", left: "12%" },
  { top: "16%", left: "34%" },
  { top: "18%", left: "58%" },
  { top: "15%", left: "82%" },
  { top: "40%", left: "18%" },
  { top: "38%", left: "42%" },
  { top: "42%", left: "68%" },
  { top: "36%", left: "86%" },
  { top: "66%", left: "14%" },
  { top: "68%", left: "36%" },
  { top: "64%", left: "56%" },
  { top: "70%", left: "78%" },
  { top: "82%", left: "25%" },
  { top: "80%", left: "65%" }
];

function iniciarActividad2() {
  if (act2Iniciada) return;
  act2Iniciada = true;
  act2Terminada = false;
  pistasEncontradas = 0;
  erroresAct2 = 0;
  tiempoAct2 = 45;

  totalPistasObjetivo = Math.floor(Math.random() * 4) + 3;
  const mezclados = [...CATALOGO_OBJETOS_ACT2].sort(() => Math.random() - 0.5);
  const pistasElegidas = mezclados.slice(0, totalPistasObjetivo);
  const idsPistas = new Set(pistasElegidas.map((p) => p.id));

  const listaPistasEl = document.getElementById("listaPistas");
  listaPistasEl.innerHTML = "";
  pistasElegidas.forEach((pista) => {
    const span = document.createElement("span");
    span.className = "pista-item";
    span.dataset.pista = pista.id;
    span.textContent = `${pista.emoji} ${pista.nombre}`;
    listaPistasEl.appendChild(span);
  });

  document.getElementById("act2Instruccion").innerHTML =
    `En esta ronda debes encontrar <strong>${totalPistasObjetivo} pistas</strong> entre los objetos ocultos. Si pulsas uno que no corresponde, pierdes <strong>10 puntos</strong>.`;

  const escenario = document.getElementById("escenarioBusqueda");
  escenario.querySelectorAll(".objeto-oculto").forEach((el) => el.remove());

  const posicionesMezcladas = [...POSICIONES_ACT2].sort(() => Math.random() - 0.5);

  mezclados.forEach((obj, idx) => {
    const pos = posicionesMezcladas[idx % posicionesMezcladas.length];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "objeto-oculto";
    btn.style.top = pos.top;
    btn.style.left = pos.left;
    btn.textContent = obj.emoji;
    btn.title = "Inspeccionar objeto";

    const esPista = idsPistas.has(obj.id);

    btn.addEventListener("click", () => {
      if (act2Terminada || tiempoAct2 <= 0) return;

      if (esPista) {
        if (btn.classList.contains("descubierto")) return;
        btn.classList.add("descubierto");
        pistasEncontradas++;

        const etiqueta = listaPistasEl.querySelector(`.pista-item[data-pista="${obj.id}"]`);
        if (etiqueta) etiqueta.classList.add("encontrada");

        document.getElementById("act2Mensaje").style.color = "#81c784";
        document.getElementById("act2Mensaje").textContent =
          `¡Encontraste ${obj.nombre}! (${pistasEncontradas}/${totalPistasObjetivo})`;
        actualizarStatsAct2();

        if (pistasEncontradas === totalPistasObjetivo) {
          clearInterval(timerAct2);
          finalizarActividad2(true);
        }
      } else {
        erroresAct2++;
        btn.classList.add("error-pulsado");
        setTimeout(() => btn.classList.remove("error-pulsado"), 450);

        document.getElementById("act2Mensaje").style.color = "#ef9a9a";
        document.getElementById("act2Mensaje").textContent =
          `¡Ese objeto no es una pista! (-10 pts · Fallos: ${erroresAct2})`;
        actualizarStatsAct2();
      }
    });

    escenario.appendChild(btn);
  });

  actualizarStatsAct2();
  if (timerAct2) clearInterval(timerAct2);
  timerAct2 = setInterval(() => {
    tiempoAct2--;
    actualizarStatsAct2();
    if (tiempoAct2 <= 0) {
      clearInterval(timerAct2);
      finalizarActividad2(false);
    }
  }, 1000);

  document.getElementById("btnNextAct2").onclick = () => cambiarVista("act3");
}

function actualizarStatsAct2() {
  document.getElementById("act2Stats").textContent =
    `Pistas: ${pistasEncontradas} / ${totalPistasObjetivo} · Fallos: ${erroresAct2} · Tiempo: ${tiempoAct2}s`;
}

function finalizarActividad2(exito) {
  act2Terminada = true;
  const base = exito ? 120 + tiempoAct2 * 4 : pistasEncontradas * 35;
  const puntos = Math.max(0, base - erroresAct2 * 10);

  PUNTAJES_ACTIVIDADES[1].puntaje = puntos;
  PUNTAJES_ACTIVIDADES[1].completado = true;

  document.getElementById("act2Mensaje").style.color = "var(--dorado-claro)";
  document.getElementById("act2Mensaje").textContent = exito
    ? `¡Misión cumplida! Obtuviste ${puntos} puntos (${erroresAct2} fallos).`
    : `¡Se acabó el tiempo! Lograste ${puntos} puntos (${erroresAct2} fallos).`;

  document.getElementById("btnNextAct2").style.display = "inline-block";
}

// --- ACTIVIDAD 3: ROMPECABEZAS DEL ANIME (4x3) ---
const COLS_ACT3 = 4;
const FILAS_ACT3 = 3;
const TOTAL_PIEZAS_ACT3 = COLS_ACT3 * FILAS_ACT3;

const ESCENAS_PUZZLE_ACT3 = [
  {
    titulo: "ESCENA GRACE FIELD HOUSE",
    url:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="330" viewBox="0 0 440 330">
          <defs>
            <linearGradient id="skyGF" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2c5364"/>
              <stop offset="65%" stop-color="#6b9ac4"/>
              <stop offset="100%" stop-color="#97d8c4"/>
            </linearGradient>
          </defs>
          <rect width="440" height="330" fill="url(#skyGF)"/>
          <rect x="0" y="210" width="440" height="120" fill="#3a6b35"/>
          <polygon points="110,210 220,115 330,210" fill="#e8dfd1" stroke="#4a3728" stroke-width="4"/>
          <rect x="135" y="155" width="170" height="55" fill="#f4f1ea" stroke="#4a3728" stroke-width="3"/>
          <polygon points="205,155 220,132 235,155" fill="#8b2635"/>
          <text x="220" y="52" text-anchor="middle" fill="#ffffff" font-size="22" font-family="sans-serif" font-weight="bold">GRACE FIELD HOUSE</text>
          <text x="220" y="262" text-anchor="middle" fill="#f4f1ea" font-size="16" font-family="sans-serif">PRADERA · MURO · 2045</text>
        </svg>`
      )
  },
  {
    titulo: "ESCENA LA PUERTA Y LITTLE BERNIE",
    url:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="330" viewBox="0 0 440 330">
          <defs>
            <linearGradient id="gateNight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#14131c"/>
              <stop offset="55%" stop-color="#3b1820"/>
              <stop offset="100%" stop-color="#8b2635"/>
            </linearGradient>
          </defs>
          <rect width="440" height="330" fill="url(#gateNight)"/>
          <circle cx="355" cy="72" r="32" fill="#f0c987" opacity="0.85"/>
          <rect x="65" y="135" width="160" height="85" rx="8" fill="#232733" stroke="#d4a359" stroke-width="3"/>
          <circle cx="105" cy="222" r="18" fill="#101217" stroke="#f4f1ea" stroke-width="3"/>
          <circle cx="188" cy="222" r="18" fill="#101217" stroke="#f4f1ea" stroke-width="3"/>
          <ellipse cx="305" cy="215" rx="16" ry="22" fill="#f4f1ea"/>
          <ellipse cx="295" cy="190" rx="6" ry="18" fill="#f4f1ea"/>
          <ellipse cx="315" cy="190" rx="6" ry="18" fill="#f4f1ea"/>
          <text x="220" y="286" text-anchor="middle" fill="#f0c987" font-size="20" font-family="sans-serif" font-weight="bold">LA PUERTA Y LITTLE BERNIE</text>
        </svg>`
      )
  }
];

let act3Iniciada = false;
let act3Terminada = false;
let escenaAct3Actual = ESCENAS_PUZZLE_ACT3[0];
let piezasAct3 = [];
let piezaSeleccionadaIdx = null;
let erroresAct3 = 0;
let movimientosAct3 = 0;
let tiempoAct3 = 75;
let timerAct3 = null;

function iniciarActividad3() {
  if (act3Iniciada) return;
  act3Iniciada = true;

  document.getElementById("btnPreset1Act3").addEventListener("click", () => {
    ponerEscenaYRevolverAct3(ESCENAS_PUZZLE_ACT3[0]);
  });

  document.getElementById("btnPreset2Act3").addEventListener("click", () => {
    ponerEscenaYRevolverAct3(ESCENAS_PUZZLE_ACT3[1]);
  });

  document.getElementById("btnRevolverAct3").addEventListener("click", () => {
    if (!act3Terminada) ponerEscenaYRevolverAct3(escenaAct3Actual);
  });

  document.getElementById("btnNextAct3").addEventListener("click", () => {
    cambiarVista("act4");
  });

  ponerEscenaYRevolverAct3(ESCENAS_PUZZLE_ACT3[0]);
}

function ponerEscenaYRevolverAct3(escena) {
  escenaAct3Actual = escena;
  act3Terminada = false;
  piezaSeleccionadaIdx = null;
  erroresAct3 = 0;
  movimientosAct3 = 0;
  tiempoAct3 = 75;

  document.getElementById("act3Subtitulo").textContent = `ACTIVIDAD 3 · ${escena.titulo}`;
  document.getElementById("btnNextAct3").style.display = "none";
  document.getElementById("act3Mensaje").style.color = "var(--dorado-claro)";
  document.getElementById("act3Mensaje").textContent =
    "¡Piezas revueltas! Selecciona dos piezas para intercambiarlas.";

  const resuelto = Array.from({ length: TOTAL_PIEZAS_ACT3 }, (_, i) => i + 1);
  do {
    piezasAct3 = [...resuelto].sort(() => Math.random() - 0.5);
  } while (piezasAct3.every((val, idx) => val === idx + 1));

  actualizarStatsAct3();
  renderizarPuzzle4x3();

  if (timerAct3) clearInterval(timerAct3);
  timerAct3 = setInterval(() => {
    if (act3Terminada) {
      clearInterval(timerAct3);
      return;
    }
    tiempoAct3--;
    actualizarStatsAct3();
    if (tiempoAct3 <= 0) {
      clearInterval(timerAct3);
      finalizarActividad3(false);
    }
  }, 1000);
}

function renderizarPuzzle4x3(idxError = null) {
  const tablero = document.getElementById("tablero4x3");
  tablero.innerHTML = "";

  const esPequena = window.innerWidth <= 600;
  const tamPieza = esPequena ? 72 : 110;
  const anchoTotal = COLS_ACT3 * tamPieza;
  const altoTotal = FILAS_ACT3 * tamPieza;

  piezasAct3.forEach((idPieza, idxCasilla) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pieza-4x3";

    if (piezaSeleccionadaIdx === idxCasilla) btn.classList.add("seleccionada");
    if (idPieza === idxCasilla + 1) btn.classList.add("en-su-lugar");
    if (idxError === idxCasilla) btn.classList.add("error-intercambio");

    const idxOriginal = idPieza - 1;
    const colOrig = idxOriginal % COLS_ACT3;
    const filaOrig = Math.floor(idxOriginal / COLS_ACT3);

    const capaFondo = document.createElement("div");
    capaFondo.className = "pieza-fondo";
    capaFondo.style.backgroundImage = `url("${escenaAct3Actual.url}")`;
    capaFondo.style.backgroundSize = `${anchoTotal}px ${altoTotal}px`;
    capaFondo.style.backgroundPosition = `-${colOrig * tamPieza}px -${filaOrig * tamPieza}px`;

    const etiquetaNum = document.createElement("span");
    etiquetaNum.className = "pieza-numero";
    etiquetaNum.textContent = idPieza;

    btn.appendChild(capaFondo);
    btn.appendChild(etiquetaNum);
    btn.addEventListener("click", () => manejarClicPieza4x3(idxCasilla));
    tablero.appendChild(btn);
  });
}

function manejarClicPieza4x3(idxCasilla) {
  if (act3Terminada || tiempoAct3 <= 0) return;

  if (piezaSeleccionadaIdx === null) {
    piezaSeleccionadaIdx = idxCasilla;
    renderizarPuzzle4x3();
    return;
  }

  if (piezaSeleccionadaIdx === idxCasilla) {
    piezaSeleccionadaIdx = null;
    renderizarPuzzle4x3();
    return;
  }

  const idxA = piezaSeleccionadaIdx;
  const idxB = idxCasilla;
  piezaSeleccionadaIdx = null;

  [piezasAct3[idxA], piezasAct3[idxB]] = [piezasAct3[idxB], piezasAct3[idxA]];
  movimientosAct3++;

  const aQuedoBien = piezasAct3[idxA] === idxA + 1;
  const bQuedoBien = piezasAct3[idxB] === idxB + 1;

  let idxErrorVisual = null;
  if (!aQuedoBien && !bQuedoBien) {
    erroresAct3++;
    idxErrorVisual = idxB;
    document.getElementById("act3Mensaje").style.color = "#ef9a9a";
    document.getElementById("act3Mensaje").textContent =
      `Ninguna quedó en su lugar (-10 pts · Errores: ${erroresAct3})`;
  } else {
    document.getElementById("act3Mensaje").style.color = "#81c784";
    document.getElementById("act3Mensaje").textContent = "¡Bien! Una pieza quedó en su posición.";
  }

  actualizarStatsAct3();
  renderizarPuzzle4x3(idxErrorVisual);
  verificarVictoriaAct3();
}

function contarPiezasCorrectas4x3() {
  return piezasAct3.reduce((acc, val, idx) => (val === idx + 1 ? acc + 1 : acc), 0);
}

function actualizarStatsAct3() {
  const correctas = contarPiezasCorrectas4x3();
  document.getElementById("act3Stats").textContent =
    `Piezas: ${correctas} / ${TOTAL_PIEZAS_ACT3} · Errores: ${erroresAct3} · Tiempo: ${tiempoAct3}s`;
}

function verificarVictoriaAct3() {
  if (contarPiezasCorrectas4x3() === TOTAL_PIEZAS_ACT3) {
    clearInterval(timerAct3);
    finalizarActividad3(true);
  }
}

function finalizarActividad3(exito) {
  act3Terminada = true;
  const correctas = contarPiezasCorrectas4x3();

  const base = exito ? 180 + tiempoAct3 * 3 : correctas * 18;
  const puntos = Math.max(0, base - erroresAct3 * 10);

  PUNTAJES_ACTIVIDADES[2].puntaje = puntos;
  PUNTAJES_ACTIVIDADES[2].completado = true;

  document.getElementById("act3Mensaje").style.color = "var(--dorado-claro)";
  document.getElementById("act3Mensaje").textContent = exito
    ? `¡Rompecabezas armado! Obtuviste ${puntos} puntos (${movimientosAct3} movimientos, ${erroresAct3} errores).`
    : `¡Se acabó el tiempo! Lograste ${puntos} puntos (${correctas}/12 piezas correctas).`;

  document.getElementById("btnNextAct3").style.display = "inline-block";
}

// --- ACTIVIDAD 4: BIBLIOTECA ---
let act4Iniciada = false;
let act4Terminada = false;
let objetivoAct4 = 0;
let halladosAct4 = 0;
let fallosAct4 = 0;
let tiempoAct4 = 45;
let timerAct4 = null;

function iniciarActividad4() {
  if (act4Iniciada) return;
  act4Iniciada = true;
  act4Terminada = false;
  halladosAct4 = 0;
  fallosAct4 = 0;
  tiempoAct4 = 45;
  objetivoAct4 = Math.floor(Math.random() * 3) + 3;

  document.getElementById("act4Instruccion").innerHTML =
    `Encuentra <strong>${objetivoAct4} libros</strong> con el sello del búho (🦉). Los demás restan <strong>10 puntos</strong>.`;

  const grid = document.getElementById("estanteriaBiblioteca");
  grid.innerHTML = "";

  const totalLibros = 12;
  const indicesMarcados = new Set();
  while (indicesMarcados.size < objetivoAct4) {
    indicesMarcados.add(Math.floor(Math.random() * totalLibros));
  }

  for (let i = 0; i < totalLibros; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "libro-btn";
    btn.textContent = `📖 Tomo #${i + 1}`;
    const esMarcado = indicesMarcados.has(i);

    btn.addEventListener("click", () => {
      if (act4Terminada || tiempoAct4 <= 0) return;
      if (esMarcado) {
        if (btn.classList.contains("marcado-ok")) return;
        btn.classList.add("marcado-ok");
        btn.textContent = `🦉 Tomo #${i + 1}`;
        halladosAct4++;
        document.getElementById("act4Mensaje").textContent =
          `¡Libro encontrado! (${halladosAct4}/${objetivoAct4})`;
        actualizarStatsAct4();
        if (halladosAct4 === objetivoAct4) {
          clearInterval(timerAct4);
          finalizarActividad4(true);
        }
      } else {
        fallosAct4++;
        btn.classList.add("marcado-error");
        setTimeout(() => btn.classList.remove("marcado-error"), 450);
        document.getElementById("act4Mensaje").textContent =
          `Sin sello de Minerva (-10 pts · Fallos: ${fallosAct4})`;
        actualizarStatsAct4();
      }
    });

    grid.appendChild(btn);
  }

  actualizarStatsAct4();
  timerAct4 = setInterval(() => {
    tiempoAct4--;
    actualizarStatsAct4();
    if (tiempoAct4 <= 0) {
      clearInterval(timerAct4);
      finalizarActividad4(false);
    }
  }, 1000);

  document.getElementById("btnNextAct4").onclick = () => cambiarVista("act5");
}

function actualizarStatsAct4() {
  document.getElementById("act4Stats").textContent =
    `Libros: ${halladosAct4} / ${objetivoAct4} · Fallos: ${fallosAct4} · Tiempo: ${tiempoAct4}s`;
}

function finalizarActividad4(exito) {
  act4Terminada = true;
  const base = exito ? 120 + tiempoAct4 * 4 : halladosAct4 * 35;
  const puntos = Math.max(0, base - fallosAct4 * 10);
  PUNTAJES_ACTIVIDADES[3].puntaje = puntos;
  PUNTAJES_ACTIVIDADES[3].completado = true;

  document.getElementById("act4Mensaje").textContent =
    `Actividad 4 finalizada: ${puntos} puntos.`;
  document.getElementById("btnNextAct4").style.display = "inline-block";
}

// --- ACTIVIDAD 5: EL MURO ---
let act5Iniciada = false;
let act5Terminada = false;
let tramosMuro = [];
let selMuroIdx = null;
let erroresMuro = 0;
let tiempoMuro = 60;
let timerMuro = null;

function iniciarActividad5() {
  if (act5Iniciada) return;
  act5Iniciada = true;
  act5Terminada = false;
  selMuroIdx = null;
  erroresMuro = 0;
  tiempoMuro = 60;

  const ordenCorrecto = [1, 2, 3, 4, 5, 6];
  do {
    tramosMuro = [...ordenCorrecto].sort(() => Math.random() - 0.5);
  } while (tramosMuro.every((v, i) => v === i + 1));

  renderizarMuro();
  actualizarStatsAct5();

  timerMuro = setInterval(() => {
    tiempoMuro--;
    actualizarStatsAct5();
    if (tiempoMuro <= 0) {
      clearInterval(timerMuro);
      finalizarActividad5(false);
    }
  }, 1000);

  document.getElementById("btnNextAct5").onclick = () => cambiarVista("final");
}

function renderizarMuro() {
  const cont = document.getElementById("tableroMuro");
  cont.innerHTML = "";

  tramosMuro.forEach((valor, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tramo-muro";
    btn.textContent = `Tramo ${valor}`;
    if (selMuroIdx === idx) btn.classList.add("seleccionada");
    if (valor === idx + 1) btn.classList.add("correcto");

    btn.addEventListener("click", () => {
      if (act5Terminada || tiempoMuro <= 0) return;
      if (selMuroIdx === null) {
        selMuroIdx = idx;
        renderizarMuro();
        return;
      }
      if (selMuroIdx === idx) {
        selMuroIdx = null;
        renderizarMuro();
        return;
      }

      const a = selMuroIdx;
      const b = idx;
      selMuroIdx = null;
      [tramosMuro[a], tramosMuro[b]] = [tramosMuro[b], tramosMuro[a]];

      if (tramosMuro[a] !== a + 1 && tramosMuro[b] !== b + 1) {
        erroresMuro++;
      }

      renderizarMuro();
      actualizarStatsAct5();

      if (tramosMuro.every((v, i) => v === i + 1)) {
        clearInterval(timerMuro);
        finalizarActividad5(true);
      }
    });

    cont.appendChild(btn);
  });
}

function actualizarStatsAct5() {
  const bien = tramosMuro.reduce((acc, v, i) => (v === i + 1 ? acc + 1 : acc), 0);
  document.getElementById("act5Stats").textContent =
    `Tramos: ${bien} / 6 · Errores: ${erroresMuro} · Tiempo: ${tiempoMuro}s`;
}

function finalizarActividad5(exito) {
  act5Terminada = true;
  const bien = tramosMuro.reduce((acc, v, i) => (v === i + 1 ? acc + 1 : acc), 0);
  const base = exito ? 160 + tiempoMuro * 3 : bien * 25;
  const puntos = Math.max(0, base - erroresMuro * 10);
  PUNTAJES_ACTIVIDADES[4].puntaje = puntos;
  PUNTAJES_ACTIVIDADES[4].completado = true;

  document.getElementById("act5Mensaje").textContent =
    `Ruta del muro completada: ${puntos} puntos.`;
  document.getElementById("btnNextAct5").style.display = "inline-block";
}

// --- CIERRE: QUICKSORT ---
let ordenDescendenteQS = true;

function prepararVistaFinal() {
  const total = PUNTAJES_ACTIVIDADES.reduce((acc, item) => acc + item.puntaje, 0);
  document.getElementById("totalPuntajeFinal").textContent = `Total: ${total} pts`;

  const btnQS = document.getElementById("btnEjecutarQuicksort");
  const btnAlt = document.getElementById("btnAlternarOrdenQS");

  btnQS.onclick = () => ejecutarYMostrarQuicksort();
  btnAlt.onclick = () => {
    ordenDescendenteQS = !ordenDescendenteQS;
    btnAlt.textContent = ordenDescendenteQS ? "Orden: Mayor a Menor" : "Orden: Menor a Mayor";
    ejecutarYMostrarQuicksort();
  };

  ejecutarYMostrarQuicksort();
}

function ejecutarYMostrarQuicksort() {
  const { ordenado, pasos } = ordenarConQuicksort(PUNTAJES_ACTIVIDADES, ordenDescendenteQS);

  const pasosEl = document.getElementById("qsPasosContenedor");
  pasosEl.innerHTML = "";
  pasos.forEach((textoPaso) => {
    const div = document.createElement("div");
    div.className = "qs-paso-item";
    div.textContent = textoPaso;
    pasosEl.appendChild(div);
  });

  const resEl = document.getElementById("qsResultadoContenedor");
  resEl.innerHTML = "";
  ordenado.forEach((item, pos) => {
    const card = document.createElement("div");
    card.className = "qs-tarjeta";
    card.innerHTML = `<span>#${pos + 1} · ${item.nombre}</span><strong>${item.puntaje} pts</strong>`;
    resEl.appendChild(card);
  });
}