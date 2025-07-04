import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
import { PRODUCTS_PATHS } from '../paths';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent implements OnInit
{
  @ViewChild(ProductFormComponent) productFormRef!: ProductFormComponent;

  constructor(
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void { }

  onCreateProduct(newProduct: Product): void
  {
    if (this.productFormRef)
    {
      this.productFormRef.setSubmitting(true);
    }

    this.productService.createProduct(newProduct).subscribe({
      next: (res: Product) =>
      {
        console.log('Prodotto creato:', res);
        this.router.navigate(['/prodotto', PRODUCTS_PATHS.LIST]);
      },
      error: (err: any) =>
      {
        console.error('Errore durante la creazione del prodotto', err);
        if (this.productFormRef)
        {
          this.productFormRef.setSubmitting(false);
        }
      }
    });
  }
}
