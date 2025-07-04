import { Injectable } from '@angular/core';
import {Autore} from "../models/autore";
import {Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AutoreService
{
  private autori: Autore[] = [];
  private nextAutoreId = 1;

  autoriUpdated$ = new Subject<void>();

  constructor()
  {
    this.addAutore({ id: null, nome: 'Stephen', cognome: 'King'})
    this.addAutore({ id: null, nome: 'J.K.', cognome: 'Rowling'})
    this.addAutore({ id: null, nome: 'George R.R.', cognome: 'Martin'})
  }

  getAutori(): Autore[] {return [...this.autori];}

  getAutoreById(id: number): Autore | undefined {return this.autori.find(autore => autore.id === id);}

  addAutore(newAutore: Autore)
  {
    newAutore.id = this.nextAutoreId++;
    this.autori.push(newAutore);
    this.autoriUpdated$.next();
  }

  updateAutore(updatedAutore: Autore):void
  {
    const index = this.autori.findIndex(a=> a.id === updatedAutore.id)
    if (index !== -1)
    {
      this.autori[index] = { ...updatedAutore };
      this.autoriUpdated$.next();
    }
  }

  deleteAutore(id: number): void
  {
    this.autori = this.autori.filter(autore => autore.id !== id);
    this.autoriUpdated$.next();
  }
}
