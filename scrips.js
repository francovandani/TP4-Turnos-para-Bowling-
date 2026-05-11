let fila = [];

const input = document.getElementById("nombre");
const btnAnotar = document.getElementById("anotar");
const btnAtender = document.getElementById("atender");
const btnResetear = document.getElementById("resetear");
const btnPausa = document.getElementById("pausa");

const visor = document.querySelector("#visor");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador-turnos");

const seccionAnotar = document.getElementById("seccion-anotar");


// ACTUALIZAR LISTA
function actualizarLista() {

    lista.innerHTML = "";

    fila.forEach(nombre => {
        const li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });

    // CONTADOR DE TURNOS
    contador.textContent = fila.length;
}


// AGREGAR PERSONA
btnAnotar.addEventListener("click", () => {

    const nombre = input.value.trim();

    // VALIDAR VACIO
    if (nombre === "") {
        return;
    }

    // VALIDAR DUPLICADO
    if (fila.includes(nombre)) {
        alert("Ese nombre ya está en la lista");
        return;
    }

    fila.push(nombre);

    input.value = "";

    actualizarLista();
});


// ATENDER SIGUIENTE
btnAtender.addEventListener("click", () => {

    if (fila.length > 0) {

        const atendido = fila.shift();

        visor.textContent = atendido;

        actualizarLista();

    } else {

        visor.textContent = "No hay nadie en la fila";
    }
});


// PAUSAR / REANUDAR
btnPausa.addEventListener("click", () => {

    seccionAnotar.classList.toggle("pausado");

    if (seccionAnotar.classList.contains("pausado")) {

        btnPausa.textContent = "Reanudar Entrada";

    } else {

        btnPausa.textContent = "Pausar Entrada";
    }
});


// RESETEAR
btnResetear.addEventListener("click", () => {

    const confirmar = confirm("¿Seguro que deseas reiniciar el sistema?");

    if (confirmar) {
        location.reload();
    }
});