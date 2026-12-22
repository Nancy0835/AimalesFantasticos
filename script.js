
/* ==========================================
   NAVEGACION ENTRE PESTAÑAS
========================================== */

function mostrarPestana(nombre, boton) {

    document.querySelectorAll(".pestana").forEach(function(pestana) {
        pestana.classList.remove("activa");
    });

    document.querySelectorAll(".boton").forEach(function(elemento) {
        elemento.classList.remove("activo");
    });

    document.getElementById(nombre).classList.add("activa");

    boton.classList.add("activo");

    if (nombre === "galeria") {
        iniciarJuego();
    }
}


/* ==========================================
   MINI JUEGO
========================================== */

let imagenMascara = new Image();

let juegoPreparado = false;

let canvasJuego;

let contextoJuego;

let dibujando = false;

let ultimaX = 0;
let ultimaY = 0;

let fuenteMascaraActual = "";


/* DETECTAR CELULAR */

function esPantallaMovil() {

    return window.matchMedia("(max-width: 700px)").matches;

}


/* INICIAR JUEGO */

function iniciarJuego() {

    canvasJuego = document.getElementById("mascaraJuego");

    if (!canvasJuego) {
        return;
    }

    contextoJuego = canvasJuego.getContext("2d");

    let movil = esPantallaMovil();

    let nuevaFuente;

    if (movil) {
        nuevaFuente = "imagenes/mascara-movil.png";
    } else {
        nuevaFuente = "imagenes/mascara.png";
    }

   let fondoJuego = document.querySelector(".fondo-juego");

if (movil) {
    fondoJuego.src = "/AimalesFantasticos/imagenes/fondo-juego-movil.png";
} else {
    fondoJuego.src = "/AimalesFantasticos/imagenes/fondo-juego.jpg";
}

    if (juegoPreparado && fuenteMascaraActual === nuevaFuente) {
        return;
    }

    fuenteMascaraActual = nuevaFuente;

    juegoPreparado = false;

    dibujando = false;

    imagenMascara = new Image();

    imagenMascara.onload = function() {

        canvasJuego.width = imagenMascara.naturalWidth;

        canvasJuego.height = imagenMascara.naturalHeight;

        dibujarMascara();

        juegoPreparado = true;

    };

    imagenMascara.onerror = function() {

        alert(
            "No se pudo cargar " +
            nuevaFuente +
            ". Revisá el nombre y la ubicación del archivo."
        );

    };

    imagenMascara.src = nuevaFuente;


    /* EVENTOS DEL MOUSE Y TACTILES */

    if (!canvasJuego.dataset.eventosListos) {

        canvasJuego.addEventListener(
            "pointerdown",
            comenzarBorrado
        );

        canvasJuego.addEventListener(
            "pointermove",
            borrarMascara
        );

        canvasJuego.addEventListener(
            "pointerup",
            detenerBorrado
        );

        canvasJuego.addEventListener(
            "pointercancel",
            detenerBorrado
        );

        canvasJuego.addEventListener(
            "lostpointercapture",
            detenerBorrado
        );

        canvasJuego.dataset.eventosListos = "true";

    }

}


/* ==========================================
   DIBUJAR MASCARA
========================================== */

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


/* ==========================================
   COMENZAR BORRADO
========================================== */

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


/* ==========================================
   BORRAR CON EL MOVIMIENTO
========================================== */

function borrarMascara(evento) {

    if (!dibujando || !juegoPreparado) {
        return;
    }

    evento.preventDefault();

    let posicion = obtenerPosicion(evento);

    contextoJuego.globalCompositeOperation = "destination-out";

    contextoJuego.beginPath();

    contextoJuego.moveTo(
        ultimaX,
        ultimaY
    );

    contextoJuego.lineTo(
        posicion.x,
        posicion.y
    );

    contextoJuego.lineWidth = canvasJuego.width * 0.05;

    contextoJuego.lineCap = "round";

    contextoJuego.lineJoin = "round";

    contextoJuego.stroke();

    ultimaX = posicion.x;

    ultimaY = posicion.y;

}


/* ==========================================
   OBTENER POSICION DEL DEDO O MOUSE
========================================== */

function obtenerPosicion(evento) {

    let rectangulo = canvasJuego.getBoundingClientRect();

    let escalaX = canvasJuego.width / rectangulo.width;

    let escalaY = canvasJuego.height / rectangulo.height;

    return {

        x: (evento.clientX - rectangulo.left) * escalaX,

        y: (evento.clientY - rectangulo.top) * escalaY

    };

}


/* ==========================================
   DETENER BORRADO
========================================== */

function detenerBorrado() {

    dibujando = false;

}


/* ==========================================
   REINICIAR JUEGO
========================================== */

function reiniciarJuego() {

    if (!juegoPreparado) {
        return;
    }

    dibujando = false;

    dibujarMascara();

}


/* ==========================================
   DETECTAR CAMBIO DE ORIENTACION
========================================== */

window.addEventListener("resize", function() {

    if (!document.getElementById("galeria").classList.contains("activa")) {
        return;
    }

    let fuenteNecesaria;

    if (esPantallaMovil()) {
        fuenteNecesaria = "imagenes/mascara-movil.png";
    } else {
        fuenteNecesaria = "imagenes/mascara.png";
    }

    if (fuenteNecesaria !== fuenteMascaraActual) {

        iniciarJuego();

    }

});
