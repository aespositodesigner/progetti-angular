import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Author } from '../../models/author';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit
{
  bookForm!: FormGroup;
  authors$!: Observable<Author[]>;
  submissionMessage: string = '';

  constructor(private fb: FormBuilder, private dataService: DataService) { }

  ngOnInit(): void
  {
    this.authors$ = this.dataService.getAuthors();
    this.bookForm = this.fb.group({
      titolo: ['', [Validators.required, Validators.maxLength(100)]],
      trama: ['', [Validators.maxLength(500)]], // Campo opzionale, ma con max length
      casaEditrice: ['', [Validators.required, Validators.maxLength(50)]],
      autore: ['', [Validators.required]], // L'ID dell'autore selezionato
      prezzo: ['', [Validators.required, Validators.min(0.01), Validators.pattern(/^\d+(\.\d{1,2})?$/)]] // Prezzo positivo con max 2 decimali
    });
  }

  get titolo() { return this.bookForm.get('titolo'); }
  get trama() { return this.bookForm.get('trama'); }
  get casaEditrice() { return this.bookForm.get('casaEditrice'); }
  get autore() { return this.bookForm.get('autore'); }
  get prezzo() { return this.bookForm.get('prezzo'); }

  onSubmit(): void {
    if (this.bookForm.valid)
    {
      this.dataService.getAuthorById(this.bookForm.value.autore).subscribe(selectedAuthor => {
        if (selectedAuthor)
        {const newBook = {...this.bookForm.value, autore: selectedAuthor};
          this.dataService.addBook(newBook);
          this.submissionMessage = 'Libro aggiunto con successo!';
          this.bookForm.reset();
          setTimeout(() => this.submissionMessage = '', 3000);
        }
        else
        {
          this.submissionMessage = 'Errore: Autore selezionato non trovato.';
        }
      });
    }
    else
    {
      this.submissionMessage = 'Errore: Compila tutti i campi obbligatori';
      this.markAllAsTouched(this.bookForm);
    }
  }

  private markAllAsTouched(formGroup: FormGroup): void
  {
    Object.values(formGroup.controls).forEach(control =>
    {
      control.markAsTouched();
      if (control instanceof FormGroup)
      {
        this.markAllAsTouched(control);
      }
    });
  }
}
