var nuevo = Object.assign({}, estudiantes[0], { nombre: "Ana María" });
var todos = estudiantes.concat([nuevo]);


console.log("Curso: " + curso);
for (var j = 0; j < todos.length; j++) {
  console.log(reporte(todos[j]));
}

