import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Ruolo } from '../models/ruolo.enum';

export const roleGuard: CanActivateFn = (route, state) =>
{
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRoles = route.data['roles'] as Ruolo[];

  if (!authService.isLoggedIn())
  {
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  const userDecoded = authService.getUserDecoded();
  if (!userDecoded || userDecoded.ruolo === undefined || userDecoded.ruolo === null)
  {
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  let userRoleName: Ruolo | null = null;
  if (userDecoded.ruolo === 0)
  {
    userRoleName = Ruolo.ADMIN;
  }
  else if (userDecoded.ruolo === 1)
  {
    userRoleName = Ruolo.UTENTE_STANDARD;
  }

  const hasRequiredRole = expectedRoles.includes(userRoleName as Ruolo);

  if (hasRequiredRole)
  {
    return true;
  }
  else
  {
    if (userRoleName === Ruolo.ADMIN)
    {
      router.navigate(['/admin-dashboard']);
    }
    else if (userRoleName === Ruolo.UTENTE_STANDARD)
    {
      router.navigate(['/user-dashboard']);
    }
    else
    {
      router.navigate(['/']);
    }
    return false;
  }
};
