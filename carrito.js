export const PORCENTAJE_IVA = 0.21;

let carrito = [];

export function obtenerCarrito() {
    return carrito;
}

export function agregarAlCarrito(producto) {
    if (!producto || producto.stock <= 0) {
        return { ok: false, mensaje: 'No hay stock disponible de este producto.' };
    }

    const itemEnCarrito = carrito.find(item => item.codigo === producto.codigo);

    if (itemEnCarrito) {
        if (itemEnCarrito.cantidad + 1 > producto.stock) {
            return { ok: false, mensaje: `Stock máximo alcanzado (${producto.stock} unid.).` };
        }
        itemEnCarrito.cantidad += 1;
    } else {
        carrito.push({
            codigo: producto.codigo,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    return { ok: true, mensaje: 'Producto agregado al carrito.' };
}

export function quitarDelCarrito(codigo) {
    carrito = carrito.filter(item => item.codigo !== codigo);
}

export function vaciarCarrito() {
    carrito = [];
}

export function calcularTotales(metodoPago) {
    let subtotal = 0;

    carrito.forEach(item => {
        subtotal += item.precio * item.cantidad;
    });

    let tasaAjuste = 0;
    let descripcionAjuste = 'Sin ajuste (0%)';

    switch (metodoPago) {
        case 'efectivo':
            tasaAjuste = -0.10;
            descripcionAjuste = 'Descuento Efectivo (-10%)';
            break;
        case 'transferencia':
            tasaAjuste = -0.05;
            descripcionAjuste = 'Descuento Transferencia (-5%)';
            break;
        case 'credito':
            tasaAjuste = 0.15;
            descripcionAjuste = 'Recargo Crédito (+15%)';
            break;
        case 'debito':
        default:
            tasaAjuste = 0;
            descripcionAjuste = 'Débito (0%)';
            break;
    }

    const montoAjuste = subtotal * tasaAjuste;
    const baseImponible = subtotal + montoAjuste;
    const montoIva = baseImponible * PORCENTAJE_IVA;
    const totalFinal = baseImponible + montoIva;

    return {
        subtotal,
        montoAjuste,
        descripcionAjuste,
        montoIva,
        totalFinal
    };
}