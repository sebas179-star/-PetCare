"use strict";
const servicios = ["Consulta veterinaria", "Registro de mascotas", "Control visual de citas", "Información de servicios"];
// Modal nativo: muestra contenido sobre la página.
const modal = document.getElementById("modal-petcare");
const abrirInfo = document.getElementById("abrir-info");
if (modal) {
  if (abrirInfo) abrirInfo.addEventListener("click", () => modal.showModal());
  modal.querySelectorAll(".modal-cerrar, .modal-aceptar").forEach(boton => boton.addEventListener("click", () => modal.close()));
  modal.addEventListener("click", evento => { if (evento.target === modal) modal.close(); });
}
// Arreglo y forEach: crea la lista de servicios en HTML.
const listaServicios = document.getElementById("servicios-dinamicos");
if (listaServicios) {
  servicios.forEach(servicio => {
    const elemento = document.createElement("li");
    elemento.textContent = servicio;
    listaServicios.appendChild(elemento);
  });
}
