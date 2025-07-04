import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ListaCorsiComponent } from './components/lista-corsi/lista-corsi.component';
import { CreaCorsoComponent } from './components/crea-corso/crea-corso.component';
import { DettagliCorsoComponent } from './components/dettagli-corso/dettagli-corso.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ListaCorsiComponent,
    CreaCorsoComponent,
    DettagliCorsoComponent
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
