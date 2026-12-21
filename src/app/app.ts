import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Encabezado } from './componentes/encabezado/encabezado';
import { Tienda } from './servicios/tienda';
@Component({
  imports: [RouterOutlet, Encabezado ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tienda-web');
  protected readonly tienda = inject(Tienda);

  protected readonly mostrarEncabezado = signal(true);

  constructor(router: Router) {
    const actualizarEncabezado = (url: string) =>
      this.mostrarEncabezado.set(!url.startsWith('/login'));

    actualizarEncabezado(router.url);
    router.events.pipe(filter(evento => evento instanceof NavigationEnd)).subscribe(evento => {
      actualizarEncabezado(evento.urlAfterRedirects);
    });
  }
}
