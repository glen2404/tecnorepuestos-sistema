const { calcularStock, calcularTotalCompra } = require('../src/services/utils');

test("calcularStock debe restar correctamente", () => {
  expect(calcularStock(10,3)).toBe(7);

});

test("calcularStock lanza error si la cantidad es inválida", () => {
  expect(() => calcularStock(10,-1)).toThrow("Cantidad inválida");

});

test("calcularTotalCompra calcula correctamente", () => {
  const detalles=[{cantidad:2,precio:5},{cantidad:1,precio:3}];
    expect(calcularTotalCompra(detalles)).toBe(13);
    
});