import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Ruolo } from '../../models/ruolo.enum';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit
{
  username: string | null = null;
  errorMessage: string | null = null;

  constructor(public authService: AuthService, public router: Router) { }

  ngOnInit(): void
  {
    if (!this.authService.isLoggedIn() || !this.authService.hasRole(Ruolo.UTENTE_STANDARD))
    {
      this.errorMessage = 'Accesso negato. Solo gli utenti registrati possono accedere a questa sezione.';
      this.router.navigate(['/home']);
      return;
    }
    this.username = this.authService.getUsername();
  }

  goToMyRentals(): void
  {
    this.router.navigate(['/user/my-rentals']);
  }

  goToRentCar(): void
  {
    this.router.navigate(['/user/rent-car']);
  }

  goToCarAvailability(): void
  {
    this.router.navigate(['/user/car-availability']);
  }

  goToAllCars(): void
  {
    this.router.navigate(['/all-cars']);
  }
}
