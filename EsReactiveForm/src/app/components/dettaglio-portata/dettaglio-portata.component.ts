import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PortateService, Portata } from '../../services/portate.service';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-dettaglio-portata',
  templateUrl: './dettaglio-portata.component.html',
  styleUrls: ['./dettaglio-portata.component.css']
})
export class DettaglioPortataComponent implements OnInit
{
  portata: Portata | undefined;

  constructor(
    private route: ActivatedRoute,
    private portateService: PortateService,
    private router: Router
  ) { }

  ngOnInit(): void
  {
    this.route.paramMap.pipe(
      switchMap(params =>
      {
        const id = Number(params.get('id'));
        return of(this.portateService.getPortataById(id));
      })
    ).subscribe(portata =>
    {
      this.portata = portata;
      if (!portata) {
        this.router.navigate(['/lista-portate']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/lista-portate']);
  }
}
