import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ProductoStore } from '../../services/producto-store';

@Component({
  selector: 'app-buscador',
  imports: [],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Buscador {
  protected readonly store = inject(ProductoStore);

  protected onBusquedaChange(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.store.establecerBusqueda(input.value);
  }
}
