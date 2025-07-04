import { Component, OnInit, OnDestroy } from '@angular/core';
import { NumeriService } from './numeri.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy
{
  title = 'Numeri Casuali';
  numeriPari: number[] = [];
  numeriDispari: number[] = [];
  showPari: boolean = false;
  showDispari: boolean = false;

  private pariSubscription: Subscription | undefined;
  private dispariSubscription: Subscription | undefined;

  constructor(private numeriService: NumeriService) { }

  ngOnInit(): void
  {
    this.pariSubscription = this.numeriService.numeriPari$.subscribe(
      (numeri: number[]) =>
      {
        this.numeriPari = numeri;
      }
    );

    this.dispariSubscription = this.numeriService.numeriDispari$.subscribe(
      (numeri: number[]) =>
      {
        this.numeriDispari = numeri;
      }
    );
  }

  generaNumero(): void
  {
    this.numeriService.generaNumeroCasuale();
  }

  mostraPari(): void
  {
    this.showPari = true;
    this.showDispari = false;
  }

  mostraDispari(): void
  {
    this.showDispari = true;
    this.showPari = false;
  }

  ngOnDestroy(): void
  {
    if (this.pariSubscription)
    {
      this.pariSubscription.unsubscribe();
    }
    if (this.dispariSubscription)
    {
      this.dispariSubscription.unsubscribe();
    }
  }
}
