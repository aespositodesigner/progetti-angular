import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../_services/auth.service';
import { LoginRequestDTO } from '../../_models/auth';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent
{
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });

    if (this.authService.isLoggedIn())
    {
      this.router.navigate(['/']);
    }
  }

  onSubmit(): void
  {
    if (this.loginForm.invalid)
    {
      return;
    }

    this.isLoading = true;
    const loginRequest: LoginRequestDTO = this.loginForm.value;

    this.authService.login(loginRequest).subscribe({
      next: () =>
      {
        this.toastr.success('Login effettuato con successo');
        const returnUrl = this.router.parseUrl(this.router.url).queryParams['returnUrl'] || '/';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) =>
      {
        this.isLoading = false;
        if (err.status === 401)
        {
          this.toastr.error('Credenziali non valide');
        }
        else
        {
          this.toastr.error('Errore durante il login. Riprova più tardi.');
        }
      },
      complete: () => this.isLoading = false
    });
  }
}
