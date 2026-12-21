import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
import { ESTADOS, PedidoApi } from '../../modelos/pedido';
import { ErpSidenav } from '../../componentes/erp-sidenav/erp-sidenav';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink, ErpSidenav],
  selector: 'app-mis-pedidos',
  styleUrl: './mis-pedidos.css',
  templateUrl: './mis-pedidos.html',
})
export class MisPedidos {
  private auth = inject(Auth);
  private pedidosSvc = inject(Pedidos);

  protected readonly estados = ESTADOS;
  readonly clienteId = signal<number | null>(null);
  readonly pedidos = signal<PedidoApi[]>([]);
  readonly filtro = signal<string>('todos');
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string>('');

  readonly visibles = computed(() =>
    this.filtro() === 'todos'
      ? this.pedidos()
      : this.pedidos().filter(p => p.estado === this.filtro())
  );

  readonly conteo = computed(() => {
    const c: Record<string, number> = {};
    for (const e of ESTADOS) c[e] = 0;
    for (const p of this.pedidos()) c[p.estado] = (c[p.estado] ?? 0) + 1;
    return c;
  });

  readonly totalGastado = computed(() =>
    this.pedidos()
      .filter(p => p.estado !== 'cancelado')
      .reduce((acc, p) => acc + Number(p.total), 0)
  );

  constructor() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.auth
      .perfil()
      .pipe(
        switchMap(perfil => {
          this.clienteId.set(perfil.id);
          return this.pedidosSvc.porCliente(perfil.id);
        })
      )
      .subscribe({
        next: lista => {
          this.pedidos.set(lista);
          this.cargando.set(false);
        },
        error: (e: HttpErrorResponse) => {
          this.error.set(e.error?.error ?? 'No se pudieron cargar tus pedidos');
          this.cargando.set(false);
        },
      });
  }
}
