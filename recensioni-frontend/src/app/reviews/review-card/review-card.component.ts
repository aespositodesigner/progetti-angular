import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { RecensioneDTO } from '../../_models/review';
import { CommentService } from '../../_services/comment.service';
import { CommentoDTO } from '../../_models/comment';
import { AuthService } from '../../_services/auth.service';
import { ReviewService } from '../../_services/review.service';
import { UtenteResponseDTO } from '../../_models/user';
import { ToastrService } from 'ngx-toastr';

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

  isLoggedIn: boolean = false;
  canEditOrDelete: boolean = false;
  canApprove: boolean = false;
  isUseful: boolean | null = null;
  hasVoted: boolean = false;

  constructor(
    private commentService: CommentService,
    public authService: AuthService,
    private reviewService: ReviewService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe({
      next: (user) => {
        this.isLoggedIn = user !== null;
        if (user && this.review) {
          this.canEditOrDelete = (user.id === this.review.idAutore) || this.authService.hasRole('ADMIN');
          this.canApprove = this.authService.hasRole('ADMIN');
          this.checkUserVote();
        } else {
          this.resetPermissions();
        }
      },
      error: (err) => {
        console.error('Error fetching user data:', err);
        this.resetPermissions();
      }
    });
  }

  private resetPermissions(): void {
    this.canEditOrDelete = false;
    this.canApprove = false;
    this.isUseful = null;
    this.hasVoted = false;
  }

  toggleComments(): void {
    this.showComments = !this.showComments;
    if (this.showComments && this.review.id) {
      this.loadComments(this.review.id);
    }
  }

  loadComments(reviewId: number): void {
    this.commentService.getCommentsByReview(reviewId).subscribe({
      next: (data) => this.comments = data,
      error: (err) => {
        console.error('Error loading comments:', err);
        this.toastr.error('Errore nel caricamento dei commenti');
      }
    });
  }

  onCommentAdded(newComment: CommentoDTO): void {
    this.comments.push(newComment);
    this.showCommentForm = false;
    this.toastr.success('Commento aggiunto con successo!');
  }

  onCommentDeleted(): void {
    if (this.review.id) {
      this.loadComments(this.review.id);
      this.toastr.success('Commento eliminato con successo!');
    }
  }

  toggleEditReview(): void {
    this.showEditForm = !this.showEditForm;
  }

  onReviewUpdated(updatedReview: RecensioneDTO): void {
    this.review = { ...this.review, ...updatedReview };
    this.showEditForm = false;
    this.toastr.success('Recensione aggiornata con successo!');
    this.reviewUpdated.emit(this.review);
  }

  onReviewEditCancelled(): void {
    this.showEditForm = false;
    this.toastr.info('Modifica recensione annullata');
  }

  deleteReview(): void {
    if (confirm('Sei sicuro di voler eliminare questa recensione?')) {
      if (this.review.id) {
        this.reviewService.deleteReview(this.review.id).subscribe({
          next: () => {
            this.toastr.success('Recensione eliminata con successo!');
            this.reviewDeleted.emit(this.review.id);
          },
          error: (err) => {
            console.error('Error deleting review:', err);
            this.toastr.error(err.error?.message || 'Errore durante l\'eliminazione');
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
            this.toastr.success('Recensione approvata con successo!');
            this.reviewApproved.emit(this.review);
          },
          error: (err) => {
            console.error('Error approving review:', err);
            this.toastr.error(err.error?.message || 'Errore durante l\'approvazione');
          }
        });
      }
    }
  }

  checkUserVote(): void {
    const currentUser = this.authService.currentUserValue;
    if (currentUser && this.review.id) {
      this.reviewService.getMyVoteForReview(this.review.id).subscribe({
        next: (vote) => {
          this.isUseful = vote?.utile ?? null;
          this.hasVoted = vote !== null;
        },
        error: (err) => {
          console.error('Error checking user vote:', err);
          this.isUseful = null;
          this.hasVoted = false;
        }
      });
    }
  }

  vote(isUseful: boolean): void {
    if (this.review.id) {
      this.reviewService.voteReview(this.review.id, isUseful).subscribe({
        next: () => {
          this.isUseful = isUseful;
          this.hasVoted = true;
          this.toastr.success(`Voto registrato come ${isUseful ? 'utile' : 'non utile'}`);
        },
        error: (err) => {
          console.error('Error voting:', err);
          this.toastr.error(err.error?.message || 'Errore durante il voto');
        }
      });
    }
  }

  removeVote(): void {
    if (this.review.id) {
      this.reviewService.removeVote(this.review.id).subscribe({
        next: () => {
          this.isUseful = null;
          this.hasVoted = false;
          this.toastr.success('Voto rimosso con successo');
        },
        error: (err) => {
          console.error('Error removing vote:', err);
          this.toastr.error(err.error?.message || 'Errore durante la rimozione del voto');
        }
      });
    }
  }
}
