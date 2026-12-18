
function saleValue(sale) {
    const total = sale.quantity * sale.price;
    return total;
};

function normalized(word) { return word.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") };

function totalSold(sales) {
    let total = 0;
    for (const currentSale of sales) {
        total += saleValue(currentSale);
    }
    return total;
};

function unitsSold(sales) {
    let totalUnits = 0;
    for (const currentSale of sales) {
        totalUnits += currentSale.quantity;
    }
    return totalUnits;
};

function highestValueSale(sales) {
    let total = 0;
    let sale = null;
    for (const currentSale of sales) {
        if (saleValue(currentSale) > total) {
            total = saleValue(currentSale);
            sale = currentSale;
        }
    }
    return { total, sale };
};

function averageTicket(sales) {
    let count = 0;
    for (const currentSale of sales) {
        if (currentSale.quantity > 0) {
            count++;
        }
    }
    if (count == 0) { return 0 };
    let average = totalSold(sales) / count;
    return Math.floor(average);
};

function salesByCityChain(sales, city) {
    const targetCity = normalized(city);

    return sales
        .map((sale) => ({ ...sale, city: normalized(sale.city) }))
        .filter((sale) => sale.city === targetCity)
        .map(saleValue)
        .reduce((total, amount) => total + amount, 0);
}

function salesByCityOnePass(sales, city) {
    const targetCity = normalized(city);
    let total = 0;
    for (const currentSale of sales) {
        if (normalized(currentSale.city) === targetCity) {
            total += saleValue(currentSale);
        }
    }
    return total;
};

function totalSoldM(sales) {
    const amounts = sales.map(saleValue);
    const total = amounts.reduce((acc, amount) => {
        return acc + amount;
    }, 0);
    return total;
};

function unitsSoldM(sales) {
    const total = sales.reduce((acc, currentSale) => {
        return acc + currentSale.quantity;
    }, 0);
    return total;
};

function salesByCityM(sales, city) {
    const targetCity = normalized(city);
    const citySales = sales.filter((sale) => normalized(sale.city) === targetCity);
    return totalSoldM(citySales);
};

function totalByCity(sales) {
    const total = sales.reduce((acc, currentSale) => {
        const city = normalized(currentSale.city);
        if (acc[city] === undefined) { acc[city] = saleValue(currentSale) }
        else { acc[city] += saleValue(currentSale) };
        return acc;
    }, {});
    return total;
};

function unitsPerProduct(sales) {
    const total = sales.reduce((acc, currentSale) => {
        let currentProduct = currentSale.product;
        if (acc[currentProduct] === undefined) {
            acc[currentProduct] = currentSale.quantity;
        }
        else { acc[currentProduct] += currentSale.quantity };
        return acc;
    }, {});

    return total;
};

function topProductsByValue(sales, k) {
    const total = sales.reduce((acc, currentsale) => {
        const product = normalized(currentsale.product);
        if (acc[product] === undefined) { acc[product] = saleValue(currentsale) }
        else { acc[product] += saleValue(currentsale) };
        return acc;
    }, {});

    const productsInArray = Object.entries(total);
    const organizedProduct = productsInArray.sort((a, b) => b[1] - a[1]);

    return organizedProduct.slice(0, k);
};

function salesByDate(sales, date) {
    return sales.filter((sale) => sale.date === date);
}

function totalSoldCounted(sales, counter) {
    let total = 0;
    for (const sale of sales) {
        counter.operations++;
        total += saleValue(sale);
    }
    return total;
}

function highestValueSaleCounted(sales, counter) {
    let total = 0;
    let sale = null;
    for (const currentSale of sales) {
        counter.operations++;
        const value = saleValue(currentSale);

        counter.operations++;
        if (value > total) {
            total = value;
            sale = currentSale;
        }
    }
    return { total, sale };
}

function totalByCityCounted(sales, counter) {
    const totals = {};
    for (const sale of sales) {
        counter.operations++;
        const city = normalized(sale.city);
        const value = saleValue(sale);

        counter.operations++;
        if (totals[city] === undefined) {
            totals[city] = value;
        } else {
            totals[city] += value;
        }
    }
    return totals;
}

function firstSale(sales, counter) {
    counter.operations++;
    return sales[0];
}

function returningCustomers(sales) {
    const customers = [];

    for (let i = 0; i < sales.length; i++) {
        for (let j = i + 1; j < sales.length; j++) {
            const customer = sales[i].customer;
            if (customer === sales[j].customer && !customers.includes(customer)) {
                customers.push(customer);
            }
        }
    }

    return customers;
}

function returningCustomersSet(sales) {
    const seenCustomers = new Set();
    const returning = new Set();

    for (const sale of sales) {
        const customer = sale.customer;
        if (seenCustomers.has(customer)) {
            returning.add(customer);
        } else {
            seenCustomers.add(customer);
        }
    }

    return [...returning];
}

function purchasesByCustomer(sales) {
    const purchases = new Map();

    for (const sale of sales) {
        const customer = sale.customer;
        if (purchases.has(customer)) {
            purchases.set(customer, purchases.get(customer) + 1);
        } else {
            purchases.set(customer, 1);
        }
    }

    return purchases;
}

function returningCustomersMap(sales) {
    const returning = [];

    for (const [customer, count] of purchasesByCustomer(sales)) {
        if (count > 1) {
            returning.push(customer);
        }
    }

    return returning;
}

function giftComboBruteForce(catalog, value) {
    for (let i = 0; i < catalog.length; i++) {
        for (let j = i + 1; j < catalog.length; j++) {
            if (catalog[i].price + catalog[j].price === value) {
                return [catalog[i], catalog[j]];
            }
        }
    }

    return null;
}

function giftCombo(catalog, value) {
    const productsByPrice = new Map();

    for (const product of catalog) {
        const complement = value - product.price;
        if (productsByPrice.has(complement)) {
            return [productsByPrice.get(complement), product];
        }

        productsByPrice.set(product.price, product);
    }

    return null;
}

function starProductByCity(sales) {
    const countsByCity = new Map();

    for (const sale of sales) {
        const city = normalized(sale.city);
        if (!countsByCity.has(city)) {
            countsByCity.set(city, new Map());
        }

        const counts = countsByCity.get(city);
        counts.set(sale.product, (counts.get(sale.product) ?? 0) + 1);
    }

    const stars = {};
    for (const [city, counts] of countsByCity) {
        let highestCount = 0;
        for (const [product, count] of counts) {
            if (count > highestCount) {
                highestCount = count;
                stars[city] = product;
            }
        }
    }

    return stars;
}

function firstUniqueCustomer(sales) {
    const purchases = purchasesByCustomer(sales);

    for (const sale of sales) {
        if (purchases.get(sale.customer) === 1) {
            return sale.customer;
        }
    }

    return null;
}

function bestWeekBruteForce(dailySales, k) {
    if (!Number.isInteger(k) || k < 1 || k > dailySales.length) {
        return null;
    }

    let bestTotal = -Infinity;
    let startDay = 1;
    for (let start = 0; start <= dailySales.length - k; start++) {
        let total = 0;
        for (let index = start; index < start + k; index++) {
            total += dailySales[index];
        }
        if (total > bestTotal) {
            bestTotal = total;
            startDay = start + 1;
        }
    }

    return { total: bestTotal, startDay };
}

function bestWeek(dailySales, k) {
    if (!Number.isInteger(k) || k < 1 || k > dailySales.length) {
        return null;
    }

    let windowTotal = 0;
    for (let index = 0; index < k; index++) {
        windowTotal += dailySales[index];
    }

    let bestTotal = windowTotal;
    let startDay = 1;
    for (let index = k; index < dailySales.length; index++) {
        windowTotal += dailySales[index] - dailySales[index - k];
        if (windowTotal > bestTotal) {
            bestTotal = windowTotal;
            startDay = index - k + 2;
        }
    }

    return { total: bestTotal, startDay };
}

function closestPair(catalog, budget) {
    const sorted = [...catalog].sort((a, b) => a.price - b.price);
    let left = 0;
    let right = sorted.length - 1;
    let bestPair = null;
    let bestTotal = -Infinity;

    while (left < right) {
        const total = sorted[left].price + sorted[right].price;
        if (total > budget) {
            right--;
        } else {
            if (total > bestTotal) {
                bestTotal = total;
                bestPair = [sorted[left], sorted[right]];
            }
            left++;
        }
    }

    return bestPair;
}

module.exports = {
    saleValue,
    totalSold,
    unitsSold,
    highestValueSale,
    averageTicket,
    salesByCity: salesByCityOnePass,
    salesByCityChain,
    salesByCityOnePass,
    totalSoldM,
    unitsSoldM,
    salesByCityM,
    totalByCity,
    unitsPerProduct,
    topProductsByValue,
    salesByDate,
    totalSoldCounted,
    highestValueSaleCounted,
    totalByCityCounted,
    firstSale,
    returningCustomers,
    returningCustomersSet,
    purchasesByCustomer,
    returningCustomersMap,
    giftComboBruteForce,
    giftCombo,
    starProductByCity,
    firstUniqueCustomer,
    bestWeekBruteForce,
    bestWeek,
    closestPair
};
