"use strict";
const formulario = document.getElementById("registro-mascota");
const estado = document.getElementById("registro-estado");
const campos = ["nombre", "propietario", "especie", "edad", "raza", "observaciones"];
const patronNombre = /^\p{L}+(?:[ '\-’]\p{L}+)*$/u;
function validarCampo(id) {
  const campo = document.getElementById(id);
  const valor = campo.value.trim();
  let mensaje = "";
  if (campo.required && !valor) mensaje = "Debes completar este campo.";
  else if (id === "nombre" || id === "propietario") {
    const minimo = id === "nombre" ? 2 : 3;
    const maximo = id === "nombre" ? 30 : 60;
    if (valor.length < minimo || valor.length > maximo) mensaje = `Ingresa entre ${minimo} y ${maximo} caracteres.`;
    else if (!patronNombre.test(valor)) mensaje = "Usa solo letras, espacios, guiones o apóstrofes.";
    else if (/(\p{L})\1{3,}/iu.test(valor)) mensaje = "Evita repetir una letra cuatro veces seguidas.";
    else if (id === "propietario" && !valor.includes(" ")) mensaje = "Ingresa tu nombre y apellido.";
  } else if (id === "edad" && (campo.validity.badInput || (valor !== "" && (!Number.isInteger(Number(valor)) || Number(valor) < 0 || Number(valor) > 30)))) mensaje = "Ingresa una edad entera entre 0 y 30 años.";
  else if (id === "especie" && !["perro", "gato", "otro"].includes(valor)) mensaje = "Selecciona una especie válida.";
  else if (campo.maxLength > 0 && valor.length > campo.maxLength) mensaje = `Máximo ${campo.maxLength} caracteres.`;
  document.getElementById("error-" + id).textContent = mensaje;
  campo.classList.toggle("campo-invalido", Boolean(mensaje));
  campo.setAttribute("aria-invalid", String(Boolean(mensaje)));
  return !mensaje;
}
campos.forEach(id => {
  const campo = document.getElementById(id);
  campo.addEventListener("blur", () => validarCampo(id));
  campo.addEventListener("input", () => { if (campo.getAttribute("aria-invalid") === "true") validarCampo(id); });
  campo.addEventListener("change", () => validarCampo(id));
});
formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  estado.textContent = "";
  const invalidos = campos.filter(id => !validarCampo(id));
  if (invalidos.length) { document.getElementById(invalidos[0]).focus(); return; }
  const datos = new FormData(formulario);
  const nombre = datos.get("nombre").trim();
  const codigo = `N${Date.now().toString(36).toUpperCase()}`;
  const mascotas = leerGuardados(CLAVE_MASCOTAS);
  mascotas.push({codigo, nombre, especie: datos.get("especie"), propietario: datos.get("propietario").trim(), raza: datos.get("raza").trim() || "—", edad: datos.get("edad") === "" ? "—" : Number(datos.get("edad")), sexo: datos.get("sexo"), servicios: datos.getAll("servicios"), observaciones: datos.get("observaciones").trim()});
  if (!guardar(CLAVE_MASCOTAS, mascotas)) { estado.textContent = "No se pudo guardar el registro en este navegador."; return; }
  formulario.reset();
  estado.textContent = `¡${nombre} fue registrado correctamente! Código: ${codigo}`;
});
formulario.addEventListener("reset", () => {
  campos.forEach(id => { const campo = document.getElementById(id); campo.classList.remove("campo-invalido"); campo.removeAttribute("aria-invalid"); document.getElementById("error-" + id).textContent = ""; });
  estado.textContent = "";
});
