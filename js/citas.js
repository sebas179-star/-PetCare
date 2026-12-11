"use strict";
// Citas: confirmación interactiva mediante confirm(), condicionales y DOM.
document.querySelectorAll(".boton-cita").forEach((boton, indice) => {
  const confirmadas = leerGuardados(CLAVE_CITAS);
  function actualizar() {
    const lista = leerGuardados(CLAVE_CITAS);
    const confirmada = lista.includes(indice);
    boton.textContent = confirmada ? "✓ Confirmada" : "Confirmar cita";
    boton.disabled = confirmada;
    boton.classList.toggle("confirmada", confirmada);
  }
  actualizar();
  boton.addEventListener("click", () => {
    if (!confirm("¿Deseas confirmar esta cita de ejemplo?")) return;
    const lista = leerGuardados(CLAVE_CITAS);
    if (!lista.includes(indice)) lista.push(indice);
    if (guardar(CLAVE_CITAS, lista)) actualizar(); else alert("No se pudo guardar la cita.");
  });
});
