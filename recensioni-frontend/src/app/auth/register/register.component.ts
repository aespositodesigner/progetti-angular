import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../_services/auth.service';
import { RichiestaRegistrazioneDTO } from '../../_models/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registrationRequest: RichiestaRegistrazioneDTO =
  {
    username: '',
    email: '',
    password: '',
    nome: '',
    cognome: ''
  };
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {}

  onSubmit(): void {
    this.errorMessage = null;
    this.successMessage = null;

    this.authService.register(this.registrationRequest).subscribe({
      next: (response) => {
        this.successMessage = 'Registrazione avvenuta con successo! Ora puoi effettuare il login.';
        console.log('Registrazione avvenuta:', response);
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error || 'Errore durante la registrazione. Riprova più tardi.';
        console.error('Errore di registrazione:', error);
      }
    });
  }
}
