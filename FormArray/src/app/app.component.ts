import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit
{
  title = 'University Student Management';
  isLoggedIn$: Observable<string | null>;
  currentYear: number;

  constructor(private authService: AuthService) {this.currentYear = new Date().getFullYear()}

  ngOnInit(): void
  {
    this.isLoggedIn$ = this.authService.loggedInUser$;
  }

  logout(): void
  {
    this.authService.logout();
  }
}
