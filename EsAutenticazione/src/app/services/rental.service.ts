import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {AuthService} from "./auth.service";
import {DateControllerRequest, MessageDTO, NoleggioDTO} from "../models/automobile.interface";
import { catchError } from 'rxjs/operators';

const BASE_URL = 'http://localhost:8080/autonoleggio';

const RENTAL_API =
  {
    FIND_ALL_NOLEGGI_BY_DATA: `${BASE_URL}/admin/noleggio/findByData`,
    ELIMINA_NOLEGGIO_BY_ID: `${BASE_URL}/logged/noleggio/delete/`,
    FIND_ALL_NOLEGGI_ADMIN: `${BASE_URL}/logged/noleggio/findAll`
  };

@Injectable({
  providedIn: 'root'
})
export class RentalService
{
  constructor(private http: HttpClient, private authService: AuthService) { }

  private getAuthHeaders(): HttpHeaders
  {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getRentalsByDateRange(request: DateControllerRequest): Observable<NoleggioDTO[] | MessageDTO>
  {
    const headers = this.getAuthHeaders();
    return this.http.post<NoleggioDTO[] | MessageDTO>(RENTAL_API.FIND_ALL_NOLEGGI_BY_DATA, request, { headers });
  }

  deleteRental(id: number): Observable<string>
  {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${RENTAL_API.ELIMINA_NOLEGGIO_BY_ID}${id}`, { headers, responseType: 'text' })
      .pipe(
        catchError((error: HttpErrorResponse) =>
        {
          let errorMessage = 'Errore durante l\'eliminazione del noleggio.';
          if (error.error && typeof error.error === 'string')
          {
            errorMessage = error.error;
          }
          else if (error.error && error.error.message)
          {
            errorMessage = error.error.message;
          }
          else if (error.status === 401 || error.status === 403)
          {
            errorMessage = 'Non autorizzato ad eliminare noleggi.';
          }
          console.error('Errore deleteRental:', error);
          return of(errorMessage);
        })
      );
  }

  getAllRentalsAdmin(): Observable<NoleggioDTO[] | MessageDTO>
  {
    const headers = this.getAuthHeaders();
    return this.http.get<NoleggioDTO[] | MessageDTO>(RENTAL_API.FIND_ALL_NOLEGGI_ADMIN, { headers })
      .pipe(
        catchError((error: HttpErrorResponse) =>
        {
          let errorMessage = 'Errore durante il recupero di tutti i noleggi.';
          if (error.error && error.error.message)
          {
            errorMessage = error.error.message;
          }
          else if (error.status === 401 || error.status === 403)
          {
            errorMessage = 'Non autorizzato a visualizzare tutti i noleggi.';
          }
          console.error('Errore getAllRentalsAdmin:', error);
          return of({ code: error.status, message: errorMessage });
        })
      );
  }
}
