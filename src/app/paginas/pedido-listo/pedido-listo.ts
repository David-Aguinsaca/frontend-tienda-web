import { Component, inject, OnInit, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Pedidos } from '../../servicios/pedidos';
import { PedidoApi, RespuestaQR } from '../../modelos/pedido';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  imports: [CurrencyPipe,RouterLink,DatePipe],
  selector: 'app-pedido-listo',
  styleUrl: './pedido-listo.css',
  templateUrl: './pedido-listo.html',
})
export class PedidoListo implements OnInit {
  private pedidos = inject(Pedidos);

  id = input.required<string>();

  readonly pedido = signal<PedidoApi | null>(null);
  readonly qr = signal<RespuestaQR | null>(null);
  readonly errorPedido = signal('');
  readonly errorQr = signal('');

  ngOnInit(): void {
    this.cargarPedido();
    this.cargarQr();
  }

  cargarPedido() {
    this.errorPedido.set('');
    this.pedido.set(null);
    this.pedidos.obtener(Number(this.id())).subscribe({
      next: datos => this.pedido.set(datos),
      error: (e: HttpErrorResponse) =>
        this.errorPedido.set(e.error?.error ?? 'No se pudo cargar el pedido. Revisa tu conexión.'),
    });
  }

  cargarQr() {
    this.errorQr.set('');
    this.qr.set(null);
    this.pedidos.qr(Number(this.id())).subscribe({
      next: datos => this.qr.set(datos),
      error: () => this.errorQr.set('No se pudo cargar el código QR. Inténtalo de nuevo.'),
    });
  }

  imagenQrFallida() {
    this.errorQr.set('No se pudo mostrar el código QR. Inténtalo de nuevo.');
  }
}
