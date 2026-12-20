import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../servicios/auth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-erp-sidenav',
  styleUrl: './erp-sidenav.css',
  templateUrl: './erp-sidenav.html',
})
export class ErpSidenav {
  protected readonly auth = inject(Auth);
}
