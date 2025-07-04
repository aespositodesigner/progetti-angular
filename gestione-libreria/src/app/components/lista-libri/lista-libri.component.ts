import {Component, OnInit} from '@angular/core';
import {Libro} from "../../models/libro";
import {Autore} from "../../models/autore";
import {LibroService} from "../../services/libro.service";
import {AutoreService} from "../../services/autore.service";
import {Router} from "@angular/router";

interface LibroConAutore extends Libro
{
  autoreNome: string;
  autoreCognome: string;
}

@Component({
  selector: 'app-lista-libri',
  templateUrl: './lista-libri.component.html',
  styleUrls: ['./lista-libri.component.css']
})
export class ListaLibriComponent implements OnInit
{
  libri: Libro[] = [];
  libriConAutore: LibroConAutore[] = [];
  autori: Autore[] = [];

  constructor(private libroService: LibroService, private autoreService: AutoreService, private router: Router) { }

  ngOnInit(): void {
    this.loadLibri();
    this.libroService.libriUpdated$.subscribe(() => this.loadLibri());
    this.autoreService.autoriUpdated$.subscribe(() => this.loadLibri());
  }

  loadLibri(): void {
    this.libri = this.libroService.getLibri();
    this.autori = this.autoreService.getAutori();
    this.libriConAutore = this.libri.map(libro => {
      const autore = this.autori.find(a => a.id === libro.autoreId);
      return {
        ...libro,
        autoreNome: autore ? autore.nome : 'Sconosciuto',
        autoreCognome: autore ? autore.cognome : ''
      };
    });
  }

  viewSetails(id:number):void
  {
    this.router.navigate(['/dettaglio-libro', id]);
  }

  editLibro(id: number):void
  {
    this.router.navigate(['/modifica-libro', id]);
  }

  deleteLibro(id:number):void
  {
    if(confirm('Sei sicuro di voler eliminare questo libro?'))
    {
      this.libroService.deleteLibro(id);
    }
  }
}
