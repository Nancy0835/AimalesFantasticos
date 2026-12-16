
function mostrarPestana(nombre, boton) {

    // Ocultar todas las pestañas
    let pestanas = document.querySelectorAll(".pestana");

    pestanas.forEach(function(pestana) {
        pestana.classList.remove("activa");
    });


    // Desactivar todos los botones
    let botones = document.querySelectorAll(".boton");

    botones.forEach(function(elemento) {
        elemento.classList.remove("activo");
    });


    // Mostrar la pestaña seleccionada
    document.getElementById(nombre).classList.add("activa");


    // Activar el boton seleccionado
    boton.classList.add("activo");

}
