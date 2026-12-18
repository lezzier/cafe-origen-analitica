const { sales } = require('./datos');
const {
    saleValue,
    totalSold,
    unitsSold,
    highestValueSale,
    averageTicket,
    salesByCity,
    totalSoldM,
    unitsSoldM,
    salesByCityM,
    totalByCity,
    unitsPerProduct,
    topProductsByValue
} = require("./analitica");

console.log('Cantidad de registros:', sales.length);

console.log('\nPrimer registro:');
console.log(sales[0]);

console.log('\nÚltimo registro:');
console.log(sales[sales.length - 1]);

console.log('\nProducto en la posición 4:', sales[4].product);

console.log('\nTabla completa:');
console.table(sales);

console.log('\nValor de la primera venta:');
console.table(saleValue(sales[0]));

console.log('\nTotal vendido:');
console.log(totalSold(sales));

console.log('\nUnidades vendidas:');
console.log(unitsSold(sales));

console.log('\nVenta de mayor valor:');
console.log(highestValueSale(sales));

console.log('\nTicket promedio:');
console.log(averageTicket(sales));

console.log('\nTotal vendido en Medellín:');
console.log(salesByCity(sales, "medellín"));

console.log('\nTotal vendido con métodos de arreglo:');
console.log(totalSoldM(sales));

console.log('\nUnidades vendidas con métodos de arreglo:');
console.log(unitsSoldM(sales));

console.log('\nTotal vendido en Medellín con métodos de arreglo:');
console.log(salesByCityM(sales, "medellín"));

console.log('\nTotal vendido por ciudad:');
console.log(totalByCity(sales));

console.log('\nUnidades vendidas por producto:');
console.log(unitsPerProduct(sales));

console.log('\nLos 3 productos que más dinero generaron:');
console.log(topProductsByValue(sales, 3));
