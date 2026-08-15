import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';

import { ProductoStore } from '../../services/producto-store';
import { Producto } from '../../models/producto';
import { ModalBase } from '../modal-base/modal-base';
import { ErrorMessage } from '../error-message/error-message';

@Component({
  selector: 'app-confirmar-eliminar-modal',
  imports: [ModalBase, ErrorMessage],
  templateUrl: './confirmar-eliminar-modal.html',
  styleUrl: './confirmar-eliminar-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmarEliminarModal {
  protected readonly store = inject(ProductoStore);

  readonly producto = input.required<Producto>();
  readonly cerrar = output<void>();

  protected readonly error = signal<string | null>(null);

  protected confirmar(): void {
    this.error.set(null);

    this.store.eliminarProducto(
      this.producto().id,
      () => this.cerrar.emit(),
      (mensaje) => this.error.set(mensaje)
    );
  }
}
