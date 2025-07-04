import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DettaglioPortataComponent } from './dettaglio-portata.component';

describe('DettaglioPortataComponent', () => {
  let component: DettaglioPortataComponent;
  let fixture: ComponentFixture<DettaglioPortataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DettaglioPortataComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DettaglioPortataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
