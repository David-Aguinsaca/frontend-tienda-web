import { Component,inject,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Admin } from '../../servicios/admin';
import { PedidoVerificado } from '../../modelos/pedido';
import { HttpErrorResponse } from '@angular/common/http';
import { ErpSidenav } from '../../componentes/erp-sidenav/erp-sidenav';
const ENTREGABLES = ['pendiente', 'pagado', 'enviado'];

@Component({
  imports: [FormsModule, CurrencyPipe, DatePipe, ErpSidenav],
  selector: 'app-entregar',
  styleUrl: './entregar.css',
  templateUrl: './entregar.html',
})
export class Entregar {
  private admin = inject(Admin);

  texto = '';                                  // lo que pega el admin (ngModel)
  readonly codigo = signal('');
  readonly pedido = signal<PedidoVerificado | null>(null);
  readonly error = signal('');
  readonly exito = signal('');

  // El QR guarda una URL: .../pedidos/verificar/<UUID>. Nos quedamos con el final.
  static extraerCodigo(texto: string) {
    return texto.trim().split('/').filter(Boolean).pop() ?? '';
  }

  puedeEntregar(p: PedidoVerificado) {
    return ENTREGABLES.includes(p.estado);
  }

  buscar() {
    this.error.set('');
    this.exito.set('');
    this.pedido.set(null);
    this.codigo.set(Entregar.extraerCodigo(this.texto));

    this.admin.verificar(this.codigo()).subscribe({
      next: p => this.pedido.set(p),
      error: (e: HttpErrorResponse) =>          // 400 código mal escrito, 404 no existe
        this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }

  entregar() {
    this.error.set('');
    this.admin.entregar(this.codigo()).subscribe({
      next: r => {
        this.exito.set(`${r.mensaje} (#${r.pedido.id})`);
        this.pedido.update(p => p && { ...p, estado: r.pedido.estado, entregado_en: r.pedido.entregado_en });
      },
      error: (e: HttpErrorResponse) =>          // 409: ya estaba entregado o cancelado
        this.error.set(e.error?.error ?? 'No se pudo entregar'),
    });
  }
}