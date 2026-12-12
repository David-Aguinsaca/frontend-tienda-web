import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../servicios/auth';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.esAdmin()) {
    return true;
  }
  return auth.esAdmin() ? true : router.createUrlTree(['/login']);
};
