import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CreaPortataComponent } from './components/crea-portata/crea-portata.component';
import { DettaglioPortataComponent } from './components/dettaglio-portata/dettaglio-portata.component';
import { ErrorComponent } from './components/error/error.component';
import { ListaPortateComponent } from './components/lista-portate/lista-portate.component';
import { MenuComponent } from './components/menu/menu.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {AsyncPipe, DecimalPipe, NgForOf, NgIf, TitleCasePipe} from "@angular/common";
import {RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";
import {AuthModule} from "@auth0/auth0-angular";
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [
    AppComponent,
    CreaPortataComponent,
    DettaglioPortataComponent,
    ErrorComponent,
    ListaPortateComponent,
    MenuComponent,
    NavbarComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AuthModule.forRoot({domain: 'dev-w5t0ovv0kcflz0x0.us.auth0.com', clientId: 'YVr9GnnXg5jf6YgoXNBjggK4voApvg58', authorizationParams: {redirect_uri: window.location.origin}}),
    NgForOf,
    NgIf,
    ReactiveFormsModule,
    TitleCasePipe,
    DecimalPipe,
    NgIf,
    TitleCasePipe,
    AsyncPipe,
    DecimalPipe,
    NgForOf,
    NgIf,
    AsyncPipe,
    DecimalPipe,
    NgForOf,
    NgIf,
    TitleCasePipe,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
