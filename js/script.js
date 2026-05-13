// ==============================
// BASE DE DATOS DE JUEGOS
// ==============================
const juegos = {
  // Juegos de Nintendo Switch
  "Nintendo Switch": [
    { nombre: "Luigi's Mansion 3", precio: 49.99 },
    { nombre: "Mario Kart World", precio: 90 },
    { nombre: "Mario Party", precio: 59.99 }
  ],

  // Juegos de Play 5
  "Play 5": [
    { nombre: "GTA", precio: 59.99 },
    { nombre: "God Of War", precio: 14.99 },
    { nombre: "Spider-Man 2", precio: 69.99 }
  ]
};


// ==============================
// ACTUALIZAR LISTA DE JUEGOS
// ==============================
function actualizarOpciones() {

  // Obtener la plataforma seleccionada
  const plataforma = document.getElementById("plataforma").value;

  // Obtener el select de juegos
  const opciones = document.getElementById("opciones");

  // Reiniciar el select de juegos
  opciones.innerHTML =
    "<option disabled selected>Elige una opción</option>";

  // Recorrer los juegos de la plataforma seleccionada
  juegos[plataforma].forEach(juego => {

    // Crear un elemento option
    const option = document.createElement("option");

    // Texto visible del option (nombre del juego)
    option.text = juego.nombre;

    // Valor del option (precio del juego)
    option.value = juego.precio;

    // Añadir option al select
    opciones.appendChild(option);
  });
}


// ==============================
// MOSTRAR PRECIO DEL JUEGO
// ==============================
function mostrarPrecio() {

  // Obtener el precio del juego seleccionado
  const precio = document.getElementById("opciones").value;

  // Mostrar el precio en pantalla
  document.getElementById("precio").innerText =
    "Precio: " + precio + " €";
}


// ==============================
// CALCULAR TOTAL DE COMPRA
// ==============================
function calcularTotal() {

  // Obtener precio del juego seleccionado
  const precio = parseFloat(
    document.getElementById("opciones").value
  );

  // Obtener número de unidades
  const unidades = parseInt(
    document.getElementById("numero").value
  );

  // Validar que los datos sean correctos
  if (isNaN(precio) || isNaN(unidades)) {
    alert("Introduce un juego y una cantidad válida");
    return;
  }

  // Validar que no sea negativo
  if (unidades < 0) {
    alert("La cantidad no puede ser negativa");
    return;
  }

  // Calcular total
  const total = precio * unidades;

  // Mostrar total en pantalla
  document.getElementById("total").innerText =
    "Total: " + total.toFixed(2) + " €";
}


// ==============================
// CAMBIAR IMÁGENES A PLAY 5
// ==============================
function play() {

  document.getElementById("1").src = "fotos/play/gta.png";
  document.getElementById("1").style.width = "200px";

  document.getElementById("2").src = "fotos/play/godofwar.png";
  document.getElementById("2").style.width = "200px";

  document.getElementById("3").src = "fotos/play/spiderman.png";
  document.getElementById("3").style.width = "200px";
}


// ==============================
// CAMBIAR IMÁGENES A NINTENDO
// ==============================
function nintendo() {

  document.getElementById("1").src = "fotos/nintendo/luigi.png";
  document.getElementById("1").style.width = "200px";

  document.getElementById("2").src = "fotos/nintendo/marioparty.png";
  document.getElementById("2").style.width = "200px";

  document.getElementById("3").src = "fotos/nintendo/mariokart.png";
  document.getElementById("3").style.width = "200px";
}


// ==============================
// CAMBIAR PLATAFORMA
// ==============================
function cambiarPlataforma() {

  // Obtener plataforma seleccionada
  const plataforma = document.getElementById("plataforma").value;

  // Ejecutar función según plataforma
  if (plataforma === "Play 5") {
    play();
  } else if (plataforma === "Nintendo Switch") {
    nintendo();
  }
}


// ==============================
// MOSTRAR / OCULTAR MENÚ
// ==============================
function mostrarMenu() {

  // Obtener el menú
  const menu = document.getElementById("referencias");

  // Alternar visibilidad
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}


// ==============================
// VALIDAR FORMULARIO
// ==============================
function validarFormulario(event) {

  // Evitar que la página se recargue
  event.preventDefault();

  // Obtener valores del formulario
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const direccion = document.getElementById("direccion").value;

  // Validar campos vacíos
  if (
    nombre.trim() === "" ||
    correo.trim() === "" ||
    direccion.trim() === ""
  ) {
    alert("Completa todos los datos del formulario");
    return false;
  }

  // Mensaje de éxito
  alert("Formulario enviado correctamente");

  // Reiniciar formulario
  event.target.reset();

  return true;
}