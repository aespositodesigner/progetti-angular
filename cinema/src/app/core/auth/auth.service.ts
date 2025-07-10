import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import {environment} from "../../../environments/environments";
import {AuthResponse, LoginRequest} from "../../shared/models/auth";
import {RegistrationRequest, User} from "../../shared/models/user";

@Injectable({
  providedIn: 'root'
})
export class AuthService
{
  private authApiUrl = `${environment.backendBaseUrl}/auth`;
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  private userRoles = new BehaviorSubject<string[]>(this.getStoredUserRoles());

  constructor(private http: HttpClient) { }

  private hasToken(): boolean
  {
    return !!localStorage.getItem('jwtToken');
  }

  private getStoredUserRoles(): string[]
  {
    const roles = localStorage.getItem('userRoles');
    return roles ? JSON.parse(roles) : [];
  }

  isLoggedIn(): Observable<boolean>
  {
    return this.loggedIn.asObservable();
  }

  getUserRoles(): Observable<string[]>
  {
    return this.userRoles.asObservable();
  }

  login(credentials: LoginRequest): Observable<AuthResponse>
  {
    return this.http.post<AuthResponse>(`${this.authApiUrl}/login`, credentials)
      .pipe(
        tap(response =>
        {
          if (response && response.token)
          {
            localStorage.setItem('jwtToken', response.token);
            const rolesArray = [response.ruolo];
            localStorage.setItem('userRoles', JSON.stringify(rolesArray));
            this.userRoles.next(rolesArray);
            this.loggedIn.next(true);
          }
        }),
        catchError(this.handleError)
      );
  }

  register(userData: RegistrationRequest): Observable<User>
  {
    return this.http.post<User>(`${this.authApiUrl}/register`, userData)
      .pipe(
        catchError(this.handleError)
      );
  }

  logout(): void
  {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('userRoles');
    this.loggedIn.next(false);
    this.userRoles.next([]);
  }

  getToken(): string | null
  {
    return localStorage.getItem('jwtToken');
  }

  hasRole(role: string): boolean {
    const roles = this.getStoredUserRoles();
    return roles.includes(role);
  }

  private handleError(error: HttpErrorResponse)
  {
    let errorMessage = 'Si è verificato un errore sconosciuto!';
    if (error.error instanceof ErrorEvent)
    {
      errorMessage = `Errore: ${error.error.message}`;
    }
    else
    {
      errorMessage = `Codice errore: ${error.status}\nMessaggio: ${error.message}`;
      if (error.error && error.error.message)
      {
        errorMessage = `Codice errore: ${error.status}\nMessaggio: ${error.error.message}`;
      }
      else if (error.status === 401 && error.error && (error.error.error === "Credenziali non valide" || error.error.message === "Credenziali non valide"))
      {
        errorMessage = "Credenziali non valide. Riprova.";
      }
      else if (error.status === 400 && error.error)
      {
        if (typeof error.error === 'object' && Object.keys(error.error).length > 0)
        {
          errorMessage = "Errore di validazione: ";
          for (const key in error.error)
          {
            if (Object.prototype.hasOwnProperty.call(error.error, key))
            {
              errorMessage += `${key}: ${error.error[key]}; `;
            }
          }
        }
        else
        {
          errorMessage = `Errore del server: ${error.status} - ${error.statusText}`;
        }
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
