// src/app/_services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UtenteResponseDTO, UtenteUpdateRequestDTO, UtenteCreateRequestDTO } from '../_models/auth';

@Injectable({
  providedIn: 'root'
})
export class UserService
{
  private baseUrl = 'http://localhost:8080/api/recensioni/utenti';

  constructor(private http: HttpClient) { }

  getMyDetails(): Observable<UtenteResponseDTO>
  {
    return this.http.get<UtenteResponseDTO>(`${this.baseUrl}/me`);
  }

  updateMyDetails(updateRequest: UtenteUpdateRequestDTO): Observable<UtenteResponseDTO>
  {
    return this.http.put<UtenteResponseDTO>(`${this.baseUrl}/me`, updateRequest);
  }

  getAllUsers(): Observable<UtenteResponseDTO[]>
  {
    return this.http.get<UtenteResponseDTO[]>(`${this.baseUrl}/admin`);
  }

  getUserById(id: number): Observable<UtenteResponseDTO>
  {
    return this.http.get<UtenteResponseDTO>(`${this.baseUrl}/admin/${id}`);
  }

  createUser(createRequest: UtenteCreateRequestDTO): Observable<UtenteResponseDTO>
  {
    return this.http.post<UtenteResponseDTO>(`${this.baseUrl}/admin`, createRequest);
  }

  updateUser(id: number, updateRequest: UtenteUpdateRequestDTO): Observable<UtenteResponseDTO>
  {
    return this.http.put<UtenteResponseDTO>(`${this.baseUrl}/admin/${id}`, updateRequest);
  }

  deleteUser(id: number): Observable<void>
  {
    return this.http.delete<void>(`${this.baseUrl}/admin/${id}`);
  }
}
