export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  enOferta: boolean;
  precioOferta: number;
  imagen: string;
  categoriaId: number;
  categoriaNombre: string;
}