import { Injectable } from '@angular/core';
import {Libro} from "../models/libro";
import {Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class LibroService
{
  private libri: Libro[] = []
  private nextLibroId:number = 1;

  libriUpdated$ = new Subject<void>();

  constructor()
  {
    this.addLibro
  }

  addLibro(newLibro: Libro):void
  {
    newLibro.id = this.nextLibroId++;
    this.libri.push(newLibro);
    this.libriUpdated$.next();
  }

  getLibri(): Libro[] {return [...this.libri];}

  getLibroById(id: number): Libro | undefined {return this.libri.find(libro => libro.id === id);}

  getLibriByAutoreId(id: number): Libro[] {return this.libri.filter(libro => libro.autoreId === id);}

  updateLibro(updatedLibro: Libro)
  {
    const index = this.libri.findIndex(l=> l.id === updatedLibro.id)
    if (index !== -1)
    {
      this.libri[index] = { ...updatedLibro };
      this.libriUpdated$.next();
    }
  }

  deleteLibro(id: number): void {
    this.libri = this.libri.filter(libro => libro.id !== id);
    this.libriUpdated$.next();
  }
}
