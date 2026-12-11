"use strict";
const CLAVE_MASCOTAS = "petcare_mascotas_demo_v1";
const CLAVE_CITAS = "petcare_citas_demo_v1";
function leerGuardados(clave) {
  try { const datos = JSON.parse(localStorage.getItem(clave) || "[]"); return Array.isArray(datos) ? datos : []; }
  catch (error) { return []; }
}
function guardar(clave, datos) {
  try { localStorage.setItem(clave, JSON.stringify(datos)); return true; }
  catch (error) { return false; }
}
// Menú responsivo: la clase CSS se activa/desactiva al hacer clic.
const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-principal");
if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    botonMenu.textContent = abierto ? "✕ Cerrar" : "☰ Menú";
  });
}
document.getElementById("anio").textContent = new Date().getFullYear();
