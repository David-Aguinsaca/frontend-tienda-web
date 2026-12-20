import { Component,inject,signal,computed } from '@angular/core';
import { Auth } from '../../servicios/auth';
import { Perfil } from '../../modelos/auth';
import { HttpErrorResponse } from '@angular/common/http';
import { Pedidos } from '../../servicios/pedidos';
import { Router } from '@angular/router';
import { PedidoApi } from '../../modelos/pedido';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ErpSidenav } from '../../componentes/erp-sidenav/erp-sidenav';
@Component({
  imports: [RouterLink, CurrencyPipe, DatePipe, ErpSidenav],
  selector: 'app-mi-cuenta',
  styleUrl: './mi-cuenta.css',
  templateUrl: './mi-cuenta.html',
})
export class MiCuenta {
 private auth = inject(Auth);
  private pedidos = inject(Pedidos);
  private router = inject(Router);

  readonly perfil = signal<Perfil | null>(null);
  readonly misPedidos = signal<PedidoApi[]>([]);
  readonly error = signal('');

  // Iniciales para el avatar: "Joel Caza" -> "JC"
  readonly iniciales = computed(() => (this.perfil()?.nombre ?? '')
    .split(' ').filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join(''));

  // Lo gastado: todo menos lo cancelado
  readonly gastado = computed(() => this.misPedidos()
    .filter(p => p.estado !== 'cancelado')
    .reduce((suma, p) => suma + Number(p.total), 0));

  constructor() {
    // GET /auth/perfil -> { id, nombre, email, rol, creado_en }
    this.auth.perfil().subscribe({
      next: datos => this.perfil.set(datos),
      error: (e: HttpErrorResponse) =>
        this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });

    // GET /pedidos -> solo los pedidos de quien inició sesión
    this.pedidos.misPedidos().subscribe({
      next: lista => this.misPedidos.set(lista),
    });
  }

  salir() {
    this.auth.salir();
    this.router.navigate(['/login']);
  }
}