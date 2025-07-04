import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProdottoDTO } from '../_models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService
{
  private baseUrl = 'http://localhost:8080/recensioni/api/prodotti';

  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<ProdottoDTO[]>
  {
    return this.http.get<ProdottoDTO[]>(this.baseUrl);
  }

  getProductById(id: number): Observable<ProdottoDTO>
  {
    return this.http.get<ProdottoDTO>(`${this.baseUrl}/${id}`);
  }

  createProduct(product: Omit<ProdottoDTO, 'id'>): Observable<ProdottoDTO>
  {
    return this.http.post<ProdottoDTO>(this.baseUrl, product);
  }

  updateProduct(id: number, product: ProdottoDTO): Observable<ProdottoDTO>
  {
    return this.http.put<ProdottoDTO>(`${this.baseUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void>
  {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
