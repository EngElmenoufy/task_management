import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn & CanActivateChildFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  const isLoggedIn = authService.isLoggedIn();

  if (!isLoggedIn) {
    toastr.info('You are not logged in. Login first!');
    return router.createUrlTree(['/login']);
  }

  return true;
};
