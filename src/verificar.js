const {
    totalSold,
    totalSoldM,
    unitsSold,
    unitsSoldM,
    salesByCity,
    salesByCityM,
    salesByCityChain,
    salesByCityOnePass,
    topProductsByValue,
    returningCustomers,
    returningCustomersSet,
    returningCustomersMap
} = require('./analitica');

function compareTotal(sales) {
    if (totalSold(sales) === totalSoldM(sales)) {
        return "OK";
    }
    else return "DIFERENTE";
};

function compareUnits(sales) {
    if (unitsSold(sales) === unitsSoldM(sales)) {
        return "OK";
    }
    else return "DIFERENTE";
};

function compareTotalCity(sales, city) {
    if (salesByCity(sales, city) === salesByCityM(sales, city)) {
        return "OK";
    }
    else return "DIFERENTE";
};

function verifySalesOrder(sales) {
    const originalOrder = [...sales];
    topProductsByValue(sales, 3);
    const sameOrder = sales.length === originalOrder.length &&
        sales.every((sale, index) => sale.id === originalOrder[index].id);
    return sameOrder ? 'OK' : 'DIFERENTE';
}

if (require.main === module) {
    const { sales } = require('./datos');

    console.log('Comparación del total vendido:', compareTotal(sales));
    console.log('Comparación de las unidades vendidas:', compareUnits(sales));
    console.log('Comparación de las ventas en Medellín:', compareTotalCity(sales, 'Medellín'));
    console.log('¿Se conservó el orden original de las ventas?', verifySalesOrder(sales));

    const { generateSales } = require('./generador');
    const generatedSales = generateSales(10000);
    const city = ' Bogotá ';
    const chainTotal = salesByCityChain(generatedSales, city);
    const onePassTotal = salesByCityOnePass(generatedSales, city);

    console.log(
        'Total por ciudad con 10.000 ventas (cadena y una pasada):',
        chainTotal === onePassTotal ? 'OK' : 'DIFERENTE'
    );

    for (const [label, sample] of [
        ['Muestra del Día 1', sales],
        ['5.000 ventas generadas', generateSales(5000)]
    ]) {
        const original = returningCustomers(sample).sort();
        const withSet = returningCustomersSet(sample).sort();
        const withMap = returningCustomersMap(sample).sort();
        const uniqueCount = new Set(original).size;
        const sameCustomers = original.length === uniqueCount &&
            withSet.length === uniqueCount &&
            withMap.length === uniqueCount &&
            original.every((customer, index) =>
                customer === withSet[index] && customer === withMap[index]
            );

        console.log(`Clientes recurrentes (${label}):`, sameCustomers ? 'OK' : 'DIFERENTE');
    }
}

module.exports = {
    compareTotal,
    compareUnits,
    compareTotalCity,
    verifySalesOrder
};
