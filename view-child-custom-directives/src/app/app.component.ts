import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'view-child-custom-directives';

  @ViewChild('divBox') divBox!: ElementRef;

  bottoneCliccato(): void
  {
    this.divBox.nativeElement.style.backgroundColor = 'red';
  }
}
