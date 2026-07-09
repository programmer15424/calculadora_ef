const { realizarCalculo } = require('./logica');

test('suma 2 y 3 para dar 5', () => {
    expect(realizarCalculo(2, 3, 'sumar')).toBe(5);
});
