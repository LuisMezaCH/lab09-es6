var curso = "Diseño de Interfaces";
var estudiantes = [
  { nombre: "Ana", notas: [16, 18, 15] },
  { nombre: "Luis", notas: [12, 10, 14] },
  { nombre: "Rosa", notas: [19, 17, 20] }
];

function promedio() {
  var suma = 0;
  for (var i = 0; i < arguments.length; i++) {
    suma = suma + arguments[i];
  }
  return suma / arguments.length;
}

function estado(nota, minima) {
  if (minima === undefined) {
    minima = 13;
  }
  return nota >= minima ? "Aprobado" : "Desaprobado";
}

function reporte(estudiante) {
  var nombre = estudiante.nombre;
  var notas = estudiante.notas;
  var prom = promedio.apply(null, notas);
  return nombre + ": " + prom.toFixed(1) + " - " + estado(prom);
}

var nuevo = Object.assign({}, estudiantes[0], { nombre: "Ana María" });
var todos = estudiantes.concat([nuevo]);

console.log("Curso: " + curso);
for (var j = 0; j < todos.length; j++) {
  console.log(reporte(todos[j]));
}
