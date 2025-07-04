import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Employee } from '../../models/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {EmployeeService} from "../../services/employee-data.service";

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit
{
  employeeForm!: FormGroup;
  isEditMode: boolean = false;
  employeeId: number | null = null;
  employees: Employee[] = [];
  selectedEmployee: Employee | null = null;
  defaultImageUrl: string = 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private modalService: NgbModal
  ) { }

  ngOnInit(): void
  {
    this.initForm();
    this.loadEmployees();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.employeeId = +id;
        this.isEditMode = true;
        this.loadEmployee(this.employeeId);
      }
    });

    this.immagineProfiloUrl?.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(url =>
    {
      if (url && this.isValidUrl(url))
      {
        this.selectedEmployee = { ...this.selectedEmployee!, immagineProfiloUrl: url };
      }
      else
      {
        this.selectedEmployee = { ...this.selectedEmployee!, immagineProfiloUrl: this.defaultImageUrl };
      }
    });
  }

  initForm(): void
  {
    this.employeeForm = this.fb.group({
      id: [null],
      nome: ['', [Validators.required, Validators.minLength(2)]],
      cognome: ['', [Validators.required, Validators.minLength(2)]],
      codiceFiscale: ['', [Validators.required, Validators.pattern(/^[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]$/i), Validators.minLength(16), Validators.maxLength(16)]],
      dataNascita: ['', Validators.required],
      indirizzo: ['', [Validators.required, Validators.minLength(2)]],
      citta: ['', [Validators.required, Validators.minLength(2)]],
      provincia: ['', [Validators.required, Validators.minLength(2)]],
      cap: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(5)]],
      mansione: ['', [Validators.required, Validators.minLength(2)]],
      iban: ['', [Validators.required, Validators.minLength(27), Validators.maxLength(27)]],
      immagineProfiloUrl: ['', [this.urlValidator]],
      note: ['', Validators.maxLength(255)]
    });
  }

  urlValidator(control: AbstractControl): { [key: string]: any } | null
  {
    const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
    if (control.value && !urlRegex.test(control.value)) {
      return { 'invalidUrl': true };
    }
    return null;
  }

  loadEmployee(id: number): void
  {
    this.employeeService.getEmployeeById(id).subscribe(employee =>
    {
      if (employee)
      {
        this.selectedEmployee = employee;
        this.employeeForm.patchValue(employee);
      }
      else
      {
        console.error('Employee not found!');
        this.router.navigate(['/']);
      }
    });
  }

  loadEmployees(): void
  {
    this.employeeService.getEmployees().subscribe(employees =>
    {
      this.employees = employees;
    });
  }

  onSubmit(): void
  {
    if (this.employeeForm.valid)
    {
      const employee: Employee = this.employeeForm.value;
      if (this.isEditMode && employee.id)
      {
        this.employeeService.updateEmployee(employee).subscribe(() =>
        {
          alert('Dipendente aggiornato con successo!');
          this.router.navigate(['/']);
          this.loadEmployees();
          this.resetForm();
        });
      }
      else
      {
        this.employeeService.addEmployee(employee).subscribe(() => {
          alert('Dipendente aggiunto con successo!');
          this.loadEmployees();
          this.resetForm();
        });
      }
    }
    else
    {
      this.markAllAsTouched(this.employeeForm);
      alert('Per favore, compila correttamente tutti i campi richiesti.');
    }
  }

  editEmployee(employee: Employee): void
  {
    this.isEditMode = true;
    this.employeeId = employee.id;
    this.selectedEmployee = employee;
    this.employeeForm.patchValue(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteEmployee(id: number, content: any): void
  {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
      if (result === 'confirm')
      {
        this.employeeService.deleteEmployee(id).subscribe(success => {
          if (success)
          {
            alert('Dipendente eliminato con successo!');
            this.loadEmployees();
            if (this.isEditMode && this.employeeId === id)
            {
              this.resetForm();
            }
          }
          else
          {
            alert('Errore durante l\'eliminazione del dipendente.');
          }
        });
      }
    }, (reason) => {
    });
  }


  resetForm(): void
  {
    this.employeeForm.reset();
    this.isEditMode = false;
    this.employeeId = null;
    this.selectedEmployee = null;
    this.employeeForm.patchValue({
      nome: '', cognome: '', codiceFiscale: '', dataNascita: '',
      indirizzo: '', citta: '', provincia: '', cap: '', mansione: '',
      iban: '', immagineProfiloUrl: '', note: ''
    });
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

  get nome(): AbstractControl | null { return this.employeeForm.get('nome'); }
  get cognome(): AbstractControl | null { return this.employeeForm.get('cognome'); }
  get codiceFiscale(): AbstractControl | null { return this.employeeForm.get('codiceFiscale'); }
  get dataNascita(): AbstractControl | null { return this.employeeForm.get('dataNascita'); }
  get indirizzo(): AbstractControl | null { return this.employeeForm.get('indirizzo'); }
  get citta(): AbstractControl | null { return this.employeeForm.get('citta'); }
  get provincia(): AbstractControl | null { return this.employeeForm.get('provincia'); }
  get cap(): AbstractControl | null { return this.employeeForm.get('cap'); }
  get mansione(): AbstractControl | null { return this.employeeForm.get('mansione'); }
  get iban(): AbstractControl | null { return this.employeeForm.get('iban'); }
  get immagineProfiloUrl(): AbstractControl | null { return this.employeeForm.get('immagineProfiloUrl'); }
  get note(): AbstractControl | null { return this.employeeForm.get('note'); }

  isValidUrl(url: string): boolean
  {
    try
    {
      new URL(url);
      return true;
    }
    catch (_)
    {
      return false;
    }
  }

  get profileImageUrl(): string
  {
    const url = this.immagineProfiloUrl?.value;
    return (url && this.isValidUrl(url)) ? url : this.defaultImageUrl;
  }
}
