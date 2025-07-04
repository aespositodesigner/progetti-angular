import {Component, OnInit} from '@angular/core';
import { Persona } from './models/persona';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'Gestione Persone con Input/Output e Bootstrap';

  ngOnInit(): void {
  }
  persone: Persona[] = [
    {id:1, nome: 'Fabio', cognome: 'Leonardi'},
    {id:2, nome: 'Feyza', cognome: 'Pehlivan'},
    {id:3, nome: 'Anna', cognome: 'Verdi'},
    {id:4, nome: 'Maria', cognome: 'Bianchi'},
    {id:5, nome: 'Giulia', cognome: 'Rossi'}
  ];

  selectedPersona: Persona | undefined;

  onPersonaSelected(persona: Persona): void {
    this.selectedPersona = persona;
    console.log('Persona selezionata per la modifica:', this.selectedPersona);
    alert(`Hai cliccato su: ${persona.nome} ${persona.cognome}`);
  }

  updatePersonaInList(updatedPersona: Persona): void
  {
    const index = this.persone.findIndex(p => p.id === updatedPersona.id);

    if (index !== -1)
    {
      this.persone[index] = { ...updatedPersona };

      this.selectedPersona = undefined;

      alert(`Modifiche salvate per: ${updatedPersona.nome} ${updatedPersona.cognome}`);
      console.log('Lista aggiornata:', this.persone);
    }
  }
}
