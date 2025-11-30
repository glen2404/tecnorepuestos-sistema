exports.calcularStock = (stockActual, cantidadVendida) => {
  if (cantidadVendida < 0) throw new Error("Cantidad inválida");
  return stockActual - cantidadVendida;
};
exports.calcularTotalCompra = (detalles) => {
  return detalles.reduce((acc, item) => acc + (item.cantidad * item.precio), 0);
};