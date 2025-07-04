import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';
import { AuthService } from '../../_services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProdottoDTO[] = [];
  isLoading: boolean = false;
  isDeleting: { [key: number]: boolean } = {};

  constructor(
    private productService: ProductService,
    public authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.toastr.error('Impossibile caricare i prodotti');
        this.isLoading = false;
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
      this.isDeleting[id] = true;
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.toastr.success('Prodotto eliminato con successo');
          this.loadProducts();
        },
        error: (err) => {
          console.error('Failed to delete product', err);
          this.toastr.error(err.error?.message || 'Impossibile eliminare il prodotto');
          this.isDeleting[id] = false;
        }
      });
    }
  }

  trackByProductId(index: number, product: ProdottoDTO): number {
    return product.id!;
  }
}
