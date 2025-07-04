import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaCorsiComponent } from './components/lista-corsi/lista-corsi.component';
import { CreaCorsoComponent } from './components/crea-corso/crea-corso.component';
import { DettagliCorsoComponent } from './components/dettagli-corso/dettagli-corso.component';

const routes: Routes = [
  { path: '', redirectTo: '/lista-corsi', pathMatch: 'full' },
  { path: 'lista-corsi', component: ListaCorsiComponent },
  { path: 'crea-corso', component: CreaCorsoComponent },
  { path: 'modifica-corso/:id', component: CreaCorsoComponent },
  { path: 'dettagli-corso/:id', component: DettagliCorsoComponent },
  { path: '**', redirectTo: '/lista-corsi' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
