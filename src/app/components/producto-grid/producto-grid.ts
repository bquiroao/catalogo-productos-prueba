import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';

import { ProductoStore } from '../../services/producto-store';
import { ProductoCard } from '../producto-card/producto-card';
import { Loader } from '../loader/loader';
import { ErrorMessage } from '../error-message/error-message';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-producto-grid',
  imports: [ProductoCard, Loader, ErrorMessage],
  templateUrl: './producto-grid.html',
  styleUrl: './producto-grid.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductoGrid {
  protected readonly store = inject(ProductoStore);

  readonly verDetalle = output<Producto>();
  readonly editar = output<Producto>();
  readonly eliminar = output<Producto>();
}
