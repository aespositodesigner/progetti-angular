import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NumeriService
{
  private numeriPari: number[] = [];
  private numeriDispari: number[] = [];

  public numeriPari$: Subject<number[]> = new Subject<number[]>();
  public numeriDispari$: Subject<number[]> = new Subject<number[]>();

  constructor() { }

  generaNumeroCasuale(): void
  {
    const numero = Math.floor(Math.random() * 100) + 1;
    if (numero % 2 === 0)
    {
      this.numeriPari.push(numero);
      this.numeriPari$.next([...this.numeriPari]);
    }
    else
    {
      this.numeriDispari.push(numero);
      this.numeriDispari$.next([...this.numeriDispari]);
    }
  }

    getNumeriPari(): number[]
    {
      return [...this.numeriPari];
    }
    getNumeriDispari(): number[]
    {
      return [...this.numeriDispari];
    }
}
