const invitados = [
  "Ana",
  "Carlos",
  "Cecilia",
  "Daniel",
  "Diana",
  "Eduardo",
  "Elena",
  "Fernando",
  "Fabiola",
  "Gabriel",
  "Gloria",
  "Héctor",
  "Isabel",
  "Jorge",
];

//Algoritmo de los Dos Punteros
function encontrarPareja(arr) {
  let inicio = 0; // Puntero 1
  let siguiente = 1; // Puntero 2

  while (siguiente < arr.length) {
    let inicialInicio = arr[inicio][0].toUpperCase();
    let inicialSiguiente = arr[siguiente][0].toUpperCase();

    // COMPARACIÓN: Si coinciden las iniciales
    if (inicialInicio === inicialSiguiente) {
      return [arr[inicio], arr[siguiente]]; // Devolvemos el par encontrado
    }
    inicio++;
    siguiente++;
  }

  return null;
}

function ejecutarBusqueda() {
  const listaTxt = document.getElementById("lista-invitados");
  const resultadoTxt = document.getElementById("resultado");

  // Mostrar la lista original
  listaTxt.innerText = invitados.join(", ");

  // Ejecutar algoritmo
  const parejaEncontrada = encontrarPareja(invitados);

  //Mostrar resultado
  if (parejaEncontrada) {
    resultadoTxt.innerText = `¡Pareja encontrada!: ${parejaEncontrada[0]} y ${parejaEncontrada[1]}`;
    resultadoTxt.style.color = "#27ae60";
  } else {
    resultadoTxt.innerText =
      "No se encontró ninguna pareja con la misma inicial.";
    resultadoTxt.style.color = "#e74c3c";
  }
}
