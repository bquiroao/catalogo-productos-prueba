import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { Producto } from '../../models/producto';

@Component({
  selector: 'app-producto-card',
  imports: [DecimalPipe],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductoCard {
  readonly producto = input.required<Producto>();

  readonly verDetalle = output<Producto>();
  readonly editar = output<Producto>();
  readonly eliminar = output<Producto>();
}
