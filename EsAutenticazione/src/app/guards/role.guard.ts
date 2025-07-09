import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Ruolo } from '../models/ruolo.enum';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree
  {
    const expectedRoles = route.data['roles'] as Ruolo[];
    console.log('RoleGuard: Activating for route:', state.url);
    console.log('RoleGuard: Expected Roles:', expectedRoles);

    if (!this.authService.isLoggedIn())
    {
      console.log('RoleGuard: User not logged in. Redirecting to /login.');
      this.router.navigate(['/login']);
      return false;
    }

    const userDecoded = this.authService.getUserDecoded();
    if (!userDecoded) {
      console.log('RoleGuard: User token decoded failed or user data missing. Redirecting to /login.');
      this.router.navigate(['/login']);
      return false;
    }
    console.log('RoleGuard: Decoded User Role (raw):', userDecoded.ruolo);
    console.log('RoleGuard: Decoded User Object:', userDecoded);

    let userRoleName: string | null = null;
    if (userDecoded.ruolo === 0)
    {
      userRoleName = Ruolo.ADMIN;
    } else if (userDecoded.ruolo === 1)
    {
      userRoleName = Ruolo.UTENTE_STANDARD;
    }
    console.log('RoleGuard: Mapped User Role Name:', userRoleName);


    const hasRequiredRole = expectedRoles.includes(userRoleName as Ruolo);
    console.log('RoleGuard: Has Required Role:', hasRequiredRole);

    if (hasRequiredRole)
    {
      console.log('RoleGuard: Access GRANTED.');
      return true;
    }
    else
    {
      console.log('RoleGuard: Access DENIED. User role does not match expected roles.');
      const currentUserRole = this.authService.getUserDecoded()?.ruolo;
      if (currentUserRole === 0)
      {
        console.log('RoleGuard: Redirecting ADMIN to /admin-dashboard.');
        this.router.navigate(['/admin-dashboard']);
      }
      else if (currentUserRole === 1)
      {
        console.log('RoleGuard: Redirecting UTENTE_STANDARD to /user-dashboard.');
        this.router.navigate(['/user-dashboard']);
      }
      else
      {
        console.log('RoleGuard: Redirecting to / due to unexpected role or scenario.');
        this.router.navigate(['/']);
      }
      return false;
    }
  }
}
