import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CategoriaMoto {
  nombre: string;
  descripcion: string;
  imagen: string;
  alt: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly categoriasMoto: CategoriaMoto[] = [
    {
      nombre: 'Cascos',
      descripcion: 'Protección integral ligera con ventilación optimizada para ciudad y ruta.',
      imagen: 'images/cat-cascos.jpg',
      alt: 'Casco integral de moto en tono blanco mate y plata',
    },
    {
      nombre: 'Chaquetas',
      descripcion: 'Tejidos técnicos transpirables con protecciones discretas certificadas.',
      imagen: 'images/cat-chaquetas.jpg',
      alt: 'Chaqueta técnica de moto en tono arena y gris claro',
    },
    {
      nombre: 'Guantes',
      descripcion: 'Cuero perforado de tacto preciso y refuerzos ergonómicos en nudillos.',
      imagen: 'images/cat-guantes.jpg',
      alt: 'Guantes de cuero perforado para moto en tono camel y marfil',
    },
  ];
}
