import estudiantes, {curso} from "./datos.js";
import reporte from "./calculos.js";


// var nuevo = Object.assign({}, estudiantes[0], { nombre: "Ana María" });
const nuevo = {
  ...estudiantes[0],
  nombre : "Ana María",
  notas : [...estudiantes[0].notas]
};


// var todos = estudiantes.concat([nuevo]);
const todos = [...estudiantes, nuevo];


const listaReporte = document.querySelector("#reporte");
const parrafoTotal = document.querySelector("#total");

// var curso = "Diseño de Interfaces";
console.log(`Curso : ${curso}`);
listaReporte.innerHTML = "";

parrafoTotal.textContent = `Curso: ${curso}`;

for (const estudiante of todos) {
  const texto = reporte(estudiante);
  console.log(texto);

  const item = document.createElement("li");
  item.textContent = texto;
  listaReporte.appendChild(item);
}