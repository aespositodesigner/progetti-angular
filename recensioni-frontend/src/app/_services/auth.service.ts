import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';
import { LoginRequestDTO, RichiestaRegistrazioneDTO } from '../_models/auth';
import { UtenteResponseDTO, Ruolo } from '../_models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/recensioni/api/auth';

  private currentUserSubject = new BehaviorSubject<UtenteResponseDTO | null>(null);
  currentUser = this.currentUserSubject.asObservable();

  private jwtHelper: JwtHelperService = new JwtHelperService();

  constructor(private http: HttpClient) {
    const storedToken = localStorage.getItem('jwt_token');
    const storedUserString = localStorage.getItem('current_user');
    let initialUser: UtenteResponseDTO | null = null;

    if (storedToken && !this.jwtHelper.isTokenExpired(storedToken)) {
      if (storedUserString) {
        try {
          initialUser = JSON.parse(storedUserString);
        } catch (e) {
          localStorage.removeItem('current_user');
        }
      }
    } else {
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('current_user');
    }

    this.currentUserSubject = new BehaviorSubject<UtenteResponseDTO | null>(initialUser);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public getCurrentUserValue(): UtenteResponseDTO | null {
    return this.currentUserSubject.value;
  }

  public getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  login(credentials: LoginRequestDTO): Observable<string> {
    return this.http.post(`${this.apiUrl}/login`, credentials, { responseType: 'text' }).pipe(
      map(token => {
        if (token) {
          localStorage.setItem('jwt_token', token);
          const decodedToken = this.jwtHelper.decodeToken(token);

          const ruoloDecodificato: Ruolo = decodedToken.roles && decodedToken.roles[0] ?
            decodedToken.roles[0] as Ruolo :
            'CLIENTE';

          const user: UtenteResponseDTO = {
            id: decodedToken.id,
            username: decodedToken.sub,
            email: decodedToken.email,
            ruolo: ruoloDecodificato,
            nome: decodedToken.nome,
            cognome:decodedToken.cognome,
            dataRegistrazione: decodedToken.dataRegistrazione
          };

          localStorage.setItem('current_user', JSON.stringify(user));
          this.currentUserSubject.next(user);
        }
        return token;
      })
    );
  }

  register(registrationRequest: RichiestaRegistrazioneDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, registrationRequest);
  }

  logout(): void {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('current_user');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('jwt_token');
    return token !== null && !this.jwtHelper.isTokenExpired(token);
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user !== null && user.ruolo === 'ADMIN';
  }

  isImpiegato(): boolean {
    const user = this.currentUserSubject.value;
    return user !== null && user.ruolo === 'IMPIEGATO';
  }

  isCliente(): boolean {
    const user = this.currentUserSubject.value;
    return user !== null && user.ruolo === 'CLIENTE';
  }

  updateCurrentUser(user: UtenteResponseDTO): void {
    localStorage.setItem('current_user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }
}
