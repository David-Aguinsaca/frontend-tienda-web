import { Component,inject,signal,computed } from '@angular/core';
import { Admin } from '../../servicios/admin';
import { ESTADOS, PedidoAdmin } from '../../modelos/pedido';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
@Component({
  imports: [DatePipe , RouterLink, RouterLinkActive,CurrencyPipe],
  selector: 'app-admin-pedidos',
  styleUrl: './admin-pedidos.css',
  templateUrl: './admin-pedidos.html',
})
export class AdminPedidos {
  private admin = inject(Admin);

  protected readonly estados = ESTADOS;
  readonly pedidos = signal<PedidoAdmin[]>([]);
  readonly filtro = signal('todos');
  readonly error = signal('');
  readonly exito = signal('');

  // computed: la tabla se filtra sola cuando cambia filtro() o pedidos()
  readonly visibles = computed(() =>
    this.filtro() === 'todos'
      ? this.pedidos()
      : this.pedidos().filter(p => p.estado === this.filtro()));

  // Cuántos pedidos hay en cada estado (para los botones del filtro)
  readonly conteo = computed(() => {
    const c: Record<string, number> = {};
    for (const e of ESTADOS) c[e] = 0;
    for (const p of this.pedidos()) c[p.estado] = (c[p.estado] ?? 0) + 1;
    return c;
  });

  // Lo vendido: todo menos los cancelados
  readonly vendido = computed(() => this.pedidos()
    .filter(p => p.estado !== 'cancelado')
    .reduce((suma, p) => suma + Number(p.total), 0));

  constructor() {
    this.cargar();
  }

  cargar() {
    this.error.set('');
    this.admin.todosLosPedidos().subscribe({
      next: lista => this.pedidos.set(lista),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }

  cambiar(p: PedidoAdmin, estado: string) {
    this.error.set('');
    this.exito.set('');
    this.admin.cambiarEstado(p.id, estado).subscribe({
      // Reemplazamos SOLO ese pedido con lo que respondió la API
      next: nuevo => {
        this.pedidos.update(lista => lista.map(x =>
          x.id === p.id ? { ...x, estado: nuevo.estado, entregado_en: nuevo.entregado_en } : x));
        this.exito.set(`Pedido #${p.id}: ${nuevo.estado}`);
      },
      error: (e: HttpErrorResponse) => {
        this.cargar();   // el <select> vuelve a mostrar el estado real
        this.error.set(e.error?.error ?? 'No se pudo cambiar el estado');
      },
    });
  }
}
