import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService
{
  private employees: Employee[] = [
    {
      id: 1,
      nome: 'Mario',
      cognome: 'Rossi',
      codiceFiscale: 'RSSMRA80A01H501K',
      dataNascita: '1980-01-01',
      indirizzo: 'Via Roma 10',
      citta: 'Milano',
      provincia: 'MI',
      cap: '20100',
      mansione: 'Developer',
      iban: 'IT60X0542811101000000123456',
      immagineProfiloUrl: 'https://tse4.mm.bing.net/th/id/OIP.WW-pQE8OXhIibiDGGMXKNgHaFn?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      note: 'Dipendente senior.'
    },
    {
      id: 2,
      nome: 'Laura',
      cognome: 'Verdi',
      codiceFiscale: 'VRDLRA85B02H501M',
      dataNascita: '1985-02-02',
      indirizzo: 'Via Garibaldi 5',
      citta: 'Roma',
      provincia: 'RM',
      cap: '00100',
      mansione: 'Designer',
      iban: 'IT60X0542811101000000654321',
      immagineProfiloUrl: 'https://tse4.mm.bing.net/th/id/OIP.WW-pQE8OXhIibiDGGMXKNgHaFn?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      note: 'Nuova assunta.'
    }
  ];
  private nextId: number = 3;

  constructor() { }

  getEmployees(): Observable<Employee[]>
  {
    return of(this.employees);
  }

  getEmployeeById(id: number): Observable<Employee | undefined>
  {
    const employee = this.employees.find(e => e.id === id);
    return of(employee);
  }

  addEmployee(employee: Employee): Observable<Employee>
  {
    employee.id = this.nextId++;
    this.employees.push(employee);
    return of(employee);
  }

  updateEmployee(employee: Employee): Observable<Employee | null>
  {
    const index = this.employees.findIndex(e => e.id === employee.id);
    if (index > -1) {
      this.employees[index] = employee;
      return of(employee);
    }
    return of(null); // Employee not found
  }

  deleteEmployee(id: number): Observable<boolean>
  {
    const initialLength = this.employees.length;
    this.employees = this.employees.filter(e => e.id !== id);
    return of(this.employees.length < initialLength);
  }
}
