import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ListaLibriComponent } from './components/lista-libri/lista-libri.component';
import { DettagliLibroComponent } from "./components/dettaglio-libro/dettaglio-libro.component";
import { CreaLibroComponent } from './components/crea-libro/crea-libro.component';
import { CreaAutoreComponent } from './components/crea-autore/crea-autore.component';
import { ListaAutoriComponent } from './components/lista-autori/lista-autori.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ListaLibriComponent,
    DettagliLibroComponent,
    CreaLibroComponent,
    CreaAutoreComponent,
    ListaAutoriComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
