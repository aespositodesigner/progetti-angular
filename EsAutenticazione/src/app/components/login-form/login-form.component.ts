import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent
{
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid)
    {
      this.errorMessage = null;
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) =>
        {
          if (this.authService.isLoggedIn())
          {
            console.log('Login riuscito!');
            this.router.navigate(['/']);
          }
          else
          {
            this.errorMessage = 'Login Fallito: Credenziali non valide o token mancante.';
          }
        },
        error: (error) =>
        {
          console.error('Errore durante il login:', error);
          if (error.status === 404) {
            this.errorMessage = 'Credenziali non valide. Nessun utente trovato con le credenziali inserite.';
          }
          else if (error.status === 400)
          {
            this.errorMessage = 'Errore nella richiesta: verifica i campi inseriti.';
          }
          else
          {
            this.errorMessage = 'Si è verificato un errore durante il login. Riprova più tardi.';
          }
        }
      });
    }
    else
    {
      this.errorMessage = 'Per favore, inserisci username e password validi.';
    }
  }
}
