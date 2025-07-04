import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentiService } from '../../services/studenti.service';
import { Studente} from '../../models/studente';
import { Esame} from '../../models/esame';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-studente-form',
  templateUrl: './studente-form.component.html',
  styleUrls: ['./studente-form.component.css']
})
export class StudenteFormComponent implements OnInit
{
  studenteForm: FormGroup;
  isEditMode: boolean = false;
  studenteId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private studentiService: StudentiService
  ) { }

  ngOnInit(): void
  {
    this.initForm();
    this.route.paramMap.pipe(
      switchMap(params =>
      {
        const idParam = params.get('id');
        if (idParam)
        {
          this.studenteId = +idParam;
          this.isEditMode = true;
          return this.studentiService.getStudenteById(this.studenteId);
        }
        else
        {
          this.isEditMode = false;
          return of(null);
        }
      })
    ).subscribe(studente =>
    {
      if (studente)
      {
        this.populateForm(studente);
      }
    });
  }

  initForm(): void
  {
    this.studenteForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      cognome: ['', Validators.required],
      matricola: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      esamiSvolti: this.fb.array([])
    });
  }

  populateForm(studente: Studente): void
  {
    this.studenteForm.patchValue({
      id: studente.id,
      nome: studente.nome,
      cognome: studente.cognome,
      matricola: studente.matricola,
      email: studente.email
    });

    const esamiFormArray = this.studenteForm.get('esamiSvolti') as FormArray;
    esamiFormArray.clear();
    studente.esamiSvolti.forEach(esame =>
    {
      esamiFormArray.push(this.createEsameFormGroup(esame));
    });
  }

  get esamiSvolti(): FormArray
  {
    return this.studenteForm.get('esamiSvolti') as FormArray;
  }

  createEsameFormGroup(esame?: Esame): FormGroup
  {
    return this.fb.group({
      id: [esame ? esame.id : null],
      nome: [esame ? esame.nome : '', Validators.required],
      professore: [esame ? esame.professore : '', Validators.required],
      cfu: [esame ? esame.cfu : null, [Validators.required, Validators.min(1)]],
      dataSvolgimento: [esame ? this.formatDate(esame.dataSvolgimento) : '', Validators.required],
      votoConseguito: [esame ? esame.votoConseguito : null, [Validators.required, Validators.min(18), Validators.max(31)]]
    });
  }

  addEsame(): void
  {
    this.esamiSvolti.push(this.createEsameFormGroup());
  }

  removeEsame(index: number): void
  {
    this.esamiSvolti.removeAt(index);
  }

  onSubmit(): void
  {
    if (this.studenteForm.valid)
    {
      const studente: Studente = this.studenteForm.value;
      if (this.isEditMode && this.studenteId)
      {
        this.studentiService.updateStudente(studente).subscribe(() =>
        {
          this.router.navigate(['/studenti']);
        }, error =>
        {
          console.error("Errore durante l'aggiornamento:", error);
          alert("Si è verificato un errore durante l'aggiornamento dello studente.");
        });
      }
      else
      {
        this.studentiService.addStudente(studente).subscribe(() =>
        {
          this.router.navigate(['/studenti']);
        }, error =>
        {
          console.error("Errore durante l'aggiunta:", error);
          alert("Si è verificato un errore durante l'aggiunta dello studente.");
        });
      }
    }
    else
    {
      this.markAllAsTouched(this.studenteForm);
      alert('Per favore, compila tutti i campi richiesti correttamente.');
    }
  }

  private markAllAsTouched(formGroup: FormGroup | FormArray): void
  {
    Object.values(formGroup.controls).forEach(control =>
    {
      control.markAsTouched();
      if (control instanceof FormGroup || control instanceof FormArray)
      {
        this.markAllAsTouched(control);
      }
    });
  }

  goBack(): void
  {
    this.router.navigate(['/studenti']);
  }

  private formatDate(date: Date | string): string
  {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  }
}
