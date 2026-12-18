const { sales: sampleSales } = require('./datos');
const { catalog } = require('./catalogo');
const { generateSales } = require('./generador');
const {
    saleValue,
    totalSold,
    unitsSold,
    averageTicket,
    totalByCity,
    unitsPerProduct,
    topProductsByValue,
    salesByDate,
    returningCustomersSet,
    starProductByCity,
    giftCombo,
    firstUniqueCustomer,
    bestWeek,
    closestPair
} = require('./analitica');

const sizeArgument = process.argv[2];
const size = Number(sizeArgument);
if (process.argv.length > 3 || (sizeArgument !== undefined &&
    (!/^\d+$/.test(sizeArgument) || !Number.isSafeInteger(size) || size < 1))) {
    console.error('Uso: node src/reporte.js [cantidad de ventas, un entero positivo]');
    process.exit(1);
}

const sales = sizeArgument === undefined ? sampleSales : generateSales(size);

console.log('Café Origen · Reporte de ventas v1.0');
console.log(sizeArgument === undefined ? 'Fuente: muestra del Día 1' : 'Fuente: historial generado');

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

console.log('\nCLIENTES RECURRENTES');
const returning = returningCustomersSet(sales);
console.log(`Total de clientes recurrentes: ${returning.length.toLocaleString("es-CO")}`);
if (returning.length > 0) {
    console.log(`Primeros ${Math.min(returning.length, 10)} identificadores: ${returning.slice(0, 10).join(', ')}`);
}

console.log('\nPRODUCTO ESTRELLA POR CIUDAD');
console.table(Object.entries(starProductByCity(sales)).map(([city, product]) => ({
    Ciudad: city,
    Producto: product
})));

console.log('\nCOMBO DE REGALO SUGERIDO');
const giftValue = 87000;
const gift = giftCombo(catalog, giftValue);
console.log(`Valor de la tarjeta: $${giftValue.toLocaleString("es-CO")} COP`);
console.log(gift ? gift.map(({ product }) => product).join(' + ') : 'No hay un combo para este valor.');

console.log('\nCLIENTE PARA CUPÓN');
const customer = firstUniqueCustomer(sales);
console.log(customer ?? 'No hay clientes con una sola compra.');

console.log('\nMEJOR SEMANA');
const totalsByDate = new Map();
let firstDate = sales[0].date;
let lastDate = firstDate;

for (const sale of sales) {
    totalsByDate.set(sale.date, (totalsByDate.get(sale.date) ?? 0) + saleValue(sale));
    if (sale.date < firstDate) firstDate = sale.date;
    if (sale.date > lastDate) lastDate = sale.date;
}

const dailySales = [];
const dayInMs = 24 * 60 * 60 * 1000;
const firstDay = Date.parse(firstDate);
const lastDay = Date.parse(lastDate);
for (let day = firstDay; day <= lastDay; day += dayInMs) {
    const date = new Date(day).toISOString().slice(0, 10);
    dailySales.push(totalsByDate.get(date) ?? 0);
}

const week = bestWeek(dailySales, 7);
if (week) {
    const start = new Date(firstDay + (week.startDay - 1) * dayInMs).toISOString().slice(0, 10);
    const end = new Date(firstDay + (week.startDay + 5) * dayInMs).toISOString().slice(0, 10);
    console.log(`Del ${start} al ${end}: $${week.total.toLocaleString("es-CO")} COP`);
} else {
    console.log('El historial abarca menos de siete días consecutivos.');
}

console.log('\nPAR MÁS CERCANO AL PRESUPUESTO');
const budget = 100000;
const pair = closestPair(catalog, budget);
console.log(`Presupuesto: $${budget.toLocaleString("es-CO")} COP`);
if (pair) {
    const total = pair[0].price + pair[1].price;
    console.log(`${pair[0].product} + ${pair[1].product}: $${total.toLocaleString("es-CO")} COP`);
} else {
    console.log('No hay dos productos que se ajusten al presupuesto.');
}
