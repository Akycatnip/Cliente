
/* =========================================
   DATOS DEL GRIMORIO
========================================= */

const hechizos = [
    {
        nombre: "Luz menor",
        nivel: 1,
        mana: 5,
        descripcion: "Un pequeño destello mágico que ilumina los lugares oscuros."
    },
    {
        nombre: "Chispa",
        nivel: 1,
        mana: 8,
        descripcion: "Una pequeña descarga eléctrica que produce una chispa luminosa."
    },
    {
        nombre: "Escudo de aire",
        nivel: 2,
        mana: 20,
        descripcion: "Crea una barrera de aire que protege al aprendiz."
    },
    {
        nombre: "Bola de fuego",
        nivel: 2,
        mana: 30,
        descripcion: "Lanza una esfera de fuego contra el objetivo."
    },
    {
        nombre: "Rayo arcano",
        nivel: 3,
        mana: 45,
        descripcion: "Un poderoso rayo de energía mágica."
    },
    {
        nombre: "Curación",
        nivel: 4,
        mana: 60,
        descripcion: "Utiliza la magia para restaurar las fuerzas de quien lo recibe."
    }
];


/* =========================================
   A. SELECCIÓN DE ELEMENTOS DEL DOM
========================================= */

// Formularios y pantallas
const formulario = document.querySelector("#formulario");
const registro = document.querySelector("#registro");
const tablon = document.querySelector("#tablon");

// Campos
const nombre = document.querySelector("#nombre");
const escuela = document.querySelector("#escuela");
const codigo = document.querySelector("#codigo");

// Elementos del tablón
const ficha = document.querySelector("#ficha");
const listaHechizos = document.querySelector("#hechizos");
const pergamino = document.querySelector("#pergamino");
const aprendidosTabla = document.querySelector("#aprendidos");
const mana = document.querySelector("#mana");

// Buscador y filtros
const buscador = document.querySelector("#buscador");
const soloPendientes = document.querySelector("#soloPendientes");

// Botones
const tema = document.querySelector("#tema");
const abandonar = document.querySelector("#abandonar");

// Radio buttons
const radiosTurno = document.querySelectorAll('input[name="turno"]');

// Mensajes de error
const errorNombre = nombre.parentElement.querySelector(".error");
const errorEscuela = escuela.parentElement.querySelector(".error");
const errorCodigo = codigo.parentElement.querySelector(".error");
const errorTurno = formulario.querySelector("#errorTurno");


/* =========================================
   VARIABLES Y PATRÓN
========================================= */

const patronCodigo = /^[A-Z]{2}-\d{4}$/;

let aprendiz = JSON.parse(localStorage.getItem("aprendiz")) || null;

let aprendidos = JSON.parse(localStorage.getItem("aprendidos")) || [];


/* =========================================
   A.1 TEMA DÍA Y NOCHE
========================================= */

// Recuperar el tema guardado
function aplicarTema() {
    const aspecto = localStorage.getItem("aspecto");

    document.body.classList.toggle("noche", aspecto === "noche");
}

aplicarTema();

// Cambiar tema
tema.addEventListener("click", () => {

    const noche = document.body.classList.toggle("noche");
//guardar tema el local storage
    if (noche) {
        localStorage.setItem("aspecto", "noche");
    } else {
        localStorage.setItem("aspecto", "dia");
    }

});


/* =========================================
   A.2 Y A.3 VALIDACIÓN DEL FORMULARIO
========================================= */

function validarCodigo() {

    const valor = codigo.value.trim();

    if (valor === "") {
        errorCodigo.textContent = "Este campo es obligatorio";
        return false;
    }
//comprobamos que cumple el patrón
    if (!patronCodigo.test(valor)) {
        errorCodigo.textContent =
            "Dos letras mayúsculas, guion y 4 cifras (AB-1234)";
        return false;
    }

    errorCodigo.textContent = "";
    return true;
}

// Validar código al salir del campo
codigo.addEventListener("blur", validarCodigo);


// Validar todos los campos
function validarFormulario() {

    let correcto = true;

    // Nombre
    if (nombre.value.trim() === "") {
        errorNombre.textContent = "Este campo es obligatorio";
        correcto = false;
    } else {
        errorNombre.textContent = "";
    }

    // Escuela
    if (escuela.value === "") {
        errorEscuela.textContent = "Este campo es obligatorio";
        correcto = false;
    } else {
        errorEscuela.textContent = "";
    }

    // Código validad por la función definida arriba
    if (!validarCodigo()) {
        correcto = false;
    }

    // Turno con radio buttons
    const turnoSeleccionado =
        document.querySelector('input[name="turno"]:checked');

    if (!turnoSeleccionado) {
        errorTurno.textContent = "Este campo es obligatorio";
        correcto = false;
    } else {
        errorTurno.textContent = "";
    }

    return correcto;
}

/* =========================================
   A.4 REGISTRO DEL APRENDIZ
========================================= */

//guardar el aprendiz en localstorage al enviar el formulario
formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (validarFormulario()) {

        const turnoSeleccionado =
            document.querySelector('input[name="turno"]:checked');

        aprendiz = {
            nombre: nombre.value.trim(),
            escuela: escuela.value,
            codigo: codigo.value.trim(),
            turno: turnoSeleccionado.value
        };

        // Guardar aprendiz
        localStorage.setItem(
            "aprendiz",
            JSON.stringify(aprendiz)
        );

        // Vaciar formulario
        formulario.reset();

        // Mostrar tablón con función definida abajo
        mostrarTablon();
    }

});


/* =========================================
   MOSTRAR LAS DOS PANTALLAS
========================================= */

function mostrarTablon() {

    registro.classList.add("oculto");
    tablon.classList.remove("oculto");

    ficha.textContent =
        `${aprendiz.nombre} · Escuela de ${aprendiz.escuela} · ${aprendiz.turno} · ${aprendiz.codigo}`;

    pintarHechizos();
    pintarAprendidos();
    actualizarMana();
}


/* =========================================
   B.1 MOSTRAR LOS HECHIZOS
========================================= */

function pintarHechizos() {

    listaHechizos.textContent = "";

    hechizos.forEach(hechizo => {

        const li = document.createElement("li");

        // Identificar el hechizo por su nombre
        li.dataset.nombre = hechizo.nombre;

        const span = document.createElement("span");
        span.classList.add("texto");

        span.textContent =
            `${hechizo.nombre} · nivel ${hechizo.nivel} · ${hechizo.mana} de maná`;

        li.append(span);

        // Comprobar si ya está aprendido
        if (aprendidos.includes(hechizo.nombre)) {

            li.classList.add("aprendido");

        } else {

            const boton = document.createElement("button");

            boton.textContent = "Aprendido";
            boton.type = "button";

            li.append(boton);
        }

        // Mostrar descripción al pasar el ratón
        li.addEventListener("mouseover", () => {
            pergamino.textContent = hechizo.descripcion;
        });

        li.addEventListener("mouseout", () => {
            pergamino.textContent =
                "Pasa el ratón por un hechizo para leerlo.";
        });

        listaHechizos.append(li);

    });

    aplicarFiltros(); //definida abajo
}


/* =========================================
   B.2 APRENDER HECHIZOS
   DELEGACIÓN DE EVENTOS
========================================= */

// Un único listener para toda la lista
listaHechizos.addEventListener("click", (evento) => {

    if (evento.target.tagName === "BUTTON") {

        const li = evento.target.closest("li");

        const nombreHechizo = li.dataset.nombre;

        if (!aprendidos.includes(nombreHechizo)) {

            aprendidos.push(nombreHechizo);

            localStorage.setItem(
                "aprendidos",
                JSON.stringify(aprendidos)
            );

            pintarHechizos();
            pintarAprendidos();
            actualizarMana();
        }
    }

});


/* =========================================
   B.3 TABLA DE HECHIZOS APRENDIDOS
========================================= */

function pintarAprendidos() {

    aprendidosTabla.textContent = "";

    hechizos.forEach(hechizo => {

        if (aprendidos.includes(hechizo.nombre)) {

            const fila = document.createElement("tr");

            const celdaNombre = document.createElement("td");
            celdaNombre.textContent = hechizo.nombre;

            const celdaNivel = document.createElement("td");
            celdaNivel.textContent = hechizo.nivel;

            const celdaMana = document.createElement("td");
            celdaMana.textContent = hechizo.mana;

            fila.append(
                celdaNombre,
                celdaNivel,
                celdaMana
            );

            aprendidosTabla.append(fila);
        }

    });

}


/* =========================================
   B.4 CALCULAR MANÁ Y RANGO
========================================= */

function actualizarMana() {

    // Obtener los hechizos aprendidos
    const listaAprendidos = hechizos.filter(hechizo =>
        aprendidos.includes(hechizo.nombre)
    );

    // Sumar el maná
    const totalMana = listaAprendidos.reduce(
        (total, hechizo) => total + hechizo.mana,
        0
    );

    // Calcular rango
    let rango = "Aprendiz";

    if (totalMana >= 100) {
        rango = "Archimago";
    } else if (totalMana >= 50) {
        rango = "Adepto";
    }

    mana.textContent =
        `Maná acumulado: ${totalMana} · Rango: ${rango}`;

    // Actualizar título de la pestaña
    const pendientes = hechizos.length - listaAprendidos.length;

    document.title = `(${pendientes}) Academia de Valkar`;

}


/* =========================================
   B.5 BUSCADOR Y FILTRO
========================================= */

// Aplicar los dos filtros
function aplicarFiltros() {

    const texto = buscador.value.toLowerCase().trim();

    const lista = listaHechizos.querySelectorAll("li");

    lista.forEach(hechizo => {

        const nombre = hechizo.dataset.nombre.toLowerCase();

        const coincideTexto = nombre.includes(texto);

        const estaAprendido = hechizo.classList.contains("aprendido");

        const coincideEstado = !soloPendientes.checked || !estaAprendido;

        if (coincideTexto && coincideEstado) {
            hechizo.classList.remove("oculto");
        } else {
            hechizo.classList.add("oculto");
        }

    });

}

// Buscar mientras se escribe
buscador.addEventListener("input", aplicarFiltros);


// Limpiar buscador con Escape
buscador.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        buscador.value = "";

        aplicarFiltros();
    }

});


// Filtrar solo pendientes
soloPendientes.addEventListener("change", aplicarFiltros);


/* =========================================
   C.2 ABANDONAR LA ACADEMIA
========================================= */

abandonar.addEventListener("click", () => {

    const confirmar = confirm(
        "¿Seguro que quieres abandonar la academia?"
    );

    if (confirmar) {

        // Eliminar datos guardados
        localStorage.removeItem("aprendiz");
        localStorage.removeItem("aprendidos");

        // Reiniciar variables
        aprendiz = null;
        aprendidos = [];

        // Reiniciar formulario y errores
        formulario.reset();

        errores.forEach(error => {
            error.textContent = "";
        });

        // Reiniciar buscador y filtro
        buscador.value = "";
        soloPendientes.checked = false;

        // Volver a la matrícula
        tablon.classList.add("oculto");
        registro.classList.remove("oculto");

        // Restaurar título
        document.title = "Academia de Valkar";
    }

});


/* =========================================
   C.1 RECUPERAR DATOS AL RECARGAR
========================================= */

if (aprendiz) {

    mostrarTablon();

} else {

    registro.classList.remove("oculto");
    tablon.classList.add("oculto");

    document.title = "Academia de Valkar";
}
