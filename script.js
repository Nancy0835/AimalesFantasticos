
/* ==========================================
   NAVEGACION ENTRE LAS TRES PESTAÑAS
========================================== */

function mostrarPestana(nombre, boton) {

    let pestanas = document.querySelectorAll(".pestana");

    pestanas.forEach(function(pestana) {
        pestana.classList.remove("activa");
    });

    let botones = document.querySelectorAll(".boton");

    botones.forEach(function(elemento) {
        elemento.classList.remove("activo");
    });

    document.getElementById(nombre).classList.add("activa");

    boton.classList.add("activo");

    // Preparar el mini juego al abrir su pestaña
    if (nombre === "galeria") {
        iniciarJuego();
    }
}


/* ==========================================
   MINI JUEGO - BORRADO DE LA MASCARA
========================================== */

let imagenMascara = new Image();

let juegoPreparado = false;

let canvasJuego;

let contextoJuego;

let dibujando = false;

let ultimaX = 0;
let ultimaY = 0;


/* INICIAR JUEGO */

function iniciarJuego() {

    if (juegoPreparado) {
        return;
    }

    canvasJuego = document.getElementById("mascaraJuego");

    if (!canvasJuego) {
        return;
    }

    contextoJuego = canvasJuego.getContext("2d");

    imagenMascara.onload = function() {

        canvasJuego.width = imagenMascara.naturalWidth;
        canvasJuego.height = imagenMascara.naturalHeight;

        let zona = document.getElementById("zonaJuego");

        zona.style.aspectRatio =
            imagenMascara.naturalWidth + " / " +
            imagenMascara.naturalHeight;

        dibujarMascara();

        juegoPreparado = true;

    };

    imagenMascara.onerror = function() {
        alert("No se pudo cargar imagenes/mascara.png. Revisá el nombre del archivo.");
    };

    imagenMascara.src = "imagenes/mascara.png";

    // Eventos del mouse y pantalla tactil

    canvasJuego.addEventListener("pointerdown", comenzarBorrado);

    canvasJuego.addEventListener("pointermove", borrarMascara);

    canvasJuego.addEventListener("pointerup", detenerBorrado);

    canvasJuego.addEventListener("pointercancel", detenerBorrado);

}


/* DIBUJAR LA MASCARA */

function dibujarMascara() {

    contextoJuego.globalCompositeOperation = "source-over";

    contextoJuego.clearRect(
        0,
        0,
        canvasJuego.width,
        canvasJuego.height
    );

    contextoJuego.drawImage(
        imagenMascara,
        0,
        0,
        canvasJuego.width,
        canvasJuego.height
    );

}


/* COMENZAR A BORRAR */

function comenzarBorrado(evento) {

    if (!juegoPreparado) {
        return;
    }

    evento.preventDefault();

    canvasJuego.setPointerCapture(evento.pointerId);

    dibujando = true;

    let posicion = obtenerPosicion(evento);

    ultimaX = posicion.x;
    ultimaY = posicion.y;

    contextoJuego.globalCompositeOperation = "destination-out";

    contextoJuego.beginPath();

    contextoJuego.arc(
        ultimaX,
        ultimaY,
        canvasJuego.width * 0.025,
        0,
        Math.PI * 2
    );

    contextoJuego.fill();

}


/* BORRAR CON EL MOVIMIENTO DEL CURSOR */

function borrarMascara(evento) {

    if (!dibujando || !juegoPreparado) {
        return;
    }

    evento.preventDefault();

    let posicion = obtenerPosicion(evento);

    contextoJuego.globalCompositeOperation = "destination-out";

    contextoJuego.beginPath();

    contextoJuego.moveTo(ultimaX, ultimaY);

    contextoJuego.lineTo(posicion.x, posicion.y);

    contextoJuego.lineWidth = canvasJuego.width * 0.05;

    contextoJuego.lineCap = "round";

    contextoJuego.lineJoin = "round";

    contextoJuego.stroke();

    ultimaX = posicion.x;
    ultimaY = posicion.y;

}


/* OBTENER POSICION DEL CURSOR */

function obtenerPosicion(evento) {

    let rectangulo = canvasJuego.getBoundingClientRect();

    let escalaX = canvasJuego.width / rectangulo.width;

    let escalaY = canvasJuego.height / rectangulo.height;

    return {
        x: (evento.clientX - rectangulo.left) * escalaX,
        y: (evento.clientY - rectangulo.top) * escalaY
    };

}


/* DETENER EL BORRADO */

function detenerBorrado() {

    dibujando = false;

}


/* REINICIAR EL JUEGO */

function reiniciarJuego() {

    if (!juegoPreparado) {
        return;
    }

    dibujando = false;

    dibujarMascara();

}
