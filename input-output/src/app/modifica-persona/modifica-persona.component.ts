import {Component, Input, Output, EventEmitter, OnInit} from '@angular/core';
import { Persona } from '../models/persona';

@Component({
  selector: 'app-modifica-persona',
  templateUrl: './modifica-persona.component.html',
  styleUrls: ['./modifica-persona.component.css']
})
export class ModificaPersonaComponent implements OnInit {

  ngOnInit(): void {

  }
  private _personaToEdit: Persona | undefined;

  @Input()
  set personaToEdit(persona: Persona | undefined) {
    if (persona)
    {
      this._personaToEdit = persona;
      this.localPersona = { ...persona };
    }
    else
    {
      this._personaToEdit = undefined;
      this.localPersona = undefined;
    }
  }

  get personaToEdit(): Persona | undefined
  {
    return this._personaToEdit;
  }

  localPersona: Persona | undefined;

  @Output() personaUpdated = new EventEmitter<Persona>();

  onSaveChanges(): void {
    if (this.localPersona)
    {
      console.log('Tentativo di salvare le modifiche:', this.localPersona);
      this.personaUpdated.emit(this.localPersona);

      this.localPersona = undefined;
      this.personaToEdit = undefined;
    }
  }
}
