import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit
{
  registerForm: FormGroup;
  registerError: string = '';
  registerSuccess: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void
  {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(formGroup: FormGroup)
  {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  onSubmit(): void
  {
    this.registerError = '';
    this.registerSuccess = false;
    if (this.registerForm.valid)
    {
      const { username, password, email } = this.registerForm.value;
      this.authService.register(username, password, email).subscribe(success => {
        if (success)
        {
          this.registerSuccess = true;
          setTimeout(() =>
          {
            this.router.navigate(['/login']);
          }, 2000);
        }
        else
        {
          this.registerError = 'Nome utente già in uso.';
        }
      });
    }
    else
    {
      this.registerError = 'Per favore, compila tutti i campi correttamente.';
      this.markAllAsTouched(this.registerForm);
    }
  }

  private markAllAsTouched(formGroup: FormGroup): void
  {
    Object.values(formGroup.controls).forEach(control =>
    {
      control.markAsTouched();
      if (control instanceof FormGroup)
      {
        this.markAllAsTouched(control);
      }
    });
  }

  goToLogin(): void
  {
    this.router.navigate(['/login']);
  }
}
