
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

/* ==========================================
   MAGIZOÓLOGOS
   MAPA CONTINUO CON 16 ESCONDITES
========================================== */

const MAGICO = {
    carpeta: "imagenes/magizoologos/",
    total: 16,
    almacenamiento: "coleccionMagizoologos"
};

let criaturasCapturadas = [];
let juegoMagicoPreparado = false;
let esconditesMagicos = [];
let animalArrastrado = null;


// POSICIONES PROVISIONALES DE LOS ANIMALES
// x e y representan porcentajes del mapa.
// w representa el ancho porcentual del animal.
// Las ajustaremos después de ver tu mapa.

const posicionesAnimales = [
    {x: 10, y: 5, w: 5},
    {x: 65, y: 11, w: 5},
    {x: 35, y: 17, w: 5},
    {x: 10, y: 23, w: 5},
    {x: 67, y: 29, w: 5},
    {x: 35, y: 35, w: 5},
    {x: 10, y: 41, w: 5},
    {x: 68, y: 47, w: 5},
    {x: 37, y: 53, w: 5},
    {x: 10, y: 59, w: 5},
    {x: 65, y: 65, w: 5},
    {x: 36, y: 71, w: 5},
    {x: 10, y: 77, w: 5},
    {x: 66, y: 83, w: 5},
    {x: 37, y: 89, w: 5},
    {x: 68, y: 94, w: 5}
];


// INICIAR

function iniciarMagizoologos() {

    if (juegoMagicoPreparado) return;

    const mapa = document.getElementById("mapaMagico");

    if (!mapa) return;

    juegoMagicoPreparado = true;

    cargarCriaturasMagicas();

    prepararMapaMagico();
}


// CARGAR COLECCIÓN GUARDADA

function cargarCriaturasMagicas() {

    try {

        const guardado = localStorage.getItem(
            MAGICO.almacenamiento
        );

        criaturasCapturadas = guardado
            ? JSON.parse(guardado)
            : [];

        if (!Array.isArray(criaturasCapturadas)) {
            criaturasCapturadas = [];
        }

    } catch (error) {

        criaturasCapturadas = [];

    }

}


// PREPARAR LAS CAPAS DEL MAPA

function prepararMapaMagico() {

    const mapa = document.getElementById("mapaMagico");

    mapa.innerHTML = "";

    mapa.style.position = "relative";
    mapa.style.overflow = "hidden";

    const fondo = document.createElement("img");

    fondo.className = "imagen-mapa";
    fondo.draggable = false;

    fondo.style.width = "100%";
    fondo.style.height = "auto";
    fondo.style.display = "block";

    fondo.onload = function() {

        crearCapasEscondites(
            capaEscondites,
            capaAnimales,
            fondo.naturalWidth,
            fondo.naturalHeight
        );

    };

    fondo.onerror = function() {
        alert("No se pudo cargar el mapa base.");
    };

    const capaAnimales = document.createElement("div");
    capaAnimales.className = "capa-animales";

    const capaEscondites = document.createElement("div");
    capaEscondites.className = "capa-escondites";

    mapa.appendChild(fondo);
    mapa.appendChild(capaAnimales);
    mapa.appendChild(capaEscondites);

    fondo.src = "/AimalesFantasticos/imagenes/magizoologos/mapa-base.webp";

}
    // CAPA DE ANIMALES

    const capaAnimales = document.createElement("div");

    capaAnimales.className = "capa-animales";

    mapa.appendChild(capaAnimales);

    // CAPA DE ESCONDITES

    const capaEscondites = document.createElement("div");

    capaEscondites.className = "capa-escondites";

    mapa.appendChild(capaEscondites);

    fondo.onload = function() {

        crearCapasEscondites(
            capaEscondites,
            capaAnimales,
            fondo.naturalWidth,
            fondo.naturalHeight
        );

    };

    fondo.onerror = function() {

        console.error("No se pudo cargar el mapa base.");

        alert("No se pudo cargar el mapa. Revisá el nombre del archivo.");

    };

}


// CREAR LOS 16 ESCONDITES Y ANIMALES

function crearCapasEscondites(
    capaEscondites,
    capaAnimales,
    anchoMapa,
    altoMapa
) {

    esconditesMagicos = [];

    for (let i = 1; i <= MAGICO.total; i++) {

        if (criaturasCapturadas.includes(i)) {
            continue;
        }

        const grupo = document.createElement("div");

        grupo.className = "grupo-escondite";

        grupo.dataset.id = i;

        // ANIMAL

        const animal = document.createElement("img");

        animal.src = MAGICO.carpeta +
            "animales/" + i + ".png";

        animal.className = "animal-magico";

        animal.alt = "Criatura mágica " + i;

        animal.draggable = false;

        const posicion = posicionesAnimales[i - 1];

        animal.style.left = posicion.x + "%";
        animal.style.top = posicion.y + "%";
        animal.style.width = posicion.w + "%";

        capaAnimales.appendChild(animal);
capaAnimales.style.position = "absolute";
capaAnimales.style.inset = "0";
capaAnimales.style.width = "100%";
capaAnimales.style.height = "100%";
capaAnimales.style.pointerEvents = "none";
       grupo.style.position = "absolute";
grupo.style.inset = "0";
grupo.style.width = "100%";
grupo.style.height = "100%";
        // ESCONDITE CON CONTEXTO COMPLETO

        const tapa = document.createElement("img");

        tapa.src = MAGICO.carpeta +
            "escondites/escondite-" + i + ".png";

        tapa.className = "capa-escondite";

        tapa.draggable = false;

        tapa.alt = "Escondite " + i;

        tapa.style.width = "100%";
        tapa.style.height = "100%";

        grupo.appendChild(tapa);

        capaEscondites.appendChild(grupo);
capaEscondites.style.position = "absolute";
capaEscondites.style.inset = "0";
capaEscondites.style.width = "100%";
capaEscondites.style.height = "100%";
capaEscondites.style.zIndex = "3";
       grupo.style.position = "absolute";
grupo.style.inset = "0";
grupo.style.width = "100%";
grupo.style.height = "100%";
        const datos = {
            id: i,
            imagen: tapa,
            animal: animal,
            grupo: grupo,
            canvas: null,
            contexto: null,
            abierto: false,
            cargado: false
        };

        esconditesMagicos.push(datos);

        // PREPARAR DETECCIÓN DE TRANSPARENCIA

    function prepararDeteccion(datos) {

    const canvas = document.createElement("canvas");

    // Mantener la proporción original del escondite

    canvas.width = 500;

    canvas.height = Math.round(
        500 * datos.imagen.naturalHeight /
        datos.imagen.naturalWidth
    );

    const contexto = canvas.getContext("2d", {
        willReadFrequently: true
    });

    contexto.drawImage(
        datos.imagen,
        0,
        0,
        canvas.width,
        canvas.height
    );

    datos.canvas = canvas;
    datos.contexto = contexto;
    datos.cargado = true;

}

        // ARRASTRAR ANIMAL

        animal.addEventListener(
            "pointerdown",
            function(event) {

                comenzarArrastre(event, datos);

            }
        );

    }

    // DETECTAR TOQUES SOBRE EL MAPA

    capaEscondites.addEventListener(
        "pointerdown",
        detectarEscondite
    );

    actualizarAlbumMagico();

}


// PREPARAR LA TRANSPARENCIA DE CADA PNG

function prepararDeteccion(datos) {

    const canvas = document.createElement("canvas");

    // Miniatura invisible para ahorrar memoria.
    // Conserva la información de transparencia.

    canvas.width = 500;
    canvas.height = 1500;

    const contexto = canvas.getContext("2d", {
        willReadFrequently: true
    });

    contexto.drawImage(
        datos.imagen,
        0,
        0,
        canvas.width,
        canvas.height
    );

    datos.canvas = canvas;
    datos.contexto = contexto;
    datos.cargado = true;

}


// DETECTAR QUÉ ESCONDITE SE TOCÓ

function detectarEscondite(event) {

    const mapa = document.getElementById("mapaMagico");

    const rect = mapa.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;

    const y = (event.clientY - rect.top) / rect.height;

    if (x < 0 || x > 1 || y < 0 || y > 1) {
        return;
    }

    for (let i = esconditesMagicos.length - 1; i >= 0; i--) {

        const datos = esconditesMagicos[i];

        if (datos.abierto || !datos.cargado) {
            continue;
        }

        const px = Math.floor(x * datos.canvas.width);
        const py = Math.floor(y * datos.canvas.height);

        if (
            px < 0 ||
            py < 0 ||
            px >= datos.canvas.width ||
            py >= datos.canvas.height
        ) {
            continue;
        }

        const pixel = datos.contexto.getImageData(
            px,
            py,
            1,
            1
        ).data;

        if (pixel[3] > 30) {

            abrirEscondite(datos);

            return;

        }

    }

}

    // Convertir coordenadas a la miniatura

    const px = Math.floor(x * 500);

    const py = Math.floor(y * 1500);

    // Revisar desde la última capa hacia la primera

    for (let i = esconditesMagicos.length - 1; i >= 0; i--) {

        const datos = esconditesMagicos[i];

        if (datos.abierto || !datos.cargado) {
            continue;
        }

        const pixel = datos.contexto.getImageData(
            px,
            py,
            1,
            1
        ).data;

        // Si el píxel no es transparente, pertenece al escondite

        if (pixel[3] > 30) {

            abrirEscondite(datos);

            return;

        }

    }

}


// LEVANTAR EL ESCONDITE

function abrirEscondite(datos) {

    if (datos.abierto) return;

    datos.abierto = true;

    datos.grupo.classList.add("abierto");

    datos.animal.classList.add("descubierto");

    mostrarMensajeMagico(
        "¡Has descubierto una criatura fantástica!"
    );

}


// MENSAJES

function mostrarMensajeMagico(mensaje) {

    const elemento = document.getElementById(
        "mensajeColeccion"
    );

    if (elemento) {
        elemento.textContent = mensaje;
    }

}


// COMENZAR ARRASTRE

function comenzarArrastre(event, datos) {

    if (!datos.abierto || animalArrastrado) {
        return;
    }

    event.preventDefault();

    event.stopPropagation();

    const animal = datos.animal;

    const rect = animal.getBoundingClientRect();

    animalArrastrado = {
        datos: datos,
        animal: animal,
        ancho: rect.width,
        alto: rect.height,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
    };

    animal.classList.add("arrastrando");

    animal.style.width = rect.width + "px";

    animal.style.height = rect.height + "px";

    animal.style.left = rect.left + "px";

    animal.style.top = rect.top + "px";

    animal.style.position = "fixed";

    animal.style.margin = "0";

    animal.style.zIndex = "10005";

    document.addEventListener(
        "pointermove",
        moverAnimal
    );

    document.addEventListener(
        "pointerup",
        terminarArrastre
    );

    document.addEventListener(
        "pointercancel",
        terminarArrastre
    );

    moverAnimal(event);

}


// MOVER ANIMAL CON EL DEDO O MOUSE

function moverAnimal(event) {

    if (!animalArrastrado) return;

    const animal = animalArrastrado.animal;

    animal.style.left =
        (event.clientX - animalArrastrado.offsetX) + "px";

    animal.style.top =
        (event.clientY - animalArrastrado.offsetY) + "px";

}


// TERMINAR ARRASTRE

function terminarArrastre(event) {

    if (!animalArrastrado) return;

    document.removeEventListener(
        "pointermove",
        moverAnimal
    );

    document.removeEventListener(
        "pointerup",
        terminarArrastre
    );

    document.removeEventListener(
        "pointercancel",
        terminarArrastre
    );

    const datos = animalArrastrado.datos;

    const animal = animalArrastrado.animal;

    const maleta = document.getElementById(
        "maletaMagica"
    );

    const rect = maleta.getBoundingClientRect();

    const dentro =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

    if (dentro) {

        capturarCriatura(datos);

    } else {

        devolverAnimal(animal);

    }

    animalArrastrado = null;

}


// DEVOLVER ANIMAL A SU POSICIÓN

function devolverAnimal(animal) {

    animal.classList.remove("arrastrando");

    animal.style.position = "";
    animal.style.left = "";
    animal.style.top = "";
    animal.style.width = "";
    animal.style.height = "";
    animal.style.margin = "";
    animal.style.zIndex = "";

}


// CAPTURAR Y GUARDAR

function capturarCriatura(datos) {

    const id = datos.id;

    if (criaturasCapturadas.includes(id)) {
        return;
    }

    criaturasCapturadas.push(id);

    localStorage.setItem(
        MAGICO.almacenamiento,
        JSON.stringify(criaturasCapturadas)
    );

    const maleta = document.getElementById(
        "maletaMagica"
    );

    maleta.classList.add("recibiendo");

    datos.grupo.classList.add("capturado");

    datos.animal.classList.remove("arrastrando");

    mostrarMensajeMagico(
        "¡Criatura capturada! Se agregó a tu colección."
    );

    setTimeout(function() {

        maleta.classList.remove("recibiendo");

        datos.grupo.remove();

        datos.animal.remove();

        actualizarAlbumMagico();

    }, 600);

}


// ACTUALIZAR CONTADOR

function actualizarContadorMagico() {

    const contador = document.getElementById(
        "cantidadCapturados"
    );

    if (contador) {

        contador.textContent = criaturasCapturadas.length;

    }

}


// ACTUALIZAR ÁLBUM

function actualizarAlbumMagico() {

    const album = document.getElementById(
        "albumMagico"
    );

    if (!album) return;

    album.innerHTML = "";

    actualizarContadorMagico();

    if (criaturasCapturadas.length === 0) {

        mostrarMensajeMagico(
            "Todavía no capturaste ninguna criatura."
        );

        return;

    }

    mostrarMensajeMagico(
        "¡Has capturado " +
        criaturasCapturadas.length +
        " de 16 criaturas!"
    );

    criaturasCapturadas.forEach(function(id) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-criatura";

        const imagen = document.createElement("img");

        imagen.src = MAGICO.carpeta +
            "animales/" + id + ".png";

        imagen.alt = "Criatura " + id;

        const nombre = document.createElement("p");

        nombre.textContent = "Criatura Nº " + id;

        tarjeta.appendChild(imagen);

        tarjeta.appendChild(nombre);

        album.appendChild(tarjeta);

    });

}


// REINICIAR EXPEDICIÓN

function reiniciarMagizoologos() {

    if (!confirm(
        "¿Querés reiniciar la colección y volver a descubrir las 16 criaturas?"
    )) {
        return;
    }

    criaturasCapturadas = [];

    localStorage.removeItem(
        MAGICO.almacenamiento
    );

    const mapa = document.getElementById("mapaMagico");

    if (mapa) {

        mapa.innerHTML = "";

        juegoMagicoPreparado = false;

        iniciarMagizoologos();

    }

}


// INICIAR CUANDO SE ABRE LA PÁGINA

document.addEventListener(
    "DOMContentLoaded",
    iniciarMagizoologos
);
