import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommentoDTO } from '../../_models/comment';
import { CommentService } from '../../_services/comment.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-comment-form',
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.css']
})
export class CommentFormComponent implements OnInit
{
  @Input() idRecensione: number | null = null;
  @Input() idCommentoPadre: number | null = null;
  @Input() existingComment: CommentoDTO | null = null;
  @Output() commentSubmitted = new EventEmitter<CommentoDTO>();
  @Output() commentCancelled = new EventEmitter<void>();

  commentForm: FormGroup;
  isEditMode: boolean = false;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private commentService: CommentService,
    private toastr: ToastrService
  ) {
    this.commentForm = this.fb.group({
      contenuto: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    if (this.existingComment) {
      this.isEditMode = true;
      this.commentForm.patchValue({
        contenuto: this.existingComment.contenuto
      });
    }
  }

  onSubmit(): void {
    if (this.commentForm.invalid || !this.idRecensione) {
      this.commentForm.markAllAsTouched();
      this.toastr.error('Compila correttamente il form');
      return;
    }

    this.isLoading = true;
    const commentData: CommentoDTO = {
      ...this.commentForm.value,
      idRecensione: this.idRecensione,
      idCommentoPadre: this.idCommentoPadre || undefined
    };

    const operation$ = this.isEditMode && this.existingComment?.id
      ? this.commentService.updateComment(this.existingComment.id, commentData)
      : this.commentService.createComment(commentData);

    operation$.subscribe({
      next: (res) => {
        this.toastr.success(
          this.isEditMode
            ? 'Commento aggiornato con successo!'
            : 'Commento aggiunto con successo!'
        );
        this.commentSubmitted.emit(res);
        this.commentForm.reset();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Errore:', err);
        this.toastr.error(
          err.error?.message ||
          (this.isEditMode
            ? 'Errore durante l\'aggiornamento del commento'
            : 'Errore durante l\'aggiunta del commento')
        );
        this.isLoading = false;
      }
    });
  }

  onCancel(): void
  {
    this.commentForm.reset();
    this.commentCancelled.emit();
  }

  get contenuto() { return this.commentForm.get('contenuto'); }}
