import {
    inicializarInventario,
    obtenerProductos,
    agregarOSumarStock,
    descontarStock,
    buscarProductoPorCodigo
} from './inventario.js';

import {
    obtenerCarrito,
    agregarAlCarrito,
    quitarDelCarrito,
    vaciarCarrito,
    calcularTotales
} from './carrito.js';

import { generarHTMLTicket } from './ticket.js';

const formProducto = document.getElementById('form-producto');
const mensajeForm = document.getElementById('mensaje-form');
const tablaProductosBody = document.getElementById('lista-productos');
const buscadorProd = document.getElementById('buscador-prod');
const btnLimpiar = document.getElementById('btn-limpiar');

const tablaCarritoBody = document.getElementById('lista-carrito');
const selectMetodoPago = document.getElementById('metodo-pago');
const inputCliente = document.getElementById('nombre-cliente');

const spanSubtotal = document.getElementById('subtotal-venta');
const spanEtiquetaAjuste = document.getElementById('etiqueta-ajuste');
const spanMontoAjuste = document.getElementById('monto-ajuste');
const spanMontoIva = document.getElementById('monto-iva');
const spanTotalFinal = document.getElementById('total-final');

const btnFinalizarVenta = document.getElementById('btn-finalizar-venta');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const contenedorTicket = document.getElementById('contenedor-ticket');
const ticketImprimible = document.getElementById('ticket-imprimible');
const btnImprimirTicket = document.getElementById('btn-imprimir-ticket');

document.addEventListener('DOMContentLoaded', () => {
    const fechaEl = document.getElementById('fecha-actual');
    fechaEl.textContent = new Date().toLocaleDateString('es-AR', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    inicializarInventario();
    renderizarTablaProductos();
    renderizarCarrito();
});

function renderizarTablaProductos(filtro = '') {
    const productos = obtenerProductos(filtro);
    tablaProductosBody.innerHTML = '';

    if (productos.length === 0) {
        tablaProductosBody.innerHTML = '<tr><td colspan="6" class="texto-vacio">No se encontraron productos.</td></tr>';
        return;
    }

    productos.forEach(prod => {
        const fila = document.createElement('tr');
        const claseStock = prod.stock <= 3 ? 'stock-bajo' : 'stock-ok';
        const sinStock = prod.stock <= 0;

        fila.innerHTML = `
            <td><strong>${prod.codigo}</strong></td>
            <td>${prod.nombre} <br><small style="color:#94a3b8;">${prod.marca}</small></td>
            <td>${prod.categoria}</td>
            <td>$${prod.precio.toLocaleString('es-AR')}</td>
            <td class="${claseStock}">${prod.stock} u.</td>
            <td>
                <button class="btn-agregar-item" data-codigo="${prod.codigo}" ${sinStock ? 'disabled' : ''}>
                    ${sinStock ? 'Sin Stock' : '+ Vender'}
                </button>
            </td>
        `;
        tablaProductosBody.appendChild(fila);
    });

    const botonesAgregar = document.querySelectorAll('.btn-agregar-item');
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const codigo = e.target.getAttribute('data-codigo');
            const producto = buscarProductoPorCodigo(codigo);
            const resultado = agregarAlCarrito(producto);

            if (!resultado.ok) {
                alert(resultado.mensaje);
            } else {
                renderizarCarrito();
            }
        });
    });
}

function renderizarCarrito() {
    const items = obtenerCarrito();
    tablaCarritoBody.innerHTML = '';

    if (items.length === 0) {
        tablaCarritoBody.innerHTML = '<tr><td colspan="5" class="texto-vacio">El carrito está vacío. Agregue productos del catálogo.</td></tr>';
    } else {
        items.forEach(item => {
            const subtotalItem = item.precio * item.cantidad;
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${item.nombre}</td>
                <td>${item.cantidad}</td>
                <td>$${item.precio.toLocaleString('es-AR')}</td>
                <td>$${subtotalItem.toLocaleString('es-AR')}</td>
                <td><button class="btn-quitar" data-codigo="${item.codigo}">X</button></td>
            `;
            tablaCarritoBody.appendChild(fila);
        });

        document.querySelectorAll('.btn-quitar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const codigo = e.target.getAttribute('data-codigo');
                quitarDelCarrito(codigo);
                renderizarCarrito();
            });
        });
    }

    const totales = calcularTotales(selectMetodoPago.value);
    spanSubtotal.textContent = `$${totales.subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
    spanEtiquetaAjuste.textContent = `${totales.descripcionAjuste}:`;
    spanMontoAjuste.textContent = `$${totales.montoAjuste.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
    spanMontoIva.textContent = `$${totales.montoIva.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
    spanTotalFinal.textContent = `$${totales.totalFinal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
}

formProducto.addEventListener('submit', (e) => {
    e.preventDefault();

    let codigo = document.getElementById('codigo-prod').value.trim();
    let nombre = document.getElementById('nombre-prod').value.trim();
    let categoria = document.getElementById('categoria-prod').value;
    let marca = document.getElementById('marca-prod').value.trim();
    let precio = parseFloat(document.getElementById('precio-prod').value);
    let stock = parseInt(document.getElementById('stock-prod').value, 10);

    if (codigo === '' || nombre === '' || categoria === '' || marca === '') {
        mostrarMensajeForm('Error: Todos los campos de texto y categoría son obligatorios.', true);
        return;
    } else if (isNaN(precio) || precio <= 0) {
        mostrarMensajeForm('Error: El precio debe ser un número mayor a $0.', true);
        return;
    } else if (isNaN(stock) || stock <= 0) {
        mostrarMensajeForm('Error: La cantidad de stock a agregar debe ser al menos 1.', true);
        return;
    } else {
        const resultado = agregarOSumarStock({ codigo, nombre, categoria, marca, precio, stock });

        if (resultado.accion === 'sumado') {
            mostrarMensajeForm(
                `Stock actualizado: se sumaron ${stock} u. a "${resultado.producto.nombre}". Total actual: ${resultado.producto.stock} u.`,
                false
            );
        } else {
            mostrarMensajeForm(
                `Producto nuevo "${resultado.producto.nombre}" registrado con ${stock} unidades.`,
                false
            );
        }

        formProducto.reset();
        renderizarTablaProductos(buscadorProd.value);
    }
});

function mostrarMensajeForm(texto, esError) {
    mensajeForm.textContent = texto;
    mensajeForm.className = esError ? 'alerta-form alerta-error' : 'alerta-form alerta-ok';
}

btnLimpiar.addEventListener('click', () => {
    formProducto.reset();
    mensajeForm.textContent = '';
});

buscadorProd.addEventListener('input', (e) => {
    renderizarTablaProductos(e.target.value);
});

selectMetodoPago.addEventListener('change', () => {
    renderizarCarrito();
});

btnVaciarCarrito.addEventListener('click', () => {
    vaciarCarrito();
    renderizarCarrito();
});

btnFinalizarVenta.addEventListener('click', () => {
    const items = obtenerCarrito();
    if (items.length === 0) {
        alert('Debe agregar al menos un producto al carrito para generar el ticket.');
        return;
    }

    const cliente = inputCliente.value.trim() || 'Consumidor Final';
    const metodoPago = selectMetodoPago.value;
    const totales = calcularTotales(metodoPago);

    items.forEach(item => {
        descontarStock(item.codigo, item.cantidad);
    });

    const ticketGenerado = generarHTMLTicket({
        cliente,
        metodoPago,
        items,
        totales
    });

    ticketImprimible.innerHTML = ticketGenerado.html;
    contenedorTicket.className = 'ticket-visible';

    document.getElementById('input-cliente-php').value = cliente;
    document.getElementById('input-metodo-php').value = metodoPago;
    document.getElementById('input-total-php').value = totales.totalFinal.toFixed(2);
    document.getElementById('input-detalle-php').value = ticketGenerado.resumenTextoPlano;

    vaciarCarrito();
    renderizarCarrito();
    renderizarTablaProductos(buscadorProd.value);
});

btnImprimirTicket.addEventListener('click', () => {
    window.print();
});