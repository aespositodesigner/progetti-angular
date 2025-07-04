import { Component, OnInit } from '@angular/core';
import { PortateService, Portata } from '../../services/portate.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface PortatePerTipo {[key: string]: Portata[];}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit
{
  menuPerTipo$!: Observable<PortatePerTipo>;
  tipiPortataOrdinati: string[] = ['antipasto', 'primo', 'secondo', 'contorno', 'dolce'];

  constructor(private portateService: PortateService) { }

  ngOnInit(): void
  {
    this.menuPerTipo$ = this.portateService.portate$.pipe(
      map(portate =>
      {
        const grouped: PortatePerTipo = {};
        this.tipiPortataOrdinati.forEach(tipo => {
          grouped[tipo] = [];
        });
        portate.forEach(portata =>
        {
          if (grouped[portata.tipo])
          {
            grouped[portata.tipo].push(portata);
          }
        });
        return grouped;
      })
    );
  }

  hasAnyPortata(menu: PortatePerTipo): boolean
  {
    for (const tipo of this.tipiPortataOrdinati)
    {
      if (menu[tipo] && menu[tipo].length > 0)
      {
        return true;
      }
    }
    return false;
  }
}
