import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import {AuthService} from "./auth.service";
import {DateControllerRequest, MessageDTO, NoleggioDTO} from "../models/automobile.interface";


const BASE_URL = 'http://localhost:8080/autonoleggio';

const RENTAL_API =
  {
  FIND_ALL_NOLEGGI_BY_DATA: `${BASE_URL}/admin/noleggio/findByData`,
  ELIMINA_NOLEGGIO_BY_ID: `${BASE_URL}/admin/noleggio/elimina/`
};

@Injectable({
  providedIn: 'root'
})
export class RentalService {

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getRentalsByDateRange(request: DateControllerRequest): Observable<NoleggioDTO[] | MessageDTO> {
    const headers = this.getAuthHeaders();
    return this.http.post<NoleggioDTO[] | MessageDTO>(RENTAL_API.FIND_ALL_NOLEGGI_BY_DATA, request, { headers });
  }

  deleteRental(id: number): Observable<MessageDTO> {
    const headers = this.getAuthHeaders();
    return this.http.delete<MessageDTO>(`${RENTAL_API.ELIMINA_NOLEGGIO_BY_ID}${id}`, { headers });
  }
}
