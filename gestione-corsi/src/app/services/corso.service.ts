import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Corso {
  id: number | null;
  nome: string;
  argomenti: string;
  durataGiorni: number;
  costo: number;
  minPartecipanti: number;
  maxPartecipanti: number;
}

@Injectable({
  providedIn: 'root'
})
export class CorsoService {
  private corsi: Corso[] = [];
  private nextId: number = 1;

  corsiUpdated = new Subject<void>();

  constructor()
  {
    this.addCorso({
      id: null,
      nome: 'Angular Fundamentals',
      argomenti: 'Introduzione ad Angular, Componenti, Routing, Servizi',
      durataGiorni: 5,
      costo: 800,
      minPartecipanti: 5,
      maxPartecipanti: 15
    });
    this.addCorso({
      id: null,
      nome: 'Advanced CSS & Sass',
      argomenti: 'Grid, Flexbox, Animazioni, SASS',
      durataGiorni: 3,
      costo: 450,
      minPartecipanti: 3,
      maxPartecipanti: 10
    });
  }

  getCorsi(): Corso[]
  {
    return [...this.corsi];
  }

  getCorsoById(id: number): Corso | undefined
  {
    return this.corsi.find(corso => corso.id === id);
  }

  addCorso(newCorso: Corso): void
  {
    newCorso.id = this.nextId++;
    this.corsi.push(newCorso);
    this.corsiUpdated.next();
  }

  updateCorso(updatedCorso: Corso): void
  {
    const index = this.corsi.findIndex(corso => corso.id === updatedCorso.id);
    if (index !== -1)
    {
      this.corsi[index] =
        { ...updatedCorso };
      this.corsiUpdated.next();
    }
  }

  deleteCorso(id: number): void {
    this.corsi = this.corsi.filter(corso => corso.id !== id);
    this.corsiUpdated.next();
  }
}
