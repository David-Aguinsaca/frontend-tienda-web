import { Routes } from '@angular/router';
import { Catalogo } from './paginas/catalogo/catalogo';
import { DetalleProducto } from './paginas/detalle-producto/detalle-producto';
import { Carrito } from './paginas/carrito/carrito';
import { NoEncontrado } from './paginas/no-encontrado/no-encontrado';
import { Inicio } from './paginas/inicio/inicio';
import { Pagos } from './paginas/pagos/pagos';
import { Login } from './paginas/login/login';
import { MiCuenta } from './paginas/mi-cuenta/mi-cuenta';
import { authGuard } from './guards/auth-guard';
import { AdminProductos } from './paginas/adminproductos/adminproductos';
import { PedidoListo } from './paginas/pedido-listo/pedido-listo';
import { AdminPedidos } from './paginas/admin-pedidos/admin-pedidos';
import { Entregar } from './paginas/entregar/entregar';
import { MisPedidos } from './paginas/mis-pedidos/mis-pedidos';
import { SessionGuard } from './guards/session-guard';
import { clienteGuard } from './guards/cliente-guard';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Moto Essentials · Equipamiento de Moto' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo · Moto Essentials' },
  { path: 'producto/:id', component: DetalleProducto, title: 'Producto · Mi tienda' },
  { path: 'carrito', component: Carrito, title: 'Carrito · Mi tienda' },
  { path: 'login', component: Login, title: 'Login · Mi tienda', data: { encabezado: false, piePagina: false } },
  {path: 'micuenta',component:MiCuenta, title: 'Mi cuenta · Mi tienda',    canActivate: [SessionGuard] },
  { path: 'mis-pedidos', component: MisPedidos, title: 'Mis pedidos · Moto Essentials', canActivate: [clienteGuard] },
  {path: 'pagos',component:Pagos, title: 'Pago simulado · Mi tienda',canActivate: [SessionGuard]},
  {path: 'pedido/:id',component:PedidoListo, title: 'Pedido · Mi tienda', canActivate: [SessionGuard]},
  {path: 'adminpedidos',component:AdminPedidos, title: 'Administrar pedidos · Mi tienda',canActivate: [authGuard]},
  {path: 'adminproductos',component:AdminProductos, title: 'Administrar productos · Mi tienda',canActivate: [authGuard]},
  { path: 'entregar', component: Entregar, canActivate: [authGuard] },
  { path: '**', component: NoEncontrado, title: 'No encontrado' },

];
