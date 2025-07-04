import { Component, OnInit } from '@angular/core';
import { StudentiService } from '../../services/studenti.service';
import { Router } from '@angular/router';
import {Studente} from "../../models/studente";

@Component({
  selector: 'app-studenti-list',
  templateUrl: './studenti-list.component.html',
  styleUrls: ['./studenti-list.component.css']
})
export class StudentiListComponent implements OnInit
{
  studenti: Studente[] = [];
  selectedStudenteId: number | null = null;

  constructor(private studentiService: StudentiService, private router: Router) { }

  ngOnInit(): void
  {
    this.loadStudenti();
  }

  loadStudenti(): void
  {
    this.studentiService.getStudenti().subscribe(data =>
    {
      this.studenti = data;
    });
  }

  deleteStudente(id: number): void
  {
    if (confirm('Sei sicuro di voler eliminare questo studente?'))
    {
      this.studentiService.deleteStudente(id).subscribe(success =>
      {
        if (success) {
          this.loadStudenti();
          if (this.selectedStudenteId === id)
          {
            this.selectedStudenteId = null;
          }
        }
        else
        {
          alert('Errore durante l\'eliminazione.');
        }
      });
    }
  }

  editStudente(id: number): void {
    this.router.navigate(['/studenti', id]);
  }

  addStudente(): void {
    this.router.navigate(['/studenti/nuovo']);
  }

  formatDate(date: Date | string): string
  {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  toggleDetails(studenteId: number): void
  {
    this.selectedStudenteId = this.selectedStudenteId === studenteId ? null : studenteId;
  }

  goToEsameDetail(studenteId: number, esameId: number): void
  {
    this.router.navigate(['/studenti', studenteId, 'esami', esameId]);
  }
}
