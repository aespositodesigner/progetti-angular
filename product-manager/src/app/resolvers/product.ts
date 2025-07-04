import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import {Product} from "../models/product";
import {ProductService} from "../services/product";
import {PRODUCTS_PATHS} from "../paths";

@Injectable({
  providedIn: 'root'
})
export class ProductResolver implements Resolve<Product | null>
{
  constructor(private productService: ProductService, private router: Router) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Product | null>
  {
    const idParam = route.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    console.log('Resolver: Tentativo di risolvere prodotto. ID estratto:', id);

    if (!id || isNaN(id))
    {
      console.error('Resolver: ID del prodotto non valido o mancante. Reindirizzamento.');
      this.router.navigate(['/prodotto', PRODUCTS_PATHS.LIST]);
      return of(null);
    }

    return this.productService.getProductById(id).pipe(
      tap(product =>
      {
        if (product)
        {
          console.log('Resolver: Prodotto ricevuto dal servizio:', product.id, product.nome);
        }
        else
        {
          console.warn(`Resolver: Servizio ha restituito null per ID ${id}.`);
        }
      }),
      map(product =>
      {
        if (product)
        {
          return product;
        }
        else
        {
          console.warn(`Resolver: Prodotto con ID ${id} non trovato dopo il map. Reindirizzamento.`);
          this.router.navigate(['/prodotto', PRODUCTS_PATHS.LIST]);
          return null;
        }
      }),
      catchError(error =>
      {
        console.error(`Resolver: ERRORE durante il caricamento del prodotto con ID ${id}:`, error);
        this.router.navigate(['/prodotto', PRODUCTS_PATHS.LIST]);
        return of(null);
      })
    );
  }
}
