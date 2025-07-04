import { Component, OnInit } from '@angular/core';
import {PRODUCTS_PATHS} from "../paths";
import {Product} from "../models/product";
import {ProductService} from "../services/product";
import {Router} from "@angular/router";


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit
{
  products: Product[] = [];
  productsPaths = PRODUCTS_PATHS;

  constructor(private productService: ProductService, private router: Router) { }

  ngOnInit(): void
  {
    this.loadProducts();
  }

  isLoading: boolean = false;

  loadProducts(): void
  {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (data: Product[]) =>
      {
        this.products = data;
        this.isLoading = false;
      },
      error: (err: any) =>
      {
        console.error('Error loading products', err);
        this.isLoading = false;
      }
    });
  }

  editProduct(id: number | undefined): void
  {
    if (id)
    {
      this.router.navigate(['/prodotto', 'modifica', id]);
    }
    else
    {
      console.warn('Impossibile modificare: ID prodotto non definito.');
    }
  }

  deleteProduct(id: number | undefined): void
  {
    if (id && confirm('Sei sicuro di voler eliminare questo prodotto?'))
    {
      this.productService.deleteProduct(id).subscribe({
        next: () =>
        {
          console.log('Prodotto eliminato con successo!');
          this.loadProducts();
        },
        error: (err: any) =>
        {
          console.error('Errore durante l\'eliminazione del prodotto', err);
        }
      });
    } else if (!id) {
      console.warn('Impossibile eliminare: ID prodotto non definito.');
    }
  }

  goToCreateProduct(): void
  {
    this.router.navigate(['/prodotto', PRODUCTS_PATHS.CREATE]);
  }
}
