# Rendimiento del motor Café Origen v0.2

`returningCustomers` es la prioridad de optimización. Con 10.000 ventas tardó una mediana de 1.005,257 ms, mientras que el total de una ciudad en una pasada tardó 5,229 ms con la misma entrada. Las dos versiones de total por ciudad devolvieron el mismo monto para Bogotá.

## Funciones del motor

`n` es el número de ventas, `m` las ventas de la ciudad consultada, `d` las ventas de la fecha, `c` las ciudades distintas, `p` los productos distintos, `r` los clientes recurrentes y `l` la longitud del texto que se normaliza. El espacio incluye las colecciones nuevas, incluso cuando se devuelven. Las complejidades respecto de `n` suponen nombres de longitud acotada. Para el ranking se usa el costo de ordenamiento por comparación de Node.js.

Las mediciones se hicieron en Node.js v26.12.0, Linux x64. Se generó un historial de 10.000 ventas con cuatro ciudades y cinco productos. Bogotá tuvo 2.483 registros y el 1 de septiembre tuvo 334. El historial se reutilizó en todas las llamadas, salvo cuando se midió el generador. Tras un calentamiento, se midieron cinco lotes por caso con `performance.now()` y se tomó la mediana del tiempo por llamada. Los lotes fueron de 200.000 llamadas para las funciones constantes, una para clientes recurrentes y de 15 a 50 para las demás. Los tiempos excluyen la salida de consola. Los conteos instrumentados siguen la regla del Reto 5, que cuenta una visita y cada comparación explícita sobre una venta.

| Función | Qué hace | Tiempo | Espacio adicional | Justificación en el código | Medición con 10.000 ventas |
|---|---|---|---|---|---:|
| `saleValue` | Calcula el valor de una venta. | O(1) | O(1) | Multiplica cantidad por precio. | 0,000011 ms |
| `normalized` | Normaliza un nombre. | O(l) | O(l) | Recorta, convierte a minúsculas, descompone caracteres y quita tildes con un número fijo de operaciones sobre la cadena. | 10.001 llamadas dentro de `salesByCityOnePass`: una para la búsqueda y una por venta. |
| `totalSold` | Suma los montos. | O(n) | O(1) | Un ciclo actualiza un acumulador. | 0,043287 ms |
| `unitsSold` | Suma las cantidades. | O(n) | O(1) | Un ciclo suma la cantidad de cada venta. | 0,040752 ms |
| `highestValueSale` | Obtiene la venta de mayor valor. | O(n) | O(1) | Compara cada monto con el máximo y conserva una referencia al registro ganador. | 0,041506 ms |
| `averageTicket` | Calcula el ticket de las ventas válidas. | O(n) | O(1) | Cuenta las ventas válidas y llama a `totalSold` cuando hay al menos una. Ambos recorridos usan acumuladores escalares. | 0,079701 ms |
| `salesByCity` | Calcula el total para una ciudad. | O(n) | O(1) | El nombre público apunta a `salesByCityOnePass`. | 5,320936 ms |
| `salesByCityOnePass` | Filtra y suma en una pasada. | O(n) | O(1) | Normaliza la búsqueda una vez y suma las coincidencias durante un `for...of`. | 5,228854 ms |
| `salesByCityChain` | Normaliza, filtra y suma por etapas. | O(n) | O(n) | Hace `2n + 2m` visitas con dos `map`, un `filter` y un `reduce`. Crea tres arreglos y una copia de cada registro para normalizar la ciudad. | 7,355383 ms |
| `totalSoldM` | Suma montos con métodos de arreglo. | O(n) | O(n) | `map` crea `n` montos y `reduce` los suma. | 0,397410 ms |
| `unitsSoldM` | Suma unidades con `reduce`. | O(n) | O(1) | Recorre las ventas con un acumulador numérico. | 0,166959 ms |
| `salesByCityM` | Selecciona las ventas de una ciudad y suma sus montos. | O(n) | O(m) | Filtra las `n` ventas. `totalSoldM` crea y suma un arreglo de `m` montos. | 5,881827 ms |
| `totalByCity` | Agrupa el dinero vendido por ciudad. | O(n) | O(c) | Recorre las ventas y actualiza una clave por ciudad normalizada. | 9,201580 ms |
| `unitsPerProduct` | Agrupa unidades por producto. | O(n) | O(p) | Recorre las ventas y actualiza una clave por producto. | 0,889305 ms |
| `topProductsByValue` | Devuelve los primeros `k` productos por monto. | O(n + p log p) | O(p) | Acumula por producto, convierte las `p` claves en pares, ordena todos los pares y corta los primeros `k`. | 9,038971 ms con `k = 3` |
| `salesByDate` | Selecciona las ventas de una fecha. | O(n) | O(d) | `filter` examina cada venta y recoge las coincidencias. | 0,535210 ms |
| `totalSoldCounted` | Suma los montos y cuenta visitas. | O(n) | O(1) | Actualiza el acumulador y el contador una vez por venta. | 10.000 operaciones en el Reto 5 y 0,048095 ms |
| `highestValueSaleCounted` | Identifica la venta mayor y cuenta las operaciones. | O(n) | O(1) | Hace una visita y una comparación con el máximo por venta. | 20.000 operaciones en el Reto 5 y 0,059920 ms |
| `totalByCityCounted` | Agrupa por ciudad y cuenta las operaciones. | O(n) | O(c) | Hace una visita y una comprobación de la clave por venta y conserva un total por ciudad. | 20.000 operaciones en el Reto 5 y 9,007772 ms |
| `firstSale` | Lee la primera posición. | O(1) | O(1) | Accede al índice 0 y actualiza el contador una vez. | 1 operación en el Reto 5 y 0,000015 ms |
| `returningCustomers` | Identifica clientes con compras repetidas. | O(n³) en el peor caso | O(r) | Compara `n(n − 1)/2` pares. Ante cada coincidencia, `includes` puede recorrer una lista de hasta O(n) clientes. | 49.995.000 comparaciones entre ventas, más búsquedas, y 1.005,257046 ms |
| `generateSales` | Construye un historial de ventas. | O(n) | O(n) | Ejecuta un ciclo que añade un objeto por iteración. | 2,750185 ms para generar 10.000 ventas |

## Proyección

Estimo una ejecución de cada reporte con **1.000.000 de ventas**. Para las secciones lineales multipliqué la medición por `1.000.000 / 10.000 = 100`. La proyección mantiene el catálogo del generador y proporciones similares por ciudad y fecha. Con cinco productos en el catálogo, el costo de ordenar el ranking queda acotado. Las cifras proyectan el cálculo antes de formatear e imprimir la salida.

| Reporte o consulta | Mediana con 10.000 ventas | Factor | Proyección con 1.000.000 |
|---|---:|---:|---:|
| Resumen general con total, unidades y ticket promedio | 0,153339 ms | ×100 | 15,334 ms |
| Ventas por ciudad con todas las ciudades | 9,201580 ms | ×100 | 920,158 ms |
| Unidades por producto | 0,889305 ms | ×100 | 88,931 ms |
| Top 3 de productos por valor | 9,038971 ms | ×100 | 903,897 ms |
| Resumen de un día con ventas | 0,321884 ms | ×100 | 32,188 ms |
| Resumen de un día sin ventas | 0,316988 ms | ×100 | 31,699 ms |
| Total para una ciudad con una pasada | 5,228854 ms | ×100 | 522,885 ms |
| Total para una ciudad con cadena de métodos | 7,355383 ms | ×100 | 735,538 ms |
| Clientes recurrentes, escenario cuadrático de referencia | 1.005,257046 ms | ×10.000 | Aproximadamente 2 h 48 min |

Para clientes recurrentes usé `(1.000.000 / 10.000)²` como factor de referencia por el crecimiento de los pares. La medición del Reto 6 de 3,600 s con 16.000 ventas daba unas 3 h 54 min con el mismo modelo. La diferencia muestra la sensibilidad a la muestra y a la medición. Si se acumulan muchas comprobaciones largas con `includes`, el costo puede crecer por encima de la proyección cuadrática.

## Riesgos

El orden prioriza cuánto empeora el trabajo al crecer la entrada. Entre funciones de crecimiento parecido, considera las colecciones temporales y el costo observado. Las funciones del mismo grupo tienen un riesgo comparable.

1. **`returningCustomers`.** Combina comparaciones por pares con búsquedas repetidas en el resultado. Ya tarda cerca de un segundo con 10.000 ventas y puede alcanzar O(n³) en el peor caso.
2. **`topProductsByValue`.** Acumula y ordena todos los productos aunque el reporte solo muestre tres. El impacto del ordenamiento aumenta si crece el catálogo.
3. **`salesByCityChain`, `totalSoldM`, `salesByCityM` y `salesByDate`.** Recorren la entrada linealmente, pero pueden reservar memoria proporcional al historial. La cadena es la más exigente del grupo porque además copia cada venta al normalizarla.
4. **`totalByCity`, `totalByCityCounted` y `unitsPerProduct`.** El recorrido es lineal. Los diccionarios crecen con la cantidad de claves distintas, que es pequeña con el catálogo actual.
5. **`salesByCity`, `salesByCityOnePass`, `averageTicket`, `totalSold`, `totalSoldCounted`, `unitsSold`, `unitsSoldM`, `highestValueSale` y `highestValueSaleCounted`.** Su tiempo crece linealmente y su espacio se mantiene constante. La normalización por registro explica parte del tiempo de las consultas de ciudad. El ticket promedio puede recorrer las ventas dos veces.
6. **`saleValue`, `normalized` y `firstSale`.** El costo de una llamada se mantiene estable al aumentar el número de ventas, con la longitud de los nombres acotada.

El generador es una herramienta de medición. Su costo es lineal en tiempo y memoria porque materializa todo el historial solicitado antes de iniciar las mediciones de los reportes.

## Plan de optimización

Para clientes recurrentes, se repiten dos trabajos. Por cada venta se buscan compras del mismo cliente entre todas las ventas posteriores. Cuando aparece una coincidencia, se vuelve a buscar el identificador dentro del resultado.

La mejora propuesta es guardar **un contador de compras por cliente** en un diccionario durante un solo recorrido. Después se recorren los clientes de ese diccionario y se devuelven los que tengan más de una compra. Si se conserva el orden de primera aparición al guardar los identificadores, también se preserva el orden del resultado actual. Con consultas de diccionario de costo promedio constante, el trabajo esperado sería O(n) en tiempo y el espacio sería O(u), donde `u` es el número de clientes distintos.

La comprobación de una futura implementación consistiría en comparar el resultado con la versión actual para la muestra del Día 1 y para historiales con frecuencias distintas, y repetir la medición con los mismos tamaños.
