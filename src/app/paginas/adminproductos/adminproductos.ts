import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Admin } from '../../servicios/admin';
import { Tienda } from '../../servicios/tienda';
import { Categoria, Producto } from '../../modelos/producto';

@Component({
  imports: [FormsModule, CurrencyPipe],
  selector: 'app-adminproductos',
  styleUrl: './adminproductos.css',
  templateUrl: './adminproductos.html',
})
export class AdminProductos {
  private admin = inject(Admin);
  protected tienda = inject(Tienda);

  // Lo que escribe el admin (ngModel, igual que el login)
  nombre = '';
  precio: number | null = null;
  stock: number | null = null;
  categoriaId: number | null = null;
  imagenUrl = '';                          // el campo nuevo


  readonly categorias = signal<Categoria[]>([]);
  readonly guardando = signal(false);
  // Lo que se muestra en la página
  readonly editandoId = signal<number | null>(null);
  readonly exito = signal('');
  readonly error = signal('');

  constructor() {
    this.admin.categorias().subscribe({
      next: lista => this.categorias.set(lista),
      error: () => this.error.set('No se pudieron cargar las categorías'),
    });
  }

  guardar(form: NgForm) {
    this.exito.set('');
    this.error.set('');
    this.guardando.set(true);
    const datos = {
      nombre: this.nombre.trim(),
      precio: Number(this.precio),
      stock: Number(this.stock),
      categoria_id: Number(this.categoriaId),
      imagen_url: this.imagenUrl.trim() || null,

    };
    const id = this.editandoId();
    // El mismo formulario: con id → PUT, sin id → POST
    const peticion = id
      ? this.admin.actualizarProducto(id, datos)
      : this.admin.crearProducto(datos);

    peticion.subscribe({
      next: () => {
        this.exito.set(id ? `Se actualizó "${datos.nombre}"` : `Se creó "${datos.nombre}"`);
        this.editandoId.set(null);
        form.resetForm();
        this.tienda.cargarProductos();   // el catálogo muestra el cambio
        this.guardando.set(false);
      },
      error: (e: HttpErrorResponse) => {   // 400, 401, 403, 404...
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.guardando.set(false);
      },
    });
  }

  editar(p: Producto) {
    this.editandoId.set(p.id);
    this.nombre = p.nombre;
    this.precio = p.precio;
    this.stock = p.stock;
    // La lista trae el NOMBRE de la categoría; el select necesita su id
    this.categoriaId = this.categorias()
      .find(c => c.nombre === p.categoria)?.id ?? null;
    this.imagenUrl = p.imagen ?? '';
    this.exito.set('');
    this.error.set('');
  }
  cancelar(form: NgForm) {
    this.editandoId.set(null);
    form.resetForm();
  }
  desactivar(p: Producto) {
    if (!confirm(`¿Esta seguro de desactivar "${p.nombre}"? Este ya no se verá en el catálogo.`)) return;
    this.exito.set('');
    this.error.set('');
    this.admin.desactivarProducto(p.id).subscribe({
      next: () => {
        this.exito.set(`"${p.nombre}" se desactivó`);
        if (this.editandoId() === p.id) this.editandoId.set(null);
        this.tienda.cargarProductos();   // ya no viene en GET /productos
      },
      error: (e: HttpErrorResponse) =>
        this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }
}
