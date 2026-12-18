const { sales } = require('./datos');
const {
    totalSold,
    unitsSold,
    averageTicket,
    totalByCity,
    unitsPerProduct,
    topProductsByValue,
    salesByDate
} = require('./analitica');

console.log('Café Origen · Reporte de ventas v0.1');

console.log('\nRESUMEN GENERAL');
console.log(`Registros:       ${sales.length}`);
console.log(`Total vendido:   $${totalSold(sales).toLocaleString("es-CO")} COP`);
console.log(`Unidades:        ${unitsSold(sales)}`);
console.log(`Ticket promedio: $${averageTicket(sales).toLocaleString("es-CO")} COP`);

for (const date of ['2026-09-01', '2026-09-07']) {
    const daySales = salesByDate(sales, date);

    console.log(`\nResumen del día ${date}`);
    console.log(`Registros:       ${daySales.length}`);
    console.log(`Total vendido:   $${totalSold(daySales).toLocaleString("es-CO")} COP`);
    console.log(`Unidades:        ${unitsSold(daySales)}`);
    console.log(`Ticket promedio: $${averageTicket(daySales).toLocaleString("es-CO")} COP`);
}

console.log('\nVENTAS POR CIUDAD');
console.table(Object.entries(totalByCity(sales)).map(([city, total]) => ({
    Ciudad: city,
    'Total vendido': `$${total.toLocaleString("es-CO")} COP`
})));

console.log('\nUNIDADES POR PRODUCTO');
console.table(Object.entries(unitsPerProduct(sales)).map(([product, units]) => ({
    Producto: product,
    Unidades: units
})));

console.log('\nTOP 3 DE PRODUCTOS POR VALOR');
console.table(topProductsByValue(sales, 3).map(([product, total], index) => ({
    Puesto: index + 1,
    Producto: product,
    'Total vendido': `$${total.toLocaleString("es-CO")} COP`
})));
