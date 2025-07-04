import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LibroService } from '../../services/libro.service';
import { Libro } from '../../models/libro'
import { AutoreService } from '../../services/autore.service';
import { Autore } from '../../models/autore';

@Component({
  selector: 'app-crea-libro',
  templateUrl: './crea-libro.component.html',
  styleUrls: ['./crea-libro.component.css']
})
export class CreaLibroComponent implements OnInit
{
  libro: Libro = { id: null, titolo: '', autoreId: null, trama: '', prezzo: 0 };
  isEditMode: boolean = false;
  autori: Autore[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private libroService: LibroService,
    private autoreService: AutoreService
  ) { }

  ngOnInit(): void {
    this.autori = this.autoreService.getAutori();
    this.autoreService.autoriUpdated$.subscribe(() =>
    {
      this.autori = this.autoreService.getAutori();
    });

    this.route.paramMap.subscribe(params =>
    {
      const libroId = params.get('id');
      if (libroId)
      {
        this.isEditMode = true;
        const foundLibro = this.libroService.getLibroById(+libroId);
        if (foundLibro)
        {
          this.libro = { ...foundLibro };
        }
        else
        {
          this.router.navigate(['/lista-libri']);
        }
      }
    });
  }

  onSubmit(): void
  {
    if (this.isEditMode)
    {
      this.libroService.updateLibro(this.libro);
    }
    else
    {
      this.libroService.addLibro(this.libro);
    }
    this.router.navigate(['/lista-libri']);
  }

  onCancel(): void
  {
    this.router.navigate(['/lista-libri']);
  }
}
