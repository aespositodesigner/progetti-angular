import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { Product } from '../models/product';

import { catchError } from 'rxjs/operators';
import {ModificaProdotto} from "../models/modifica-prodotto";

@Injectable({
  providedIn: 'root'
})
export class ProductService
{
  private apiUrl = 'http://localhost:8080/prodotto';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]>
  {
    return this.http.get<Product[]>(`${this.apiUrl}/lista`);
  }

  getProductById(id: number): Observable<Product>
  {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  createProduct(product: Product): Observable<Product>
  {
    const { id, ...productWithoutId } = product;
    return this.http.post<Product>(`${this.apiUrl}/inserisci`, productWithoutId);
  }

  updateProduct(id: number, productData: ModificaProdotto): Observable<Product> {
    return this.http.put<Product>(
      `${this.apiUrl}/modifica/${id}`,
      productData
    ).pipe(
      catchError(error => {
        const errorMsg = error.error?.message || error.message;
        throw new Error(errorMsg);
      })
    );
  }

  deleteProduct(id: number): Observable<void>
  {
    return this.http.delete<void>(`${this.apiUrl}/elimina/${id}`);
  }

  private handleError(error: HttpErrorResponse)
  {
    if (error.error?.errors)
    {
      const errorMessage = error.error.errors
        .map((err: any) => `${err.field}: ${err.message}`)
        .join(', ');
      return throwError(() => new Error(errorMessage));
    }
    return throwError(() => new Error(error.message || 'Errore sconosciuto'));
  }
}
