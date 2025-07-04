import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit
{
  loginForm: FormGroup;
  loginError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void
  {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void
  {
    this.loginError = '';
    if (this.loginForm.valid)
    {
      const { username, password } = this.loginForm.value;
      this.authService.login(username, password).subscribe(success =>
      {
        if (success)
        {
          this.router.navigate(['/studenti']);
        }
        else
        {
          this.loginError = 'Nome utente o password non validi.';
        }
      });
    }
    else
    {
      this.loginError = 'Per favore, inserisci nome utente e password.';
    }
  }

  goToRegister(): void
  {
    this.router.navigate(['/register']);
  }
}
