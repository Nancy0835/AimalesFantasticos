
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

    carpetaAnimales: "imagenes/animales/",
    carpetaEscondites: "imagenes/escondites/",
    mapa: "imagenes/magizoologos/mapa-base.webp",

    total: 16,

    almacenamiento: "coleccionMagizoologos",

    // NOMBRES DE LOS ANIMALES
    // Reemplazá cada texto por el nombre real.
    // El número corresponde al archivo PNG.

    nombresAnimales: {
        1: "Nombre pendiente 1",
        2: "Nombre pendiente 2",
        3: "Nombre pendiente 3",
        4: "Nombre pendiente 4",
        5: "Nombre pendiente 5",
        6: "Nombre pendiente 6",
        7: "Nombre pendiente 7",
        8: "Nombre pendiente 8",
        9: "Nombre pendiente 9",
        10: "Nombre pendiente 10",
        11: "Nombre pendiente 11",
        12: "Nombre pendiente 12",
        13: "Nombre pendiente 13",
        14: "Nombre pendiente 14",
        15: "Nombre pendiente 15",
        16: "Nombre pendiente 16"
    }

};

let criaturasCapturadas = [];
let juegoMagicoPreparado = false;
let esconditesMagicos = [];


/* ==========================================
   INICIAR
========================================== */

function iniciarMagizoologos() {

    if (juegoMagicoPreparado) return;

    const mapa = document.getElementById("mapaMagico");

    if (!mapa) return;

    cargarCriaturasMagicas();

    actualizarAlbumMagico();

    prepararMapaMagico();

}


/* ==========================================
   CARGAR COLECCIÓN GUARDADA
========================================== */

function cargarCriaturasMagicas() {

    try {

        const guardado = localStorage.getItem(
            MAGICO.almacenamiento
        );

        const lista = guardado ? JSON.parse(guardado) : [];

        if (!Array.isArray(lista)) {

            criaturasCapturadas = [];

            return;

        }

        // Eliminar números inválidos y duplicados.

        criaturasCapturadas = [
            ...new Set(
                lista.filter(function(id) {
                    return Number.isInteger(id) &&
                        id >= 1 &&
                        id <= MAGICO.total;
                })
            )
        ];

    } catch (error) {

        console.error("No se pudo cargar la colección:", error);

        criaturasCapturadas = [];

    }

}


/* ==========================================
   GUARDAR COLECCIÓN
========================================== */

function guardarCriaturasMagicas() {

    try {

        localStorage.setItem(
            MAGICO.almacenamiento,
            JSON.stringify(criaturasCapturadas)
        );

    } catch (error) {

        console.error("No se pudo guardar la colección:", error);

    }

}


/* ==========================================
   PREPARAR MAPA Y CAPAS
========================================== */

function prepararMapaMagico() {

    const mapa = document.getElementById("mapaMagico");

    if (!mapa) return;

    mapa.innerHTML = "";

    mapa.style.position = "relative";
    mapa.style.overflow = "hidden";
    mapa.style.cursor = "pointer";

    const fondo = document.createElement("img");

    fondo.className = "imagen-mapa";
    fondo.draggable = false;
    fondo.alt = "Mapa de la expedición magizoóloga";

    fondo.style.width = "100%";
    fondo.style.height = "auto";
    fondo.style.display = "block";

    const capaAnimales = document.createElement("div");

    capaAnimales.className = "capa-animales";

    capaAnimales.style.position = "absolute";
    capaAnimales.style.inset = "0";
    capaAnimales.style.width = "100%";
    capaAnimales.style.height = "100%";
    capaAnimales.style.pointerEvents = "none";
    capaAnimales.style.zIndex = "2";

    const capaEscondites = document.createElement("div");

    capaEscondites.className = "capa-escondites";

    capaEscondites.style.position = "absolute";
    capaEscondites.style.inset = "0";
    capaEscondites.style.width = "100%";
    capaEscondites.style.height = "100%";
    capaEscondites.style.zIndex = "3";

    mapa.appendChild(fondo);
    mapa.appendChild(capaAnimales);
    mapa.appendChild(capaEscondites);

    fondo.onload = function() {

        crearCapasEscondites(
            capaEscondites,
            capaAnimales
        );

        // Detectar los toques y clics sobre el mapa.

        mapa.removeEventListener(
            "click",
            detectarEscondite
        );

        mapa.addEventListener(
            "click",
            detectarEscondite
        );

        juegoMagicoPreparado = true;

    };

    fondo.onerror = function() {

        juegoMagicoPreparado = false;

        console.error("No se pudo cargar:", MAGICO.mapa);

        alert(
            "No se pudo cargar mapa-base.webp. Revisá que esté en imagenes/magizoologos/."
        );

    };

    fondo.src = MAGICO.mapa;

}


/* ==========================================
   CREAR LOS 16 ESCONDITES Y ANIMALES
========================================== */

function crearCapasEscondites(
    capaEscondites,
    capaAnimales
) {

    esconditesMagicos = [];

    for (let i = 1; i <= MAGICO.total; i++) {

        const grupo = document.createElement("div");

        grupo.className = "grupo-escondite";
        grupo.dataset.id = i;

        grupo.style.position = "absolute";
        grupo.style.inset = "0";
        grupo.style.width = "100%";
        grupo.style.height = "100%";

        // ANIMAL

        const animal = document.createElement("img");

        animal.src = MAGICO.carpetaAnimales + i + ".png";

        animal.className = "animal-magico";
        animal.alt = obtenerNombreAnimal(i);
        animal.draggable = false;

        animal.style.position = "absolute";
        animal.style.display = "none";
        animal.style.pointerEvents = "none";
        animal.style.zIndex = "2";

        capaAnimales.appendChild(animal);

        // ESCONDITE

        const tapa = document.createElement("img");

        tapa.src = MAGICO.carpetaEscondites +
            "escondite-" + i + ".png";

        tapa.className = "capa-escondite";
        tapa.draggable = false;
        tapa.alt = "Escondite " + i;

        tapa.style.width = "100%";
        tapa.style.height = "100%";

        grupo.appendChild(tapa);

        capaEscondites.appendChild(grupo);

        const yaCapturado = criaturasCapturadas.includes(i);

        const datos = {

            id: i,

            imagen: tapa,

            animal: animal,

            grupo: grupo,

            canvas: null,

            contexto: null,

            abierto: yaCapturado,

            cargado: false,

            posicion: null

        };

        esconditesMagicos.push(datos);

        // CARGAR ESCONDITE

        tapa.onload = function() {

            prepararDeteccion(datos);

        };

        tapa.onerror = function() {

            console.error(
                "No se pudo cargar el escondite " + i
            );

        };

        // CARGAR ANIMAL

        animal.onload = function() {

            if (datos.posicion) {

                posicionarAnimal(datos);

            }

            // Recuperar los animales ya descubiertos.

            if (datos.abierto) {

                animal.style.display = "block";

                animal.classList.add("descubierto");

            }

        };

        animal.onerror = function() {

            console.error(
                "No se pudo cargar el animal " + i
            );

        };

        // Recuperar el estado del escondite.

        if (yaCapturado) {

            grupo.classList.add("abierto");

        }

    }

}


/* ==========================================
   DETECTAR LA POSICIÓN EXACTA DEL ESCONDITE
========================================== */

function prepararDeteccion(datos) {

    const canvas = document.createElement("canvas");

    canvas.width = datos.imagen.naturalWidth;
    canvas.height = datos.imagen.naturalHeight;

    const contexto = canvas.getContext("2d", {
        willReadFrequently: true
    });

    try {

        contexto.drawImage(
            datos.imagen,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const pixeles = contexto.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

        let minimoX = canvas.width;
        let minimoY = canvas.height;
        let maximoX = 0;
        let maximoY = 0;

        let encontrados = false;

        for (let y = 0; y < canvas.height; y++) {

            for (let x = 0; x < canvas.width; x++) {

                const indice = (y * canvas.width + x) * 4;

                if (pixeles[indice + 3] > 30) {

                    encontrados = true;

                    if (x < minimoX) minimoX = x;
                    if (y < minimoY) minimoY = y;
                    if (x > maximoX) maximoX = x;
                    if (y > maximoY) maximoY = y;

                }

            }

        }

        if (!encontrados) {

            console.error(
                "Escondite vacío: " + datos.id
            );

            return;

        }

        datos.canvas = canvas;
        datos.contexto = contexto;
        datos.cargado = true;

        datos.posicion = {

            x: minimoX,

            y: minimoY,

            ancho: maximoX - minimoX + 1,

            alto: maximoY - minimoY + 1

        };

        const centroX =
            minimoX + datos.posicion.ancho / 2;

        const centroY =
            minimoY + datos.posicion.alto / 2;

        datos.imagen.style.transformOrigin =
            (centroX / canvas.width * 100) + "% " +
            (centroY / canvas.height * 100) + "%";

        datos.grupo.style.setProperty(
            "--brillo-x",
            (centroX / canvas.width * 100) + "%"
        );

        datos.grupo.style.setProperty(
            "--brillo-y",
            (centroY / canvas.height * 100) + "%"
        );

        posicionarAnimal(datos);

    } catch (error) {

        console.error(
            "No se pudo analizar el escondite " + datos.id,
            error
        );

    }

}


/* ==========================================
   POSICIONAR CADA ANIMAL BAJO SU ESCONDITE
========================================== */

function posicionarAnimal(datos) {

    if (!datos.posicion) return;

    if (
        !datos.animal.naturalWidth ||
        !datos.animal.naturalHeight
    ) {

        return;

    }

    const posicion = datos.posicion;

    const anchoMapa = datos.canvas.width;
    const altoMapa = datos.canvas.height;

    const centroX =
        posicion.x + posicion.ancho / 2;

    const bordeInferior =
        posicion.y + posicion.alto;

    const separacion = altoMapa * 0.008;

    const espacioDisponible =
        altoMapa - bordeInferior - separacion;

    if (espacioDisponible <= 0) {

        console.warn(
            "No hay espacio debajo del escondite " + datos.id
        );

        return;

    }

    // Tamaño del animal.

    let anchoAnimal = posicion.ancho * 0.715;

    const proporcion =
        datos.animal.naturalHeight /
        datos.animal.naturalWidth;

    let altoAnimal = anchoAnimal * proporcion;

    // Limitar el tamaño para que no salga del mapa.

    if (altoAnimal > espacioDisponible) {

        altoAnimal = espacioDisponible;

        anchoAnimal = altoAnimal / proporcion;

    }

    const izquierda =
        centroX - anchoAnimal / 2;

    // AJUSTE VERTICAL:
    // Aumentar 0.030 para subir más el animal.
    // Disminuirlo para bajarlo.

    const ajusteVertical = altoMapa * 0.030;

    const arriba =
        bordeInferior + separacion - ajusteVertical;

    datos.animal.style.left =
        (izquierda / anchoMapa * 100) + "%";

    datos.animal.style.top =
        (arriba / altoMapa * 100) + "%";

    datos.animal.style.width =
        (anchoAnimal / anchoMapa * 100) + "%";

    datos.animal.style.height =
        (altoAnimal / altoMapa * 100) + "%";

    datos.animal.style.objectFit = "contain";

}


/* ==========================================
   DETECTAR ESCONDITE TOCADO
========================================== */

function detectarEscondite(event) {

    const mapa = document.getElementById("mapaMagico");

    if (!mapa) return;

    const rect = mapa.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    if (x < 0 || x > 1 || y < 0 || y > 1) {

        return;

    }

    // Revisar primero los escondites que están arriba.

    for (
        let i = esconditesMagicos.length - 1;
        i >= 0;
        i--
    ) {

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


/* ==========================================
   OBTENER NÚMERO DEL ANIMAL
========================================== */

// Por ahora cada escondite corresponde al PNG del mismo número.
// Escondite 1 = animal 1.png, escondite 2 = animal 2.png, etc.

function obtenerNumeroAnimal(idEscondite) {

    return idEscondite;

}


/* ==========================================
   OBTENER NOMBRE DEL ANIMAL
========================================== */

function obtenerNombreAnimal(idEscondite) {

    const numeroAnimal = obtenerNumeroAnimal(idEscondite);

    return MAGICO.nombresAnimales[numeroAnimal] ||
        "Criatura Nº " + numeroAnimal;

}


/* ==========================================
   ABRIR ESCONDITE Y REVELAR ANIMAL
========================================== */

function abrirEscondite(datos) {

    if (datos.abierto) return;

    datos.abierto = true;

    datos.grupo.classList.add("abierto");

    reproducirSonidoMagico();

    mostrarMensajeMagico(
        "¡Has descubierto una criatura fantástica!"
    );

    setTimeout(function() {

        datos.animal.style.display = "block";

        datos.animal.classList.add("descubierto");

        // Captura automática.

        capturarCriatura(datos);

    }, 100);

}


/* ==========================================
   CAPTURAR CRIATURA AUTOMÁTICAMENTE
========================================== */

function capturarCriatura(datos) {

    const id = datos.id;

    if (criaturasCapturadas.includes(id)) {

        return;

    }

    // Guardar el descubrimiento.

    criaturasCapturadas.push(id);

    guardarCriaturasMagicas();

    // Animar la maleta.

    const maleta = document.getElementById("maletaMagica");

    if (maleta) {

        maleta.classList.remove("recibiendo");

        void maleta.offsetWidth;

        maleta.classList.add("recibiendo");

        setTimeout(function() {

            maleta.classList.remove("recibiendo");

        }, 650);

    }

    // Actualizar contador, nombre y álbum.

    actualizarAlbumMagico();

}


/* ==========================================
   CONTADOR Y CRECIMIENTO DE LA MALETA
========================================== */

function actualizarContadorMagico() {

    const contador = document.getElementById(
        "cantidadCapturados"
    );

    const maleta = document.getElementById("maletaMagica");

    const nombre = document.getElementById(
        "nombreUltimaCriatura"
    );

    const cantidad = criaturasCapturadas.length;

    if (contador) {

        contador.textContent = cantidad;

    }

    if (maleta) {

        // Crecimiento gradual y progresivo.

        const crecimientoX = 1 + (cantidad * 0.012);
        const crecimientoY = 1 + (cantidad * 0.009);

        maleta.style.setProperty(
            "--escala-x",
            crecimientoX
        );

        maleta.style.setProperty(
            "--escala-y",
            crecimientoY
        );

    }

    if (nombre && cantidad > 0) {

        const ultimoId =
            criaturasCapturadas[cantidad - 1];

        nombre.textContent =
            obtenerNombreAnimal(ultimoId);

    }

    if (nombre && cantidad === 0) {

        nombre.textContent = "Esperando criaturas...";

    }

}


/* ==========================================
   ACTUALIZAR ÁLBUM MÁGICO
========================================== */

function actualizarAlbumMagico() {

    const album = document.getElementById("albumMagico");

    actualizarContadorMagico();

    if (!album) return;

    album.innerHTML = "";

    if (criaturasCapturadas.length === 0) {

        mostrarMensajeMagico(
            "Todavía no descubriste ninguna criatura."
        );

        return;

    }

    mostrarMensajeMagico(
        "¡Has descubierto " +
        criaturasCapturadas.length +
        " de " +
        MAGICO.total +
        " criaturas!"
    );

    criaturasCapturadas.forEach(function(id) {

        const numeroAnimal = obtenerNumeroAnimal(id);

        const nombreAnimal = obtenerNombreAnimal(id);

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-criatura";

        const imagen = document.createElement("img");

        imagen.src =
            MAGICO.carpetaAnimales +
            numeroAnimal +
            ".png";

        imagen.alt = nombreAnimal;
        imagen.draggable = false;

        const nombre = document.createElement("p");

        nombre.textContent = nombreAnimal;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(nombre);

        album.appendChild(tarjeta);

    });

}


/* ==========================================
   SONIDO MÁGICO
========================================== */

function reproducirSonidoMagico() {

    try {

        const AudioContextMagico =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextMagico) return;

        const audio = new AudioContextMagico();

        function crearNota(
            frecuencia,
            inicio,
            duracion,
            volumen
        ) {

            const oscilador = audio.createOscillator();

            const ganancia = audio.createGain();

            oscilador.type = "sine";

            oscilador.frequency.setValueAtTime(
                frecuencia,
                audio.currentTime + inicio
            );

            ganancia.gain.setValueAtTime(
                0,
                audio.currentTime + inicio
            );

            ganancia.gain.linearRampToValueAtTime(
                volumen,
                audio.currentTime + inicio + 0.05
            );

            ganancia.gain.exponentialRampToValueAtTime(
                0.001,
                audio.currentTime + inicio + duracion
            );

            oscilador.connect(ganancia);

            ganancia.connect(audio.destination);

            oscilador.start(audio.currentTime + inicio);

            oscilador.stop(
                audio.currentTime + inicio + duracion
            );

        }

        crearNota(523.25, 0, 0.8, 0.12);
        crearNota(659.25, 0.15, 0.9, 0.10);
        crearNota(783.99, 0.30, 1.1, 0.08);
        crearNota(1046.50, 0.45, 1.2, 0.06);

        setTimeout(function() {

            audio.close();

        }, 2200);

    } catch (error) {

        console.log(
            "El sonido mágico no está disponible."
        );

    }

}


/* ==========================================
   MENSAJES DE LA COLECCIÓN
========================================== */

function mostrarMensajeMagico(mensaje) {

    const elemento = document.getElementById(
        "mensajeColeccion"
    );

    if (elemento) {

        elemento.textContent = mensaje;

    }

}


/* ==========================================
   REINICIAR EXPEDICIÓN
========================================== */

function reiniciarMagizoologos() {

    if (!confirm(
        "¿Querés reiniciar la colección y volver a descubrir las 16 criaturas?"
    )) {

        return;

    }

    criaturasCapturadas = [];

    try {

        localStorage.removeItem(
            MAGICO.almacenamiento
        );

    } catch (error) {

        console.error(
            "No se pudo borrar la colección guardada:",
            error
        );

    }

    juegoMagicoPreparado = false;

    actualizarAlbumMagico();

    prepararMapaMagico();

}


/* ==========================================
   INICIAR AL ABRIR LA PÁGINA
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarMagizoologos
    );

} else {

    iniciarMagizoologos();

}
