import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';
import { AuthService } from '../../_services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProdottoDTO[] = [];
  errorMessage: string = '';

  constructor(
    private productService: ProductService,
    public authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.errorMessage = 'Impossibile caricare i prodotti. Riprova più tardi.';
      }
    });
  }

  editProduct(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/admin/products/edit', id]);
    }
  }

  deleteProduct(id: number | undefined): void {
    if (id && confirm('Sei sicuro di voler eliminare questo prodotto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          console.log('Product deleted successfully');
          this.loadProducts();
        },
        error: (err) => {
          console.error('Failed to delete product', err);
          this.errorMessage = 'Impossibile eliminare il prodotto.';
          if (err.status === 403) {
            this.errorMessage += ' Non hai i permessi necessari.';
          }
        }
      });
    }
  }
}
