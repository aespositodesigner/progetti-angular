import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StudentiListComponent } from './components/studenti-list/studenti-list.component';
import { StudenteFormComponent } from './components/studente-form/studente-form.component';
import {ReactiveFormsModule} from "@angular/forms";
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { EsameDetailComponent } from './components/esame-detail/esame-detail.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import {AuthModule} from "@auth0/auth0-angular";

@NgModule({
  declarations: [
    AppComponent,
    StudentiListComponent,
    StudenteFormComponent,
    LandingPageComponent,
    EsameDetailComponent,
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    AuthModule.forRoot({domain: 'dev-w5t0ovv0kcflz0x0.us.auth0.com', clientId: 'YVr9GnnXg5jf6YgoXNBjggK4voApvg58', authorizationParams: {redirect_uri: window.location.origin}}),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
