import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent
{
  currentYear: number = 0;

  ngOnInit(): void
  {
    this.currentYear = new Date().getFullYear();
  }
}
