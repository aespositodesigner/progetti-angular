import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';
import { AuthService } from '../../_services/auth.service';
import { ReviewService } from '../../_services/review.service';
import { RecensioneDTO } from '../../_models/review';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: ProdottoDTO | null = null;
  productId: number | null = null;
  reviews: RecensioneDTO[] = [];
  isLoading: boolean = false;
  isDeleting: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router,
    public authService: AuthService,
    private reviewService: ReviewService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: params => {
        const idParam = params.get('id');
        if (idParam && !isNaN(+idParam)) {
          this.productId = +idParam;
          this.loadProductDetails(this.productId);
          this.loadProductReviews(this.productId);
        } else {
          this.router.navigate(['/products']);
        }
      },
      error: err => {
        console.error('Error in route params:', err);
        this.router.navigate(['/products']);
      }
    });
  }

  loadProductDetails(id: number): void {
    this.isLoading = true;
    this.productService.getProductById(id).subscribe({
      next: (data: ProdottoDTO) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching product details', err);
        this.toastr.error('Prodotto non trovato');
        this.router.navigate(['/products']);
      }
    });
  }

  loadProductReviews(id: number): void {
    this.reviewService.getReviewsByProduct(id).subscribe({
      next: (data: RecensioneDTO[]) => {
        this.reviews = data;
      },
      error: (err) => {
        console.error('Error fetching reviews', err);
        this.toastr.error('Errore nel caricamento delle recensioni');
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
      this.isDeleting = true;
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.toastr.success('Prodotto eliminato con successo');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error deleting product', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'eliminazione');
          this.isDeleting = false;
        }
      });
    }
  }
}
