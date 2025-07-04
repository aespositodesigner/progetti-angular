import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../_services/product.service';
import { ProdottoDTO } from '../../_models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode: boolean = false;
  productId: number | null = null;
  message: string = '';
  isError: boolean = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    public router: Router
  ) {
    this.productForm = this.fb.group({
      nome: ['', Validators.required],
      descrizione: ['', Validators.required],
      prezzo: [0, [Validators.required, Validators.min(0)]],
      disponibile: [true]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.productId = +id;
        this.productService.getProductById(this.productId).subscribe({
          next: (data) => {
            this.productForm.patchValue(data);
          },
          error: (err) => {
            console.error('Errore nel caricamento del prodotto per la modifica:', err);
            this.message = 'Impossibile caricare il prodotto per la modifica.';
            this.isError = true;
          }
        });
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      const product: ProdottoDTO = this.productForm.value;

      if (this.isEditMode && this.productId) {
        this.productService.updateProduct(this.productId, product).subscribe({
          next: () => {
            this.message = 'Prodotto aggiornato con successo!';
            this.isError = false;
            this.router.navigate(['/products', this.productId]);
          },
          error: (err) => {
            console.error('Errore durante l\'aggiornamento del prodotto:', err);
            this.message = err.error?.message || 'Errore durante l\'aggiornamento del prodotto.';
            this.isError = true;
          }
        });
      }
      else
      {
        this.productService.createProduct(product).subscribe({
          next: () => {
            this.message = 'Prodotto creato con successo!';
            this.isError = false;
            this.router.navigate(['/products']);
          },
          error: (err) => {
            console.error('Errore durante la creazione del prodotto:', err);
            this.message = err.error?.message || 'Errore durante la creazione del prodotto.';
            this.isError = true;
          }
        });
      }
    } else {
      this.message = 'Compila tutti i campi richiesti.';
      this.isError = true;
    }
  }
}
