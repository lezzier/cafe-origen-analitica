const { generateSales } = require('./generador');
const {
    totalSoldCounted,
    highestValueSaleCounted,
    totalByCityCounted,
    firstSale
} = require('./analitica');

const results = [];

for (const size of [100, 1000, 10000, 100000]) {
    const sales = generateSales(size);
    const totalCounter = { operations: 0 };
    const highestCounter = { operations: 0 };
    const cityCounter = { operations: 0 };
    const firstCounter = { operations: 0 };

    totalSoldCounted(sales, totalCounter);
    highestValueSaleCounted(sales, highestCounter);
    totalByCityCounted(sales, cityCounter);
    firstSale(sales, firstCounter);

    results.push({
        n: size,
        'Total vendido': totalCounter.operations,
        'Venta mayor': highestCounter.operations,
        'Total por ciudad': cityCounter.operations,
        'Primera venta': firstCounter.operations
    });
}

console.log('Operaciones por tamaño del historial');
console.table(results);
