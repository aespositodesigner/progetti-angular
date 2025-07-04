import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt'; // Make sure this is imported
import { LoginRequestDTO, RichiestaRegistrazioneDTO, AuthResponseDTO } from '../_models/auth';
import { UtenteResponseDTO, Ruolo } from '../_models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService
{
  private apiUrl = 'http://localhost:8080/recensioni/api/auth';
  private currentUserSubject = new BehaviorSubject<UtenteResponseDTO | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();
  private jwtHelper = new JwtHelperService();

  constructor(private http: HttpClient)
  {
    this.initializeAuthState();
  }

  private initializeAuthState(): void
  {
    const token = localStorage.getItem('jwt_token');
    const user = localStorage.getItem('current_user');

    // ONLY attempt to process the token if it exists and is a non-empty string
    if (token && user) { // Check for existence of both first
      try {
        // Now, safely check if the token is expired.
        // The error indicates the library gets a non-JWT format,
        // often if the token is an empty string, null, or otherwise invalid at the point of checking its expiration.
        // The !this.jwtHelper.isTokenExpired(token) will throw if token is not a string or malformed.
        if (!this.jwtHelper.isTokenExpired(token)) {
          this.currentUserSubject.next(JSON.parse(user));
        } else {
          // Token exists but is expired
          this.clearAuthData();
        }
      } catch (e) {
        // Catch any error during token processing (e.g., malformed token)
        console.error("Error processing token during initialization:", e);
        this.clearAuthData();
      }
    } else {
      // No token or user data found, so clear any potential stale data
      this.clearAuthData();
    }
  }

  // ... rest of your AuthService remains the same
  login(credentials: LoginRequestDTO): Observable<AuthResponseDTO>
  {
    return this.http.post<AuthResponseDTO>(`${this.apiUrl}/login`, credentials).pipe(
      map(response =>
      {
        this.storeAuthData(response);
        return response;
      })
    );
  }

  register(registrationRequest: RichiestaRegistrazioneDTO): Observable<void>
  {
    return this.http.post<void>(`${this.apiUrl}/register`, registrationRequest);
  }

  logout(): void
  {
    this.clearAuthData();
  }

  private storeAuthData(response: AuthResponseDTO): void
  {
    localStorage.setItem('jwt_token', response.token);

    // This part is crucial for decoding and storing user info
    // Ensure the token received from the backend (response.token) is always a valid JWT string
    // before attempting to decode it.
    if (response.token) { // Add this check!
      const decoded = this.jwtHelper.decodeToken(response.token);
      const user: UtenteResponseDTO =
        {
          id: decoded.id,
          username: decoded.sub,
          email: decoded.email,
          ruolo: decoded.roles?.[0] as Ruolo || 'CLIENTE', // Adjust 'roles' based on actual JWT payload
          nome: decoded.nome,
          cognome: decoded.cognome,
          dataRegistrazione: decoded.dataRegistrazione
        };

      localStorage.setItem('current_user', JSON.stringify(user));
      this.currentUserSubject.next(user);
    } else {
      console.error("Login response did not contain a token!");
      this.clearAuthData(); // Clear data if no token was received
    }
  }

  private clearAuthData(): void
  {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('current_user');
    this.currentUserSubject.next(null);
  }

  get currentUserValue(): UtenteResponseDTO | null
  {
    return this.currentUserSubject.value;
  }

  getToken(): string | null
  {
    return localStorage.getItem('jwt_token');
  }

  isLoggedIn(): boolean
  {
    const token = this.getToken();
    return !!token && !this.jwtHelper.isTokenExpired(token);
  }

  hasRole(role: Ruolo): boolean
  {
    const user = this.currentUserValue;
    return user?.ruolo === role;
  }

  updateCurrentUser(user: UtenteResponseDTO): void
  {
    localStorage.setItem('current_user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }
}
