import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PortateService, Portata } from '../../services/portate.service';

@Component({
  selector: 'app-crea-portata',
  templateUrl: './crea-portata.component.html',
  styleUrls: ['./crea-portata.component.css']
})
export class CreaPortataComponent implements OnInit {
  portataForm: FormGroup;
  tipiPortata = ['antipasto', 'primo', 'secondo', 'contorno', 'dolce'];
  isEditMode = false;
  portataId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private portateService: PortateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.portataForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      tipo: ['', Validators.required],
      ingredienti: ['', Validators.required],
      prezzo: [null, [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void
  {
    this.route.paramMap.subscribe(params =>
    {
      const idParam = params.get('id');
      if (idParam)
      {
        this.portataId = +idParam;
        const portata = this.portateService.getPortataById(this.portataId);
        if (portata)
        {
          this.isEditMode = true;
          this.portataForm.patchValue(portata);
        }
        else
        {
          alert('Portata non trovata per la modifica.');
          this.router.navigate(['/crea-portata']);
        }
      } else {
        this.isEditMode = false;
        this.portataForm.reset();
      }
    });
  }

  onSubmit()
  {
    if (this.portataForm.valid)
    {
      if (this.isEditMode)
      {
        const updatedPortata: Portata = this.portataForm.value;
        if (this.portateService.updatePortata(updatedPortata))
        {
          alert('Portata modificata con successo!');
          this.router.navigate(['/lista-portate']);
        }
        else
        {
          alert('Errore durante la modifica della portata.');
        }
      }
      else
      {
        const newPortataData = { ...this.portataForm.value };
        delete newPortataData.id;
        this.portateService.addPortata(newPortataData);
        alert('Portata aggiunta con successo!');
        this.portataForm.reset();
        this.router.navigate(['/lista-portate']);
      }
    }
    else
    {
      alert('Per favore, compila tutti i campi richiesti.');
      this.portataForm.markAllAsTouched();
    }
  }

  get submitButtonText(): string
  {
    return this.isEditMode ? 'Salva Modifiche' : 'Aggiungi Portata';
  }
}
