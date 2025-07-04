import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PersonaDetailComponent } from './persona-detail/persona-detail.component';
import { ModificaPersonaComponent } from './modifica-persona/modifica-persona.component';
import { SpitAndSumPipe } from './spit-and-sum.pipe';
import { ConvertPipe } from './convert.pipe';
import { InizialiPipe } from './iniziali.pipe';
import { RipetiPipe } from './ripeti.pipe';
import { FormatNumberPipe } from './format-number.pipe';
import { CustomJoinPipe } from './custom-join.pipe';
import { NumberInLettersPipe } from './number-in-letters.pipe';

@NgModule({
  declarations: [
    AppComponent,
    PersonaDetailComponent,
    ModificaPersonaComponent,
    SpitAndSumPipe,
    ConvertPipe,
    InizialiPipe,
    RipetiPipe,
    FormatNumberPipe,
    CustomJoinPipe,
    NumberInLettersPipe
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
