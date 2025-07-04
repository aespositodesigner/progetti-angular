import { Component } from '@angular/core';

@Component({
  selector: 'app-primo-progetto',
  templateUrl: './primo-progetto.component.html',
  styleUrls: ['./primo-progetto.component.css']
})
export class PrimoProgettoComponent
{
  username: string = '';
  pulisciusername()
  {
    this.username = '';
  }
}
