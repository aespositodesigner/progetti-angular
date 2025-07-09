import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Ruolo } from '../../models/ruolo.enum';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit
{

  username: string | null = null;
  errorMessage: string | null = null;

  constructor(public authService: AuthService, public router: Router) { }

  ngOnInit(): void
  {
    if (!this.authService.isAdmin())
    {
      this.errorMessage = 'Accesso negato. Solo gli amministratori possono accedere a questa sezione.';
      this.router.navigate(['/home']);
      return;
    }
    this.username = this.authService.getUsername();
  }

  goToCarManagement(): void
  {
    this.router.navigate(['/admin/car-management']);
  }

  goToRentalsManagement(): void
  {
    this.router.navigate(['/admin/rentals-management']);
  }

  goToAllCars(): void
  {
    this.router.navigate(['/all-cars']);
  }

}
