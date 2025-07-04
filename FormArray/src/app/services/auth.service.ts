import { Injectable } from '@angular/core';
import {BehaviorSubject, map, Observable, of} from 'rxjs';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService
{
  private users: { [username: string]: { password: string, email: string } } =
  {
    'testuser': { password: 'password123!', email: 'test@gmail.com' }
  };

  private loggedInUserSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  public loggedInUser$: Observable<string | null> = this.loggedInUserSubject.asObservable();

  constructor(private router: Router)
  {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser)
    {
      this.loggedInUserSubject.next(storedUser);
    }
  }

  register(username: string, password: string, email: string): Observable<boolean>
  {
    if (this.users[username])
    {
      return of(false);
    }
    this.users[username] = { password, email };
    console.log('Utente registrato:', username, this.users[username]);
    return of(true);
  }

  login(username: string, password: string): Observable<boolean>
  {
    if (this.users[username] && this.users[username].password === password)
    {
      this.loggedInUserSubject.next(username);
      localStorage.setItem('currentUser', username);
      return of(true);
    }
    return of(false);
  }

  logout(): void {
    this.loggedInUserSubject.next(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): Observable<boolean>
  {
    return this.loggedInUserSubject.asObservable().pipe(
      map(user => !!user)
    );
  }

  getCurrentUser(): string | null
  {
    return this.loggedInUserSubject.value;
  }
}
