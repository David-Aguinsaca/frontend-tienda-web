import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../servicios/auth';

export const clienteGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (auth.esCliente()) return true;
  if (auth.token()) return router.createUrlTree(['/micuenta']);
  return router.createUrlTree(['/login']);
};
