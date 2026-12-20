import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Admin } from '../../servicios/admin';
import { Tienda } from '../../servicios/tienda';
import { Categoria, Producto } from '../../modelos/producto';
import { ErpSidenav } from '../../componentes/erp-sidenav/erp-sidenav';

@Component({
  imports: [FormsModule, CurrencyPipe, ErpSidenav],
  selector: 'app-adminproductos',
  styleUrl: './adminproductos.css',
  templateUrl: './adminproductos.html',
})
export class AdminProductos {
  private admin = inject(Admin);
  protected tienda = inject(Tienda);
  private dialogRef = viewChild<ElementRef<HTMLDialogElement>>('productoDialog');

  nombre = '';
  precio: number | null = null;
  stock: number | null = null;
  categoriaId: number | null = null;
  imagenUrl = '';

  readonly categorias = signal<Categoria[]>([]);
  readonly guardando = signal(false);
  readonly editandoId = signal<number | null>(null);
  readonly exito = signal('');
  readonly error = signal('');
  readonly errorModal = signal('');

  readonly busqueda = signal('');
  readonly filtroCategoria = signal<string>('todas');

  readonly productosFiltrados = computed(() => {
    const q = this.busqueda().trim().toLowerCase();
    const cat = this.filtroCategoria();
    return this.tienda.productos().filter(p => {
      const okCat = cat === 'todas' || p.categoria === cat;
      const okQ = !q || p.nombre.toLowerCase().includes(q) || String(p.id).includes(q);
      return okCat && okQ;
    });
  });

  readonly valorInventario = computed(() =>
    this.tienda.productos().reduce((acc, p) => acc + p.precio * p.stock, 0)
  );

  readonly stockBajo = computed(() =>
    this.tienda.productos().filter(p => p.stock < 5).length
  );

  constructor() {
    this.admin.categorias().subscribe({
      next: lista => this.categorias.set(lista),
      error: () => this.error.set('No se pudieron cargar las categorías'),
    });
  }

  abrirNuevo(form: NgForm) {
    this.editandoId.set(null);
    this.errorModal.set('');
    form.resetForm({
      nombre: '',
      precio: null,
      stock: null,
      categoria: null,
      imagenUrl: '',
    });
    this.dialogRef()?.nativeElement.showModal();
  }

  editar(p: Producto) {
    this.editandoId.set(p.id);
    this.nombre = p.nombre;
    this.precio = p.precio;
    this.stock = p.stock;
    this.categoriaId = this.categorias().find(c => c.nombre === p.categoria)?.id ?? null;
    this.imagenUrl = p.imagen ?? '';
    this.exito.set('');
    this.error.set('');
    this.errorModal.set('');
    this.dialogRef()?.nativeElement.showModal();
  }

  cerrarModal(form: NgForm) {
    this.dialogRef()?.nativeElement.close();
    this.editandoId.set(null);
    this.errorModal.set('');
    form.resetForm();
  }

  onDialogCancel() {
    this.editandoId.set(null);
    this.errorModal.set('');
  }

  guardar(form: NgForm) {
    this.exito.set('');
    this.error.set('');
    this.errorModal.set('');
    this.guardando.set(true);

    const datos = {
      nombre: this.nombre.trim(),
      precio: Number(this.precio),
      stock: Number(this.stock),
      categoria_id: Number(this.categoriaId),
      imagen_url: this.imagenUrl.trim() || null,
    };

    const id = this.editandoId();
    const peticion = id
      ? this.admin.actualizarProducto(id, datos)
      : this.admin.crearProducto(datos);

    peticion.subscribe({
      next: () => {
        this.exito.set(id ? `Producto "${datos.nombre}" actualizado.` : `Producto "${datos.nombre}" creado.`);
        this.guardando.set(false);
        this.cerrarModal(form);
        this.tienda.cargarProductos();
      },
      error: (e: HttpErrorResponse) => {
        this.errorModal.set(e.error?.error ?? 'No hay conexión con la API');
        this.guardando.set(false);
      },
    });
  }

  desactivar(p: Producto) {
    if (!confirm(`¿Desactivar "${p.nombre}"? Dejará de mostrarse en el catálogo.`)) return;
    this.exito.set('');
    this.error.set('');
    this.admin.desactivarProducto(p.id).subscribe({
      next: () => {
        this.exito.set(`"${p.nombre}" se desactivó correctamente.`);
        if (this.editandoId() === p.id) this.editandoId.set(null);
        this.tienda.cargarProductos();
      },
      error: (e: HttpErrorResponse) =>
        this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }
}
