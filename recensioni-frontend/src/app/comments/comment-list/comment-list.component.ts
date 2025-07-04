import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommentoDTO } from '../../_models/comment';
import { CommentService } from '../../_services/comment.service';
import { AuthService } from '../../_services/auth.service';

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

  isLoggedIn: boolean = false;

  constructor(
    private commentService: CommentService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.isLoggedIn = !!user;
    });
  }

  getParentComments(): CommentoDTO[] {
    return this.comments.filter(comment => comment.idCommentoPadre === null || comment.idCommentoPadre === 0);
  }

  getChildComments(parentId: number): CommentoDTO[] {
    return this.comments.filter(comment => comment.idCommentoPadre === parentId);
  }

  canEditOrDelete(comment: CommentoDTO): boolean {
    const currentUser = this.authService.getCurrentUserValue();
    return !!currentUser && (currentUser.username === comment.autoreUsername || this.authService.isAdmin());
  }

  deleteComment(commentId: number): void {
    if (confirm('Sei sicuro di voler eliminare questo commento?')) {
      this.commentService.deleteComment(commentId).subscribe({
        next: () => {
          console.log('Commento eliminato con successo!');
          this.commentDeleted.emit();
        },
        error: (err) => {
          console.error('Errore durante l\'eliminazione del commento:', err);
          alert(err.error?.message || 'Errore durante l\'eliminazione del commento.');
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

  onCommentFormCancelled(): void {
    this.editCommentId = null;
    this.replyToCommentId = null;
  }
}
