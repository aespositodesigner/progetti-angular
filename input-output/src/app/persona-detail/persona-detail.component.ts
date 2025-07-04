import { Component, Input, Output, EventEmitter} from '@angular/core';
import { Persona } from '../models/persona';

@Component({
  selector: 'app-persona-detail',
  templateUrl: './persona-detail.component.html',
  styleUrls: ['./persona-detail.component.css']
})
export class PersonaDetailComponent {
  @Input() persona!: Persona;

  @Output() personaSelected = new EventEmitter<Persona>();

  onPersonaClick() {
    this.personaSelected.emit(this.persona);
  }
}
