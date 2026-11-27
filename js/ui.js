function actualizarTextoElemento(id, texto) {
  const el = document.getElementById(id);
  if (el) el.textContent = texto;
}