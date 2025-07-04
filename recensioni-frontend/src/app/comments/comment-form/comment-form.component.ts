import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommentoDTO } from '../../_models/comment';
import { CommentService } from '../../_services/comment.service';

@Component({
  selector: 'app-comment-form',
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.css']
})
export class CommentFormComponent implements OnInit {
  @Input() idRecensione: number | null = null;
  @Input() idCommentoPadre: number | null = null;
  @Input() existingComment: CommentoDTO | null = null;
  @Output() commentSubmitted = new EventEmitter<CommentoDTO>();
  @Output() commentCancelled = new EventEmitter<void>();

  commentForm: FormGroup;
  isEditMode: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private fb: FormBuilder,
    private commentService: CommentService
  ) {
    this.commentForm = this.fb.group({
      contenuto: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    if (this.existingComment) {
      this.isEditMode = true;
      this.commentForm.patchValue(this.existingComment);
    }
  }

  onSubmit(): void {
    if (this.commentForm.valid && this.idRecensione) {
      const commentData: CommentoDTO = {
        ...this.commentForm.value,
        idRecensione: this.idRecensione,
        idCommentoPadre: this.idCommentoPadre || undefined
      };

      if (this.isEditMode && this.existingComment?.id) {
        this.commentService.updateComment(this.existingComment.id, commentData).subscribe({
          next: (res) => {
            this.message = 'Commento aggiornato con successo!';
            this.isError = false;
            this.commentSubmitted.emit(res);
            this.commentForm.reset();
          },
          error: (err) => {
            console.error('Errore nell\'aggiornamento del commento:', err);
            this.message = err.error?.message || 'Errore durante l\'aggiornamento del commento.';
            this.isError = true;
          }
        });
      } else {
        this.commentService.createComment(commentData).subscribe({
          next: (res) => {
            this.message = 'Commento aggiunto con successo!';
            this.isError = false;
            this.commentSubmitted.emit(res);
            this.commentForm.reset();
          },
          error: (err) => {
            console.error('Errore nella creazione del commento:', err);
            this.message = err.error?.message || 'Errore durante l\'aggiunta del commento.';
            this.isError = true;
          }
        });
      }
    } else {
      this.message = 'Il contenuto del commento è obbligatorio e l\'ID della recensione deve essere presente.';
      this.isError = true;
    }
  }

  onCancel(): void {
    this.commentForm.reset();
    this.commentCancelled.emit();
  }
}
