import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Ruolo } from './models/ruolo.enum';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'autonoleggio-frontend';
  isLoggedIn: boolean = false;
  isAdmin: boolean = false;
  isUser: boolean = false;
  username: string | null = null;

  private authSubscription: Subscription | undefined;

  constructor(public authService: AuthService, private router: Router) { }

  ngOnInit(): void
  {
    this.updateAuthStatus();

    this.authSubscription = this.authService.getLoggedInStatus().subscribe(loggedIn =>
    {
      this.updateAuthStatus();
      console.log(`AppComponent: LoggedIn: ${loggedIn}, Admin: ${this.isAdmin}, User: ${this.isUser}, Username: ${this.username}`);
    });
  }

  ngOnDestroy(): void
  {
    if (this.authSubscription)
    {
      this.authSubscription.unsubscribe();
    }
  }

  private updateAuthStatus(): void
  {
    this.isLoggedIn = this.authService.isLoggedIn();
    if (this.isLoggedIn)
    {
      this.isAdmin = this.authService.isAdmin();
      this.isUser = this.authService.isUser();
      this.username = this.authService.getUsername();
    }
    else
    {
      this.isAdmin = false;
      this.isUser = false;
      this.username = null;
    }
  }

  onLogout(): void
  {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
