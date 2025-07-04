import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommentoDTO } from '../../_models/comment';
import { CommentService } from '../../_services/comment.service';
import { AuthService } from '../../_services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-comment-list',
  templateUrl: './comment-list.component.html',
  styleUrls: ['./comment-list.component.css']
})
export class CommentListComponent implements OnInit {
  @Input() comments: CommentoDTO[] = [];
  @Input() idRecensione: number | null = null;
  @Output() commentDeleted = new EventEmitter<void>();

  replyToCommentId: number | null = null;
  editCommentId: number | null = null;
  isLoading: { [key: number]: boolean } = {};
  isLoggedIn: boolean = false;

  constructor(
    private commentService: CommentService,
    private authService: AuthService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
    });
  }

  getParentComments(): CommentoDTO[] {
    return this.comments.filter(comment => !comment.idCommentoPadre);
  }

  getChildComments(parentId: number): CommentoDTO[] {
    return this.comments
      .filter(comment => comment.idCommentoPadre === parentId)
      .sort((a, b) => new Date(a.dataCreazione).getTime() - new Date(b.dataCreazione).getTime());
  }

  canEditOrDelete(comment: CommentoDTO): boolean {
    const currentUser = this.authService.currentUserValue;
    return !!currentUser && (currentUser.username === comment.autoreUsername || this.authService.hasRole('ADMIN'));
  }

  deleteComment(commentId: number): void {
    if (confirm('Sei sicuro di voler eliminare questo commento?')) {
      this.isLoading[commentId] = true;
      this.commentService.deleteComment(commentId).subscribe({
        next: () => {
          this.toastr.success('Commento eliminato con successo');
          this.commentDeleted.emit();
          this.isLoading[commentId] = false;
        },
        error: (err) => {
          console.error('Errore durante l\'eliminazione:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'eliminazione');
          this.isLoading[commentId] = false;
        }
      });
    }
  }

  toggleReplyForm(commentId: number): void {
    this.replyToCommentId = this.replyToCommentId === commentId ? null : commentId;
    this.editCommentId = null;
  }

  onReplySubmitted(newComment: CommentoDTO): void {
    this.comments.push(newComment);
    this.replyToCommentId = null;
  }

  toggleEditForm(comment: CommentoDTO): void {
    this.editCommentId = this.editCommentId === comment.id ? null : comment.id!;
    this.replyToCommentId = null;
  }

  onCommentUpdated(updatedComment: CommentoDTO): void {
    const index = this.comments.findIndex(c => c.id === updatedComment.id);
    if (index !== -1) {
      this.comments[index] = updatedComment;
    }
    this.editCommentId = null;
  }

  onCommentFormCancelled(): void
  {
    this.editCommentId = null;
    this.replyToCommentId = null;
  }

  trackByCommentId(index: number, comment: CommentoDTO): number
  {
    return comment.id!;
  }
}
