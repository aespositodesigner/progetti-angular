import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-saluti',
  templateUrl: './saluti.component.html',
  styleUrls: ['./saluti.component.css']
})
export class SalutiComponent implements AfterViewInit
{
  @ViewChild('nomeInput') nomeInputRef!: ElementRef;
  @ViewChild('cognomeInput') cognomeInputRef!: ElementRef;

  messaggio: string = '';
  messaggioVisibile: boolean = false;

  constructor()
  {}

  ngAfterViewInit(): void {
    console.log('Componente Saluti: ViewChilds disponibili.');
  }

  mostraSaluti(): void {
    const nome: string = this.nomeInputRef.nativeElement.value;
    const cognome: string = this.cognomeInputRef.nativeElement.value;

    this.messaggio = `Hai inserito nome: ${nome}, cognome: ${cognome}`;

    this.messaggioVisibile = true;
  }
}
