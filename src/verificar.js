const {
    totalSold,
    totalSoldM,
    unitsSold,
    unitsSoldM,
    salesByCity,
    salesByCityM,
    topProductsByValue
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
}

module.exports = {
    compareTotal,
    compareUnits,
    compareTotalCity,
    verifySalesOrder
};
