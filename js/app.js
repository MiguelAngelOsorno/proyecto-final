const producto = document.getElementById("producto");
const unitario = document.getElementById("unitario");
const cantidad = document.getElementById("cantidad");
const agregar = document.getElementById("agregar");
const subtotal = document.getElementById("subtotal");
const mensaje = document.getElementById("mensaje");
const salida = document.getElementById("salida");
const resumen = document.getElementById("resumen");
const nuevo = document.getElementById("nuevo");



producto.addEventListener("change", function () {
    CalcularPrecioProducto();
    validarSubtotal();
    
})

cantidad.addEventListener("input", function () {
    validarSubtotal();
})

agregar.addEventListener("click", function () {
    agregarProducto();
    mostrarPedido();
    actualizarResumen();
})

nuevo.addEventListener("click", function () {
    
    pedido = [];

    salida.innerHTML = ""; 

    resumen.textContent = ""; 

    mensaje.textContent = "";

    producto.value = "";

    unitario.textContent = "$0";

    cantidad.value = "";

    subtotal.textContent = "";

})

function CalcularPrecioProducto(){

    switch (producto.value) {
        case "arroz":
            unitario.textContent = "$2500";
            break;
        case "azucar":
            unitario.textContent = "$3000";
            break;
        case "sal":
            unitario.textContent = "$2000";
            break;
        case "aceite":
            unitario.textContent = "$10000";
            break;
        case "quesito":
            unitario.textContent = "$8000";
            break;
        case "frutiño":
            unitario.textContent = "$1000";
            break;
        default:
            unitario.textContent = "$0";
            break;
    }
}


function validarSubtotal(){

    if (cantidad.value > 0 && Number(cantidad.value) === parseInt(cantidad.value)) {
        let AntPrecio = Number(unitario.textContent.replace("$", ""));

        let cantidadProducto = Number(cantidad.value);

        let resultado = AntPrecio * cantidadProducto;

        subtotal.textContent = `Subtotal: $${resultado}`;
    } else {
        subtotal.textContent = "La cantidad debe ser mayor a 0 y un numero entero";
    }
}

let pedido = [];

function agregarProducto() {

    if (producto.value === "") {
        mensaje.textContent = "Seleccione un producto";
        return;
    }

    if (cantidad.value === "") {
        mensaje.textContent = "Ingrese una cantidad";
        return;
    }

    if (Number(cantidad.value) <= 0) {
        mensaje.textContent = "La cantidad debe ser mayor a 0";
        return;
    }
    if (Number(cantidad.value) !== parseInt(cantidad.value)) {
        mensaje.textContent = "La cantidad debe ser un número entero";
        return;
    }
    mensaje.textContent = "";
    let nombreProducto = producto.options[producto.selectedIndex].text;
    let precioProducto = Number(unitario.textContent.replace("$", ""));
    let cantidadT = Number(cantidad.value);
    let sub = precioProducto * cantidadT;

    pedido.push({
        nombre: nombreProducto,
        precio: precioProducto,
        cantidad: cantidadT,
        subtotal: sub
    })

    producto.value = "";
    unitario.textContent = "$0";
    cantidad.value = "";
    subtotal.textContent = "";
};


function mostrarPedido() {
    let filas = "";
    let totalUnidades = 0;
    let subtotalGeneral = 0;

    for (let i = 0; i < pedido.length; i++) {
        const item = pedido[i];
        totalUnidades += item.cantidad;
        subtotalGeneral += item.subtotal;

        filas +=
            "<tr>" +
            "<td>" + item.nombre + "</td>" +
            "<td>$" + item.precio + "</td>" +
            "<td>" + item.cantidad + "</td>" +
            "<td>$" + item.subtotal + "</td>" +
            "</tr>";
    }

    salida.innerHTML =
        "<table>" +
        "<tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>" +
        filas +
        "</table>"
};

function actualizarResumen() {

    let totalUnidades = 0;
    let subtotalGeneral = 0;
    let descuento = 0;
    let porcentaje = 0;
    let totalPagar = 0;

    for (let i = 0; i < pedido.length; i++) {
        const item = pedido[i];
        totalUnidades += item.cantidad;
        subtotalGeneral += item.subtotal;
    }

    if (subtotalGeneral >= 50000) {
        porcentaje = 10;
        descuento = subtotalGeneral * 0.10;
        totalPagar = subtotalGeneral - descuento;
    } else if(subtotalGeneral >= 25000) {
        porcentaje = 5;
        descuento = subtotalGeneral * 0.05;
        totalPagar = subtotalGeneral - descuento;
    } else {
        porcentaje = 0;
        descuento = 0;
        totalPagar = subtotalGeneral;
    }

    resumen.textContent =
        "Total de unidades: " + totalUnidades + "\n" +
        "Subtotal: $" + subtotalGeneral + "\n" +
        "Descuento (" + porcentaje + "%): $" + descuento + "\n" +
        "Total: $" + totalPagar;
     
}

