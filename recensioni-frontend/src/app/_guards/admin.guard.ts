import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../_services/auth.service';
import { ToastrService } from 'ngx-toastr';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  if (authService.hasRole('ADMIN'))
  {
    return true;
  }

  toastr.error('Accesso negato: solo gli amministratori possono accedere a questa pagina');
  router.navigate(['/']);
  return false;
};
