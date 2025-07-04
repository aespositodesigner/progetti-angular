import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { RecensioneDTO } from '../../_models/review';
import { CommentService } from '../../_services/comment.service';
import { CommentoDTO } from '../../_models/comment';
import { AuthService } from '../../_services/auth.service';
import { ReviewService } from '../../_services/review.service';
import { UtenteResponseDTO } from '../../_models/user';

@Component({
  selector: 'app-review-card',
  templateUrl: './review-card.component.html',
  styleUrls: ['./review-card.component.css']
})
export class ReviewCardComponent implements OnInit {
  @Input() review!: RecensioneDTO;
  @Output() reviewDeleted = new EventEmitter<number>();
  @Output() reviewApproved = new EventEmitter<RecensioneDTO>();
  @Output() reviewUpdated = new EventEmitter<RecensioneDTO>();

  comments: CommentoDTO[] = [];
  showComments: boolean = false;
  showCommentForm: boolean = false;
  showEditForm: boolean = false;
  message: string = '';
  isError: boolean = false;

  isLoggedIn: boolean = false;
  canEditOrDelete: boolean = false;
  canApprove: boolean = false;

  isUseful: boolean | null = null;
  hasVoted: boolean = false;

  constructor(
    private commentService: CommentService,
    public authService: AuthService,
    private reviewService: ReviewService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser.subscribe((user: UtenteResponseDTO | null) => {
      this.isLoggedIn = user !== null;
      if (user && this.review) {
        this.canEditOrDelete = (user.id === this.review.idAutore) || this.authService.isAdmin();
        this.canApprove = this.authService.isAdmin();

        this.checkUserVote();
      } else {
        this.canEditOrDelete = false;
        this.canApprove = false;
        this.isUseful = null;
        this.hasVoted = false;
      }
    });
  }

  toggleComments(): void {
    this.showComments = !this.showComments;
    if (this.showComments && this.review.id) {
      this.loadComments(this.review.id);
    }
  }

  toggleCommentForm(): void {
    this.showCommentForm = !this.showCommentForm;
  }

  loadComments(reviewId: number): void {
    this.commentService.getCommentsByReview(reviewId).subscribe({
      next: (data) => {
        this.comments = data;
      },
      error: (err) => {
        console.error('Errore nel caricamento dei commenti:', err);
        this.message = 'Errore nel caricamento dei commenti.';
        this.isError = true;
      }
    });
  }

  onCommentAdded(newComment: CommentoDTO): void {
    this.comments.push(newComment);
    this.showCommentForm = false;
    this.message = 'Commento aggiunto con successo!';
    this.isError = false;
  }

  onCommentDeleted(): void {
    if (this.review.id) {
      this.loadComments(this.review.id);
      this.message = 'Commento eliminato con successo!';
      this.isError = false;
    }
  }

  toggleEditReview(): void {
    this.showEditForm = !this.showEditForm;
  }

  onReviewUpdated(updatedReview: RecensioneDTO): void {
    this.review = { ...this.review, ...updatedReview };
    this.showEditForm = false;
    this.message = 'Recensione aggiornata con successo!';
    this.isError = false;
    this.reviewUpdated.emit(this.review);
  }

  onReviewEditCancelled(): void {
    this.showEditForm = false;
    this.message = 'Modifica recensione annullata.';
    this.isError = false;
  }

  deleteReview(): void {
    if (confirm('Sei sicuro di voler eliminare questa recensione?')) {
      if (this.review.id) {
        this.reviewService.deleteReview(this.review.id).subscribe({
          next: () => {
            this.message = 'Recensione eliminata con successo!';
            this.isError = false;
            this.reviewDeleted.emit(this.review.id!);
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

  approveReview(): void {
    if (confirm('Sei sicuro di voler approvare questa recensione?')) {
      if (this.review.id) {
        this.reviewService.approveReview(this.review.id).subscribe({
          next: (updatedReview) => {
            this.review.approvata = updatedReview.approvata;
            this.message = 'Recensione approvata con successo!';
            this.isError = false;
            this.reviewApproved.emit(this.review);
          },
          error: (err) => {
            console.error('Errore nell\'approvazione della recensione:', err);
            this.message = err.error?.message || 'Errore durante l\'approvazione della recensione.';
            this.isError = true;
          }
        });
      }
    }
  }

  checkUserVote(): void {
    const currentUser = this.authService.getCurrentUserValue();
    if (currentUser) {
      if (currentUser.id === 1 && this.review.id === 1) {
        this.isUseful = true;
        this.hasVoted = true;
      } else if (currentUser.id === 2 && this.review.id === 1) {
        this.isUseful = false;
        this.hasVoted = true;
      } else {
        this.isUseful = null;
        this.hasVoted = false;
      }
    } else {
      this.isUseful = null;
      this.hasVoted = false;
    }
  }

  vote(isUseful: boolean): void {
    console.log(`Utente vota recensione ${this.review.id}: ${isUseful ? 'utile' : 'non utile'}`);
    this.isUseful = isUseful;
    this.hasVoted = true;
    this.message = `Hai votato la recensione come ${isUseful ? 'utile' : 'non utile'}.`;
    this.isError = false;
  }

  removeVote(): void {
    console.log(`Utente rimuove voto dalla recensione ${this.review.id}`);
    this.isUseful = null;
    this.hasVoted = false;
    this.message = 'Voto rimosso con successo.';
    this.isError = false;
  }
}
