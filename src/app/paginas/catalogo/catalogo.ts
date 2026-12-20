import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { TarjetaProduct } from '../../componentes/tarjeta-product/tarjeta-product';

@Component({
  imports: [RouterLink, FormsModule, TarjetaProduct],
  selector: 'app-catalogo',
  styleUrl: './catalogo.css',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  protected tienda = inject(Tienda);
  protected readonly busqueda = signal('');
  protected readonly categoriaActiva = signal('Todas');

  protected readonly categorias = computed(() => {
    const unicas = new Set(
      this.tienda
        .productos()
        .map(p => p.categoria)
        .filter((c): c is string => Boolean(c))
    );
    return ['Todas', ...Array.from(unicas)];
  });

  protected readonly filtrados = computed(() => {
    const q = this.busqueda().trim().toLowerCase();
    const cat = this.categoriaActiva();
    return this.tienda.productos().filter(p => {
      const coincideCat = cat === 'Todas' || p.categoria === cat;
      const coincideTexto = !q || p.nombre.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q);
      return coincideCat && coincideTexto;
    });
  });
}
