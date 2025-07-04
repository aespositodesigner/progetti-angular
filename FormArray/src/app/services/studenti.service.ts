import { Injectable } from '@angular/core';
import { Studente} from '../models/studente';
import { Esame} from '../models/esame';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentiService
{
  private studenti: Studente[] = [
    {
      id: 1,
      nome: 'Fabio',
      cognome: 'Leonardi',
      matricola: 'S001',
      email: 'fabio.leonardi@unipd.it',
      esamiSvolti: [
        { id: 101, nome: 'Programmazione 1', professore: 'Prof. Rinaldi', cfu: 12, dataSvolgimento: new Date('2025-05-15'), votoConseguito: 28 },
        { id: 102, nome: 'Matematica', professore: 'Prof. Nicoletti', cfu: 9, dataSvolgimento: new Date('2025-06-20'), votoConseguito: 29 }
      ]
    },
    {
      id: 2,
      nome: 'Feyza',
      cognome: 'Pehlivan',
      matricola: 'S002',
      email: 'feyza.pehlivan@unipd.it',
      esamiSvolti: [
        { id: 201, nome: 'Database', professore: 'Prof. Gialli', cfu: 7, dataSvolgimento: new Date('2024-02-10'), votoConseguito: 30 }
      ]
    }
  ];

  getStudenti(): Observable<Studente[]>
  {
    return of(this.studenti);
  }

  getStudenteById(id: number): Observable<Studente | undefined>
  {
    const studente = this.studenti.find(s => s.id === id);
    return of(studente);
  }

  addStudente(studente: Studente): Observable<Studente>
  {
    studente.id = Date.now();
    studente.esamiSvolti = studente.esamiSvolti.map(esame => ({ ...esame, id: Date.now() + Math.random() * 1000 }));
    this.studenti.push(studente);
    return of(studente);
  }

  updateStudente(updatedStudente: Studente): Observable<Studente | null>
  {
    const index = this.studenti.findIndex(s => s.id === updatedStudente.id);
    if (index > -1)
    {
      updatedStudente.esamiSvolti = updatedStudente.esamiSvolti.map(esame => {
        if (!esame.id)
        {
          return { ...esame, id: Date.now() + Math.random() * 1000 };
        }
        return esame;
      });
      this.studenti[index] = updatedStudente;
      return of(updatedStudente);
    }
    return of(null);
  }

  deleteStudente(id: number): Observable<boolean>
  {
    const initialLength = this.studenti.length;
    this.studenti = this.studenti.filter(s => s.id !== id);
    return of(this.studenti.length < initialLength);
  }

  /*
  addEsameToStudente(studenteId: number, esame: Esame): Observable<Studente | null> {
    const studente = this.studenti.find(s => s.id === studenteId);
    if (studente) {
      esame.id = Date.now() + Math.random() * 1000; // Genera ID per il nuovo esame
      studente.esamiSvolti.push(esame);
      return this.updateStudente(studente);
    }
    return of(null);
  }

  updateEsameInStudente(studenteId: number, esameId: number, updatedEsame: Esame): Observable<Studente | null> {
    const studente = this.studenti.find(s => s.id === studenteId);
    if (studente) {
      const esameIndex = studente.esamiSvolti.findIndex(e => e.id === esameId);
      if (esameIndex > -1) {
        studente.esamiSvolti[esameIndex] = updatedEsame;
        return this.updateStudente(studente);
      }
    }
    return of(null);
  }

  deleteEsameFromStudente(studenteId: number, esameId: number): Observable<Studente | null> {
    const studente = this.studenti.find(s => s.id === studenteId);
    if (studente) {
      studente.esamiSvolti = studente.esamiSvolti.filter(e => e.id !== esameId);
      return this.updateStudente(studente);
    }
    return of(null);
  }
  */
}
