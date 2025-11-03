type EstadoInventario = 'Disponible' | 'Bajo Stock' | 'Agotado';

export interface Producto {
    id: number;
    nombre: string;
    categoria: 'Electrónica' | 'Alimentos' | 'Textil';
    precio: number;
    stock: number;
    proveedor?: string;
};

export interface ReporteProducto {
    producto: Producto;
    estado: EstadoInventario;
};

export function clasificarInventario(producto: Producto): ReporteProducto {

    let estado: EstadoInventario;

    if (producto.stock === 0) {
        estado = 'Agotado';
    } else if (producto.stock <= 5) {
        estado = 'Bajo Stock';
    } else {
        estado = 'Disponible';
    };

    const obj: ReporteProducto = {
        producto: producto,
        estado: estado
    };

    return obj;

};

export function agregarStock(inventario: Producto, cantidad: number): Producto {

    const obj: Producto = {
        ...inventario,
        stock: cantidad
    }

    return obj;
};

export const totalizarPorCategoria = (inventario: Producto[], categoria: 'Electrónica' | 'Alimentos' | 'Textil'): number => {
    
    const total = inventario.reduce((acumulador, elemento) => {
        return acumulador + (elemento.categoria === categoria ? elemento.stock * elemento.precio : 0)
    }, 0);

    return total;

};