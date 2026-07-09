function realizarCalculo(anterior, actual, operacion) {
    if (isNaN(anterior) || isNaN(actual)) return;
    switch (operacion) {
        case 'sumar':
            return anterior + actual;
        case 'restar':
            return anterior - actual;
        case 'multiplicar':
            return anterior * actual;
        case 'dividir':
            return actual === 0 ? 'Error' : anterior / actual;
        default:
            return;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { realizarCalculo };
}
