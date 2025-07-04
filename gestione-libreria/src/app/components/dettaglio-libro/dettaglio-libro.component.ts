import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LibroService } from '../../services/libro.service';
import { Libro } from '../../models/libro';
import { AutoreService } from '../../services/autore.service';

interface LibroConAutore extends Libro
{
  autoreNome: string;
  autoreCognome: string;
}

@Component({
  selector: 'app-dettagli-libro',
  templateUrl: './dettaglio-libro.component.html',
  styleUrls: ['./dettaglio-libro.component.css']
})
export class DettagliLibroComponent implements OnInit
{
  libroConAutore: LibroConAutore | undefined;
  libriDelloStessoAutore: Libro[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private libroService: LibroService,
    private autoreService: AutoreService
  ) { }

  ngOnInit(): void
  {
    this.route.paramMap.subscribe(params =>
    {
      const libroId = params.get('id');
      if (libroId)
      {
        this.loadLibroDetails(+libroId);
      }
    });

    this.libroService.libriUpdated$.subscribe(() =>
    {
      if (this.libroConAutore && this.libroConAutore.id)
      {
        this.loadLibroDetails(this.libroConAutore.id);
      }
    });
    this.autoreService.autoriUpdated$.subscribe(() =>
    {
      if (this.libroConAutore && this.libroConAutore.id)
      {
        this.loadLibroDetails(this.libroConAutore.id);
      }
    });
  }

  loadLibroDetails(id: number): void
  {
    const libro = this.libroService.getLibroById(id);
    if (libro)
    {
      const autore = this.autoreService.getAutoreById(libro.autoreId || -1);
      this.libroConAutore =
        {
        ...libro,
        autoreNome: autore ? autore.nome : 'Sconosciuto',
        autoreCognome: autore ? autore.cognome : ''
      };

      if (libro.autoreId)
      {
        this.libriDelloStessoAutore = this.libroService.getLibriByAutoreId(libro.autoreId)
          .filter(l => l.id !== libro.id);
      }
    }
    else
    {
      this.libroConAutore = undefined;
    }
  }

  viewDetails(id: number): void
  {
    this.router.navigate(['/dettagli-libro', id]);
  }

  goBack(): void {
    this.router.navigate(['/lista-libri']);
  }
}
