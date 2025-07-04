import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';
import { AuthService } from '../../_services/auth.service';
import { ReviewService } from '../../_services/review.service';
import { RecensioneDTO } from '../../_models/review';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: ProdottoDTO | undefined;
  public productId: number | null = null;
  reviews: RecensioneDTO[] = [];
  public authService: AuthService;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router,
    authService: AuthService,
    private reviewService: ReviewService
  ) {
    this.authService = authService;
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.productId = +idParam;
        this.loadProductDetails(this.productId);
        this.loadProductReviews(this.productId);
      }
    });
  }

  loadProductDetails(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (data: ProdottoDTO) => {
        this.product = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error fetching product details', err);
        this.router.navigate(['/products']);
      }
    });
  }

  loadProductReviews(id: number): void {
    this.reviewService.getReviewsByProduct(id).subscribe({
      next: (data: RecensioneDTO[]) => {
        this.reviews = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error fetching reviews', err);
      }
    });
  }

  onReviewAdded(newReview: RecensioneDTO): void {
    if (this.productId) {
      this.loadProductReviews(this.productId);
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questo prodotto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Prodotto eliminato con successo!');
          this.router.navigate(['/products']);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Error deleting product', err);
          alert('Errore durante l\'eliminazione del prodotto.');
        }
      });
    }
  }
}
