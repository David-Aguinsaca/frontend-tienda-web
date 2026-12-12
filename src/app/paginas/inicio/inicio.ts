import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { TarjetaProduct } from '../../componentes/tarjeta-product/tarjeta-product';

@Component({
  imports: [RouterLink, TarjetaProduct],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly tienda = inject(Tienda);
  protected readonly destacados = computed(() => this.tienda.productos().slice(0, 4));
}
