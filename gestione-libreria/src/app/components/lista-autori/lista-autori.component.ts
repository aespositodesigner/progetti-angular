import { Component, OnInit } from '@angular/core';
import { Autore } from "../../models/autore";
import { AutoreService } from "../../services/autore.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-lista-autori',
  templateUrl: './lista-autori.component.html',
  styleUrls: ['./lista-autori.component.css']
})
export class ListaAutoriComponent implements OnInit
{
  autori: Autore[] = [];

  constructor(private autoreService: AutoreService, private router: Router) { }

  ngOnInit(): void
  {
    this.autori = this.autoreService.getAutori();
    this.autoreService.autoriUpdated$.subscribe(() => { this.autori = this.autoreService.getAutori(); });
  }

  editAutore(id: number): void
  {
    this.router.navigate(['/modifica-autore', id]);
  }

  deleteAutore(id: number): void
  {
    if (confirm('Sei sicuro di voler eliminare questo autore?'))
    {
      this.autoreService.deleteAutore(id);
    }
  }
}
