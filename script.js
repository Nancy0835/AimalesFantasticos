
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

/* =====================================
   RULETA MAGICA - FUNCIONAMIENTO
===================================== */

let animalesRuleta = [
    "Cerdopin",
    "Demiguise",
    "Moncalf",
    "NiffLer",
    "Bowtruckle",
    "Billybig",
    "Quilin",
    "Hipogrifo",
    "Fenix",
    "Cerbero", 
];

let animalesAtrapados = [];

let rotacionRuleta = 0;

let girandoRuleta = false;



/* =====================================
   PREPARAR RULETA PARA CELULARES Y PC
===================================== */

function prepararRuleta() {

    let zona = document.querySelector(".zona-ruleta");

    if (!zona || zona.dataset.eventosListos) {
        return;
    }

    let inicioX = 0;
    let inicioY = 0;
    let gestoActivo = false;

    zona.addEventListener("pointerdown", function(evento) {

        if (girandoRuleta || !evento.isPrimary) {
            return;
        }

        evento.preventDefault();

        inicioX = evento.clientX;
        inicioY = evento.clientY;

        gestoActivo = true;

        zona.setPointerCapture(evento.pointerId);

    });

    zona.addEventListener("pointerup", function(evento) {

        if (!gestoActivo || girandoRuleta) {
            return;
        }

        evento.preventDefault();

        let movimientoX = evento.clientX - inicioX;
        let movimientoY = evento.clientY - inicioY;

        gestoActivo = false;

        let distancia = Math.sqrt(
            movimientoX * movimientoX +
            movimientoY * movimientoY
        );

        if (distancia < 10) {
            return;
        }

        girarRuleta(movimientoX);

    });

    zona.addEventListener("pointercancel", function() {

        gestoActivo = false;

    });

    zona.addEventListener("lostpointercapture", function() {

        gestoActivo = false;

    });

    zona.dataset.eventosListos = "true";

}


/* GIRAR RULETA */

function girarRuleta(movimientoX) {

    if (girandoRuleta) {
        return;
    }

    let disponibles = [];

    for (let i = 0; i < animalesRuleta.length; i++) {

        if (!animalesAtrapados.includes(i)) {
            disponibles.push(i);
        }

    }

    if (disponibles.length === 0) {

        document.getElementById("resultadoRuleta").textContent =
            "¡Has atrapado las 10 criaturas mágicas!";

        return;

    }

    let elegido = disponibles[
        Math.floor(Math.random() * disponibles.length)
    ];

    // Ángulo de cada sector
    let anguloSector = 360 / animalesRuleta.length;

    // CORRECCIÓN: apuntar al centro del animal
    let anguloObjetivo =
        (360 - (elegido + 0.5) * anguloSector + 360) % 360;

    // Normalizar rotación actual
    let rotacionActual =
        ((rotacionRuleta % 360) + 360) % 360;

    let distancia;

    if (movimientoX < 0) {

        distancia = -(
            (rotacionActual - anguloObjetivo + 360) % 360
        );

        distancia -= 1800;

    } else {

        distancia =
            (anguloObjetivo - rotacionActual + 360) % 360;

        distancia += 1800;

    }

    rotacionRuleta += distancia;

    girandoRuleta = true;

    let imagen = document.getElementById("ruletaImagen");

    imagen.style.transition =
        "transform 5s cubic-bezier(.12,.75,.15,1)";

    imagen.style.transform =
        "rotate(" + rotacionRuleta + "deg)";

    setTimeout(function() {

        animalesAtrapados.push(elegido);

        document.getElementById("resultadoRuleta").textContent =
            "¡Has atrapado a " + animalesRuleta[elegido] + "!";

        document.getElementById("contadorRuleta").textContent =
            "Criaturas atrapadas: " +
            animalesAtrapados.length +
            " de 10";

        girandoRuleta = false;

    }, 5100);

}

/* REINICIAR COLECCION */

function reiniciarRuleta() {

    if (girandoRuleta) {
        return;
    }

    animalesAtrapados = [];

    rotacionRuleta = 0;

    let imagen = document.getElementById("ruletaImagen");

    imagen.style.transition = "transform 0.8s ease";

    imagen.style.transform = "rotate(0deg)";

    document.getElementById("resultadoRuleta").textContent =
        "¡Comienza una nueva aventura!";

    document.getElementById("contadorRuleta").textContent =
        "Criaturas atrapadas: 0 de 10";

}


/* INICIAR EVENTOS */

prepararRuleta();
function volverAlInicio() {

    let botones = document.querySelectorAll("button");

    for (let i = 0; i < botones.length; i++) {

        let accion = botones[i].getAttribute("onclick");

        if (accion && accion.includes("'inicio'")) {

            mostrarPestana("inicio", botones[i]);

            return;
        }
    }
}
