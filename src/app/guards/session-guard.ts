import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../servicios/auth';
import { Router } from '@angular/router';

export const SessionGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  
  return auth.token() ? true : router.createUrlTree(['/login']);
};
