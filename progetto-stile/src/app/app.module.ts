import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PrimoComponentComponent } from './primo-component/primo-component.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DirettiveStrutturaliComponent } from './components/direttive-strutturali/direttive-strutturali.component';

@NgModule({
  declarations: [
    AppComponent,
    PrimoComponentComponent,
    DirettiveStrutturaliComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatDividerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
