import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Portata
{
  id: number;
  nome: string;
  tipo: 'antipasto' | 'primo' | 'secondo' | 'contorno' | 'dolce';
  ingredienti: string;
  prezzo: number;
}

@Injectable({
  providedIn: 'root'
})
export class PortateService
{
  private _portate = new BehaviorSubject<Portata[]>([]);
  public readonly portate$: Observable<Portata[]> = this._portate.asObservable();
  private nextId = 0;

  constructor()
  {

    const initialPortate: Portata[] = [
      { id: this.generateId(), nome: 'Bruschetta al pomodoro', tipo: 'antipasto', ingredienti: 'pane, pomodoro, aglio, basilico, olio EVO', prezzo: 6.50 },
      { id: this.generateId(), nome: 'Spaghetti alla Carbonara', tipo: 'primo', ingredienti: 'spaghetti, uova, guanciale, pecorino romano, pepe', prezzo: 12.00 },
      { id: this.generateId(), nome: 'Filetto di manzo al pepe verde', tipo: 'secondo', ingredienti: 'filetto di manzo, panna, pepe verde, brandy', prezzo: 22.00 },
      { id: this.generateId(), nome: 'Patate al forno', tipo: 'contorno', ingredienti: 'patate, rosmarino, sale, olio EVO', prezzo: 5.00 },
      { id: this.generateId(), nome: 'Tiramisù', tipo: 'dolce', ingredienti: 'savoiardi, mascarpone, uova, caffè, cacao', prezzo: 7.00 },
    ];
    this._portate.next(initialPortate);
    this.updateNextIdAfterInitialization(initialPortate);
  }

  private updateNextIdAfterInitialization(initialData: Portata[]): void
  {
    if (initialData.length > 0)
    {
      this.nextId = Math.max(...initialData.map(item => item.id)) + 1;
    }
    else
    {
      this.nextId = 0;
    }
  }

  private generateId(): number
  {
    return this.nextId++;
  }

  addPortata(portata: Omit<Portata, 'id'>)
  {
    const currentPortate = this._portate.getValue();
    const newPortata: Portata = { ...portata, id: this.generateId() };
    this._portate.next([...currentPortate, newPortata]);
  }

  deletePortata(id: number): void
  {
    const currentPortate = this._portate.getValue();
    const updatedPortate = currentPortate.filter(p => p.id !== id);
    this._portate.next(updatedPortate);
  }

  updatePortata(updatedPortata: Portata): boolean
  {
    const currentPortate = this._portate.getValue();
    const index = currentPortate.findIndex(p => p.id === updatedPortata.id);

    if (index > -1)
    {
      const newPortate = [...currentPortate];
      newPortate[index] = updatedPortata;
      this._portate.next(newPortate);
      return true;
    }
    return false;
  }

  getPortate(): Portata[]
  {
    return this._portate.getValue();
  }

  getPortataById(id: number): Portata | undefined
  {
    return this._portate.getValue().find(p => p.id === id);
  }
}
