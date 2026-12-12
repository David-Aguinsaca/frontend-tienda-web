export interface ItemPedido {
  producto_id: number;
  cantidad: number;
}

// Una línea del detalle tal como la responde Tienda-Api
export interface LineaPedido {
  producto_id: number;
  producto: string;          // nombre del producto (JOIN con productos)
  cantidad: number;
  precio_unitario: string;   // PostgreSQL manda NUMERIC como texto: "19.99"
  subtotal: string;
}

export interface PedidoApi {
  id: number;
  cliente_id?: number;
  fecha: string;
  estado: string;            // pendiente, pagado, enviado, entregado, cancelado
  total: string;
  detalle?: LineaPedido[];
}

export interface RespuestaQR {
  pedido_id: number;
  estado: string;
  contenido: string;         // la URL que va DENTRO del QR
  qr: string;                // imagen en base64: "data:image/png;base64,..."
}

export const ESTADOS = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];

export interface PedidoAdmin {
  id: number;
  fecha: string;
  estado: string;
  total: string;
  entregado_en: string | null;
  cliente: string;
}

export interface PedidoVerificado extends PedidoAdmin {
  detalle: LineaPedido[];
}

export interface RespuestaEntrega {
  mensaje: string;
  pedido: { id: number; estado: string; total: string; entregado_en: string };
}