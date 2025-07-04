import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import {Studente} from "../../models/studente";
import {Esame} from "../../models/esame";
import {StudentiService} from "../../services/studenti.service";

@Component({
  selector: 'app-esame-detail',
  templateUrl: './esame-detail.component.html',
  styleUrls: ['./esame-detail.component.css']
})
export class EsameDetailComponent implements OnInit
{
  studente: Studente | undefined;
  esame: Esame | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentiService: StudentiService
  ) { }

  ngOnInit(): void
  {
    this.route.paramMap.pipe(
      switchMap(params =>
      {
        const studenteId = +params.get('studenteId');
        const esameId = +params.get('esameId');

        if (studenteId && esameId)
        {
          return this.studentiService.getStudenteById(studenteId).pipe(
            switchMap(studente =>
            {
              if (studente)
              {
                this.studente = studente;
                this.esame = studente.esamiSvolti.find(e => e.id === esameId);
                return of(true);
              }
              return of(false);
            })
          );
        }
        return of(false);
      })
    ).subscribe(found =>
    {
      if (!found || !this.esame || !this.studente)
      {
        console.warn('Esame o studente non trovato, reindirizzamento...');
        this.router.navigate(['/studenti']);
      }
    });
  }

  goBackToStudentDetail(): void
  {
    if (this.studente && this.studente.id)
    {
      this.router.navigate(['/studenti', this.studente.id]);
    }
    else
    {
      this.router.navigate(['/studenti']);
    }
  }

  formatDate(date: Date | string): string
  {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}
