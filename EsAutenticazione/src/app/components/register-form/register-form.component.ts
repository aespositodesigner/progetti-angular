import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import {Esito} from "../../models/esito";
import {RegistrationRequest} from "../../models/registrazion-request";

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
  styleUrls: ['./register-form.component.css']
})
export class RegisterFormComponent implements OnInit
{
  registrationForm!: FormGroup;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void
  {
    this.registrationForm = this.fb.group({
      nome: ['', Validators.required],
      cognome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirm: ['', Validators.required]
    });
  }

  onRegister(): void
  {
    this.errorMessage = null;
    this.successMessage = null;

    if (this.registrationForm.invalid)
    {
      this.errorMessage = 'Per favore, compila tutti i campi correttamente.';
      this.registrationForm.markAllAsTouched();
      return;
    }

    const { password, passwordConfirm } = this.registrationForm.value;

    if (password !== passwordConfirm)
    {
      this.errorMessage = 'Le password non corrispondono.';
      this.registrationForm.get('passwordConfirm')?.setErrors({ passwordMismatch: true });
      return;
    }

    const body: RegistrationRequest =
      {
      nome: this.registrationForm.value.nome,
      cognome: this.registrationForm.value.cognome,
      email: this.registrationForm.value.email,
      password: this.registrationForm.value.password,
      passwordConfirm: this.registrationForm.value.passwordConfirm
    };

    this.authService.register(body).subscribe({
      next: (res: Esito) =>
      {
        if (res.code === 200)
        {
          this.successMessage = res.message + ' Ora puoi effettuare il login.';
          setTimeout(() =>
          {
            this.router.navigate(['/login']);
          }, 2000);
        }
        else
        {
          this.errorMessage = res.message;
        }
      },
      error: (err: any) =>
      {
        if (err.status === 406)
        {
          this.errorMessage = 'Questa email è già registrata. Prova con un\'altra.';
        }
        else if (err.error && Array.isArray(err.error.message))
        {
          this.errorMessage = err.error.message.join('; ');
        }
        else if (err.error && err.error.message)
        {
          this.errorMessage = err.error.message;
        }
        else
        {
          this.errorMessage = 'Si è verificato un errore durante la registrazione. Riprova più tardi.';
        }
        console.error('Errore durante la registrazione:', err);
      }
    });
  }
}
