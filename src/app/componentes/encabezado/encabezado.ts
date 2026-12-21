import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { Auth } from '../../servicios/auth';

@Component({
  imports: [CommonModule, RouterLink, RouterLinkActive],
  selector: 'app-encabezado',
  styleUrl: './encabezado.css',
  templateUrl: './encabezado.html',
})
export class Encabezado {
  protected tienda = inject(Tienda);
  protected auth = inject(Auth);
  private router = inject(Router);
  private logoutDialog = viewChild<ElementRef<HTMLDialogElement>>('logoutDialog');

  salir() {
    this.logoutDialog()?.nativeElement.showModal();
  }

  cancelarSalida() {
    this.logoutDialog()?.nativeElement.close();
  }

  confirmarSalida() {
    this.logoutDialog()?.nativeElement.close();
    this.auth.salir();
    this.router.navigate(['/']);
  }
}
