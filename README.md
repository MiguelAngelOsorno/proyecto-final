Sistema de Pedidos

Proyecto hecho en HTML, CSS y JavaScript para registrar los pedidos de una tienda, calcular precios y aplicar descuentos automáticos según el total de la compra.

Integrantes

- Cristian Andrés Quiroga Manjarrez
- Miguel Angel Osorno Gutierrez
- Freider Andres Murillo Palacios

¿Cómo funciona el proyecto?

1. Elegir producto: Se selecciona un producto de la lista (Arroz, Azúcar, Sal, Aceite, Quesito o Frutiño) y automáticamente aparece su precio unitario.
2. Poner cantidad: Al escribir la cantidad, se va calculando el subtotal en tiempo real. Solo deja poner números enteros mayores a 0.
3. Agregar al pedido: Al darle clic en "Agregar al pedido", valida que los datos estén bien y guarda el producto en una lista para mostrarlo en la tabla de detalles.
4. Calcular resumen y descuentos: Abajo se van sumando todas las unidades y el total a pagar. Si la compra pasa de $25.000 hace un 5% de descuento, y si pasa de $50.000 hace un 10%.
5. Nuevo pedido: El botón "Nuevo pedido" borra toda la tabla, el resumen y los campos para empezar desde cero.

Archivos del proyecto

- index.html: Estructura de la página y el formulario.
- css/estilos.css: Diseño y colores en modo oscuro.
- js/app.js: Todo el código de las validaciones y los cálculos.