import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { Observable, map } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar'; // Importa MatSnackBar

export const AuthGuard: CanActivateFn = (route, state): Observable<boolean | UrlTree> =>
{
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  return authService.isLoggedIn().pipe(
    map(isLoggedIn =>
    {
      if (isLoggedIn)
      {
        return true;
      }
      else
      {
        snackBar.open('Devi effettuare il login per accedere a questa pagina.', 'Chiudi',
        {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
        return router.createUrlTree(['/login']);
      }
    })
  );
};
