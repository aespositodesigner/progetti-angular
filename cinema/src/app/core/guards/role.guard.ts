import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { Observable, map, of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

export const RoleGuard: CanActivateFn = (route, state): Observable<boolean | UrlTree> =>
{
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  const requiredRoles = route.data['roles'] as string[];

  if (!requiredRoles || requiredRoles.length === 0)
  {
    return of(true);
  }

  return authService.getUserRoles().pipe(
    map(userRoles =>
    {
      const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));

      if (hasRequiredRole)
      {
        return true;
      }
      else
      {
        snackBar.open('Accesso negato. Non hai i permessi necessari per questa pagina.', 'Chiudi', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
        return router.createUrlTree(['/']);
      }
    })
  );
};
