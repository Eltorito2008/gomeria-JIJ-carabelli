export const NOMBRE_COMERCIO = 'GOMERÍA "EL AGUANTE"';
export const CUIT_COMERCIO = '30-71458923-9';
export const DIRECCION_COMERCIO = 'Av. Mitre 450 - Coronel Brandsen, Bs. As.';

export function generarHTMLTicket(datosVenta) {
    const numeroTicket = Math.floor(100000 + Math.random() * 900000);
    const fechaHora = new Date().toLocaleString('es-AR');

    let filasItemsHTML = '';
    let resumenTextoPlano = '';

    datosVenta.items.forEach(item => {
        const sub = item.precio * item.cantidad;
        filasItemsHTML += `
            <div class="ticket-item">
                <span>${item.cantidad}x ${item.nombre}</span>
                <span>$${sub.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
            </div>
        `;
        resumenTextoPlano += `${item.cantidad}x ${item.nombre} ($${sub.toFixed(2)}) | `;
    });

    const html = `
        <h4>${NOMBRE_COMERCIO}</h4>
        <p style="text-align:center; font-size:0.78rem;">${DIRECCION_COMERCIO}</p>
        <p style="text-align:center; font-size:0.78rem;">CUIT: ${CUIT_COMERCIO} - IVA Resp. Inscripto</p>
        <div class="ticket-linea"></div>
        <p><strong>TICKET N°:</strong> 0001-${numeroTicket}</p>
        <p><strong>FECHA:</strong> ${fechaHora}</p>
        <p><strong>CLIENTE/VEHÍCULO:</strong> ${datosVenta.cliente}</p>
        <p><strong>FORMA DE PAGO:</strong> ${datosVenta.metodoPago.toUpperCase()}</p>
        <div class="ticket-linea"></div>
        ${filasItemsHTML}
        <div class="ticket-linea"></div>
        <div class="ticket-item">
            <span>SUBTOTAL:</span>
            <span>$${datosVenta.totales.subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="ticket-item">
            <span>${datosVenta.totales.descripcionAjuste}:</span>
            <span>$${datosVenta.totales.montoAjuste.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="ticket-item">
            <span>IVA (21%):</span>
            <span>$${datosVenta.totales.montoIva.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="ticket-linea"></div>
        <div class="ticket-item" style="font-size:1.05rem; font-weight:bold;">
            <span>TOTAL ABONADO:</span>
            <span>$${datosVenta.totales.totalFinal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="ticket-linea"></div>
        <p style="text-align:center; margin-top:8px;">¡GRACIAS POR CONFIAR EN NUESTRO TALLER!</p>
        <p style="text-align:center; font-size:0.75rem;">Conserve este comprobante por garantía de alineación y neumáticos.</p>
    `;

    return {
        html,
        numeroTicket,
        resumenTextoPlano
    };
}