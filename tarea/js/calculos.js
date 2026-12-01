// function promedio() {
//   var suma = 0;
//   for (var i = 0; i < arguments.length; i++) {
//     suma = suma + arguments[i];
//   }
//   return suma / arguments.length;
// }
export const promedio = (...notas) => {
  if (notas.length === 0) return 0;
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return suma / notas.length;
};


// function estado(nota, minima) {
//   if (minima === undefined) {
//     minima = 13;
//   }
//   return nota >= minima ? "Aprobado" : "Desaprobado";
// }
export const estado = (nota, minima = 13) =>
  nota >= minima ? "Aprobado" : "Desaprobado";


// function reporte(estudiante) {
//   var nombre = estudiante.nombre;
//   var notas = estudiante.notas;
//   var prom = promedio.apply(null, notas);
//   return nombre + ": " + prom.toFixed(1) + " - " + estado(prom);
// }
const reporte = ({nombre, notas}) => {
  const prom = promedio(...notas);
  return `${nombre} : ${prom.toFixed(1)} - ${estado(prom)}`;
};


export default reporte;