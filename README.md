# Café Origen — Motor de analítica v1.0

Motor de analítica en JavaScript que genera un reporte de ventas por consola para Café Origen. Puede analizar la muestra de 12 ventas del Día 1 o generar un historial del tamaño indicado. Los montos se muestran en pesos colombianos.

## Cómo ejecutarlo

Necesitas Git para clonar el repositorio y Node.js para ejecutar el motor. Desde la terminal:

```bash
git clone https://github.com/lezzier/cafe-origen-analitica.git
cd cafe-origen-analitica
node src/reporte.js
```

Ese comando usa la muestra del Día 1. Puedes pasar un entero positivo para generar ventas y ejecutar el mismo reporte:

```bash
node src/reporte.js 100000
```

El proyecto usa los módulos de Node.js y puede ejecutarse sin instalar dependencias. Para comprobar los indicadores y las optimizaciones, ejecuta `node src/verificar.js`.

## Preguntas que responde

- ¿Cuánto dinero se vendió, cuántas unidades salieron y cuál fue el ticket promedio?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Qué tres productos generaron más dinero?
- ¿Qué resultados da el análisis para un día con ventas y para un día sin ventas?
- ¿Cuántos clientes compraron más de una vez y cuál fue el primer cliente que compró una sola vez?
- ¿Qué producto aparece en más ventas en cada ciudad?
- ¿Qué dos productos suman el valor de la tarjeta regalo de 87.000 COP?
- ¿Qué siete días consecutivos sumaron más ventas?
- ¿Qué par de productos se acerca más al presupuesto de 100.000 COP sin superarlo?

La mejor semana se calcula con el historial seleccionado. Los días sin registros entre la primera y la última fecha cuentan como cero. Si el historial abarca menos de siete días, el reporte lo indica. La sección de clientes recurrentes muestra el total y hasta diez identificadores.

## Estructura del proyecto

| Archivo | Contenido |
|---|---|
| `src/datos.js` | Muestra del Día 1. |
| `src/catalogo.js` | Catálogo de productos y precios. |
| `src/generador.js` | Generador de historiales de ventas. |
| `src/analitica.js` | Indicadores y algoritmos de análisis. |
| `src/reporte.js` | Reporte final por consola. |
| `src/explorar.js` | Exploración de la muestra. |
| `src/verificar.js` | Verificación de los resultados. |
| `src/medir.js` | Conteo de operaciones con distintos tamaños. |
| `RENDIMIENTO.md` | Complejidades, mediciones y comparación entre versiones. |
| `bitacora.md` | Trazas, depuración, decisiones y cierre de los 12 minirretos. |
