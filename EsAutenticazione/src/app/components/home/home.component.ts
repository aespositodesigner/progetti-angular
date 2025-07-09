import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Ruolo } from '../../models/ruolo.enum';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy
{
  isLoggedIn: boolean = false;
  isAdmin: boolean = false;
  isUser: boolean = false;
  username: string | null = null;

  private authSubscription: Subscription | undefined;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void
  {
    this.updateAuthStatus();
    this.authSubscription = this.authService.getLoggedInStatus().subscribe(loggedIn =>
    {
      this.updateAuthStatus();
      console.log(`HomeComponent: LoggedIn: ${loggedIn}, Admin: ${this.isAdmin}, User: ${this.isUser}, Username: ${this.username}`);
    });
  }

  ngOnDestroy(): void
  {
    if (this.authSubscription)
    {
      this.authSubscription.unsubscribe();
    }
  }

  private updateAuthStatus(): void
  {
    this.isLoggedIn = this.authService.isLoggedIn();
    if (this.isLoggedIn)
    {
      this.isAdmin = this.authService.isAdmin();
      this.isUser = this.authService.isUser(); // Usa isUser() dal servizio AuthService
      this.username = this.authService.getUsername();
    }
    else
    {
      this.isAdmin = false;
      this.isUser = false;
      this.username = null;
    }
  }

  onLogout(): void
  {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToAdminCarManagement(): void
  {
    this.router.navigate(['/admin/car-management']);
  }

  goToAdminRentalsManagement(): void
  {
    this.router.navigate(['/admin/rentals-management']);
  }

  goToAdminDashboard(): void
  {
    this.router.navigate(['/admin-dashboard']);
  }

  goToRentCar(): void
  {
    this.router.navigate(['/user/rent-car']);
  }

  goToUserRentals(): void
  {
    this.router.navigate(['/user/my-rentals']);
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
