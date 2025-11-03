import { agregarStock, clasificarInventario, type Producto, type ReporteProducto, totalizarPorCategoria } from "./inventario";


export function prueba() {

    const inventario: Producto[] = [
        {
            id: 1,
            nombre: 'Teclado EPOMAKER',
            categoria: 'Electrónica',
            precio: 975.25,
            stock: 12
        },
        {
            id: 2,
            nombre: 'Camiseta Blanca',
            categoria: 'Textil',
            precio: 125.70,
            stock: 9
        },
        {
            id: 3,
            nombre: 'Libra de Queso',
            categoria: 'Alimentos',
            precio: 80,
            stock: 17
        },
        {
            id: 4,
            nombre: 'Redmi Buds 5 Pro ',
            categoria: 'Electrónica',
            precio: 1027.99,
            stock: 3
        }
    ];

    const productoClasificado: ReporteProducto = clasificarInventario(inventario[0]);
    console.log(productoClasificado);

    const stockRedmi: Producto = agregarStock(inventario[3], 7);
    console.log(`Modificando stock al producto ${inventario[3].nombre}`);
    console.log(`Stock anterior de ${inventario[3].nombre}: ${inventario[3].stock}`);
    console.log(`Nuevo stock de ${inventario[3].nombre}: ${stockRedmi.stock}`);

    const categoriaElectronica: string = totalizarPorCategoria(inventario, 'Electrónica').toFixed(2);
    console.log(`El valor total de la categoría de electrónica es: ${categoriaElectronica} `);

    const categoriaAlimentos: string = totalizarPorCategoria(inventario, 'Alimentos').toFixed(2);
    console.log(`El valor total de la categoría de alimentos es: ${categoriaAlimentos} `);

    const categoriaTextil: string = totalizarPorCategoria(inventario, 'Textil').toFixed(2);
    console.log(`El valor total de la categoría de textil es: ${categoriaTextil} `);

};