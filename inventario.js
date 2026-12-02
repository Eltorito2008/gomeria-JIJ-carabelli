export const CLAVE_STORAGE_STOCK = 'gomeria_el_aguante_stock_v1';

const catalogoInicial = [
    { codigo: 'NEU-175-65', nombre: 'Cubierta Pirelli P400 175/65 R14', categoria: 'Neumáticos', marca: 'Pirelli', precio: 92000, stock: 8 },
    { codigo: 'NEU-185-60', nombre: 'Cubierta Fate Sentiva 185/60 R15', categoria: 'Neumáticos', marca: 'Fate', precio: 105000, stock: 6 },
    { codigo: 'NEU-205-55', nombre: 'Cubierta Bridgestone Turanza 205/55 R16', categoria: 'Neumáticos', marca: 'Bridgestone', precio: 148000, stock: 4 },
    { codigo: 'SER-PAR-01', nombre: 'Parche Vulcanizado + Balanceo', categoria: 'Servicios', marca: 'Taller', precio: 8500, stock: 50 },
    { codigo: 'SER-ALI-02', nombre: 'Alineación y Balanceo Completo', categoria: 'Servicios', marca: 'Taller', precio: 24000, stock: 30 },
    { codigo: 'INS-VAL-01', nombre: 'Válvula Tubeless Cromada', categoria: 'Cámaras y Válvulas', marca: 'Generica', precio: 3200, stock: 25 }
];

let inventario = [];

export function inicializarInventario() {
    const guardado = localStorage.getItem(CLAVE_STORAGE_STOCK);
    if (guardado) {
        inventario = JSON.parse(guardado);
    } else {
        inventario = [...catalogoInicial];
        guardarInventario();
    }
    return inventario;
}

export function guardarInventario() {
    localStorage.setItem(CLAVE_STORAGE_STOCK, JSON.stringify(inventario));
}

export function obtenerProductos(filtro = '') {
    const termino = filtro.trim().toLowerCase();
    if (termino === '') {
        return inventario;
    }
    let resultados = [];
    for (let i = 0; i < inventario.length; i++) {
        const prod = inventario[i];
        if (
            prod.codigo.toLowerCase().includes(termino) ||
            prod.nombre.toLowerCase().includes(termino) ||
            prod.marca.toLowerCase().includes(termino) ||
            prod.categoria.toLowerCase().includes(termino)
        ) {
            resultados.push(prod);
        }
    }
    return resultados;
}

export function agregarOSumarStock(nuevoProducto) {
    const codigoNormalizado = nuevoProducto.codigo.trim().toUpperCase();
    let indiceExistente = -1;

    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo.toUpperCase() === codigoNormalizado) {
            indiceExistente = i;
            break;
        }
    }

    if (indiceExistente !== -1) {
        inventario[indiceExistente].stock += Number(nuevoProducto.stock);
        inventario[indiceExistente].precio = Number(nuevoProducto.precio);
        guardarInventario();
        return {
            accion: 'sumado',
            producto: inventario[indiceExistente]
        };
    } else {
        const productoCreado = {
            codigo: codigoNormalizado,
            nombre: nuevoProducto.nombre.trim(),
            categoria: nuevoProducto.categoria,
            marca: nuevoProducto.marca.trim(),
            precio: Number(nuevoProducto.precio),
            stock: Number(nuevoProducto.stock)
        };
        inventario.push(productoCreado);
        guardarInventario();
        return {
            accion: 'creado',
            producto: productoCreado
        };
    }
}

export function descontarStock(codigo, cantidadVendida) {
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === codigo) {
            inventario[i].stock -= cantidadVendida;
            if (inventario[i].stock < 0) {
                inventario[i].stock = 0;
            }
            break;
        }
    }
    guardarInventario();
}

export function buscarProductoPorCodigo(codigo) {
    return inventario.find(item => item.codigo === codigo) || null;
}