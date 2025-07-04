import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-add-author',
  templateUrl: './add-author.component.html',
  styleUrls: ['./add-author.component.css']
})
export class AddAuthorComponent implements OnInit {
  authorForm!: FormGroup;
  submissionMessage: string = '';

  constructor(private fb: FormBuilder, private dataService: DataService) { }

  ngOnInit(): void
  {
    this.authorForm = this.fb.group({
      nome: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      cognome: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      dataNascita: ['', [Validators.required, this.dateValidator]]
    });
  }

  dateValidator(control: any): { [key: string]: any } | null
  {
    if (!control.value)
    {
      return null;
    }
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(control.value))
    {
      return { 'invalidDateFormato': true };
    }
    const date = new Date(control.value);
    const today = new Date();
    if (isNaN(date.getTime()) || date > today)
    {
      return { 'invalidDate': true };
    }
    return null;
  }

  onSubmit(): void
  {
    if (this.authorForm.valid)
    {
      const newAuthor = this.authorForm.value;
      this.dataService.addAuthor(newAuthor);
      this.submissionMessage = 'Autore aggiunto con successo!';
      this.authorForm.reset();
      setTimeout(() => this.submissionMessage = '', 3000);
    }
    else
    {
      this.submissionMessage = 'Errore: Compila tutti i campi obbligatori';
      this.markAllAsTouched(this.authorForm);
    }
  }

  private markAllAsTouched(formGroup: FormGroup): void
  {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup)
      {
        this.markAllAsTouched(control);
      }
    });
  }
}
