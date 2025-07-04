import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CorsoService, Corso } from '../../services/corso.service';

@Component({
  selector: 'app-crea-corso',
  templateUrl: './crea-corso.component.html',
  styleUrls: ['./crea-corso.component.css']
})
export class CreaCorsoComponent implements OnInit {
  corso: Corso = {
    id: null,
    nome: '',
    argomenti: '',
    durataGiorni: 0,
    costo: 0,
    minPartecipanti: 0,
    maxPartecipanti: 0
  };
  isEditMode: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private corsoService: CorsoService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const corsoId = params.get('id');
      if (corsoId) {
        this.isEditMode = true;
        const foundCorso = this.corsoService.getCorsoById(+corsoId);
        if (foundCorso) {
          this.corso = { ...foundCorso };
        } else {
          this.router.navigate(['/lista-corsi']);
        }
      }
    });
  }

  onSubmit(): void {
    if (this.isEditMode) {
      this.corsoService.updateCorso(this.corso);
    } else {
      this.corsoService.addCorso(this.corso);
    }
    this.router.navigate(['/lista-corsi']);
  }

  onCancel(): void {
    this.router.navigate(['/lista-corsi']);
  }
}
