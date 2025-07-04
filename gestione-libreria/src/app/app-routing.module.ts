import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ListaLibriComponent} from "./components/lista-libri/lista-libri.component";
import {ListaAutoriComponent} from "./components/lista-autori/lista-autori.component";
import {CreaAutoreComponent} from "./components/crea-autore/crea-autore.component";
import {CreaLibroComponent} from "./components/crea-libro/crea-libro.component";
import {DettagliLibroComponent} from "./components/dettaglio-libro/dettaglio-libro.component";

const routes: Routes = [
  {path: '', redirectTo: '/lista-libri', pathMatch: 'full'},
  {path: 'lista-libri', component: ListaLibriComponent},
  {path: 'crea-libro', component: CreaLibroComponent },
  {path: 'modifica-libro/:id', component: CreaLibroComponent },
  {path: 'dettaglio-libro/:id', component: DettagliLibroComponent },
  {path: 'dettaglio-libro', component: DettagliLibroComponent },
  {path: 'lista-autori', component: ListaAutoriComponent},
  {path: 'crea-autore', component: CreaAutoreComponent },
  {path: 'modifica-autore/:id', component: CreaAutoreComponent },
  {path: '**', redirectTo: '/lista-libri'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
