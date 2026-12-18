# Bitácora — Café Origen: analítica de ventas

## Objetivo del proyecto

Explorar una muestra de 12 ventas de Café Origen y construir indicadores básicos usando arreglos, objetos, funciones y ciclos `for...of`, sin utilizar `map`, `filter` ni `reduce`.

> **Nota de nombres:** en mi proyecto utilizo nombres en inglés (`sales`, `date`, `customer`, `product`, `city`, `quantity`, `price`). En las instrucciones del reto se utilizan nombres en español. Mantengo aquí los nombres reales de mi código para documentarlo correctamente.

## Reto 1 — Exploración de datos

### Estructura de los registros

El archivo `src/datos.js` contiene un arreglo de 12 objetos llamado `sales`. Cada objeto representa un registro de venta, con un identificador, fecha, cliente, producto, ciudad, cantidad y precio unitario. El arreglo se exporta mediante `module.exports` y se importa desde otros archivos con `require`.

### Diccionario de datos

| Propiedad en mi código | Propiedad en el enunciado | Tipo en JavaScript | Significado |
|---|---|---|---|
| `id` | `id` | `number` | Identificador del registro de venta. |
| `date` | `fecha` | `string` | Fecha de la venta, escrita con formato `AAAA-MM-DD`. |
| `customer` | `cliente` | `string` | Código del cliente que hizo la compra, como `C01`. |
| `product` | `producto` | `string` | Nombre y presentación del producto vendido. |
| `city` | `ciudad` | `string` | Ciudad asociada a la venta. |
| `quantity` | `cantidad` | `number` | Número de unidades registradas en la venta. |
| `price` | `precio` | `number` | Precio unitario del producto, en pesos colombianos. |

### Exploración inicial

En `src/explorar.js` uso `sales.length` para conocer la cantidad de registros; `sales[0]` para ver el primero; `sales[sales.length - 1]` para ver el último; `sales[4].product` para obtener el producto en la posición 4 (quinta venta, porque los índices empiezan en cero); y `console.table(sales)` para ver la tabla completa.

### Casos borde detectados

**1. Diferencias en la escritura de ciudades.** La ciudad Medellín aparece también como `medellín` en el registro 5. **Decisión:** conservar el dato original en `datos.js` y, al comparar ciudades, aplicar `trim()` y `toLowerCase()` para ignorar espacios al principio o al final y diferencias entre mayúsculas y minúsculas.

**2. Venta con cantidad cero.** El registro con `id: 8` tiene `quantity: 0`. No representa unidades vendidas y su valor es `0 × 42000 = 0`. **Decisión:** mantener el registro en la muestra, pero no contarlo como venta válida para calcular el ticket promedio. Su aporte a los totales de dinero y unidades es cero.

**3. Clientes que aparecen más de una vez.** Los códigos `C01`, `C02` y `C03` aparecen en diferentes registros. Esto puede significar que esos clientes compraron más de una vez; por sí solo no es un error ni un duplicado. **Decisión:** conservar todas las compras y contarlas como registros distintos. Si más adelante se requiere calcular clientes únicos, utilizar el código de cliente para distinguirlos.

## Reto 2 — Indicadores de negocio

### Pseudocódigo de las funciones

#### 1. `saleValue(sale)` — valor de una venta

1. Recibir un objeto de venta.
2. Multiplicar `sale.quantity` por `sale.price`.
3. Devolver el resultado.

No necesita un ciclo porque calcula el valor de un solo registro.

#### 2. `totalSold(sales)` — total vendido (acumulador)

1. Iniciar `total = 0`.
2. Recorrer el arreglo con `for...of`.
3. Para cada venta, calcular `saleValue(currentSale)`.
4. Sumar ese valor a `total`.
5. Al terminar, devolver `total`.

#### 3. `unitsSold(sales)` — unidades vendidas (acumulador)

1. Iniciar `totalUnits = 0`.
2. Recorrer cada venta con `for...of`.
3. Sumar `currentSale.quantity` a `totalUnits`.
4. Devolver `totalUnits`.

#### 4. `highestValueSale(sales)` — venta de mayor valor (máximo)

1. Iniciar `total = 0` y `sale = null`.
2. Recorrer cada venta con `for...of`.
3. Comparar `saleValue(currentSale)` con `total`.
4. Si es mayor, actualizar `total` y guardar el objeto en `sale`.
5. Devolver `{total, sale}` con el monto y el registro completo. Si el arreglo está vacío, `total` conserva `0` y `sale` conserva `null`.

**Formato elegido:** el registro completo se entrega dentro de `sale`, acompañado de su monto en `total`.

#### 5. `averageTicket(sales)` — ticket promedio (contador y acumulador)

1. Iniciar `count = 0`.
2. Recorrer cada venta con `for...of`.
3. Si la cantidad es mayor que cero, aumentar `count` en 1.
4. Al terminar el recorrido, si `count` es cero, devolver `0` para evitar una división por cero.
5. Calcular el total vendido mediante `totalSold(sales)` y dividirlo entre `count`.
6. Aplicar `Math.floor()` al cociente para devolver el ticket en pesos enteros.

#### 6. `salesByCity(sales, city)` — ventas de una ciudad (condicional y acumulador)

1. Recibir el arreglo y el nombre de una ciudad.
2. Convertir la ciudad buscada a minúsculas y quitar espacios sobrantes con `trim().toLowerCase()`.
3. Iniciar `total = 0`.
4. Recorrer las ventas con `for...of`.
5. Normalizar la ciudad de cada registro y compararla con la ciudad buscada.
6. Si coinciden, sumar `saleValue(currentSale)` al total.
7. Devolver el total.

### Tabla de traza manual 1 — `totalSold(sales)`

El acumulador empieza en `0`. En cada iteración se suma `quantity × price`.

| ID | Cálculo de la venta | Valor de la venta | Total acumulado |
|---|---|---:|---:|
| 1 | 2 × 42.000 | 84.000 | 84.000 |
| 2 | 1 × 26.000 | 26.000 | 110.000 |
| 3 | 1 × 95.000 | 95.000 | 205.000 |
| 4 | 1 × 42.000 | 42.000 | 247.000 |
| 5 | 3 × 45.000 | 135.000 | 382.000 |
| 6 | 2 × 26.000 | 52.000 | 434.000 |
| 7 | 1 × 120.000 | 120.000 | 554.000 |
| 8 | 0 × 42.000 | 0 | 554.000 |
| 9 | 2 × 45.000 | 90.000 | 644.000 |
| 10 | 4 × 42.000 | 168.000 | 812.000 |
| 11 | 1 × 95.000 | 95.000 | 907.000 |
| 12 | 3 × 26.000 | 78.000 | **985.000** |

**Verificación:** el cálculo manual y la función `totalSold(sales)` coinciden: **$985.000 COP**.

### Tabla de traza manual 2 — `unitsSold(sales)`

El acumulador `totalUnits` empieza en `0`.

| ID | Cantidad del registro | Unidades acumuladas |
|---|---:|---:|
| 1 | 2 | 2 |
| 2 | 1 | 3 |
| 3 | 1 | 4 |
| 4 | 1 | 5 |
| 5 | 3 | 8 |
| 6 | 2 | 10 |
| 7 | 1 | 11 |
| 8 | 0 | 11 |
| 9 | 2 | 13 |
| 10 | 4 | 17 |
| 11 | 1 | 18 |
| 12 | 3 | **21** |

**Verificación:** el cálculo manual y `unitsSold(sales)` coinciden: **21 unidades**.

### Resultados de la muestra completa

| Indicador | Resultado |
|---|---|
| Número de registros | 12 |
| Total vendido | $985.000 COP |
| Unidades vendidas | 21 |
| Venta de mayor valor | Registro `id: 10` — $168.000 COP |
| Ventas válidas para el ticket promedio | 11 |
| Ticket promedio, sin decimales mediante `Math.floor()` | $89.545 COP |
| Total vendido en Medellín (incluyendo `medellín`) | $356.000 COP |

### Casos borde de las funciones y decisiones

| Función | Arreglo vacío: decisión esperada |
|---|---|
| `totalSold([])` | Devolver `0`. |
| `unitsSold([])` | Devolver `0`. |
| `highestValueSale([])` | Devuelve `{ total: 0, sale: null }`, como se comprobó en consola. |
| `averageTicket([])` | Devolver `0`, sin dividir entre cero. |
| `salesByCity([], "Medellín")` | Devolver `0`, porque no hay ventas de esa ciudad. |

La función `saleValue(sale)` recibe un objeto individual, no un arreglo. Por eso se prueba con un registro válido, no con `[]`.

### Pruebas realizadas

Probé los indicadores con la muestra completa, un arreglo que contiene solo la primera venta (`id: 1`) y un arreglo vacío.

| Indicador | Muestra completa | Primera venta | Arreglo vacío |
|---|---|---|---|
| `totalSold` | 985.000 COP | 84.000 COP | 0 COP |
| `unitsSold` | 21 unidades | 2 unidades | 0 unidades |
| `highestValueSale` | `total: 168000` y registro `id: 10` en `sale` | `total: 84000` y registro `id: 1` en `sale` | `{ total: 0, sale: null }` |
| `averageTicket` | 89.545 COP | 84.000 COP | 0 COP |
| `salesByCity` para Medellín | 356.000 COP | 84.000 COP | 0 COP |

`saleValue` está exportada y se probó con el objeto de la primera venta. El resultado fue 84.000 COP.

Conservé los nombres de las funciones en inglés. Los nombres del enunciado, en el mismo orden en que se presentan en el pseudocódigo, son `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio` y `ventasPorCiudad`.

## Conclusión

Con los ciclos `for...of` pude aplicar patrones de acumulador, contador y máximo. La revisión muestra por qué es importante mirar la calidad de los datos antes de calcular: una ciudad escrita de otra manera puede separarse incorrectamente, una cantidad cero afecta el número de ventas válidas, y un cliente repetido no significa necesariamente un registro duplicado. También aprendí que una función debe definir qué devuelve cuando no recibe registros, para no producir errores como `NaN`.

## Reto 3 — Las cinco preguntas sobre colecciones

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| `totalSoldM` | Primero recorro las ventas con `map()` y después sus montos con `reduce()`. | Incluyo todas las ventas. | Convierto cada venta en su monto con `saleValue`. | Sumo los montos desde `0`. | Obtengo un solo total general. |
| `unitsSoldM` | Recorro las ventas con `reduce()`. | Incluyo todas las ventas. | De cada venta tomo su cantidad. | Sumo las unidades desde `0`. | Obtengo un solo total de unidades. |
| `salesByCityM` | Recorro las ventas con `filter()` y paso las seleccionadas a `totalSoldM`. | Conservo las ventas de la ciudad buscada. | Normalizo los nombres de ciudad para compararlos. Las ventas seleccionadas se convierten en montos. | Sumo el monto de las ventas seleccionadas. | Obtengo un total para la ciudad solicitada. |
| `totalByCity` | Recorro todas las ventas con `reduce()`. | Incluyo todas las ventas. | Normalizo la ciudad y calculo el monto de cada venta. | Sumo el dinero vendido en cada ciudad. | Uso la ciudad normalizada como clave. Por ejemplo, `"Bogotá"` y `"Bogotá "` quedan en `bogota`. |
| `unitsPerProduct` | Recorro todas las ventas con `reduce()`. | Incluyo todas las ventas. | De cada venta tomo el nombre del producto y su cantidad. | Sumo las unidades de cada producto. | Uso el nombre del producto como clave del objeto. |
| `topProductsByValue` | Recorro las ventas para calcular los totales y luego ordeno los pares de producto y monto. | Después de ordenar, selecciono los primeros `k` con `slice()`. | Con `Object.entries()` convierto el objeto de totales en un arreglo de pares. | Sumo el dinero generado por cada producto. | Uso el nombre normalizado del producto como clave y ordeno los grupos de mayor a menor monto. |

## Reto 4 — Registro de depuración

### Bogotá aparece dos veces

- **Síntoma.** La agrupación muestra dos filas que corresponden a Bogotá.
- **Entrada que lo produce.** Dos ventas de 26.000 COP, una con la ciudad `"Bogotá"` y otra con `"Bogotá "`.
- **Hipótesis.** Si se usa la ciudad tal como viene, el espacio final genera una clave distinta.
- **Prueba realizada.** Agrupé las dos ventas con sus claves originales e imprimí las claves con `console.log`. Aparecieron `"Bogotá"` y `"Bogotá "`. Luego pasé la misma entrada a `totalByCity` y obtuve `{ bogota: 52000 }`.
- **Causa.** La agrupación sin normalización trata ambas cadenas como claves distintas.
- **Corrección.** `totalByCity` ya normaliza la ciudad antes de usarla como clave. `trim()` elimina el espacio final. Con la muestra completa, el reporte muestra cuatro grupos y Bogotá aparece una vez.

### El ticket promedio da NaN en un día sin ventas

- **Síntoma.** El ticket promedio muestra `NaN` al consultar un día sin ventas.
- **Entrada que lo produce.** El día `2026-09-07`. `salesByDate` devuelve un arreglo vacío para esa fecha.
- **Hipótesis.** El cálculo intenta dividir un total de cero por un contador de cero ventas válidas.
- **Prueba realizada.** Imprimí con `console.log` el número de registros, el divisor y el resultado de hacer la división sin la condición. Obtuve `0`, `0` y `NaN`. Con el mismo arreglo, `averageTicket` devolvió `0`.
- **Causa.** JavaScript devuelve `NaN` al evaluar `0 / 0`.
- **Corrección.** `averageTicket` ya devuelve `0` antes de dividir cuando el contador de ventas válidas es cero. En el reporte, el día sin ventas muestra cero registros, unidades, total vendido y ticket promedio.

## Generación de ventas y medición de operaciones

### Predicción antes de medir

Contaré una operación cada vez que se visite una posición del arreglo y otra por cada comparación explícita sobre la venta visitada. Las operaciones internas del ciclo, las sumas y la preparación de los datos quedan fuera de este conteo.

| Función | Operaciones previstas | Si el tamaño se multiplica por 10 |
|---|---:|---|
| `totalSoldCounted` | `n`, una visita por venta | El conteo se multiplica por 10. |
| `highestValueSaleCounted` | `2n`, una visita y una comparación contra el máximo por venta | El conteo se multiplica por 10. |
| `totalByCityCounted` | `2n`, una visita y una comprobación de la clave de ciudad por venta | El conteo se multiplica por 10. |
| `firstSale` | `1`, una lectura de la primera posición | El conteo permanece igual. |

### Resultados de la medición

| n | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Los resultados coinciden con la predicción. Cada vez que `n` aumentó por un factor de 10, los tres primeros conteos aumentaron por el mismo factor. La primera venta requirió una lectura en los cuatro tamaños.

| Función | Clasificación | Justificación |
|---|---|---|
| `totalSoldCounted` | O(n) | Un ciclo visita cada venta una vez. El conteo pasó de 100 a 100.000. |
| `highestValueSaleCounted` | O(n) | Un ciclo visita cada venta y compara su valor con el máximo. El conteo pasó de 200 a 200.000. |
| `totalByCityCounted` | O(n) | Un ciclo visita cada venta y comprueba la clave de ciudad en el objeto. El conteo pasó de 200 a 200.000. |
| `firstSale` | O(1) | Lee directamente la posición 0. El conteo se mantuvo en 1. |

## Reto 6 — Diagnóstico de clientes recurrentes

### Verificación con las ventas del Día 1

`returningCustomers` devolvió `['C01', 'C02', 'C03']` con los 12 registros originales. Cada código aparece una sola vez en el resultado.

### Traza con cinco ventas

Usé cinco ventas con estos clientes en orden: `C01, C02, C01, C03, C02`. Numeré las posiciones desde 1 para leer la tabla.

| Venta de partida | Ventas siguientes comparadas | Comparaciones entre clientes | Coincidencia |
|---|---|---:|---|
| 1 (C01) | 2, 3, 4, 5 | 4 | Venta 3. Agrego C01. |
| 2 (C02) | 3, 4, 5 | 3 | Venta 5. Agrego C02. |
| 3 (C01) | 4, 5 | 2 | Ninguna. |
| 4 (C03) | 5 | 1 | Ninguna. |
| 5 (C02) | Ninguna | 0 | Ninguna. |

El resultado es `['C01', 'C02']`. Hice **10 comparaciones entre clientes** y dos llamadas adicionales a `includes`, una por coincidencia. En general, el ciclo interno comienza en `i + 1`, así que cada par de ventas se compara una vez. La suma `(n - 1) + (n - 2) + … + 1` da **`n(n - 1) / 2`** comparaciones entre clientes, un crecimiento cuadrático.

### Medición de tiempos

Usé `generateSales` del Reto 5 para preparar un arreglo por tamaño. Hice dos llamadas de calentamiento y cinco mediciones por tamaño con `console.time` y `console.timeEnd`. La tabla muestra la mediana de las cinco mediciones. Medí solo la función de clientes recurrentes y dejé la generación de datos fuera del intervalo.

| Ventas | Comparaciones entre clientes | Mediana | Factor frente al tamaño anterior |
|---:|---:|---:|---:|
| 1.000 | 499.500 | 12,386 ms | — |
| 2.000 | 1.999.000 | 46,279 ms | 3,74× |
| 4.000 | 7.998.000 | 164,352 ms | 3,55× |
| 8.000 | 31.996.000 | 715,602 ms | 4,35× |
| 16.000 | 127.992.000 | 3.600 ms | 5,03× |

Al duplicar la entrada, las comparaciones entre clientes casi se cuadruplican. Los tiempos medidos aumentaron entre 3,55 y 5,03 veces por duplicación, alrededor de 4 veces. Los ciclos explican la tendencia cuadrática, aunque el tiempo de cada ejecución también depende de las búsquedas adicionales y del entorno.

### Estimaciones para historiales más grandes

Tomé la mediana de 16.000 ventas, **3,600 segundos**, como referencia. Para estimar el tiempo usé el crecimiento de los pares, aproximado por `3,600 × (n / 16.000)²`, en segundos.

| Ventas | Cálculo | Tiempo estimado |
|---:|---|---:|
| 100.000 | `3,600 × (100.000 / 16.000)²` | 140,625 s, aproximadamente 2 min 21 s |
| 1.000.000 | `3,600 × (1.000.000 / 16.000)²` | 14.062,5 s, aproximadamente 3 h 54 min |

La estimación de 100.000 supera los dos minutos, así que esa ejecución quedó fuera de la prueba. Estas proyecciones usan el crecimiento cuadrático de los pares. Un historial con muchas repeticiones de ciertos clientes puede tardar más por el costo de `includes`.

### Costo oculto de `includes`

Cada vez que dos ventas coinciden, `includes` busca al cliente en el arreglo de recurrentes. Una búsqueda puede recorrer hasta O(n) nombres. En el peor caso se pueden combinar O(n²) pares coincidentes con búsquedas de O(n). Por ejemplo, la primera mitad del historial puede contener muchos clientes que compraron dos veces, y la segunda mitad puede contener ventas de un solo cliente nuevo. Cuando se comparan las ventas de ese último cliente, su nombre queda al final de una lista larga y cada búsqueda vuelve a atravesarla. Por eso el peor caso de la función completa puede llegar a **O(n³)**.

### Conclusión para la gerente

Con pocas ventas, el reporte responde rápido. Con un historial grande, compara cada compra con todas las que siguen. Cuando el historial se duplica, hay cerca de cuatro veces más comparaciones. Además, una coincidencia obliga a buscar el cliente en la lista de recurrentes antes de agregarlo. Eso explica por qué el reporte puede tardar varios minutos con el historial anual.

## Reto 7 — Tiempo y espacio del total por ciudad

### Comparación con el mismo historial

Ejecuté `node src/verificar.js` y las dos versiones dieron el mismo total para Bogotá con el mismo arreglo de 10.000 ventas generado por `generateSales`. En otra ejecución de comprobación, ambas devolvieron 503.416.000 COP. El importe cambia entre historiales generados al azar.

Sea `n` el número de ventas y `m` el número de ventas de la ciudad buscada.

| Versión | Recorridos completos | Arreglos nuevos | Tiempo | Espacio adicional |
|---|---|---|---|---|
| `salesByCityChain` | Cuatro recorridos: dos sobre arreglos de `n` elementos y dos sobre arreglos de `m`. | Tres: ventas normalizadas, ventas filtradas y montos. El primer `map` también crea un objeto por venta. | O(n) | O(n) |
| `salesByCityOnePass` | Un `for...of` sobre las `n` ventas. | Cero. | O(n) | O(1) |

En la cadena, el primer `map` normaliza las `n` ventas y `filter` examina esas `n` ventas. El segundo `map` y `reduce` recorren las `m` coincidencias. El trabajo suma `2n + 2m`. Como `m` es como máximo `n`, el caso máximo queda acotado por `4n`. Al eliminar el factor constante, **O(4n) se simplifica a O(n)**. La versión de una pasada también crece linealmente, pero acumula el total mientras recorre y evita guardar las ventas intermedias.

### Complejidad espacial del motor

La tabla cuenta el espacio nuevo respecto a la entrada, incluido el resultado cuando se crea una colección. Supongo que la longitud de los nombres de ciudad y producto está acotada, como en la muestra. En las filas de agrupación, el número de claves puede crecer con la entrada general. Con el catálogo fijo del generador, las claves de ciudad y producto quedan acotadas.

| Funciones | Espacio | Qué guardan |
|---|---|---|
| `saleValue`, `normalized` | O(1) respecto a `n` | Un cálculo numérico o las cadenas temporales de un solo nombre. |
| `totalSold`, `unitsSold`, `averageTicket`, `unitsSoldM`, `totalSoldCounted` | O(1) | Un número fijo de acumuladores o contadores. |
| `highestValueSale`, `highestValueSaleCounted`, `firstSale` | O(1) | Una referencia a una venta y, cuando corresponde, el monto máximo. |
| `salesByCity` y `salesByCityOnePass` | O(1) | La ciudad buscada, un acumulador y el registro actual. |
| `totalSoldM` | O(n) | El arreglo de montos producido por `map`. |
| `salesByCityM` | O(m), hasta O(n) | Las ventas filtradas y sus montos. |
| `salesByCityChain` | O(n) | Los tres arreglos intermedios y los objetos de venta normalizados. |
| `totalByCity`, `totalByCityCounted` | O(c), hasta O(n) | Un total por cada una de las `c` ciudades distintas. El diccionario es el resultado. |
| `unitsPerProduct` | O(p), hasta O(n) | Un total por cada uno de los `p` productos distintos. El diccionario es el resultado. |
| `topProductsByValue` | O(p), hasta O(n) | El diccionario por producto y los `p` pares de `Object.entries()`. El corte devuelve hasta `k` pares de ese arreglo y no elimina el costo de guardar los `p` totales. |
| `salesByDate` | O(d), hasta O(n) | Un arreglo con las `d` ventas de la fecha solicitada. |
| `returningCustomers` | O(r), hasta O(n) | Un arreglo con los `r` clientes recurrentes. Los ciclos e `includes` no crean arreglos intermedios. |

### Decisión para el motor

La cadena se lee por etapas y permite identificar con facilidad dónde normalizo, filtro, calculo y sumo. Elegí `salesByCityOnePass` como implementación de `salesByCity` porque el servidor tiene memoria limitada. El ciclo mantiene juntas la condición y la suma, recorre las ventas una vez y usa espacio adicional constante. La cadena sigue disponible para la comparación del reto.

## Reto 8 — Informe de rendimiento v0.2

Registré en [RENDIMIENTO.md](./RENDIMIENTO.md) la clasificación de tiempo y espacio, las mediciones con 10.000 ventas y la proyección para 1.000.000. Contrasté los conteos del Reto 5, el diagnóstico de clientes recurrentes del Reto 6 y la comparación de recorridos del Reto 7. Los clientes recurrentes quedaron como la prioridad de optimización porque la función compara pares de ventas y vuelve a buscar cada coincidencia en la lista acumulada.

## Reto 9 — Optimización de clientes recurrentes

### 1. Entender

La entrada es un arreglo de ventas. Cada venta aporta una compra al identificador que guarda en `customer`. La salida contiene una sola vez a cada cliente con más de una compra. El orden de salida puede variar. Con 100.000 ventas, las versiones optimizadas deben responder en menos de un segundo.

### 2. Ejemplos y casos borde

| Clientes de entrada, en orden | Recurrentes ordenados |
|---|---|
| Ninguno | `[]` |
| C01 | `[]` |
| C01, C02 | `[]` |
| C01, C02, C02, C01, C02 | `['C01', 'C02']` |
| Muestra del Día 1 | `['C01', 'C02', 'C03']` |

El caso de varias repeticiones comprueba que C02 se devuelve una sola vez. Ese ejemplo también comprueba un caso en el que el orden puede cambiar entre implementaciones.

### 3. Fuerza bruta

`returningCustomers` compara cada venta con todas las posteriores, en total `n(n - 1) / 2` pares. Por eso hay un costo cuadrático incluso antes de contar `includes`. En cada coincidencia, `includes` puede recorrer una lista de hasta O(n) clientes, de modo que el peor caso completo puede ser O(n³).

### 4. Optimizar

En cada visita basta recordar si el cliente ya apareció o cuántas compras lleva. Con un `Set` puedo consultar si ya vi el identificador y con otro `Set` puedo guardar los recurrentes una sola vez. Con un `Map` puedo acumular el número de compras por cliente y después seleccionar los que tienen más de una.

### 5. Implementar

- `returningCustomersSet` recorre las ventas una vez. Usa `has` para consultar clientes vistos y `add` para registrar clientes vistos o recurrentes en su conjunto correspondiente.
- `purchasesByCustomer` usa `has`, `get` y `set` para actualizar un contador por cliente. `returningCustomersMap` recorre ese mapa y devuelve los clientes cuyo contador es mayor que uno.

Con consultas y actualizaciones de costo constante promedio, ambas versiones tienen tiempo O(n). La versión de `Set` realiza un recorrido de las ventas y devuelve los recurrentes. La de `Map` recorre las ventas y después los clientes distintos. Si hay `u` clientes distintos, ambas usan **O(u) de espacio adicional**, hasta **O(n)**. La versión original conserva principalmente el arreglo del resultado, de tamaño O(r) para `r` clientes recurrentes. Las versiones nuevas guardan información de los clientes vistos para evitar volver a buscar sus compras. El `Map` además deja disponible el conteo de compras de cada cliente.

### 6. Probar y medir

Ejecuté `node src/verificar.js`. Las tres versiones devolvieron los mismos clientes después de ordenar los resultados con la muestra del Día 1 y con el mismo historial de 5.000 ventas generadas. El verificador usa `Set.size` para comprobar que el resultado de referencia no contiene identificadores duplicados. También comprobé los casos borde de la tabla y que el mapa guarda dos compras para C01 y tres para C02 en el ejemplo.

Preparé un historial por tamaño con `generateSales` y medí cinco ejecuciones por versión con `console.time` y `console.timeEnd`, tras un calentamiento. La tabla muestra la mediana. La generación y el ordenamiento de resultados quedaron fuera del intervalo medido.

| Ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 10,489 ms | 0,285 ms | 0,388 ms |
| 10.000 | 1.125 ms | 2,989 ms | 1,857 ms |
| 100.000 | Sin ejecutar | 31,230 ms | 32,656 ms |

De 1.000 a 10.000 ventas, la versión original tardó unas 107 veces más y las comparaciones entre pares pasaron de 499.500 a 49.995.000. El Reto 6 estimó más de dos minutos para la versión original con 100.000 ventas, así que omití esa ejecución.

En las versiones nuevas, multiplicar por diez el tamaño multiplica por diez las visitas a ventas. El `Map` añade un recorrido sobre los clientes distintos, cuyo número no supera el de ventas. Los tiempos medidos varían entre ejecuciones, pero ambas versiones quedaron por debajo de un segundo en las cinco pruebas con 100.000 ventas.

## Reto 10 — Combos de regalo y frecuencias

### Combo de regalo

El catálogo guarda una entrada por producto con su precio en pesos. En `giftComboBruteForce` comparé cada producto con los que aparecen después. El segundo índice empieza en `i + 1`, así que una entrada nunca se combina consigo misma. Si ningún par suma el valor de la tarjeta, la función devuelve `null`.

En `giftCombo` consulté primero el complemento `valor - precio` en un `Map` de precios ya vistos. Solo guardé el producto actual después de mirar el mapa, así que cualquier coincidencia une dos entradas distintas. Dos productos distintos con el mismo precio sí pueden formar un combo.

#### Traza para una tarjeta de 87.000 COP

| Producto actual | Precio | Complemento buscado | Precios guardados antes de consultar | Resultado |
|---|---:|---:|---|---|
| Origen Nariño 250 g | 26.000 | 61.000 | Ninguno | Guardo 26.000. |
| Origen Huila 500 g | 42.000 | 45.000 | 26.000 | Guardo 42.000. |
| Origen Sierra 500 g | 45.000 | 42.000 | 26.000 y 42.000 | Encuentro Origen Huila 500 g y devuelvo el par. |

Probé ambas versiones con 87.000 COP y obtuve Huila 500 g y Sierra 500 g. Con 61.000 COP obtuve Nariño 250 g y Taza de cerámica. Con 1.000 COP y con el catálogo vacío obtuve `null`. Un catálogo con una sola entrada de 42.000 COP también devuelve `null` para 84.000 COP.

### Producto estrella por ciudad

`starProductByCity` usa una ciudad normalizada como clave en el primer mapa. Cada ciudad tiene su propio `Map` de productos y apariciones. Cada registro suma una aparición, cualquiera que sea la cantidad de unidades de la venta. Al revisar las frecuencias, solo cambio el producto estrella cuando encuentro un conteo estrictamente mayor. En caso de empate gana el producto que apareció primero en las ventas de esa ciudad, porque el mapa conserva el orden de inserción.

| Ciudad | Producto estrella en la muestra |
|---|---|
| Medellín | Origen Huila 500 g |
| Bogotá | Origen Nariño 250 g |
| Cali | Prensa francesa |
| Pereira | Origen Huila 500 g |

Con el arreglo vacío devuelve `{}`. También probé un empate donde el producto que apareció primero tenía menos unidades, y confirmé que gana por el orden de aparición.

### Primer cliente único

`firstUniqueCustomer` primero reutiliza `purchasesByCustomer` para contar las compras de cada cliente en un `Map`. Luego recorre las ventas en su orden original y devuelve el primer cliente cuyo conteo es uno. En la muestra devuelve `C04`. Con un arreglo vacío o con todos los clientes repetidos devuelve `null`.

### Complejidad

En los combos, `n` es el número de productos del catálogo. En los conteos, `n` es el número de ventas. Las complejidades de las versiones con `Map` suponen un costo constante promedio para cada consulta o actualización.

| Función | Tiempo | Espacio adicional | Justificación |
|---|---|---|---|
| `giftComboBruteForce` | O(n²) | O(1) | En el peor caso revisa `n(n − 1) / 2` pares y guarda como máximo dos productos como resultado. |
| `giftCombo` | O(n) | O(n) | Hace como máximo una pasada por el catálogo y guarda hasta un producto por precio. |
| `starProductByCity` | O(n) | O(n) | Cuenta una vez cada venta y luego revisa cada par distinto de ciudad y producto una vez. Hay como máximo `n` de esos pares. |
| `firstUniqueCustomer` | O(n) | O(n) | Cuenta las compras en un recorrido y busca al primer cliente único en otro. El mapa tiene como máximo una entrada por cliente. |

## Reto 11 — Ventana deslizante y dos punteros

### Mejor semana de ventas

`bestWeekBruteForce` suma cada ventana de `k` días desde cero. `bestWeek` suma la primera y actualiza el total al avanzar un día. Resta el monto que sale y suma el que entra. Ambas devuelven el total y el día inicial, numerado desde 1. Si dos ventanas tienen el mismo total, conservan la primera. Si `k` supera la cantidad de días, devuelven `null`.

Las tres primeras ventanas de septiembre, en miles de pesos:

```text
Día     1   2   3   4   5   6   7   8   9
        ┌─────────────────────────┐
1–7     320 410 280 390 510 620 700          = 3.230
2–8         410 280 390 510 620 700 300      = 3.210
3–9             280 390 510 620 700 300 290  = 3.090
```

La segunda ventana da `3230 - 320 + 300 = 3210`. La tercera da `3210 - 410 + 290 = 3090`.

Con `k = 7`, las dos funciones encontraron el mismo resultado en ambos conjuntos. En septiembre, la mejor semana fue **del día 24 al 30**, con **3.670.000 COP**. En los 100.000 días generados al azar, la semana de mayor total empezó en el día 93.608 y sumó 4.782 miles de pesos en esa ejecución.

Medí ambos algoritmos con el mismo arreglo por tamaño, después de un calentamiento. Hice cinco lotes con `performance.now()` y tomé la mediana del tiempo por llamada. La generación de datos quedó fuera de la medición.

| Entrada | Fuerza bruta | Ventana deslizante |
|---|---:|---:|
| Septiembre, 30 días | 0,000400 ms | 0,000133 ms |
| 100.000 días generados | 1,519101 ms | 0,393878 ms |

### Par más cercano al presupuesto

`closestPair` ordena una copia del catálogo por precio y arranca con un puntero en cada extremo. Si la suma excede el presupuesto, reduzco el precio del extremo derecho. Aumentar el de la izquierda solo subiría la suma. Si la suma cabe, la guardo cuando mejora la anterior y avanzo la izquierda. Con el mismo precio de la izquierda, mover la derecha hacia abajo solo generaría sumas menores.

Traza para **100.000 COP**, en miles de pesos. Precios ordenados: `18, 26, 35, 42, 45, 79, 95, 120`.

| Izquierda | Derecha | Suma | Decisión |
|---:|---:|---:|---|
| 18 | 120 | 138 | Supera el presupuesto. Bajo la derecha a 95. |
| 18 | 95 | 113 | Supera el presupuesto. Bajo la derecha a 79. |
| 18 | 79 | 97 | Cabe. Guardo 97 y subo la izquierda a 26. |
| 26 | 79 | 105 | Supera el presupuesto. Bajo la derecha a 45. |
| 26 | 45 | 71 | Cabe y queda por debajo de 97. Subo la izquierda a 35. |
| 35 | 45 | 80 | Cabe y queda por debajo de 97. Subo la izquierda a 42. |
| 42 | 45 | 87 | Cabe y queda por debajo de 97. Subo la izquierda a 45 y los punteros se encuentran. |

| Presupuesto | Resultado |
|---:|---|
| 100.000 COP | Filtros de papel x100 y Origen Huila 1 kg, por 97.000 COP. |
| 140.000 COP | Origen Sierra 500 g y Prensa francesa, por 140.000 COP. |
| 40.000 COP | `null`. Los dos productos más baratos suman 44.000 COP. |

### Complejidad

| Función | Tiempo | Espacio adicional | Justificación |
|---|---|---|---|
| `bestWeekBruteForce` | O((n − k + 1)k), acotado por O(nk) | O(1) | Suma `k` montos para cada uno de los `n − k + 1` bloques. Si `k = 7` se mantiene fijo, el tiempo crece linealmente con los días. |
| `bestWeek` | O(n) | O(1) | Suma los primeros `k` días y luego actualiza el total en tiempo constante por desplazamiento. |
| `closestPair` | O(n log n) | O(n) | Hace una copia del catálogo, la ordena con un comparador numérico y mueve los punteros en O(n). Predomina el ordenamiento. |


## Reto 12 — Cierre del motor Café Origen v1.0

| MiniReto | Qué construí y cómo lo resolví |
|---|---|
| 1. Datos y exploración | Representé las ventas como objetos, exploré la muestra y registré los campos y las variantes de ciudad. |
| 2. Indicadores con ciclos | Usé contadores, acumuladores y un máximo para calcular los indicadores. Evité dividir por cero en el ticket promedio. |
| 3. Métodos y rankings | Comparé las versiones manuales con `map`, `filter` y `reduce`. Agrupé por ciudad o producto y ordené una lista nueva para conservar el orden de las ventas. |
| 4. Reporte v0.1 | Integré los indicadores en consola. Aislé las entradas que duplicaban Bogotá y producían un ticket inválido, y comprobé la normalización y el caso vacío. |
| 5. Generación y conteo | Construí un generador y conté visitas y comparaciones. Comparé mis predicciones con distintos tamaños de entrada. |
| 6. Clientes recurrentes | Dibujé una traza, conté los pares y medí tiempos. Identifiqué que el ciclo anidado y las búsquedas con `includes` repetían el trabajo. |
| 7. Tiempo y espacio | Comparé la cadena de métodos con una pasada sobre el mismo historial. Elegí la pasada única para el motor porque conserva el resultado y evita los arreglos intermedios. |
| 8. Informe v0.2 | Clasifiqué las funciones por tiempo y espacio, extrapolé a un millón de ventas y prioricé la optimización de clientes recurrentes con base en las mediciones. |
| 9. Recurrentes con Set y Map | Guardé clientes vistos o conteos por cliente para evitar comparar pares. Ordené las salidas para comprobar que coincidían con la versión original. |
| 10. Complementos y frecuencias | Partí de fuerza bruta para el combo y pasé a buscar el complemento en un mapa. Usé conteos por ciudad y producto, y dos pasadas para encontrar el primer cliente único. |
| 11. Ventana y dos punteros | Reutilicé la suma de la ventana al moverla un día. Ordené una copia del catálogo y moví los punteros para acercarme al presupuesto. Comparé ambos métodos de semana con fuerza bruta. |
| 12. Reporte v1.0 | Integré los análisis optimizados, añadí la opción de generar ventas desde la consola y comparé el reporte completo con el de la v0.1 usando la misma entrada. |

### Verificación final

En un clon local temporal de la rama del Reto 11, apliqué los archivos de la v1.0 para probarlos en una carpeta independiente. Ejecuté el reporte con la muestra del Día 1 y con 100.000 ventas generadas. La muestra mostró C04 como cliente para cupón y explicó que el intervalo abarca menos de siete días. El historial generado mostró todas las secciones, calculó la mejor semana y terminó en 654,078 ms en la prueba registrada. También verifiqué los indicadores y el mensaje de uso al pasar un argumento inválido.

Tras incorporar el Reto 11 en `main`, repetí las comprobaciones en el proyecto. El verificador mostró siete resultados `OK` y el reporte con 100.000 ventas terminó en 813,9 ms.

La comparación con la v0.1 está en [RENDIMIENTO.md](./RENDIMIENTO.md). El reporte completo de la v1.0 ejecuta más análisis. La mejora de la consulta de clientes recurrentes se comprobó aparte al medir la misma tarea con ambas implementaciones.
