import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../_services/auth.service';
import { LoginRequestDTO } from '../../_models/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginRequest: LoginRequestDTO = { username: '', password: '' };
  message: string = '';
  isError: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/products']);
    }
  }

  onSubmit(): void {
    if (!this.loginRequest.username || !this.loginRequest.password) {
      this.message = 'Username e password sono obbligatori.';
      this.isError = true;
      return;
    }

    this.authService.login(this.loginRequest).subscribe({
      next: (token) => {
        this.message = 'Login effettuato con successo!';
        this.isError = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error('Errore di login:', err);
        if (err.status === 401) {
          this.message = 'Credenziali non valide. Riprova.';
        } else {
          this.message = err.error?.message || 'Errore durante il login. Riprova più tardi.';
        }
        this.isError = true;
      }
    });
  }
}
