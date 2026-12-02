<?php
$cliente = isset($_POST['cliente_php']) ? htmlspecialchars($_POST['cliente_php']) : 'Consumidor Final';
$metodo = isset($_POST['metodo_php']) ? htmlspecialchars($_POST['metodo_php']) : 'No especificado';
$total = isset($_POST['total_php']) ? floatval($_POST['total_php']) : 0;
$detalle = isset($_POST['detalle_php']) ? htmlspecialchars($_POST['detalle_php']) : 'Sin detalle';
$fechaRegistro = date('d/m/Y H:i:s');
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Comprobante PHP - Gomería El Aguante</title>
    <style>
        body { font-family: Arial, sans-serif; background: #121417; color: #f1f5f9; padding: 30px; }
        .caja { max-width: 600px; margin: auto; background: #242931; border-top: 4px solid #ff6b00; padding: 25px; border-radius: 8px; }
        h2 { color: #f5b700; }
        .dato { margin: 10px 0; padding: 8px; background: #121417; border-radius: 4px; }
        .error { color: #f87171; font-weight: bold; }
        .ok { color: #4ade80; font-weight: bold; }
    </style>
</head>
<body>
    <div class="caja">
        <h2>Registro de Venta en Servidor - Gomería "El Aguante"</h2>
        <?php
        if ($total > 0 && !empty($detalle)) {
            echo "<p class='ok'>✔ Venta validada y procesada correctamente por PHP.</p>";
            echo "<div class='dato'><strong>Fecha de registro:</strong> $fechaRegistro</div>";
            echo "<div class='dato'><strong>Cliente / Patente:</strong> $cliente</div>";
            echo "<div class='dato'><strong>Método de Pago:</strong> " . strtoupper($metodo) . "</div>";
            echo "<div class='dato'><strong>Detalle de Productos:</strong> $detalle</div>";
            echo "<div class='dato'><strong>Total Facturado (c/IVA):</strong> $" . number_format($total, 2, ',', '.') . "</div>";
        } else {
            echo "<p class='error'>✖ Error: No se recibieron datos válidos de la venta.</p>";
        }
        ?>
        <br>
        <button onclick="window.close()" style="padding:10px 16px; background:#ff6b00; color:#fff; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">Cerrar Pestaña</button>
    </div>
</body>
</html>