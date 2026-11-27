// Escenas de la Actividad 1: Historia de The Promised Neverland
const HISTORIA_ANIME = [
  {
    capitulo: "ACTA I · GRACE FIELD HOUSE",
    personaje: "",
    ambiente: "normal",
    imagenes: ["assets/12.jpg"],
    texto: "Año 2045. En Grace Field House, Emma, Norman, Ray y sus hermanos viven días luminosos entre praderas verdes, juegos y exámenes perfectos, bajo el cuidado cálido de Mamá Isabella."
  },
  {
    capitulo: "ACTA II · EXÁMENES Y RUTINA",
    personaje: "NORMAN (22194)",
    ambiente: "normal",
    imagenes: ["assets/1.jpg", "assets/2.jpg"],
    texto: "Cada mañana las puntuaciones más altas brillan en el tablero. Norman analiza cada detalle del orfanato mientras los pequeños disfrutan de su infancia sin sospechar qué hay más allá del bosque."
  },
  {
    capitulo: "ACTA III · LA PUERTA NOCTURNA",
    personaje: "EMMA (63194)",
    ambiente: "noche-puerta",
    imagenes: ["assets/13.jpg"],
    texto: "Conny parte rumbo a su supuesta adopción llevando su abrazo de despedida, pero deja atrás a Little Bernie. Emma y Norman corren hacia la puerta prohibida en plena noche."
  },
  {
    capitulo: "ACTA IV · CONNY SIN VIDA",
    personaje: "EMMA Y NORMAN",
    ambiente: "noche-puerta",
    imagenes: ["assets/3.jpg", "assets/5.jpg"],
    texto: "Al llegar al camión en la puerta, Emma y Norman encuentran a Conny muerta en su interior y comprenden con horror la terrible verdad detrás del orfanato."
  },
  {
    capitulo: "ACTA V · LA VERDAD Y EL MIEDO",
    personaje: "ISABELLA (MAMÁ)",
    ambiente: "noche-puerta",
    imagenes: ["assets/4.jpg", "assets/25.jpg"],
    texto: "Escondidos cerca del lugar, descubren el plan de la cosecha y la presencia de Mamá Isabella, mientras el miedo amenaza con delatarlos."
  },
  {
    capitulo: "ACTA VI · EL PACTO Y EL PLAN",
    personaje: "RAY (81194)",
    ambiente: "normal",
    imagenes: ["assets/1.1.jpg", "assets/1.3.jpg"],
    texto: "Con la verdad al descubierto, Emma, Norman y Ray unen fuerzas para preparar la fuga y buscar las pistas ocultas en Grace Field House."
  },
  {
    capitulo: "ACTA VII · ESTRATEGIA EN LAS SOMBRAS",
    personaje: "RAY (81194)",
    ambiente: "normal",
    imagenes: ["assets/89.jpg"],
    texto: "Cada movimiento debe calcularse con precisión para no despertar sospechas mientras reúnen información clave para escapar."
  },
  {
    capitulo: "ACTA VIII · RUMBO AL MURO",
    personaje: "EMMA, NORMAN Y RAY",
    ambiente: "normal",
    imagenes: ["assets/6.jpg"],
    texto: "Con las pistas y el plan en marcha, comienza la prueba real: buscar indicios, armar los rompecabezas del anime, explorar la biblioteca y cruzar el muro."
  }
];

// Registro de puntajes de las 5 actividades
const PUNTAJES_ACTIVIDADES = [
  { id: "act1", nombre: "1. Historia de Grace Field", puntaje: 0, completado: false },
  { id: "act2", nombre: "2. Pistas en la Puerta", puntaje: 0, completado: false },
  { id: "act3", nombre: "3. Rompecabezas", puntaje: 0, completado: false },
  { id: "act4", nombre: "4. Libros del Búho", puntaje: 0, completado: false },
  { id: "act5", nombre: "5. Cruce del Muro", puntaje: 0, completado: false }
];