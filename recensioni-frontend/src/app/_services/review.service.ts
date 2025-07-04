import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RecensioneDTO } from '../_models/review';
import { VotoRecensioneDTO } from '../_models/vote';

@Injectable({
  providedIn: 'root'
})
export class ReviewService
{
  private baseUrl = 'http://localhost:8080/recensioni/api/recensioni';
  private voteBaseUrl = 'http://localhost:8080/recensioni/api/voti-recensioni';

  constructor(private http: HttpClient) { }

  getAllReviews(): Observable<RecensioneDTO[]>
  {
    return this.http.get<RecensioneDTO[]>(this.baseUrl);
  }

  getReviewById(id: number): Observable<RecensioneDTO>
  {
    return this.http.get<RecensioneDTO>(`${this.baseUrl}/${id}`);
  }

  getReviewsByProduct(productId: number): Observable<RecensioneDTO[]>
  {
    return this.http.get<RecensioneDTO[]>(`${this.baseUrl}/prodotto/${productId}`);
  }

  getReviewsByAuthor(authorId: number): Observable<RecensioneDTO[]>
  {
    return this.http.get<RecensioneDTO[]>(`${this.baseUrl}/autore/${authorId}`);
  }

  createReview(review: Omit<RecensioneDTO, 'id'>): Observable<RecensioneDTO>
  {
    return this.http.post<RecensioneDTO>(this.baseUrl, review);
  }

  updateReview(id: number, review: RecensioneDTO): Observable<RecensioneDTO>
  {
    return this.http.put<RecensioneDTO>(`${this.baseUrl}/${id}`, review);
  }

  deleteReview(id: number): Observable<void>
  {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  approveReview(id: number): Observable<RecensioneDTO>
  {
    return this.http.patch<RecensioneDTO>(`${this.baseUrl}/${id}/approva`, {});
  }

  voteReview(recensioneId: number, utile: boolean): Observable<VotoRecensioneDTO>
  {
    return this.http.post<VotoRecensioneDTO>(
      `${this.voteBaseUrl}/${recensioneId}/vota`,
      null,
      { params: { utile: utile.toString() } }
    );
  }

  getMyVoteForReview(recensioneId: number): Observable<VotoRecensioneDTO>
  {
    return this.http.get<VotoRecensioneDTO>(`${this.voteBaseUrl}/${recensioneId}/my-vote`);
  }

  removeVote(recensioneId: number): Observable<void>
  {
    return this.http.delete<void>(`${this.voteBaseUrl}/${recensioneId}/rimuovi-voto`);
  }
}
