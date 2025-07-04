import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ValidateDirective } from './validate.directive';
import { BlockCopyDirective } from './block-copy.directive';
import { CustomTooltipDirective } from './custom-tooltip.directive';

@NgModule({
  declarations: [
    AppComponent,
    ValidateDirective,
    BlockCopyDirective,
    CustomTooltipDirective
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
