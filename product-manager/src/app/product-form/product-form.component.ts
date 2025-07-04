import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {Product} from "../models/product";

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit, OnChanges
{
  @Input() product: Product | null = null;
  @Output() formSubmit = new EventEmitter<Product>();

  productForm!: FormGroup;
  submitting: boolean = false;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void
  {
    this.initForm(this.product);
  }

  ngOnChanges(changes: SimpleChanges): void
  {
    if (changes['product'] && changes['product'].currentValue)
    {
      this.initForm(changes['product'].currentValue);
    }
  }

  private initForm(product: Product | null): void
  {
    this.productForm = this.fb.group({
      id: [product ? product.id : null],
      nome: [product ? product.nome : '', Validators.required],
      descrizione: [product ? product.descrizione : ''],
      qta: [product ? product.qta : 0, [Validators.required, Validators.min(0)]],
      prezzo: [product ? product.prezzo : 0, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void
  {
    if (this.productForm.valid)
    {
      this.formSubmit.emit(this.productForm.value);
    }
    else
    {
      this.productForm.markAllAsTouched();
    }
  }

  setSubmitting(isSubmitting: boolean): void
  {
    this.submitting = isSubmitting;
  }
}
