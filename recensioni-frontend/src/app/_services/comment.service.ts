import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommentoDTO } from '../_models/comment';

@Injectable({
  providedIn: 'root'
})
export class CommentService
{
  private baseUrl = 'http://localhost:8080/api/recensioni/commenti';

  constructor(private http: HttpClient) { }

  getAllComments(): Observable<CommentoDTO[]>
  {
    return this.http.get<CommentoDTO[]>(this.baseUrl);
  }

  getCommentById(id: number): Observable<CommentoDTO>
  {
    return this.http.get<CommentoDTO>(`${this.baseUrl}/${id}`);
  }

  getCommentsByReview(reviewId: number): Observable<CommentoDTO[]>
  {
    return this.http.get<CommentoDTO[]>(`${this.baseUrl}/recensione/${reviewId}`);
  }

  createComment(comment: Omit<CommentoDTO, 'id'>): Observable<CommentoDTO>
  {
    return this.http.post<CommentoDTO>(this.baseUrl, comment);
  }

  updateComment(id: number, comment: CommentoDTO): Observable<CommentoDTO>
  {
    return this.http.put<CommentoDTO>(`${this.baseUrl}/${id}`, comment);
  }

  deleteComment(id: number): Observable<void>
  {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
