import { Component,inject,signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  imports: [CurrencyPipe,RouterLink],
  selector: 'app-carrito',
  styleUrl: './carrito.css',
  templateUrl: './carrito.html',
})
export class Carrito {
  protected tienda = inject(Tienda);
  protected auth = inject(Auth);
  private pedidos = inject(Pedidos);
  private router = inject(Router);

  readonly enviando = signal(false);
  readonly error = signal('');
  readonly imagenesFallidas = signal<Set<string>>(new Set());

  marcarImagenFallida(imagen: string) {
    this.imagenesFallidas.update(imagenes => new Set(imagenes).add(imagen));
  }

   confirmar() {
    this.error.set('');
    this.enviando.set(true);

    // 1. Del carrito solo mandamos producto_id y cantidad (el precio lo pone la API)
    const items = this.tienda.items().map(i => ({
      producto_id: i.producto.id,
      cantidad: i.cantidad,
    }));

    // 2. POST /pedidos (el interceptor agrega el token)
    this.pedidos.crear(items).subscribe({
      next: pedido => {                         // 201: el pedido ya existe en la BD
        this.tienda.vaciar();
        this.enviando.set(false);
        this.router.navigate(['/pedido', pedido.id]);
      },
      error: (e: HttpErrorResponse) => {        // 400 (producto no existe), 401, 500...
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.enviando.set(false);
      },
    });
  }


}
