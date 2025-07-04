import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RecensioneDTO } from '../../_models/review';
import { ReviewService } from '../../_services/review.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-review-form',
  templateUrl: './review-form.component.html',
  styleUrls: ['./review-form.component.css']
})
export class ReviewFormComponent implements OnInit {
  @Input() idProdotto: number | null = null;
  @Input() existingReview: RecensioneDTO | null = null;
  @Output() reviewSubmitted = new EventEmitter<RecensioneDTO>();
  @Output() reviewCancelled = new EventEmitter<void>();

  reviewForm: FormGroup;
  isEditMode: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private fb: FormBuilder,
    private reviewService: ReviewService,
    private route: ActivatedRoute
  ) {
    this.reviewForm = this.fb.group({
      titolo: ['', [Validators.required, Validators.maxLength(255)]],
      contenuto: ['', [Validators.required, Validators.maxLength(1000)]],
      valutazione: [null, [Validators.required, Validators.min(1), Validators.max(5)]]
    });
  }

  ngOnInit(): void {
    if (this.existingReview) {
      this.isEditMode = true;
      this.reviewForm.patchValue(this.existingReview);
    } else if (this.idProdotto) {
      this.isEditMode = false;
    } else {
      this.route.paramMap.subscribe(params => {
        const prodId = Number(params.get('productId'));
        if (prodId) {
          this.idProdotto = prodId;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.reviewForm.valid && this.idProdotto) {
      const reviewData: RecensioneDTO = {
        ...this.reviewForm.value,
        idProdotto: this.idProdotto
      };

      if (this.isEditMode && this.existingReview?.id) {
        this.reviewService.updateReview(this.existingReview.id, reviewData).subscribe({
          next: (res) => {
            this.message = 'Recensione aggiornata con successo!';
            this.isError = false;
            this.reviewSubmitted.emit(res);
            this.reviewForm.reset();
          },
          error: (err) => {
            console.error('Errore nell\'aggiornamento della recensione:', err);
            this.message = err.error?.message || 'Errore durante l\'aggiornamento della recensione.';
            this.isError = true;
          }
        });
      } else {
        this.reviewService.createReview(reviewData).subscribe({
          next: (res) => {
            this.message = 'Recensione creata con successo!';
            this.isError = false;
            this.reviewSubmitted.emit(res);
            this.reviewForm.reset();
          },
          error: (err) => {
            console.error('Errore nella creazione della recensione:', err);
            this.message = err.error?.message || 'Errore durante la creazione della recensione.';
            this.isError = true;
          }
        });
      }
    } else {
      this.message = 'Assicurati di aver selezionato il prodotto e compilato tutti i campi obbligatori.';
      this.isError = true;
    }
  }

  onCancel(): void {
    this.reviewForm.reset();
    this.reviewCancelled.emit();
  }
}
