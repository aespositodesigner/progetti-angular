import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CreaPortataComponent } from './components/crea-portata/crea-portata.component';
import { ListaPortateComponent } from './components/lista-portate/lista-portate.component';
import { MenuComponent } from './components/menu/menu.component';
import { DettaglioPortataComponent } from './components/dettaglio-portata/dettaglio-portata.component';
import { ErrorComponent } from './components/error/error.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    CreaPortataComponent,
    ListaPortateComponent,
    MenuComponent,
    DettaglioPortataComponent,
    ErrorComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
