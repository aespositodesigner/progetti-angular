import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode: boolean = false;
  productId: number | null = null;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.productForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      descrizione: ['', [Validators.required, Validators.minLength(10)]],
      prezzo: [0, [Validators.required, Validators.min(0.01)]],
      disponibile: [true, Validators.required],
      categoria: ['', Validators.required],
      produttore: [''],
      immagineUrl: ['', Validators.pattern(/^https?:\/\/.+\.(jpg|jpeg|png|webp)$/)]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: params => {
        const id = params.get('id');
        if (id && !isNaN(+id)) {
          this.isEditMode = true;
          this.productId = +id;
          this.loadProductForEdit();
        }
      },
      error: err => {
        console.error('Error in route params:', err);
        this.toastr.error('Errore nel caricamento della pagina');
        this.router.navigate(['/products']);
      }
    });
  }

  loadProductForEdit(): void {
    if (this.productId) {
      this.isLoading = true;
      this.productService.getProductById(this.productId).subscribe({
        next: (data) => {
          this.productForm.patchValue(data);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading product:', err);
          this.toastr.error('Impossibile caricare il prodotto');
          this.router.navigate(['/products']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this.toastr.error('Compila correttamente tutti i campi obbligatori');
      return;
    }

    this.isLoading = true;
    const product: ProdottoDTO = this.productForm.value;

    const operation$ = this.isEditMode && this.productId
      ? this.productService.updateProduct(this.productId, product)
      : this.productService.createProduct(product);

    operation$.subscribe({
      next: () => {
        const message = this.isEditMode
          ? 'Prodotto aggiornato con successo'
          : 'Prodotto creato con successo';
        this.toastr.success(message);
        const redirectUrl = this.isEditMode
          ? ['/products', this.productId]
          : ['/products'];
        this.router.navigate(redirectUrl);
      },
      error: (err) => {
        console.error('Error saving product:', err);
        this.toastr.error(err.error?.message || 'Errore durante il salvataggio');
        this.isLoading = false;
      }
    });
  }

  get nome() { return this.productForm.get('nome'); }
  get descrizione() { return this.productForm.get('descrizione'); }
  get prezzo() { return this.productForm.get('prezzo'); }
  get categoria() { return this.productForm.get('categoria'); }
  get immagineUrl() { return this.productForm.get('immagineUrl'); }
}
