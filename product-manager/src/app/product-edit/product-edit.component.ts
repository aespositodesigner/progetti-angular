import {Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product';

import { ProductService } from '../services/product';
import {ModificaProdotto} from "../models/modifica-prodotto";

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit
{
  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const productId = +id;
      this.productService.getProductById(productId).subscribe({
        next: (product) => this.product = product,
        error: (err) => {
          alert(err.message);
          this.router.navigate(['/prodotto/lista']);
        }
      });
    }
  }

  onUpdateProduct(updatedProduct: Product): void {
    if (!updatedProduct.id) {
      alert('ID prodotto mancante');
      return;
    }

    const productData: ModificaProdotto = {
      nome: updatedProduct.nome,
      descrizione: updatedProduct.descrizione || '',
      qta: updatedProduct.qta,
      prezzo: updatedProduct.prezzo
    };

    this.productService.updateProduct(updatedProduct.id, productData).subscribe({
      next: () => {
        alert('Prodotto aggiornato con successo!');
        this.router.navigate(['/prodotto/lista']);
      },
      error: (err) => alert(err.message)
    });
  }
}
