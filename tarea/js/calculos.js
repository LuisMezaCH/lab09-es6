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