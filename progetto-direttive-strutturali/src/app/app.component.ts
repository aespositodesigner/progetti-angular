import { Component } from '@angular/core';
import { Persona } from './models/persona';
import { Automobile } from './models/automobile';
import { Libro } from './models/libro';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent
{
  title = 'Progetto Direttive Strutturali';

  private initialPersone: Persona[] =
    [
    {id: 1, nome: 'Fabio', cognome: 'Leonardi', nazione: 'Italia'},
    {id: 2, nome: 'Giulia', cognome: 'Rossi', nazione: 'Francia'},
    {id: 3, nome: 'Hans', cognome: 'Müller', nazione: 'Germania'},
    {id: 4, nome: 'Feyza', cognome: 'Pehlivan', nazione: 'Turchia'},
    { id: 5, nome: 'Anna', cognome: 'Verdi', nazione: 'Italia' },
    { id: 6, nome: 'Maria', cognome: 'Bianchi', nazione: 'Italia' }
  ];

  persone: Persona[] = [...this.initialPersone];

  automobili: Automobile[] =
    [
    {id: 1, marca: 'Ford', modello: 'Fiesta', prezzo: 19000},
    {id: 2, marca: 'Fiat', modello: 'Panda', prezzo: 16000},
    {id: 3, marca: 'Volvo', modello: 'S60', prezzo: 25000},
    {id: 4, marca: 'Ferrari', modello: 'Roma', prezzo: 150000},
    { id: 5, marca: 'Mercedes', modello: 'Classe C', prezzo: 50000},
    { id: 6, marca: 'Audi', modello: 'A4', prezzo: 40000}
  ];

  libri: Libro[] =
    [
    { id: 1, titolo: 'Il Nome della Rosa', casaEditrice: 'Bompiani', prezzo: 12.50, trama: 'Un mistero medievale ambientato in un monastero italiano.' },
    { id: 2, titolo: 'Se questo è un uomo', casaEditrice: 'Einaudi', prezzo: 10.00, trama: 'La testimonianza di Primo Levi sull\'esperienza di Auschwitz.' },
    { id: 3, titolo: 'Harry Potter e la Pietra Filosofale', casaEditrice: 'Salani', prezzo: 15.75, trama: 'Le avventure del giovane mago Harry Potter a Hogwarts.' },
    { id: 4, titolo: 'Il Signore degli Anelli', casaEditrice: 'Bompiani', prezzo: 25.00, trama: 'Un epico viaggio per distruggere l\'Unico Anello.' },
    { id: 5, titolo: 'Cent\'anni di solitudine', casaEditrice: 'Mondadori', prezzo: 14.00, trama: 'La saga generazionale della famiglia Buendía.' },
    { id: 6, titolo: 'Orgoglio e Pregiudizio', casaEditrice: 'Newton Compton', prezzo: 8.90, trama: 'Le vicende amorose delle sorelle Bennet.' }
  ];

  svuotaArray(): void
  {
    this.persone = [];
  }


  resetPersone(): void
  {
    this.persone = [...this.initialPersone];
  }

  mostraPrezzoMassimo(): void
  {
    if (this.automobili.length === 0)
    {
      alert('Nessuna automobile nella lista per calcolare il prezzo massimo.');
      return;
    }
    const prezzoMassimo = Math.max(...this.automobili.map(auto => auto.prezzo));
    alert(`Il prezzo massimo è: ${prezzoMassimo} €`);
  }

  ordinaPerPrezzoCrescente(): void
  {
    this.libri.sort((a, b) => a.prezzo - b.prezzo);
  }

  ordinaPerPrezzoDecrescente(): void
  {
    this.libri.sort((a, b) => b.prezzo - a.prezzo);
  }

  ordinaPerTitolo(): void
  {
    this.libri.sort((a, b) => a.titolo.localeCompare(b.titolo));
  }
}
