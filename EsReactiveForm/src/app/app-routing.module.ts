import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MenuComponent} from "./components/menu/menu.component";
import {CreaPortataComponent} from "./components/crea-portata/crea-portata.component";
import {ListaPortateComponent} from "./components/lista-portate/lista-portate.component";
import {DettaglioPortataComponent} from "./components/dettaglio-portata/dettaglio-portata.component";
import {ErrorComponent} from "./components/error/error.component";
import {AuthGuard} from "@auth0/auth0-angular";
import {ProfileComponent} from "./profile/profile.component";

const routes: Routes = [
  { path: 'menu', component: MenuComponent },
  { path: 'crea-portata', component: CreaPortataComponent },
  { path: 'crea-portata/:id', component: CreaPortataComponent },
  { path: 'lista-portate', component: ListaPortateComponent },
  { path: 'dettaglio-portata', component: DettaglioPortataComponent },
  { path: 'dettaglio-portata/:id', component: DettaglioPortataComponent },
  {path: 'profile', component: ProfileComponent, canActivate: [AuthGuard]},
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: '**', title: '404', component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
