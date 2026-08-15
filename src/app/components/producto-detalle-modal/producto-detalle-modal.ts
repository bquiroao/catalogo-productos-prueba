import { ChangeDetectionStrategy, Component, OnInit, inject, input, output, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto';
import { ModalBase } from '../modal-base/modal-base';
import { Loader } from '../loader/loader';
import { ErrorMessage } from '../error-message/error-message';

@Component({
  selector: 'app-producto-detalle-modal',
  imports: [ModalBase, Loader, ErrorMessage, DecimalPipe],
  templateUrl: './producto-detalle-modal.html',
  styleUrl: './producto-detalle-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductoDetalleModal implements OnInit {
  private readonly productoService = inject(ProductoService);

  readonly productoId = input.required<number>();
  readonly cerrar = output<void>();

  protected readonly producto = signal<Producto | null>(null);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.productoService.obtenerProductoPorId(this.productoId()).subscribe({
      next: (producto) => {
        this.producto.set(producto);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el detalle del producto.');
        this.cargando.set(false);
      }
    });
  }
}
