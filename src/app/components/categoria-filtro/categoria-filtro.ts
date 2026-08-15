import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ProductoStore } from '../../services/producto-store';

@Component({
  selector: 'app-categoria-filtro',
  imports: [],
  templateUrl: './categoria-filtro.html',
  styleUrl: './categoria-filtro.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoriaFiltro {
  protected readonly store = inject(ProductoStore);

  protected onSoloOfertaChange(evento: Event): void {
    const checkbox = evento.target as HTMLInputElement;
    this.store.alternarSoloOferta(checkbox.checked);
  }
}
