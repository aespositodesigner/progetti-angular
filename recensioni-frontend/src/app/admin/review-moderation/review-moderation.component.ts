import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../_services/review.service';
import { RecensioneDTO } from '../../_models/review';
import { AuthService } from '../../_services/auth.service';

@Component({
  selector: 'app-review-moderation',
  templateUrl: './review-moderation.component.html',
  styleUrls: ['./review-moderation.component.css']
})
export class ReviewModerationComponent implements OnInit {
  reviewsToModerate: RecensioneDTO[] = [];
  message: string = '';
  isError: boolean = false;

  constructor(
    private reviewService: ReviewService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    if (this.authService.isAdmin()) {
      this.loadReviewsForModeration();
    } else {
      this.message = 'Non hai i permessi per accedere a questa sezione.';
      this.isError = true;
    }
  }

  loadReviewsForModeration(): void {
    this.reviewService.getAllReviews().subscribe({
      next: (data) => {
        this.reviewsToModerate = data.filter(review => !review.approvata);
        if (this.reviewsToModerate.length === 0) {
          this.message = 'Nessuna recensione da moderare al momento.';
          this.isError = false;
        } else {
          this.message = '';
        }
      },
      error: (err) => {
        console.error('Errore nel caricamento delle recensioni per la moderazione:', err);
        this.message = 'Errore nel caricamento delle recensioni.';
        this.isError = true;
      }
    });
  }

  approveReview(id: number): void {
    if (confirm('Sei sicuro di voler approvare questa recensione?')) {
      this.reviewService.approveReview(id).subscribe({
        next: (updatedReview) => {
          this.message = 'Recensione approvata con successo!';
          this.isError = false;
          this.reviewsToModerate = this.reviewsToModerate.filter(review => review.id !== updatedReview.id);
          if (this.reviewsToModerate.length === 0) {
            this.message = 'Nessuna recensione da moderare al momento.';
          }
        },
        error: (err) => {
          console.error('Errore nell\'approvazione della recensione:', err);
          this.message = err.error?.message || 'Errore durante l\'approvazione della recensione.';
          this.isError = true;
        }
      });
    }
  }

  deleteReview(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questa recensione?')) {
      this.reviewService.deleteReview(id).subscribe({
        next: () => {
          this.message = 'Recensione eliminata con successo!';
          this.isError = false;
          this.reviewsToModerate = this.reviewsToModerate.filter(review => review.id !== id);
          if (this.reviewsToModerate.length === 0) {
            this.message = 'Nessuna recensione da moderare al momento.';
          }
        },
        error: (err) => {
          console.error('Errore nell\'eliminazione della recensione:', err);
          this.message = err.error?.message || 'Errore durante l\'eliminazione della recensione.';
          this.isError = true;
        }
      });
    }
  }
}
