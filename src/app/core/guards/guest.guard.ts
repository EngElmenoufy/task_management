import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  const isLoggedIn = authService.isLoggedIn();

  if (isLoggedIn) {
    toastr.info('You are already logged in.');
    return router.createUrlTree(['/task-flow']);
  }

  return true;
};
