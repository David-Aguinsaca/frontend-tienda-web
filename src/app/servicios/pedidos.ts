import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ItemPedido, PedidoApi } from "../modelos/pedido";
import { RespuestaQR } from "../modelos/pedido";
import { APP_URL } from "../config";


@Injectable({ providedIn: 'root' })
export class Pedidos {
  private http = inject(HttpClient);

  // POST /pedidos -> 201 con { ...pedido, detalle }
  crear(items: ItemPedido[]) {
    return this.http.post<PedidoApi>(`${APP_URL}/pedidos`, { items });
  }

  // GET /pedidos/:id -> cabecera + detalle (solo si el pedido es mío)
  obtener(id: number) {
    return this.http.get<PedidoApi>(`${APP_URL}/pedidos/${id}`);
  }

  // GET /pedidos/:id/qr -> la imagen del QR que generó el backend
  qr(id: number) {
    return this.http.get<RespuestaQR>(`${APP_URL}/pedidos/${id}/qr`);
  }

  misPedidos() {
    return this.http.get<PedidoApi[]>(`${APP_URL}/pedidos`);
  }

  // GET /pedidos?cliente_id=<id> -> pedidos filtrados por cliente_id
  porCliente(clienteId: number) {
    return this.http.get<PedidoApi[]>(`${APP_URL}/pedidos`, {
      params: { cliente_id: clienteId },
    });
  }

}