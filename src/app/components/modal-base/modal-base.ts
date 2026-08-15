import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  input,
  output,
  viewChild
} from '@angular/core';

let contadorModales = 0;

const SELECTOR_FOCOSABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-modal-base',
  imports: [],
  templateUrl: './modal-base.html',
  styleUrl: './modal-base.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(keydown.escape)': 'cerrar.emit()',
    '(keydown.tab)': 'onTab($event)'
  }
})
export class ModalBase implements OnDestroy {
  readonly titulo = input.required<string>();
  readonly cerrar = output<void>();

  protected readonly tituloId = `modal-titulo-${contadorModales++}`;

  private readonly dialogo = viewChild.required<ElementRef<HTMLElement>>('dialogo');
  private elementoPrevio: HTMLElement | null = null;

  constructor() {
    afterNextRender(() => {
      this.elementoPrevio = document.activeElement as HTMLElement;
      this.dialogo().nativeElement.focus();
    });
  }

  protected onTab(evento: Event): void {
    const eventoTeclado = evento as KeyboardEvent;
    const focosables = this.dialogo().nativeElement.querySelectorAll<HTMLElement>(SELECTOR_FOCOSABLES);
    if (focosables.length === 0) {
      return;
    }

    const primero = focosables[0];
    const ultimo = focosables[focosables.length - 1];

    if (eventoTeclado.shiftKey && document.activeElement === primero) {
      eventoTeclado.preventDefault();
      ultimo.focus();
    } else if (!eventoTeclado.shiftKey && document.activeElement === ultimo) {
      eventoTeclado.preventDefault();
      primero.focus();
    }
  }

  ngOnDestroy(): void {
    this.elementoPrevio?.focus();
  }
}
