import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CorsoService, Corso } from '../../services/corso.service';

@Component({
  selector: 'app-lista-corsi',
  templateUrl: './lista-corsi.component.html',
  styleUrls: ['./lista-corsi.component.css']
})
export class ListaCorsiComponent implements OnInit {
  corsi: Corso[] = [];

  constructor(private corsoService: CorsoService, private router: Router) { }

  ngOnInit(): void {
    this.corsi = this.corsoService.getCorsi();
    this.corsoService.corsiUpdated.subscribe(() => {
      this.corsi = this.corsoService.getCorsi();
    });
  }

  viewDetails(id: number): void {
    this.router.navigate(['/dettagli-corso', id]);
  }

  editCorso(id: number): void {
    this.router.navigate(['/modifica-corso', id]);
  }

  deleteCorso(id: number): void
  {
    if (confirm('Sei sicuro di voler eliminare questo corso?'))
    {
      this.corsoService.deleteCorso(id);
    }
  }
}
