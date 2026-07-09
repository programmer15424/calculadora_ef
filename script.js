const pantalla = document.getElementById('pantalla');
let valorActual = '0';
let valorAnterior = '';
let operacionActual = undefined;

const botones = document.querySelectorAll('.btn');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        if (boton.classList.contains('numero')) {
            agregarNumero(boton.dataset.numero);
        } else if (boton.dataset.accion) {
            manejarAccion(boton.dataset.accion);
        }
    });
});

function agregarNumero(numero) {
    if (numero === '.' && valorActual.includes('.')) return;
    if (valorActual === '0' && numero !== '.') {
        valorActual = numero;
    } else {
        valorActual += numero;
    }
    actualizarPantalla();
}

function manejarAccion(accion) {
    switch (accion) {
        case 'limpiar':
            limpiar();
            break;
        case 'borrar':
            borrar();
            break;
        case 'porcentaje':
            calcularPorcentaje();
            break;
        case 'sumar':
        case 'restar':
        case 'multiplicar':
        case 'dividir':
            elegirOperacion(accion);
            break;
        case 'igual':
            calcular();
            break;
    }
}

function limpiar() {
    valorActual = '0';
    valorAnterior = '';
    operacionActual = undefined;
    actualizarPantalla();
}

function borrar() {
    valorActual = valorActual.toString().slice(0, -1);
    if (valorActual === '') {
        valorActual = '0';
    }
    actualizarPantalla();
}

function calcularPorcentaje() {
    const actual = parseFloat(valorActual);
    if (isNaN(actual)) return;
    valorActual = (actual / 100).toString();
    actualizarPantalla();
}

function elegirOperacion(operacion) {
    if (valorActual === '') return;
    if (valorAnterior !== '') {
        calcular();
    }
    operacionActual = operacion;
    valorAnterior = valorActual;
    valorActual = '';
}

function calcular() {
    const anterior = parseFloat(valorAnterior);
    const actual = parseFloat(valorActual);
    
    const calculo = realizarCalculo(anterior, actual, operacionActual);
    if (calculo === undefined) return;
    
    valorActual = calculo.toString();
    operacionActual = undefined;
    valorAnterior = '';
    actualizarPantalla();
}

function actualizarPantalla() {
    pantalla.innerText = valorActual;
}
