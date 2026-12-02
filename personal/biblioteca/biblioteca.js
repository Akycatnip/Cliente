
const libros = [
    {
        titulo: "La sombra del viento",
        autor: "Carlos Ruiz Zafón",
        sinopsis: "Un joven descubre un libro misterioso en el Cementerio de los Libros Olvidados.",
        dias: 21
    },
    {
        titulo: "El nombre del viento",
        autor: "Patrick Rothfuss",
        sinopsis: "Kvothe relata su infancia, su formación y el camino que lo convirtió en leyenda.",
        dias: 21
    },
    {
        titulo: "La historia interminable",
        autor: "Michael Ende",
        sinopsis: "Bastián encuentra un libro capaz de unir el mundo real con Fantasía.",
        dias: 14
    },
    {
        titulo: "Mujercitas",
        autor: "Louisa May Alcott",
        sinopsis: "Cuatro hermanas crecen, sueñan y afrontan juntas los cambios de la vida.",
        dias: 14
    },
    {
        titulo: "El castillo ambulante",
        autor: "Diana Wynne Jones",
        sinopsis: "Sophie acaba bajo un hechizo y busca ayuda en el castillo mágico de Howl.",
        dias: 21
    },
    {
        titulo: "Rebelión en la granja",
        autor: "George Orwell",
        sinopsis: "Los animales de una granja se rebelan y construyen una sociedad con nuevas reglas.",
        dias: 7
    }
];

// A. Seleccionar elementos del DOM
const formulario = document.querySelector("#formulario");
const registro = document.querySelector("#registro");
const panel = document.querySelector("#panel");

const nombre = document.querySelector("#nombre");
const categoria = document.querySelector("#categoria");
const ciudad = document.querySelector("#ciudad");

const ficha = document.querySelector("#ficha");
const catalogo = document.querySelector("#catalogo");
const devueltosTabla = document.querySelector("#devueltos");
const contador = document.querySelector("#contador");
const detalle = document.querySelector("#detalle");

const botonTema = document.querySelector("#tema");
const botonCerrar = document.querySelector("#cerrarSesion");

// Variables de estado
let socio = JSON.parse(localStorage.getItem("socio")) || null;
let devueltos = JSON.parse(localStorage.getItem("devueltos")) || [];

// Patrón de validación de ciudad
const patronCiudad = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,19}$/;


// A.1 TEMA CLARO Y OSCURO

function aplicarTema() {
    const tema = localStorage.getItem("tema");

    document.body.classList.toggle("oscuro", tema === "oscuro");
}

aplicarTema();

botonTema.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("oscuro");

    if (oscuro) {
        localStorage.setItem("tema", "oscuro");
    } else {
        localStorage.setItem("tema", "claro");
    }
});


// A.2 Y A.3 VALIDAR FORMULARIO

function validarFormulario() {
    let correcto = true;

    const campos = [
        { elemento: nombre, tipo: "nombre" },
        { elemento: categoria, tipo: "categoria" },
        { elemento: ciudad, tipo: "ciudad" }
    ];

    campos.forEach(campo => {
        const valor = campo.elemento.value.trim();
        const error = campo.elemento.parentElement.querySelector(".error");

        error.textContent = "";

        if (valor === "") {
            error.textContent = "Este campo es obligatorio";
            correcto = false;
        } else if (campo.tipo === "ciudad" && !patronCiudad.test(valor)) {
            error.textContent = "Empieza por mayúscula y usa solo letras (3-20 caracteres)";
            correcto = false;
        }
    });

    return correcto; //devoolverá true si todo es correcto, false si hay algún error
}


// A.4 REGISTRAR SOCIO

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (validarFormulario()) {//como validarFormulario devuelve true o false, podemos usarlo directamente en el if

        socio = {
            nombre: nombre.value.trim(),
            categoria: categoria.value,
            ciudad: ciudad.value.trim()
        };
            //guardar socio en localStorage
        localStorage.setItem("socio", JSON.stringify(socio));

        formulario.reset();

        mostrarPanel();
    }
});


// Mostrar registro o panel

function mostrarPanel() {
    registro.classList.add("oculto");
    panel.classList.remove("oculto");

    ficha.textContent = `${socio.nombre} · Socia ${socio.categoria} de ${socio.ciudad}`;

    pintarCatalogo();
    pintarDevueltos();
    actualizarContador();
}


// B.1 MOSTRAR CATÁLOGO

function pintarCatalogo() {
    catalogo.textContent = "";

    libros.forEach((libro, indice) => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("libro");

        const titulo = document.createElement("h3");
        titulo.textContent = libro.titulo;

        const autor = document.createElement("p");
        autor.textContent = libro.autor;

        const dias = document.createElement("p");
        dias.textContent = `Préstamo: ${libro.dias} días`;

        tarjeta.append(titulo, autor, dias);

        // Mostrar sinopsis al pasar el ratón
        tarjeta.addEventListener("mouseover", () => {
            detalle.textContent = libro.sinopsis;
        });

        tarjeta.addEventListener("mouseout", (evento) => {
            if (!tarjeta.contains(evento.relatedTarget)) {
                detalle.textContent = "Pasa el ratón por un libro para consultar su sinopsis.";
            }
        });

        // B.2 Botón devolver
        if (devueltos.includes(libro.titulo)) {

            const estado = document.createElement("p");
            estado.classList.add("estado");
            estado.textContent = "Devuelto";

            tarjeta.append(estado);

        } else {

            const boton = document.createElement("button");
            boton.classList.add("boton", "boton-principal");
            boton.textContent = "Devuelto";
            boton.type = "button";

            boton.addEventListener("click", () => {

                devueltos.push(libro.titulo);

                localStorage.setItem(
                    "devueltos",
                    JSON.stringify(devueltos)
                );

                pintarCatalogo();
                pintarDevueltos();
                actualizarContador();
            });

            tarjeta.append(boton);
        }

        catalogo.append(tarjeta);
    });
}


// B.3 TABLA DE LIBROS DEVUELTOS

function pintarDevueltos() {
    devueltosTabla.textContent = "";

    libros.forEach(libro => {

        if (devueltos.includes(libro.titulo)) {

            const fila = document.createElement("tr");

            const celdaTitulo = document.createElement("td");
            celdaTitulo.textContent = libro.titulo;

            const celdaAutor = document.createElement("td");
            celdaAutor.textContent = libro.autor;

            fila.append(celdaTitulo, celdaAutor);

            devueltosTabla.append(fila);
        }
    });
}


// B.4 ACTUALIZAR CONTADOR

function actualizarContador() {
    const activos = libros.length - devueltos.length;

    contador.textContent = `Préstamos activos: ${activos}`;
}


// C.2 CERRAR SESIÓN

botonCerrar.addEventListener("click", () => {

    const confirmar = confirm("¿Quieres cerrar tu sesión?");

    if (confirmar) {

        localStorage.removeItem("socio");
        localStorage.removeItem("devueltos");

        socio = null;
        devueltos = [];

        formulario.reset();

        // Limpiar mensajes de error
        document.querySelectorAll(".error").forEach(error => {
            error.textContent = "";
        });

        registro.classList.remove("oculto");
        panel.classList.add("oculto");

        detalle.textContent = "Pasa el ratón por un libro para consultar su sinopsis.";

    }
});


// C.1 RECUPERAR DATOS AL RECARGAR

if (socio) {
    mostrarPanel();
} else {
    registro.classList.remove("oculto");
    panel.classList.add("oculto");
}

