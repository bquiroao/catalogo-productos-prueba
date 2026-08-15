import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProductoStore } from '../../services/producto-store';
import { Producto } from '../../models/producto';
import { ModalBase } from '../modal-base/modal-base';
import { ErrorMessage } from '../error-message/error-message';

@Component({
  selector: 'app-producto-form-modal',
  imports: [ReactiveFormsModule, ModalBase, ErrorMessage],
  templateUrl: './producto-form-modal.html',
  styleUrl: './producto-form-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductoFormModal {
  protected readonly store = inject(ProductoStore);

  readonly producto = input<Producto | null>(null);
  readonly cerrar = output<void>();

  protected readonly guardarError = signal<string | null>(null);
  protected readonly categorias = this.store.categorias;

  protected readonly form = new FormGroup({
    id: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    descripcion: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    precio: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0.01)] }),
    enOferta: new FormControl(false, { nonNullable: true }),
    precioOferta: new FormControl(0, { nonNullable: true, validators: [Validators.min(0)] }),
    imagen: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    categoriaSeleccion: new FormControl('nueva', { nonNullable: true }),
    categoriaId: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    categoriaNombre: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  constructor() {
    effect(() => {
      const producto = this.producto();

      if (producto) {
        this.form.reset({
          id: producto.id,
          nombre: producto.nombre,
          descripcion: producto.descripcion,
          precio: producto.precio,
          enOferta: producto.enOferta,
          precioOferta: producto.precioOferta,
          imagen: producto.imagen,
          categoriaSeleccion: String(producto.categoriaId),
          categoriaId: producto.categoriaId,
          categoriaNombre: producto.categoriaNombre
        });
        this.form.controls.id.disable();
      } else {
        const primeraCategoria = this.categorias()[0] ?? null;

        this.form.reset({
          id: this.store.siguienteId(),
          nombre: '',
          descripcion: '',
          precio: 0,
          enOferta: false,
          precioOferta: 0,
          imagen: '',
          categoriaSeleccion: primeraCategoria ? String(primeraCategoria.id) : 'nueva',
          categoriaId: primeraCategoria?.id ?? 0,
          categoriaNombre: primeraCategoria?.nombre ?? ''
        });
        this.form.controls.id.enable();
      }

      this.sincronizarCategoria(this.form.controls.categoriaSeleccion.value);
    });

    this.form.controls.categoriaSeleccion.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((seleccion) => this.sincronizarCategoria(seleccion));
  }

  private sincronizarCategoria(seleccion: string): void {
    if (seleccion === 'nueva') {
      this.form.controls.categoriaId.enable({ emitEvent: false });
      this.form.controls.categoriaNombre.enable({ emitEvent: false });
      return;
    }

    const categoria = this.categorias().find((item) => item.id === Number(seleccion));
    if (categoria) {
      this.form.patchValue(
        { categoriaId: categoria.id, categoriaNombre: categoria.nombre },
        { emitEvent: false }
      );
    }
    this.form.controls.categoriaId.disable({ emitEvent: false });
    this.form.controls.categoriaNombre.disable({ emitEvent: false });
  }

  protected guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardarError.set(null);
    const valores = this.form.getRawValue();

    const producto: Producto = {
      id: valores.id,
      nombre: valores.nombre,
      descripcion: valores.descripcion,
      precio: valores.precio,
      enOferta: valores.enOferta,
      precioOferta: valores.precioOferta,
      imagen: valores.imagen,
      categoriaId: valores.categoriaId,
      categoriaNombre: valores.categoriaNombre
    };

    if (this.producto()) {
      this.store.actualizarProducto(
        producto.id,
        producto,
        () => this.cerrar.emit(),
        (mensaje) => this.guardarError.set(mensaje)
      );
    } else {
      this.store.crearProducto(
        producto,
        () => this.cerrar.emit(),
        (mensaje) => this.guardarError.set(mensaje)
      );
    }
  }
}
