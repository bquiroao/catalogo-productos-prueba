import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';

import { ProductoStore } from '../../services/producto-store';
import { Producto } from '../../models/producto';
import { Navbar } from '../../components/navbar/navbar';
import { Carrusel } from '../../components/carrusel/carrusel';
import { CategoriaFiltro } from '../../components/categoria-filtro/categoria-filtro';
import { Buscador } from '../../components/buscador/buscador';
import { ProductoGrid } from '../../components/producto-grid/producto-grid';
import { ProductoDetalleModal } from '../../components/producto-detalle-modal/producto-detalle-modal';
import { ProductoFormModal } from '../../components/producto-form-modal/producto-form-modal';
import { ConfirmarEliminarModal } from '../../components/confirmar-eliminar-modal/confirmar-eliminar-modal';

type ModalActivo = 'crear' | 'editar' | 'detalle' | 'eliminar' | null;

@Component({
  selector: 'app-inicio',
  imports: [
    Navbar,
    Carrusel,
    CategoriaFiltro,
    Buscador,
    ProductoGrid,
    ProductoDetalleModal,
    ProductoFormModal,
    ConfirmarEliminarModal
  ],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Inicio implements OnInit {
  protected readonly store = inject(ProductoStore);

  protected readonly modalActivo = signal<ModalActivo>(null);
  protected readonly productoSeleccionado = signal<Producto | null>(null);

  ngOnInit(): void {
    this.store.cargarProductos();
  }

  protected abrirCrear(): void {
    this.productoSeleccionado.set(null);
    this.modalActivo.set('crear');
  }

  protected abrirDetalle(producto: Producto): void {
    this.productoSeleccionado.set(producto);
    this.modalActivo.set('detalle');
  }

  protected abrirEditar(producto: Producto): void {
    this.productoSeleccionado.set(producto);
    this.modalActivo.set('editar');
  }

  protected abrirEliminar(producto: Producto): void {
    this.productoSeleccionado.set(producto);
    this.modalActivo.set('eliminar');
  }

  protected cerrarModal(): void {
    this.modalActivo.set(null);
    this.productoSeleccionado.set(null);
  }
}
