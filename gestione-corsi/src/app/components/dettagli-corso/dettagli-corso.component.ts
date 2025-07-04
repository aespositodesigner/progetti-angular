import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CorsoService, Corso } from '../../services/corso.service';

@Component({
  selector: 'app-dettagli-corso',
  templateUrl: './dettagli-corso.component.html',
  styleUrls: ['./dettagli-corso.component.css']
})
export class DettagliCorsoComponent implements OnInit {
  corso: Corso | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private corsoService: CorsoService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const corsoId = params.get('id');
      if (corsoId) {
        this.corso = this.corsoService.getCorsoById(+corsoId);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/lista-corsi']);
  }
}
