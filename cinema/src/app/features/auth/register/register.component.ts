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
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import {RegistrationRequest, Ruolo} from "../../../shared/models/user";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent
{
  registrationData: RegistrationRequest =
    {
    username: '',
    password: '',
    nome: '',
    cognome: '',
    dataNascita: '',
    ruolo: { nome: 'CLIENTE' }
  };
  errorMessage: string | null = null;
  isLoading: boolean = false;
  registrationSuccess: boolean = false;

  availableRoles: Ruolo[] = [{ nome: 'CLIENTE' }];

  hidePassword = true;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  togglePasswordVisibility(): void
  {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void
  {
    this.errorMessage = null;
    this.registrationSuccess = false;
    this.isLoading = true;

    this.authService.register(this.registrationData).subscribe({
      next: (response) =>
      {
        console.log('Registrazione riuscita!', response);
        this.registrationSuccess = true;
        this.isLoading = false;
        this.snackBar.open('Registrazione avvenuta con successo!', 'Chiudi',
        {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
        setTimeout(() =>
        {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (error) =>
      {
        this.isLoading = false;
        this.errorMessage = error.message || 'Errore sconosciuto durante la registrazione.';
        this.snackBar.open(this.errorMessage || 'Unknown error', 'Chiudi', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
        console.error('Errore registrazione:', error);
      }
    });
  }
}
