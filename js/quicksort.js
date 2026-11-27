function ordenarConQuicksort(elementos, descendente = true) {
  const pasos = [];
  const copia = elementos.map((item) => ({ ...item }));

  function comparar(a, b) {
    return descendente ? b.puntaje - a.puntaje : a.puntaje - b.puntaje;
  }

  function qs(arr, inicio, fin) {
    if (inicio >= fin) return;

    const pivote = arr[fin];
    let i = inicio - 1;

    pasos.push(
      `Pivote: "${pivote.nombre}" (${pivote.puntaje} pts) en rango [${inicio}..${fin}]`
    );

    for (let j = inicio; j < fin; j++) {
      if (comparar(arr[j], pivote) < 0) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }

    [arr[i + 1], arr[fin]] = [arr[fin], arr[i + 1]];
    const idxPivote = i + 1;

    qs(arr, inicio, idxPivote - 1);
    qs(arr, idxPivote + 1, fin);
  }

  qs(copia, 0, copia.length - 1);
  return { ordenado: copia, pasos };
}