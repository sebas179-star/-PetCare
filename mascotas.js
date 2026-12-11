"use strict";
const ejemplos = [
  {
    "codigo": "P001",
    "nombre": "Luna",
    "especie": "Perro",
    "raza": "Beagle",
    "edad": "3",
    "propietario": "Andrea Torres"
  },
  {
    "codigo": "P002",
    "nombre": "Milo",
    "especie": "Gato",
    "raza": "Doméstico",
    "edad": "2",
    "propietario": "Carlos Ruiz"
  },
  {
    "codigo": "P003",
    "nombre": "Max",
    "especie": "Perro",
    "raza": "Labrador",
    "edad": "5",
    "propietario": "Lucía Pérez"
  },
  {
    "codigo": "P004",
    "nombre": "Nala",
    "especie": "Gato",
    "raza": "Siamés",
    "edad": "4",
    "propietario": "Jorge Salas"
  },
  {
    "codigo": "P005",
    "nombre": "Coco",
    "especie": "Perro",
    "raza": "Shih Tzu",
    "edad": "6",
    "propietario": "María López"
  },
  {
    "codigo": "P006",
    "nombre": "Simba",
    "especie": "Gato",
    "raza": "Persa",
    "edad": "1",
    "propietario": "Diego Flores"
  }
];
const mascotas = [...ejemplos, ...leerGuardados(CLAVE_MASCOTAS)];
const cuerpo = document.getElementById("mascotas-cuerpo");
const buscar = document.getElementById("buscar-mascota");
const filtro = document.getElementById("filtro-especie");
function mostrarMascotas() {
  const texto = buscar.value.trim().toLowerCase();
  const resultado = mascotas.filter(m => String(m.nombre).toLowerCase().includes(texto) && (!filtro.value || String(m.especie).toLowerCase() === filtro.value));
  cuerpo.replaceChildren();
  resultado.forEach(m => {
    const fila = document.createElement("tr");
    [m.codigo,m.nombre,m.especie,m.raza,m.edad,m.propietario].forEach(valor => {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });
    cuerpo.appendChild(fila);
  });
  if (!resultado.length) {
    const fila = cuerpo.insertRow();
    const celda = fila.insertCell(); celda.colSpan = 6; celda.textContent = "No se encontraron mascotas.";
  }
  document.getElementById("total-mascotas").textContent = `Mascotas encontradas: ${resultado.length} de ${mascotas.length}`;
}
buscar.addEventListener("input", mostrarMascotas);
filtro.addEventListener("change", mostrarMascotas);
mostrarMascotas();
