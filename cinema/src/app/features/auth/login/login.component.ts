import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';
import {LoginRequest} from "../../../shared/models/auth";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RouterModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials: LoginRequest = { username: '', password: '' };
  errorMessage: string | null = null;
  isLoading: boolean = false;
  hidePassword = true;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  onSubmit(): void
  {
    this.errorMessage = null;
    this.isLoading = true;

    this.authService.login(this.credentials).subscribe({
      next: (response) =>
      {
        console.log('Login riuscito!', response);
        this.snackBar.open('Login effettuato con successo!', 'Chiudi',
          {
          duration: 2000,
          panelClass: ['snackbar-success']
        });
        this.router.navigate(['/']);
      },
      error: (error) =>
      {
        this.isLoading = false;
        this.errorMessage = error.message || 'Errore durante il login. Riprova.';
        this.snackBar.open(this.errorMessage || 'Unknown error', 'Chiudi', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
        console.error('Errore login:', error);
      },
      complete: () =>
      {
        this.isLoading = false;
      }
    });
  }

  togglePasswordVisibility(): void
  {
    this.hidePassword = !this.hidePassword;
  }
}
