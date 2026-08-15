import { Injectable, computed, inject, signal } from '@angular/core';

import { ProductoService } from './producto';
import { Producto } from '../models/producto';
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root'
})
export class ProductoStore {
  private readonly productoService = inject(ProductoService);

  private readonly productos = signal<Producto[]>([]);
  readonly cargando = signal(false);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);

  readonly busqueda = signal('');
  readonly categoriaId = signal<number | null>(null);
  readonly soloOferta = signal(false);

  readonly categorias = computed<Categoria[]>(() => {
    const vistas = new Map<number, string>();

    for (const producto of this.productos()) {
      if (!vistas.has(producto.categoriaId)) {
        vistas.set(producto.categoriaId, producto.categoriaNombre);
      }
    }

    return Array.from(vistas, ([id, nombre]) => ({ id, nombre }));
  });

  readonly productosFiltrados = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    const categoriaSeleccionada = this.categoriaId();
    const soloOferta = this.soloOferta();

    return this.productos().filter((producto) =>
      (!termino || producto.nombre.toLowerCase().includes(termino)) &&
      (categoriaSeleccionada === null || producto.categoriaId === categoriaSeleccionada) &&
      (!soloOferta || producto.enOferta)
    );
  });

  readonly siguienteId = computed(() => {
    const ids = this.productos().map((producto) => producto.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  });

  cargarProductos(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.productoService.obtenerProductos().subscribe({
      next: (productos) => {
        this.productos.set(productos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      }
    });
  }

  crearProducto(producto: Producto, onExito: () => void, onError: (mensaje: string) => void): void {
    this.guardando.set(true);

    this.productoService.crearProducto(producto).subscribe({
      next: (creado) => {
        this.productos.update((lista) => [...lista, creado]);
        this.guardando.set(false);
        onExito();
      },
      error: () => {
        this.guardando.set(false);
        onError('No se pudo crear el producto.');
      }
    });
  }

  actualizarProducto(
    id: number,
    producto: Producto,
    onExito: () => void,
    onError: (mensaje: string) => void
  ): void {
    this.guardando.set(true);

    this.productoService.actualizarProducto(id, producto).subscribe({
      next: (actualizado) => {
        this.productos.update((lista) =>
          lista.map((item) => (item.id === id ? actualizado : item))
        );
        this.guardando.set(false);
        onExito();
      },
      error: () => {
        this.guardando.set(false);
        onError('No se pudo actualizar el producto.');
      }
    });
  }

  eliminarProducto(id: number, onExito: () => void, onError: (mensaje: string) => void): void {
    this.guardando.set(true);

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.productos.update((lista) => lista.filter((item) => item.id !== id));
        this.guardando.set(false);
        onExito();
      },
      error: () => {
        this.guardando.set(false);
        onError('No se pudo eliminar el producto.');
      }
    });
  }

  establecerBusqueda(valor: string): void {
    this.busqueda.set(valor);
  }

  establecerCategoria(id: number | null): void {
    this.categoriaId.set(id);
  }

  alternarSoloOferta(valor: boolean): void {
    this.soloOferta.set(valor);
  }
}
