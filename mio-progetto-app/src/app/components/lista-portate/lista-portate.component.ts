import { Component, OnInit } from '@angular/core';
import { PortateService, Portata } from '../../services/portate.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-portate',
  templateUrl: './lista-portate.component.html',
  styleUrls: ['./lista-portate.component.css']
})
export class ListaPortateComponent implements OnInit
{
  portate$!: Observable<Portata[]>;

  constructor(
    private portateService: PortateService,
    private router: Router
  ) { }

  ngOnInit(): void
  {
    this.portate$ = this.portateService.portate$;
  }

  viewDetails(id: number): void
  {
    this.router.navigate(['/dettaglio-portata', id]);
  }

  editPortata(id: number): void
  {
    this.router.navigate(['/crea-portata', id]);
  }

  deletePortata(id: number, nome: string): void
  {
    if (confirm(`Sei sicuro di voler eliminare la portata "${nome}"?`))
    {
      this.portateService.deletePortata(id);
      alert('Portata eliminata con successo!');
    }
  }
}
