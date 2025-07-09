import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';
import {User} from "../models/user.interface";
import {Ruolo} from "../models/ruolo.enum";
import {LoginRequest} from "../models/login-request";
import {Esito} from "../models/esito";
import {RegistrationRequest} from "../models/registrazion-request";

const AuthUrl =
  {
    login: () => 'http://localhost:8080/autonoleggio/all/auth/login',
    register: () => 'http://localhost:8080/autonoleggio/all/auth/registra',
  };

@Injectable({
  providedIn: 'root'
})
export class AuthService
{
  private tokenKey = 'jwtToken';
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  private userDecoded: User | null = null;
  public token: string | null = null;

  constructor(private http: HttpClient)
  {
    this.loadTokenAndDecodeUser();
  }

  private hasToken(): boolean
  {
    return !!localStorage.getItem(this.tokenKey);
  }

  private loadTokenAndDecodeUser(): void
  {
    const storedToken = localStorage.getItem(this.tokenKey);
    if (storedToken)
    {
      this.token = storedToken;
      try
      {
        const decoded = jwtDecode<any>(this.token);

        this.userDecoded =
          {
            id: decoded.id,
            cognome: decoded.cognome,
            nome: decoded.nome,
            ruolo: decoded.ruolo,
            sub: decoded.sub,
            iat: decoded.iat,
            exp: decoded.exp,
            roles: this.mapRoleValueToName(decoded.ruolo)
          };

        const currentTime = Date.now() / 1000;
        if (this.userDecoded!.exp < currentTime)
        {
          this.logout();
        }
        else
        {
          this.loggedIn.next(true);
        }
      }
      catch (e)
      {
        console.error('Errore durante la decodifica del token o token non valido:', e);
        this.logout();
      }
    }
    else
    {
      this.loggedIn.next(false);
    }
  }

  private mapRoleValueToName(roleValue: number | string): string[]
  {
    if (typeof roleValue === 'number')
    {
      switch (roleValue)
      {
        case 0: return [Ruolo.ADMIN];
        case 1: return [Ruolo.UTENTE_STANDARD];
        default: return [];
      }
    } else if (typeof roleValue === 'string')
    {
      if (roleValue.startsWith('ROLE_'))
      {
        const roleName = roleValue.substring(5);
        if (Object.values(Ruolo).includes(roleName as Ruolo))
        {
          return [roleName];
        }
      }
      if (Object.values(Ruolo).includes(roleValue as Ruolo))
      {
        return [roleValue];
      }
    }
    return [];
  }


  login(request: LoginRequest): Observable<Esito>
  {
    return this.http.post(AuthUrl.login(), request, { observe: 'response' }).pipe(
      map(response =>
      {
        this.token = response.headers.get('Authorization');
        if (!this.token)
        {
          return { code: 400, message: 'Login Fallito: token non ricevuto.' };
        }
        localStorage.setItem(this.tokenKey, this.token);
        this.loadTokenAndDecodeUser();
        return { code: 200, message: 'Login avvenuto con successo!' };
      }),
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante il login.';
        if (error.status === 401 || error.status === 404)
        {
          errorMessage = 'Credenziali non valide o utente non trovato.';
        }
        else if (error.error && error.error.message)
        {
          if (Array.isArray(error.error.message) && error.error.message.length > 0 && error.error.message[0].errore) {
            errorMessage = error.error.message.map((msg: any) => msg.errore).join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        console.error('Errore login:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  register(userData: RegistrationRequest): Observable<Esito>
  {
    const requestBody =
      {
        nome: userData.nome,
        cognome: userData.cognome,
        email: userData.email,
        password: userData.password,
        passwordConfirm: userData.passwordConfirm
      };

    return this.http.post<Esito>(AuthUrl.register(), requestBody).pipe(
      map(response =>
      {
        return { code: 200, message: 'Registrazione avvenuta con successo!' };
      }),
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante la registrazione.';
        if (error.status === 406)
        {
          errorMessage = 'Email già in uso. Scegli un\'altra email.';
        }
        else if (error.status === 400 && error.error && Array.isArray(error.error.message))
        {
          errorMessage = error.error.message.map((msg: any) => msg.errore).join('; ');
        }
        else if (error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        console.error('Errore registrazione:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  logout(): void
  {
    this.token = null;
    this.userDecoded = null;
    localStorage.removeItem(this.tokenKey);
    this.loggedIn.next(false);
    console.log('Logout effettuato.');
  }

  getToken(): string | null
  {
    return this.token;
  }

  isLoggedIn(): boolean
  {
    return this.loggedIn.getValue();
  }

  getUsername(): string | null
  {
    return this.userDecoded ? this.userDecoded.sub : null;
  }

  getUserDecoded(): User | null
  {
    return this.userDecoded;
  }

  getRoles(): string[]
  {
    return this.userDecoded && this.userDecoded.roles ? this.userDecoded.roles : [];
  }

  hasRole(role: Ruolo): boolean
  {
    return this.getRoles().includes(role);
  }

  isAdmin(): boolean
  {
    return this.hasRole(Ruolo.ADMIN);
  }

  isUser(): boolean
  {
    return this.hasRole(Ruolo.UTENTE_STANDARD);
  }

  getLoggedInStatus(): Observable<boolean>
  {
    return this.loggedIn.asObservable();
  }
}
