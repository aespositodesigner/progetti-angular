import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../_services/review.service';
import { RecensioneDTO } from '../../_models/review';
import { AuthService } from '../../_services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-review-moderation',
  templateUrl: './review-moderation.component.html',
  styleUrls: ['./review-moderation.component.css']
})
export class ReviewModerationComponent implements OnInit {
  reviewsToModerate: RecensioneDTO[] = [];
  isLoading: boolean = false;

  constructor(
    private reviewService: ReviewService,
    private authService: AuthService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    if (this.authService.hasRole('ADMIN')) {
      this.loadReviewsForModeration();
    } else {
      this.toastr.error('Non hai i permessi per accedere a questa sezione');
    }
  }

  loadReviewsForModeration(): void {
    this.isLoading = true;
    this.reviewService.getAllReviews().subscribe({
      next: (data) => {
        this.reviewsToModerate = data.filter(review => !review.approvata);
        this.isLoading = false;
        if (this.reviewsToModerate.length === 0) {
          this.toastr.info('Nessuna recensione da moderare al momento');
        }
      },
      error: (err) => {
        console.error('Errore nel caricamento delle recensioni:', err);
        this.toastr.error('Errore nel caricamento delle recensioni');
        this.isLoading = false;
      }
    });
  }

  approveReview(id: number): void {
    if (confirm('Sei sicuro di voler approvare questa recensione?')) {
      this.isLoading = true;
      this.reviewService.approveReview(id).subscribe({
        next: (updatedReview) => {
          this.toastr.success('Recensione approvata con successo');
          this.reviewsToModerate = this.reviewsToModerate.filter(review => review.id !== updatedReview.id);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Errore nell\'approvazione:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'approvazione');
          this.isLoading = false;
        }
      });
    }
  }

  deleteReview(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questa recensione?')) {
      this.isLoading = true;
      this.reviewService.deleteReview(id).subscribe({
        next: () => {
          this.toastr.success('Recensione eliminata con successo');
          this.reviewsToModerate = this.reviewsToModerate.filter(review => review.id !== id);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Errore nell\'eliminazione:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'eliminazione');
          this.isLoading = false;
        }
      });
    }
  }
}
