import { Component, OnInit } from '@angular/core';
import { AutoreService } from "../../services/autore.service";
import { Autore } from "../../models/autore";
import { Router, ActivatedRoute } from "@angular/router";

@Component({
  selector: 'app-crea-autore',
  templateUrl: './crea-autore.component.html',
  styleUrls: ['./crea-autore.component.css']
})
export class CreaAutoreComponent implements OnInit
{
  autore: Autore = { id: null, nome: '', cognome: '' };
  isEditMode: boolean = false;

  constructor(
    private autoreService: AutoreService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void
  {
    this.route.params.subscribe(params =>
    {
      const autoreId = params['id'];
      if (autoreId)
      {
        this.isEditMode = true;
        const foundAutore = this.autoreService.getAutoreById(parseInt(autoreId, 10));
        if (foundAutore)
        {
          this.autore = { ...foundAutore };
        }
        else
        {
          this.router.navigate(['/lista-autori']);
        }
      }
    });
  }

  onSubmit(): void
  {
    if (this.isEditMode)
    {
      this.autoreService.updateAutore(this.autore);
    }
    else
    {
      this.autoreService.addAutore(this.autore);
    }
    this.router.navigate(['/lista-autori']);
  }

  onCancel(): void
  {
    this.router.navigate(['/lista-autori']);
  }
}
