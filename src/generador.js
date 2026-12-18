const products = [
    'Origen Huila 500 g',
    'Origen Nariño 250 g',
    'Prensa francesa',
    'Origen Sierra 500 g',
    'Molino manual'
];
const prices = [42000, 26000, 95000, 45000, 120000];
const cities = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];

function generateSales(n) {
    const sales = [];
    const customerCount = Math.max(1, Math.floor(n / 3));

    for (let index = 0; index < n; index++) {
        const customer = Math.floor(Math.random() * customerCount) + 1;
        const productIndex = Math.floor(Math.random() * products.length);
        const cityIndex = Math.floor(Math.random() * cities.length);
        const quantity = Math.floor(Math.random() * 5) + 1;
        const day = String(index % 30 + 1).padStart(2, '0');

        sales.push({
            id: index + 1,
            date: `2026-09-${day}`,
            customer: `C${String(customer).padStart(2, '0')}`,
            product: products[productIndex],
            city: cities[cityIndex],
            quantity,
            price: prices[productIndex]
        });
    }

    return sales;
}

module.exports = { generateSales };
